import type { ReactNode } from 'react';

import { AdminShell } from '@/components/admin-shell';
import { getCurrentAdminUser, getStoreConfiguration } from '@/lib/server-api';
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
  const [currentUser, storeConfig] = await Promise.all([getCurrentAdminUser(), getStoreConfiguration()]);

  return <AdminShell currentUser={currentUser} locale={resolvedLocale} storeConfig={storeConfig}>{children}</AdminShell>;
}
