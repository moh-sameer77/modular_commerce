import { CustomerLoginForm } from '@/components/customer-login-form';
import { getStoreConfiguration } from '@/lib/api';
import { resolveLocale } from '@/lib/resolve-locale';

export default async function CustomerLoginPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const resolvedLocale = resolveLocale(locale);
  const storeConfig = await getStoreConfiguration();

  return <CustomerLoginForm locale={resolvedLocale} otpEnabled={storeConfig.customerOtpEnabled} />;
}
