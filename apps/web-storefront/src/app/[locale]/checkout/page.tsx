import { CheckoutWorkspace } from '@/components/checkout-workspace';
import { getStoreConfiguration } from '@/lib/api';
import { resolveLocale } from '@/lib/resolve-locale';

export async function generateMetadata() {
  const storeConfig = await getStoreConfiguration();
  return {
    title: `Checkout | ${storeConfig.storeName}`,
    description: 'Complete your purchase securely.',
  };
}

export default async function CheckoutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const resolvedLocale = resolveLocale(locale);
  const storeConfig = await getStoreConfiguration();

  return (
    <div className="container-shell pb-24 pt-4">
      <CheckoutWorkspace locale={resolvedLocale} storeConfig={storeConfig} />
    </div>
  );
}
