import { AdminOrdersView } from '@/components/admin-orders-view';
import { getOrders, getStoreConfiguration } from '@/lib/server-api';
import { resolveLocale } from '@/lib/resolve-locale';

export default async function AdminOrdersPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const resolvedLocale = resolveLocale(locale);
  const [storeConfig, orders] = await Promise.all([getStoreConfiguration(), getOrders()]);

  return <AdminOrdersView locale={resolvedLocale} orders={orders} storeConfig={storeConfig} />;
}
