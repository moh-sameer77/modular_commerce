import type {
  ClientContentMap,
  FormFieldType,
  FormTarget,
  LocalizedValue,
  StoreBranding,
  StoreFormDefinition,
  StoreTheme
} from '@modular-commerce/types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:4000/api/v1';

export type LocalizedText = LocalizedValue<string>;

export type LocalizedOptionalText = {
  ar: string | null;
  en: string | null;
};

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

export type CheckoutFieldConfiguration = {
  helpText: LocalizedText;
  id: string;
  key: string;
  label: LocalizedText;
  placeholder: LocalizedText;
  required: boolean;
  sortOrder: number;
  type: FormFieldType;
};

export type StoreFormDefinitionResponse = StoreFormDefinition;

export type CatalogSummaryResponse = {
  categories: Array<{
    id: string;
    label: string;
    productCount: number;
    slug: string;
  }>;
  market: string;
  productsReady: number;
  storeName: string;
  variantsReady: number;
};

export type AdminCatalogCategory = {
  description: LocalizedOptionalText;
  id: string;
  isActive: boolean;
  name: LocalizedText;
  productCount: number;
  slug: string;
  sortOrder: number;
};

export type AdminCatalogProduct = {
  basePrice: number;
  categories: Array<{
    id: string;
    name: LocalizedText;
  }>;
  categoryIds: string[];
  compareAtPrice: number | null;
  createdAt: string;
  description: LocalizedOptionalText;
  id: string;
  imageUrl: string | null;
  lowStockThreshold: number;
  name: LocalizedText;
  shortDescription: LocalizedOptionalText;
  sku: string;
  slug: string;
  status: 'ARCHIVED' | 'DRAFT' | 'PUBLISHED';
  stockQuantity: number;
  updatedAt: string;
  visibility: 'HIDDEN' | 'PUBLIC';
};

export type OrderSummary = {
  createdAt: string;
  customerLabel: string;
  id: string;
  itemCount: number;
  orderNumber: string;
  paymentMethod: string;
  paymentStatus: string;
  status: string;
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

export type NotificationsOverview = {
  email: {
    mode: 'smtp';
    queued: boolean;
    recentCount: number;
  };
  sms: {
    mode: 'provider-adapter';
    queued: boolean;
    recentCount: number;
  };
};

export type EmailLogEntry = {
  createdAt: string;
  id: string;
  payload: unknown;
  recipient: string;
  status: string;
  subject: string;
};

export type SmsLogEntry = {
  createdAt: string;
  id: string;
  message: string;
  payload: unknown;
  recipient: string;
  status: string;
};

export type AdminCurrentUser = {
  displayName: string;
  email: string;
  id: string;
  permissions: string[];
  roles: string[];
};

async function fetchApi<T>(path: string): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    cache: 'no-store'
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

export function getApiBaseUrl() {
  return API_BASE_URL;
}

export async function loginAdmin(payload: { email: string; password: string }) {
  return mutateApi<{ user: AdminCurrentUser }>('/auth/admin/login', {
    body: JSON.stringify(payload),
    method: 'POST'
  });
}

export async function logoutAdmin() {
  return mutateApi<{ success: boolean }>('/auth/admin/logout', {
    method: 'POST'
  });
}

export function getCatalogSummary() {
  return fetchApi<CatalogSummaryResponse>('/catalog/summary');
}

export function getStoreConfiguration() {
  return fetchApi<StoreConfigurationResponse>('/store/config');
}

export function getAdminCategories() {
  return fetchApi<AdminCatalogCategory[]>('/catalog/categories');
}

export function getAdminProducts() {
  return fetchApi<AdminCatalogProduct[]>('/catalog/products');
}

export function getOrders() {
  return fetchApi<OrderSummary[]>('/orders');
}

export function getOrder(id: string) {
  return fetchApi<OrderDetail>(`/orders/${id}`);
}

export function getCheckoutFields() {
  return fetchApi<CheckoutFieldConfiguration[]>('/store/config/checkout-fields');
}

export function getStoreForms() {
  return fetchApi<StoreFormDefinitionResponse[]>('/store/config/forms');
}

export function updateStoreConfiguration(payload: {
  branding?: StoreBranding;
  content?: ClientContentMap;
  customerOtpEnabled?: boolean;
  paymentMethods?: Array<'cod' | 'meps'>;
  shippingFee?: number;
  storeName?: string;
  taxRate?: number;
  theme?: StoreTheme;
  themeName?: string;
}) {
  return mutateApi<StoreConfigurationResponse>('/store/config', {
    body: JSON.stringify(payload),
    method: 'PATCH'
  });
}

export function updateCheckoutField(
  fieldId: string,
  payload: {
    helpTextAr?: string;
    helpTextEn?: string;
    key?: string;
    labelAr?: string;
    labelEn?: string;
    placeholderAr?: string;
    placeholderEn?: string;
    required?: boolean;
    sortOrder?: number;
    type?: FormFieldType;
  }
) {
  return mutateApi<CheckoutFieldConfiguration>(`/store/config/checkout-fields/${fieldId}`, {
    body: JSON.stringify(payload),
    method: 'PATCH'
  });
}

export function createStoreFormField(
  target: FormTarget,
  payload: {
    helpTextAr?: string;
    helpTextEn?: string;
    key: string;
    labelAr?: string;
    labelEn?: string;
    placeholderAr?: string;
    placeholderEn?: string;
    required?: boolean;
    sortOrder?: number;
    type: FormFieldType;
  }
) {
  return mutateApi<CheckoutFieldConfiguration>(`/store/config/forms/${target}/fields`, {
    body: JSON.stringify(payload),
    method: 'POST'
  });
}

export function updateStoreFormField(
  fieldId: string,
  payload: {
    helpTextAr?: string;
    helpTextEn?: string;
    key?: string;
    labelAr?: string;
    labelEn?: string;
    placeholderAr?: string;
    placeholderEn?: string;
    required?: boolean;
    sortOrder?: number;
    type?: FormFieldType;
  }
) {
  return mutateApi<CheckoutFieldConfiguration>(`/store/config/forms/fields/${fieldId}`, {
    body: JSON.stringify(payload),
    method: 'PATCH'
  });
}

export function deleteStoreFormField(fieldId: string) {
  return mutateApi<{ success: true }>(`/store/config/forms/fields/${fieldId}`, {
    method: 'DELETE'
  });
}
