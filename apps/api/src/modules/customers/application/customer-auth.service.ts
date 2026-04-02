import { compare, hash } from 'bcryptjs';
import { ConflictException, ForbiddenException, Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import { CustomerType, OtpPurpose } from '@prisma/client';
import jwt from 'jsonwebtoken';

import { normalizePhoneNumber } from '@modular-commerce/shared-utils';

import { DEFAULT_STORE_SLUG } from '@/modules/common/domain/constants/default-store.constants';
import { PrismaService } from '@/modules/common/infrastructure/prisma/prisma.service';
import type { CustomerAccount } from '@/modules/customers/domain/entities/customer-account.entity';
import { NotificationsService } from '@/modules/notifications/application/notifications.service';

type CustomerTokenPayload = {
  sub: string;
};

@Injectable()
export class CustomerAuthService {
  constructor(
    @Inject(PrismaService) private readonly prisma: PrismaService,
    @Inject(NotificationsService) private readonly notificationsService: NotificationsService
  ) {}

  async getCurrentCustomer(customerId: string): Promise<CustomerAccount> {
    const customer = await this.prisma.customer.findUnique({
      where: {
        id: customerId
      }
    });

    if (!customer || customer.deletedAt || customer.type !== CustomerType.REGISTERED) {
      throw new UnauthorizedException('Customer session is invalid.');
    }

    return {
      fullName: this.composeFullName(customer.firstName, customer.lastName, customer.phoneNumber),
      id: customer.id,
      phoneNumber: customer.phoneNumber
    };
  }

  async login(phoneNumber: string, password: string): Promise<{ token: string; user: CustomerAccount }> {
    const store = await this.getStoreOrThrow();
    const normalizedPhone = normalizePhoneNumber(phoneNumber);
    const customer = await this.prisma.customer.findFirst({
      where: {
        deletedAt: null,
        phoneNumber: normalizedPhone,
        storeId: store.id,
        type: CustomerType.REGISTERED
      }
    });

    if (!customer || !customer.passwordHash) {
      throw new UnauthorizedException('Invalid customer credentials.');
    }

    const passwordMatches = await compare(password, customer.passwordHash);
    if (!passwordMatches) {
      throw new UnauthorizedException('Invalid customer credentials.');
    }

    return {
      token: this.signToken(customer.id),
      user: {
        fullName: this.composeFullName(customer.firstName, customer.lastName, customer.phoneNumber),
        id: customer.id,
        phoneNumber: customer.phoneNumber
      }
    };
  }

  async register(fullName: string, phoneNumber: string, password: string): Promise<{ token: string; user: CustomerAccount }> {
    const store = await this.getStoreOrThrow();
    const normalizedPhone = normalizePhoneNumber(phoneNumber);
    const nameParts = this.splitFullName(fullName);
    const passwordHash = await hash(password, 10);
    const existingCustomer = await this.prisma.customer.findFirst({
      where: {
        deletedAt: null,
        phoneNumber: normalizedPhone,
        storeId: store.id
      }
    });

    if (existingCustomer?.type === CustomerType.REGISTERED && existingCustomer.passwordHash) {
      throw new ConflictException('A customer account with this phone number already exists.');
    }

    const customer = existingCustomer
      ? await this.prisma.customer.update({
          data: {
            firstName: nameParts.firstName,
            lastName: nameParts.lastName,
            passwordHash,
            type: CustomerType.REGISTERED
          },
          where: {
            id: existingCustomer.id
          }
        })
      : await this.prisma.customer.create({
          data: {
            firstName: nameParts.firstName,
            lastName: nameParts.lastName,
            passwordHash,
            phoneNumber: normalizedPhone,
            storeId: store.id,
            type: CustomerType.REGISTERED
          }
        });

    const result = {
      token: this.signToken(customer.id),
      user: {
        fullName: this.composeFullName(customer.firstName, customer.lastName, customer.phoneNumber),
        id: customer.id,
        phoneNumber: customer.phoneNumber
      }
    };

    await this.notificationsService.sendRegistrationWelcome({
      fullName: result.user.fullName,
      recipient: customer.phoneNumber
    });

    return result;
  }

  async requestLoginOtp(phoneNumber: string): Promise<{ expiresInSeconds: number; otpEnabled: true }> {
    const store = await this.getStoreWithConfigOrThrow();
    if (!this.isOtpEnabled(store.storeConfig?.smsConfig)) {
      throw new ForbiddenException('OTP login is disabled for this storefront.');
    }

    const normalizedPhone = normalizePhoneNumber(phoneNumber);
    const customer = await this.prisma.customer.findFirst({
      where: {
        deletedAt: null,
        phoneNumber: normalizedPhone,
        storeId: store.id,
        type: CustomerType.REGISTERED
      }
    });

    if (!customer) {
      throw new UnauthorizedException('No registered customer account was found for this phone number.');
    }

    const code = this.generateOtpCode();
    const codeHash = await hash(code, 10);
    const expiresInSeconds = 300;

    await this.prisma.otpChallenge.updateMany({
      data: {
        consumedAt: new Date()
      },
      where: {
        consumedAt: null,
        phoneNumber: normalizedPhone,
        purpose: OtpPurpose.LOGIN,
        storeId: store.id
      }
    });

    await this.prisma.otpChallenge.create({
      data: {
        codeHash,
        expiresAt: new Date(Date.now() + expiresInSeconds * 1000),
        phoneNumber: normalizedPhone,
        purpose: OtpPurpose.LOGIN,
        storeId: store.id
      }
    });

    await this.notificationsService.sendOtpMessage({
      code,
      expiresInSeconds,
      recipient: normalizedPhone
    });

    return {
      expiresInSeconds,
      otpEnabled: true
    };
  }

  async verifyLoginOtp(phoneNumber: string, code: string): Promise<{ token: string; user: CustomerAccount }> {
    const store = await this.getStoreWithConfigOrThrow();
    if (!this.isOtpEnabled(store.storeConfig?.smsConfig)) {
      throw new ForbiddenException('OTP login is disabled for this storefront.');
    }

    const normalizedPhone = normalizePhoneNumber(phoneNumber);
    const challenge = await this.prisma.otpChallenge.findFirst({
      orderBy: {
        createdAt: 'desc'
      },
      where: {
        consumedAt: null,
        expiresAt: {
          gt: new Date()
        },
        phoneNumber: normalizedPhone,
        purpose: OtpPurpose.LOGIN,
        storeId: store.id
      }
    });

    if (!challenge) {
      throw new UnauthorizedException('A valid login OTP was not found.');
    }

    const customer = await this.prisma.customer.findFirst({
      where: {
        deletedAt: null,
        phoneNumber: normalizedPhone,
        storeId: store.id,
        type: CustomerType.REGISTERED
      }
    });

    if (!customer) {
      throw new UnauthorizedException('No registered customer account was found for this phone number.');
    }

    const valid = await compare(code, challenge.codeHash);
    if (!valid) {
      throw new UnauthorizedException('The OTP code is invalid.');
    }

    await this.prisma.otpChallenge.update({
      data: {
        consumedAt: new Date()
      },
      where: {
        id: challenge.id
      }
    });

    return {
      token: this.signToken(customer.id),
      user: {
        fullName: this.composeFullName(customer.firstName, customer.lastName, customer.phoneNumber),
        id: customer.id,
        phoneNumber: customer.phoneNumber
      }
    };
  }

  async verifyToken(token: string): Promise<CustomerAccount> {
    try {
      const payload = jwt.verify(token, this.getJwtSecret()) as CustomerTokenPayload;
      return this.getCurrentCustomer(payload.sub);
    } catch {
      throw new UnauthorizedException('Customer session is invalid.');
    }
  }

  private async getStoreOrThrow() {
    const store = await this.prisma.store.findUnique({
      where: {
        slug: DEFAULT_STORE_SLUG
      }
    });

    if (!store) {
      throw new UnauthorizedException('Default store was not found.');
    }

    return store;
  }

  private async getStoreWithConfigOrThrow() {
    const store = await this.prisma.store.findUnique({
      include: {
        storeConfig: true
      },
      where: {
        slug: DEFAULT_STORE_SLUG
      }
    });

    if (!store) {
      throw new UnauthorizedException('Default store was not found.');
    }

    return store;
  }

  private generateOtpCode() {
    return `${Math.floor(100000 + Math.random() * 900000)}`;
  }

  private composeFullName(firstName: string | null, lastName: string | null, phoneNumber: string) {
    const name = [firstName, lastName].filter((value): value is string => Boolean(value)).join(' ').trim();
    return name || phoneNumber;
  }

  private getJwtSecret() {
    return process.env.AUTH_JWT_SECRET ?? 'change-me-locally';
  }

  private isOtpEnabled(value: unknown) {
    return Boolean(value && typeof value === 'object' && !Array.isArray(value) && (value as Record<string, unknown>).otpEnabled === true);
  }

  private signToken(customerId: string) {
    return jwt.sign({ sub: customerId } satisfies CustomerTokenPayload, this.getJwtSecret(), {
      expiresIn: '30d'
    });
  }

  private splitFullName(fullName: string) {
    const trimmed = fullName.trim();
    const [first, ...rest] = trimmed.split(/\s+/);

    return {
      firstName: first || trimmed,
      lastName: rest.length > 0 ? rest.join(' ') : null
    };
  }
}
