import type { ChannelOverview } from '@/modules/notifications/domain/entities/channel-overview.entity';

export const NOTIFICATION_OVERVIEW_REPOSITORY = Symbol('NOTIFICATION_OVERVIEW_REPOSITORY');

export interface NotificationOverviewRepository {
  getOverview(): Promise<ChannelOverview>;
}
