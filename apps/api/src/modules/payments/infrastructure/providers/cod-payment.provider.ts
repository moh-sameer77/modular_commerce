import { Injectable } from '@nestjs/common';

import type {
  PaymentInitializationInput,
  PaymentInitializationResult,
  PaymentMethodSummary
} from '@/modules/payments/domain/entities/payment-method.entity';
import type { PaymentProvider } from '@/modules/payments/domain/providers/payment-provider';

@Injectable()
export class CodPaymentProvider implements PaymentProvider {
  getSummary(): PaymentMethodSummary {
    return {
      code: 'cod',
      label: 'Cash on Delivery',
      mode: 'offline',
      supportsWebhooks: false
    };
  }

  initializePayment(input: PaymentInitializationInput): Promise<PaymentInitializationResult> {
    return Promise.resolve({
      mode: 'offline',
      providerCode: 'cod',
      providerReference: input.orderNumber
    });
  }

  mapExternalStatus(): string {
    return 'pending';
  }
}
