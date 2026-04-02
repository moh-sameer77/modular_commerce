import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { PaymentStatus } from '@prisma/client';

import { PrismaService } from '@/modules/common/infrastructure/prisma/prisma.service';
import type { PaymentInitializationInput } from '@/modules/payments/domain/entities/payment-method.entity';
import { PAYMENT_PROVIDERS, type PaymentProvider } from '@/modules/payments/domain/providers/payment-provider';

@Injectable()
export class PaymentFlowService {
  constructor(
    @Inject(PAYMENT_PROVIDERS)
    private readonly paymentProviders: PaymentProvider[],
    @Inject(PrismaService)
    private readonly prisma: PrismaService
  ) {}

  async handleMepsReturn(orderNumber: string, providerStatus: string) {
    const mappedStatus = this.getProviderByCode('meps').mapExternalStatus(providerStatus);
    const order = await this.prisma.order.findUnique({
      include: {
        payment: true
      },
      where: {
        orderNumber
      }
    });

    if (!order || !order.payment) {
      throw new NotFoundException(`Order '${orderNumber}' was not found for payment callback.`);
    }

    await this.prisma.payment.update({
      data: {
        rawPayload: {
          callbackStatus: providerStatus,
          updatedAt: new Date().toISOString()
        },
        status:
          mappedStatus === 'paid'
            ? PaymentStatus.PAID
            : mappedStatus === 'failed'
              ? PaymentStatus.FAILED
              : mappedStatus === 'cancelled'
                ? PaymentStatus.CANCELLED
                : PaymentStatus.PENDING
      },
      where: {
        orderId: order.id
      }
    });

    await this.prisma.order.update({
      data: {
        paymentStatus:
          mappedStatus === 'paid'
            ? PaymentStatus.PAID
            : mappedStatus === 'failed'
              ? PaymentStatus.FAILED
              : mappedStatus === 'cancelled'
                ? PaymentStatus.CANCELLED
                : PaymentStatus.PENDING,
        status: mappedStatus === 'paid' ? 'CONFIRMED' : mappedStatus === 'cancelled' ? 'CANCELLED' : order.status
      },
      where: {
        id: order.id
      }
    });
  }

  async initialize(paymentMethod: 'cod' | 'meps', input: PaymentInitializationInput) {
    return this.getProviderByCode(paymentMethod).initializePayment(input);
  }

  listMethods() {
    return this.paymentProviders.map((provider) => provider.getSummary());
  }

  private getProviderByCode(code: string) {
    const provider = this.paymentProviders.find((entry) => entry.getSummary().code === code);

    if (!provider) {
      throw new NotFoundException(`Payment provider '${code}' was not found.`);
    }

    return provider;
  }
}
