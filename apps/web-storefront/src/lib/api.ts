import type { ClientContentMap, LocalizedValue, StoreBranding, StoreTheme } from '@modular-commerce/types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:4000/api/v1';

export type LocalizedText = LocalizedValue<string>;

export type StoreConfigurationResponse = {
  branding: StoreBranding;
  content: ClientContentMap;
  countryCode: string;
  countryName: LocalizedText;
  currencyCode: string;
  customerOtpEnabled: boolean;
  defaultLocale: 'ar' | 'en';
  enabledModules: string[];
  market: string;
  paymentMethods: string[];
  shippingFee: number;
  storeId: string;
  storeName: string;
  storeSlug: string;
  supportedLocales: Array<'ar' | 'en'>;
  taxRate: number;
  theme: StoreTheme;
  themeName: string;
};

export type StorefrontCategoryCard = {
  id: string;
  name: string;
  productCount: number;
  slug: string;
  summary: string | null;
};

export type StorefrontProductCard = {
  categoryName: string | null;
  compareAtPrice: number | null;
  id: string;
  imageUrl: string | null;
  name: string;
  price: number;
  shortDescription: string | null;
  sku: string;
  slug: string;
};

export type StorefrontCatalogSnapshot = {
  categories: StorefrontCategoryCard[];
  currencyCode: string;
  featuredProducts: StorefrontProductCard[];
  locale: 'ar' | 'en';
  storeName: string;
};

export type StorefrontProductDetail = StorefrontProductCard & {
  categories: StorefrontCategoryCard[];
  description: string | null;
  locale: 'ar' | 'en';
};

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

export type CartSnapshot = {
  accountMode: 'guest-or-phone';
  cartId: string;
  currencyCode: string;
  itemCount: number;
  items: CartLineItem[];
  locale: 'ar' | 'en';
  market: string;
  paymentMethods: string[];
  summary: {
    discount: number;
    shipping: number;
    subtotal: number;
    tax: number;
    taxRate: number;
    total: number;
  };
};

export type CheckoutCapabilities = {
  customerMode: 'guest-or-phone';
  fields: Array<{
    key: string;
    label: LocalizedText;
    required: boolean;
    type: string;
  }>;
  paymentMethods: string[];
  shippingFee: number;
  shippingModel: 'flat-rate';
  taxRate: number;
};

export type CheckoutSubmissionPayload = {
  addressLine: string;
  cartId: string;
  city: string;
  fullName: string;
  locale: 'ar' | 'en';
  notes?: string;
  paymentMethod: 'cod' | 'meps';
  phone: string;
};

export type CheckoutSubmissionResult = {
  orderId: string;
  orderNumber: string;
  paymentMethod: 'cod' | 'meps';
  paymentStatus: string;
  redirectUrl: string | null;
  status: string;
  successUrl: string;
  total: number;
};

export type OrderDetail = {
  createdAt: string;
  currencyCode: string;
  customerEmail: string | null;
  customerName: string;
  customerPhone: string;
  id: string;
  items: Array<{
    id: string;
    lineTotal: number;
    productName: string;
    quantity: number;
    sku: string;
    unitPrice: number;
    variantName: string | null;
  }>;
  notes: string | null;
  orderNumber: string;
  payment: {
    amount: number | null;
    method: string;
    provider: string | null;
    providerReference: string | null;
    status: string;
  };
  paymentStatus: string;
  shipping: number;
  shippingAddress: Record<string, unknown>;
  status: string;
  subtotal: number;
  tax: number;
  total: number;
  updatedAt: string;
};

export type CustomerAccount = {
  fullName: string;
  id: string;
  phoneNumber: string;
};

export type CustomerAddressSummary = {
  addressLine: string;
  city: string;
  fullName: string;
  id: string;
  label: string | null;
  landmark: string | null;
  phoneNumber: string;
};

export type CustomerOrderSummary = {
  createdAt: string;
  orderNumber: string;
  paymentMethod: string;
  status: string;
  total: number;
};

async function fetchApi<T>(path: string): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    cache: 'no-store',
    credentials: 'include'
  });

  if (!response.ok) {
    throw new Error(`Request failed for ${path}: ${response.status}`);
  }

  return (await response.json()) as T;
}

async function mutateApi<T>(path: string, init: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json'
    },
    ...init
  });

  if (!response.ok) {
    throw new Error(`Request failed for ${path}: ${response.status}`);
  }

  return (await response.json()) as T;
}

