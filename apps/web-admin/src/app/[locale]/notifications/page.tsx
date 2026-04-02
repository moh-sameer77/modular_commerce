import { NotificationsLogsView } from '@/components/notifications-logs-view';
import { getEmailLogs, getNotificationsOverview, getSmsLogs, getStoreConfiguration } from '@/lib/server-api';
import { resolveLocale } from '@/lib/resolve-locale';

export default async function AdminNotificationsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const resolvedLocale = resolveLocale(locale);
  const [storeConfig, overview, smsLogs, emailLogs] = await Promise.all([getStoreConfiguration(), getNotificationsOverview(), getSmsLogs(), getEmailLogs()]);

  return <NotificationsLogsView emailLogs={emailLogs} locale={resolvedLocale} overview={overview} smsLogs={smsLogs} storeConfig={storeConfig} />;
}
