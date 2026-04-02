import { ProductDetailView } from '@/components/product-detail-view';
import { getStoreConfiguration, getStorefrontProduct } from '@/lib/api';
import { resolveLocale } from '@/lib/resolve-locale';

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const resolvedLocale = resolveLocale(locale);
  const [storeConfig, product] = await Promise.all([
    getStoreConfiguration(),
    getStorefrontProduct(resolvedLocale, slug)
  ]);
  
  return {
    title: `${product.name} | ${storeConfig.storeName}`,
    description: product.shortDescription,
  };
}

export default async function ProductDetailPage({
  params
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const resolvedLocale = resolveLocale(locale);
  const [storeConfig, product] = await Promise.all([
    getStoreConfiguration(),
    getStorefrontProduct(resolvedLocale, slug)
  ]);

  return <ProductDetailView locale={resolvedLocale} product={product} storeConfig={storeConfig} />;
}
