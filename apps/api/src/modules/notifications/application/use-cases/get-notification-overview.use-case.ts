import { Inject, Injectable } from '@nestjs/common';

import {
  NOTIFICATION_OVERVIEW_REPOSITORY,
  type NotificationOverviewRepository
} from '@/modules/notifications/domain/channels/notification-overview.repository';

@Injectable()
export class GetNotificationOverviewUseCase {
  constructor(
    @Inject(NOTIFICATION_OVERVIEW_REPOSITORY)
    private readonly notificationOverviewRepository: NotificationOverviewRepository
  ) {}

  execute() {
    return this.notificationOverviewRepository.getOverview();
  }
}
