import { CatalogManagementPanel } from '@/components/catalog-management-panel';
import { getAdminCategories, getAdminProducts, getStoreConfiguration } from '@/lib/server-api';
import { resolveLocale } from '@/lib/resolve-locale';

export default async function AdminCatalogPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const resolvedLocale = resolveLocale(locale);
  const [storeConfig, categories, products] = await Promise.all([
    getStoreConfiguration(),
    getAdminCategories(),
    getAdminProducts()
  ]);

  return (
    <CatalogManagementPanel
      categories={categories}
      currencyCode={storeConfig.currencyCode}
      locale={resolvedLocale}
      products={products}
      storeConfig={storeConfig}
    />
  );
}
