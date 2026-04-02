import { CustomerRegisterForm } from '@/components/customer-register-form';
import { resolveLocale } from '@/lib/resolve-locale';

export default async function CustomerRegisterPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const resolvedLocale = resolveLocale(locale);

  return <CustomerRegisterForm locale={resolvedLocale} />;
}
