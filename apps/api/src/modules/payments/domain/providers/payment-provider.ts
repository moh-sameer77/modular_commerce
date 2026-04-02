import type {
  PaymentInitializationInput,
  PaymentInitializationResult,
  PaymentMethodSummary
} from '@/modules/payments/domain/entities/payment-method.entity';

export const PAYMENT_PROVIDERS = Symbol('PAYMENT_PROVIDERS');

export interface PaymentProvider {
  getSummary(): PaymentMethodSummary;
  initializePayment(input: PaymentInitializationInput): Promise<PaymentInitializationResult>;
  mapExternalStatus(externalStatus: string): string;
}
