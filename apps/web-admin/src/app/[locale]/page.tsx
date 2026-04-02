import { AdminDashboardView } from '@/components/admin-dashboard-view';
import { getCatalogSummary, getStoreConfiguration } from '@/lib/server-api';
import { resolveLocale } from '@/lib/resolve-locale';

export default async function AdminHomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const resolvedLocale = resolveLocale(locale);
  const [storeConfig, catalogSummary] = await Promise.all([getStoreConfiguration(), getCatalogSummary()]);

  return <AdminDashboardView catalogSummary={catalogSummary} locale={resolvedLocale} storeConfig={storeConfig} />;
}
