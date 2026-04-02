import { LoginForm } from '@/components/login-form';
import { getPublicStoreConfiguration } from '@/lib/server-api';

export default async function LoginPage() {
  const storeConfig = await getPublicStoreConfiguration();

  return <LoginForm storeConfig={storeConfig} />;
}
