import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

import type {
  CustomerAccount,
  CustomerAddressSummary,
  CustomerOrderSummary
} from '@/lib/api';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:4000/api/v1';
const CUSTOMER_AUTH_COOKIE = 'mc_customer_token';

async function fetchCustomerApi<T>(path: string, requireAuth: boolean, locale?: 'ar' | 'en'): Promise<T | null> {
  const cookieStore = await cookies();
  const authCookie = cookieStore.get(CUSTOMER_AUTH_COOKIE)?.value;

  if (!authCookie) {
    if (requireAuth && locale) {
      redirect(`/${locale}/account/login`);
    }
    return null;
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    cache: 'no-store',
    headers: {
      Cookie: `${CUSTOMER_AUTH_COOKIE}=${authCookie}`
    }
  });

  if (response.status === 401 || response.status === 403) {
    if (requireAuth && locale) {
      redirect(`/${locale}/account/login`);
    }
    return null;
  }

  if (!response.ok) {
    throw new Error(`Request failed for ${path}: ${response.status}`);
  }

  return (await response.json()) as T;
}

export async function getOptionalCurrentCustomer() {
  return fetchCustomerApi<CustomerAccount>('/customers/auth/me', false);
}

export async function getRequiredCurrentCustomer(locale: 'ar' | 'en') {
  const customer = await fetchCustomerApi<CustomerAccount>('/customers/auth/me', true, locale);
  if (!customer) {
    redirect(`/${locale}/account/login`);
  }

  return customer;
}

export async function getRequiredCustomerAddresses(locale: 'ar' | 'en') {
  const addresses = await fetchCustomerApi<CustomerAddressSummary[]>('/customers/addresses', true, locale);
  if (!addresses) {
    redirect(`/${locale}/account/login`);
  }

  return addresses;
}

export async function getRequiredCustomerOrders(locale: 'ar' | 'en') {
  const orders = await fetchCustomerApi<CustomerOrderSummary[]>('/customers/orders', true, locale);
  if (!orders) {
    redirect(`/${locale}/account/login`);
  }

  return orders;
}
