import type { AppLocale } from '@modular-commerce/types';

export type CartLineItem = {
  cartItemId: string;
  categoryName: string | null;
  imageUrl: string | null;
  lineTotal: number;
  productId: string;
  productName: string;
  productSlug: string;
  quantity: number;
  sku: string;
  unitPrice: number;
};

export type CartTotals = {
  discount: number;
  shipping: number;
  subtotal: number;
  tax: number;
  taxRate: number;
  total: number;
};

export type CartSnapshot = {
  accountMode: 'guest-or-phone';
  cartId: string;
  currencyCode: string;
  itemCount: number;
  items: CartLineItem[];
  locale: AppLocale;
  market: string;
  paymentMethods: string[];
  summary: CartTotals;
};

export type CartMutationInput = {
  cartId?: string;
  locale: AppLocale;
};

export type AddCartItemInput = CartMutationInput & {
  productId: string;
  quantity: number;
};

export type UpdateCartItemInput = CartMutationInput & {
  itemId: string;
  quantity: number;
};

export type RemoveCartItemInput = CartMutationInput & {
  itemId: string;
};
