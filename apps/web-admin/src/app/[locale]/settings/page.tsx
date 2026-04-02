import { SettingsWorkspace } from '@/components/settings-workspace';
import { getStoreConfiguration, getStoreForms } from '@/lib/server-api';
import { resolveLocale } from '@/lib/resolve-locale';

export default async function AdminSettingsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const resolvedLocale = resolveLocale(locale);
  const [storeConfig, forms] = await Promise.all([getStoreConfiguration(), getStoreForms()]);

  return <SettingsWorkspace forms={forms} locale={resolvedLocale} storeConfig={storeConfig} />;
}
