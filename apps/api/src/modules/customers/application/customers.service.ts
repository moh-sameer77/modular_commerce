import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { CustomerType } from '@prisma/client';

import { normalizePhoneNumber } from '@modular-commerce/shared-utils';

import { PrismaService } from '@/modules/common/infrastructure/prisma/prisma.service';
import type {
  CustomerAccount,
  CustomerAddressSummary,
  CustomerOrderSummary
} from '@/modules/customers/domain/entities/customer-account.entity';

@Injectable()
export class CustomersService {
  constructor(@Inject(PrismaService) private readonly prisma: PrismaService) {}

  async addAddress(customerId: string, input: {
    addressLine: string;
    city: string;
    fullName: string;
    label?: string;
    landmark?: string;
    phoneNumber: string;
  }): Promise<CustomerAddressSummary> {
    await this.getRegisteredCustomerOrThrow(customerId);

    const address = await this.prisma.customerAddress.create({
      data: {
        city: input.city,
        customerId,
        fullName: input.fullName,
        label: input.label ?? null,
        landmark: input.landmark ?? null,
        phoneNumber: normalizePhoneNumber(input.phoneNumber),
        street: input.addressLine
      }
    });

    return this.mapAddress(address);
  }

  async listAddresses(customerId: string): Promise<CustomerAddressSummary[]> {
    await this.getRegisteredCustomerOrThrow(customerId);

    const addresses = await this.prisma.customerAddress.findMany({
      orderBy: {
        createdAt: 'desc'
      },
      where: {
        customerId
      }
    });

    return addresses.map((address) => this.mapAddress(address));
  }

  async listOrders(customerId: string): Promise<CustomerOrderSummary[]> {
    await this.getRegisteredCustomerOrThrow(customerId);

    const orders = await this.prisma.order.findMany({
      orderBy: {
        createdAt: 'desc'
      },
      where: {
        customerId
      }
    });

    return orders.map((order) => ({
      createdAt: order.createdAt.toISOString(),
      orderNumber: order.orderNumber,
      paymentMethod: order.paymentMethod.toLowerCase(),
      status: order.status.toLowerCase(),
      total: Number(order.totalAmount)
    }));
  }

  async getProfile(customerId: string): Promise<CustomerAccount> {
    const customer = await this.getRegisteredCustomerOrThrow(customerId);

    return {
      fullName: [customer.firstName, customer.lastName].filter((value): value is string => Boolean(value)).join(' ').trim() || customer.phoneNumber,
      id: customer.id,
      phoneNumber: customer.phoneNumber
    };
  }

  private async getRegisteredCustomerOrThrow(customerId: string) {
    const customer = await this.prisma.customer.findUnique({
      where: {
        id: customerId
      }
    });

    if (!customer || customer.deletedAt || customer.type !== CustomerType.REGISTERED) {
      throw new NotFoundException('Registered customer was not found.');
    }

    return customer;
  }

  private mapAddress(address: {
    city: string;
    fullName: string;
    id: string;
    label: string | null;
    landmark: string | null;
    phoneNumber: string;
    street: string | null;
  }): CustomerAddressSummary {
    return {
      addressLine: address.street ?? '',
      city: address.city,
      fullName: address.fullName,
      id: address.id,
      label: address.label,
      landmark: address.landmark,
      phoneNumber: address.phoneNumber
    };
  }
}
