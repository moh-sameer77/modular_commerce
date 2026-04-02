import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

import type {
  AdminCatalogCategory,
  AdminCatalogProduct,
  AdminCurrentUser,
  CatalogSummaryResponse,
  CheckoutFieldConfiguration,
  EmailLogEntry,
  NotificationsOverview,
  OrderDetail,
  OrderSummary,
  SmsLogEntry,
  StoreFormDefinitionResponse,
  StoreConfigurationResponse
} from '@/lib/api';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:4000/api/v1';
const ADMIN_AUTH_COOKIE = 'mc_admin_token';

async function fetchPublicApi<T>(path: string): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    cache: 'no-store'
  });

  if (!response.ok) {
    throw new Error(`Request failed for ${path}: ${response.status}`);
  }

  return (await response.json()) as T;
}

async function fetchProtectedApi<T>(path: string): Promise<T> {
  const cookieStore = await cookies();
  const authCookie = cookieStore.get(ADMIN_AUTH_COOKIE)?.value;

  if (!authCookie) {
    redirect('/login');
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    cache: 'no-store',
    headers: {
      Cookie: `${ADMIN_AUTH_COOKIE}=${authCookie}`
    }
  });

  if (response.status === 401 || response.status === 403) {
    redirect('/login');
  }

  if (!response.ok) {
    throw new Error(`Request failed for ${path}: ${response.status}`);
  }

  return (await response.json()) as T;
}

export async function getCurrentAdminUser() {
  return fetchProtectedApi<AdminCurrentUser>('/auth/admin/me');
}

export async function getCatalogSummary() {
  return fetchProtectedApi<CatalogSummaryResponse>('/catalog/summary');
}

export async function getAdminCategories() {
  return fetchProtectedApi<AdminCatalogCategory[]>('/catalog/categories');
}

export async function getAdminProducts() {
  return fetchProtectedApi<AdminCatalogProduct[]>('/catalog/products');
}

export async function getOrders() {
  return fetchProtectedApi<OrderSummary[]>('/orders');
}

export async function getOrder(id: string) {
  return fetchProtectedApi<OrderDetail>(`/orders/${id}`);
}

export async function getCheckoutFields() {
  return fetchProtectedApi<CheckoutFieldConfiguration[]>('/store/config/checkout-fields');
}

export async function getStoreConfiguration() {
  return fetchProtectedApi<StoreConfigurationResponse>('/store/config');
}

export async function getPublicStoreConfiguration() {
  return fetchPublicApi<StoreConfigurationResponse>('/store/config');
}

export async function getStoreForms() {
  return fetchProtectedApi<StoreFormDefinitionResponse[]>('/store/config/forms');
}

export async function getNotificationsOverview() {
  return fetchProtectedApi<NotificationsOverview>('/notifications/overview');
}

export async function getEmailLogs() {
  return fetchProtectedApi<EmailLogEntry[]>('/notifications/email-logs');
}

export async function getSmsLogs() {
  return fetchProtectedApi<SmsLogEntry[]>('/notifications/sms-logs');
}
