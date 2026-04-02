import { Injectable } from '@nestjs/common';

import type {
  PaymentInitializationInput,
  PaymentInitializationResult,
  PaymentMethodSummary
} from '@/modules/payments/domain/entities/payment-method.entity';
import type { PaymentProvider } from '@/modules/payments/domain/providers/payment-provider';

@Injectable()
export class MepsPaymentProvider implements PaymentProvider {
  getSummary(): PaymentMethodSummary {
    return {
      code: 'meps',
      label: 'MEPS',
      mode: 'redirect',
      supportsWebhooks: true
    };
  }

  initializePayment(input: PaymentInitializationInput): Promise<PaymentInitializationResult> {
    return Promise.resolve({
      mode: 'redirect',
      providerCode: 'meps',
      providerReference: `MEPS-${input.orderNumber}`,
      redirectUrl: `${input.callbackUrl}?orderNumber=${encodeURIComponent(input.orderNumber)}&status=paid&redirect=${encodeURIComponent(input.successUrl)}&cancel=${encodeURIComponent(input.cancelUrl)}`
    });
  }

  mapExternalStatus(externalStatus: string): string {
    if (externalStatus === 'captured' || externalStatus === 'paid') {
      return 'paid';
    }

    if (externalStatus === 'cancelled') {
      return 'cancelled';
    }

    if (externalStatus === 'failed') {
      return 'failed';
    }

    return 'pending';
  }
}
