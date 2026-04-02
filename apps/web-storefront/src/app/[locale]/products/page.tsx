import { StorefrontProductsView } from '@/components/storefront-products-view';
import { getStoreConfiguration, getStorefrontProducts } from '@/lib/api';
import { resolveLocale } from '@/lib/resolve-locale';

export async function generateMetadata() {
  const storeConfig = await getStoreConfiguration();
  return {
    title: `Our Products | ${storeConfig.storeName}`,
    description: 'Browse our curated collection of premium products.',
  };
}

export default async function ProductsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const resolvedLocale = resolveLocale(locale);
  const [storeConfig, products] = await Promise.all([
    getStoreConfiguration(),
    getStorefrontProducts(resolvedLocale)
  ]);

  return <StorefrontProductsView locale={resolvedLocale} products={products} storeConfig={storeConfig} />;
}
