export type PaymentInitializationInput = {
  amount: number;
  callbackUrl: string;
  cancelUrl: string;
  currencyCode: string;
  locale: string;
  orderId: string;
  orderNumber: string;
  successUrl: string;
};

export type PaymentInitializationResult = {
  mode: 'offline' | 'redirect';
  providerCode: string;
  providerReference?: string;
  redirectUrl?: string;
};

export type PaymentMethodSummary = {
  code: string;
  label: string;
  mode: 'offline' | 'redirect';
  supportsWebhooks: boolean;
};
