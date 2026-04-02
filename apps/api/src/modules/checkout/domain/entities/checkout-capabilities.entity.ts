import type { AppLocale } from '@modular-commerce/types';

export type CheckoutFieldDefinition = {
  key: string;
  label: {
    ar: string;
    en: string;
  };
  required: boolean;
  type: string;
};

export type CheckoutCapabilities = {
  customerMode: 'guest-or-phone';
  fields: CheckoutFieldDefinition[];
  paymentMethods: string[];
  shippingFee: number;
  shippingModel: 'flat-rate';
  taxRate: number;
};

export type SubmitCheckoutInput = {
  addressLine: string;
  cartId: string;
  city: string;
  customerId?: string;
  fullName: string;
  locale: AppLocale;
  notes?: string;
  paymentMethod: 'cod' | 'meps';
  phone: string;
};

export type SubmitCheckoutResult = {
  orderId: string;
  orderNumber: string;
  paymentMethod: 'cod' | 'meps';
  paymentStatus: string;
  redirectUrl: string | null;
  status: string;
  successUrl: string;
  total: number;
};
