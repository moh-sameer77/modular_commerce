import { getClientText } from '@modular-commerce/config';

import { StorefrontHomeView } from '@/components/storefront-home-view';
import { getStoreConfiguration, getStorefrontCatalog } from '@/lib/api';
import { resolveLocale } from '@/lib/resolve-locale';

export async function generateMetadata() {
  const storeConfig = await getStoreConfiguration();
  return {
    title: storeConfig.storeName,
    description: `${storeConfig.storeName} - ${getClientText(storeConfig.content, 'store.meta.description', storeConfig.defaultLocale)}`,
  };
}

export default async function StorefrontPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const resolvedLocale = resolveLocale(locale);
  const [storeConfig, snapshot] = await Promise.all([
    getStoreConfiguration(),
    getStorefrontCatalog(resolvedLocale)
  ]);

  return <StorefrontHomeView locale={resolvedLocale} snapshot={snapshot} storeConfig={storeConfig} />;
}