export function getStoreConfiguration() {
  return fetchApi<StoreConfigurationResponse>('/store/config');
}

export function getStorefrontCatalog(locale: 'ar' | 'en') {
  return fetchApi<StorefrontCatalogSnapshot>(`/catalog/storefront?locale=${locale}`);
}

export function getStorefrontProducts(locale: 'ar' | 'en') {
  return fetchApi<StorefrontProductCard[]>(`/catalog/storefront/products?locale=${locale}`);
}

export function getStorefrontProduct(locale: 'ar' | 'en', slug: string) {
  return fetchApi<StorefrontProductDetail>(`/catalog/storefront/products/${slug}?locale=${locale}`);
}

export function getCart(locale: 'ar' | 'en', cartId?: string) {
  const searchParams = new URLSearchParams({ locale });
  if (cartId) {
    searchParams.set('cartId', cartId);
  }

  return fetchApi<CartSnapshot>(`/cart?${searchParams.toString()}`);
}

export function addCartItem(payload: { cartId?: string; locale: 'ar' | 'en'; productId: string; quantity: number }) {
  return mutateApi<CartSnapshot>('/cart/items', {
    body: JSON.stringify(payload),
    method: 'POST'
  });
}

export function updateCartItem(itemId: string, payload: { cartId?: string; locale: 'ar' | 'en'; quantity: number }) {
  return mutateApi<CartSnapshot>(`/cart/items/${itemId}`, {
    body: JSON.stringify(payload),
    method: 'PATCH'
  });
}

export function removeCartItem(itemId: string, payload: { cartId?: string; locale: 'ar' | 'en' }) {
  const searchParams = new URLSearchParams({ locale: payload.locale });
  if (payload.cartId) {
    searchParams.set('cartId', payload.cartId);
  }

  return mutateApi<CartSnapshot>(`/cart/items/${itemId}?${searchParams.toString()}`, {
    method: 'DELETE'
  });
}

export function getCheckoutCapabilities() {
  return fetchApi<CheckoutCapabilities>('/checkout/capabilities');
}

export function submitCheckout(payload: CheckoutSubmissionPayload) {
  return mutateApi<CheckoutSubmissionResult>('/checkout/submit', {
    body: JSON.stringify(payload),
    method: 'POST'
  });
}

export function getOrderByNumber(orderNumber: string) {
  return fetchApi<OrderDetail>(`/orders/lookup/${encodeURIComponent(orderNumber)}`);
}

export function registerCustomer(payload: { fullName: string; password: string; phoneNumber: string }) {
  return mutateApi<{ user: CustomerAccount }>('/customers/auth/register', {
    body: JSON.stringify(payload),
    method: 'POST'
  });
}

export function loginCustomer(payload: { password: string; phoneNumber: string }) {
  return mutateApi<{ user: CustomerAccount }>('/customers/auth/login', {
    body: JSON.stringify(payload),
    method: 'POST'
  });
}

export function requestCustomerLoginOtp(payload: { phoneNumber: string }) {
  return mutateApi<{ expiresInSeconds: number; otpEnabled: true }>('/customers/auth/otp/request', {
    body: JSON.stringify(payload),
    method: 'POST'
  });
}

export function verifyCustomerLoginOtp(payload: { code: string; phoneNumber: string }) {
  return mutateApi<{ user: CustomerAccount }>('/customers/auth/otp/verify', {
    body: JSON.stringify(payload),
    method: 'POST'
  });
}

export function logoutCustomer() {
  return mutateApi<{ success: boolean }>('/customers/auth/logout', {
    method: 'POST'
  });
}

export function getCurrentCustomer() {
  return fetchApi<CustomerAccount>('/customers/auth/me');
}

export function getCustomerAddresses() {
  return fetchApi<CustomerAddressSummary[]>('/customers/addresses');
}

export function createCustomerAddress(payload: {
  addressLine: string;
  city: string;
  fullName: string;
  label?: string;
  landmark?: string;
  phoneNumber: string;
}) {
  return mutateApi<CustomerAddressSummary>('/customers/addresses', {
    body: JSON.stringify(payload),
    method: 'POST'
  });
}

export function getCustomerOrders() {
  return fetchApi<CustomerOrderSummary[]>('/customers/orders');
}
