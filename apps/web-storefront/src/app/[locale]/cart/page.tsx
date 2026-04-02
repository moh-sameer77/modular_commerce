import { CartWorkspace } from '@/components/cart-workspace';
import { getStoreConfiguration } from '@/lib/api';
import { resolveLocale } from '@/lib/resolve-locale';

export async function generateMetadata() {
  const storeConfig = await getStoreConfiguration();
  return {
    title: `Cart | ${storeConfig.storeName}`,
    description: 'Review and manage the items in your shopping cart.',
  };
}

export default async function CartPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const resolvedLocale = resolveLocale(locale);
  const storeConfig = await getStoreConfiguration();

  return (
    <div className="container-shell pb-24 pt-4">
      <CartWorkspace locale={resolvedLocale} storeConfig={storeConfig} />
    </div>
  );
}
