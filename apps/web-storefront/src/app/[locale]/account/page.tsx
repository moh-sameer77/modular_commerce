import { CustomerAccountDashboard } from '@/components/customer-account-dashboard';
import { getStoreConfiguration } from '@/lib/api';
import {
  getRequiredCurrentCustomer,
  getRequiredCustomerAddresses,
  getRequiredCustomerOrders
} from '@/lib/server-api';
import { resolveLocale } from '@/lib/resolve-locale';

export default async function CustomerAccountPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const resolvedLocale = resolveLocale(locale);
  const [storeConfig, customer, addresses, orders] = await Promise.all([
    getStoreConfiguration(),
    getRequiredCurrentCustomer(resolvedLocale),
    getRequiredCustomerAddresses(resolvedLocale),
    getRequiredCustomerOrders(resolvedLocale)
  ]);

  return (
    <div className="container-shell pt-4">
      <CustomerAccountDashboard addresses={addresses} customer={customer} locale={resolvedLocale} orders={orders} storeConfig={storeConfig} />
    </div>
  );
}
