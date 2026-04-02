import type { ReactNode } from 'react';

import { StorefrontShell } from '@/components/storefront-shell';
import { getOptionalCurrentCustomer } from '@/lib/server-api';
import { getStoreConfiguration } from '@/lib/api';
import { resolveLocale } from '@/lib/resolve-locale';

export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'ar' }];
}

export default async function LocaleLayout({
  children,
  params
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const resolvedLocale = resolveLocale(locale);
  const [currentCustomer, storeConfig] = await Promise.all([getOptionalCurrentCustomer(), getStoreConfiguration()]);

  return <StorefrontShell currentCustomer={currentCustomer} locale={resolvedLocale} storeConfig={storeConfig}>{children}</StorefrontShell>;
}
