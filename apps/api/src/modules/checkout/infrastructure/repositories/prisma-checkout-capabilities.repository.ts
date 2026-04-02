import { Inject, Injectable, NotFoundException } from '@nestjs/common';

import { DEFAULT_STORE_SLUG } from '@/modules/common/domain/constants/default-store.constants';
import { PrismaService } from '@/modules/common/infrastructure/prisma/prisma.service';
import type { CheckoutCapabilities } from '@/modules/checkout/domain/entities/checkout-capabilities.entity';
import type { CheckoutCapabilitiesRepository } from '@/modules/checkout/domain/repositories/checkout-capabilities.repository';

@Injectable()
export class PrismaCheckoutCapabilitiesRepository implements CheckoutCapabilitiesRepository {
  constructor(@Inject(PrismaService) private readonly prisma: PrismaService) {}

  async getCapabilities(): Promise<CheckoutCapabilities> {
    const store = await this.prisma.store.findUnique({
      include: {
        formDefinitions: {
          include: {
            fields: {
              orderBy: {
                sortOrder: 'asc'
              }
            }
          },
          where: {
            target: 'CHECKOUT'
          }
        },
        storeConfig: true
      },
      where: {
        slug: DEFAULT_STORE_SLUG
      }
    });

    if (!store) {
      throw new NotFoundException('Default store was not found.');
    }

    const checkoutForm = store.formDefinitions[0];
    const checkoutConfig = this.toJsonObject(store.storeConfig?.checkoutConfig ?? null);
    const paymentConfig = this.toJsonObject(store.storeConfig?.paymentConfig ?? null);
    const shippingConfig = this.toJsonObject(store.storeConfig?.shippingConfig ?? null);

    return {
      customerMode: 'guest-or-phone',
      fields:
        checkoutForm?.fields.map((field) => ({
          key: field.key,
          label: this.toLocalizedLabel(field.label),
          required: field.isRequired,
          type: field.type.toLowerCase()
        })) ?? [],
      paymentMethods: Array.isArray(paymentConfig.availableMethods)
        ? paymentConfig.availableMethods.filter((entry): entry is string => typeof entry === 'string')
        : ['cod', 'meps'],
      shippingFee: typeof shippingConfig.fee === 'number' ? shippingConfig.fee : 2,
      shippingModel: 'flat-rate',
      taxRate: typeof checkoutConfig.taxRate === 'number' ? checkoutConfig.taxRate : 0.16
    };
  }

  private toJsonObject(value: unknown): Record<string, unknown> {
    return value && typeof value === 'object' && !Array.isArray(value) ? (value as Record<string, unknown>) : {};
  }

  private toLocalizedLabel(value: unknown): { ar: string; en: string } {
    const record = this.toJsonObject(value);
    return {
      ar: typeof record.ar === 'string' ? record.ar : '',
      en: typeof record.en === 'string' ? record.en : ''
    };
  }
}
