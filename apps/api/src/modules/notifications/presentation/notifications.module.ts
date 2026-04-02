import { Global, Module } from '@nestjs/common';

import { NotificationsService } from '@/modules/notifications/application/notifications.service';
import { GetNotificationOverviewUseCase } from '@/modules/notifications/application/use-cases/get-notification-overview.use-case';
import { EMAIL_CHANNEL } from '@/modules/notifications/domain/channels/email-channel';
import { NOTIFICATION_OVERVIEW_REPOSITORY } from '@/modules/notifications/domain/channels/notification-overview.repository';
import { SMS_CHANNEL } from '@/modules/notifications/domain/channels/sms-channel';
import { MockSmsChannel } from '@/modules/notifications/infrastructure/channels/mock-sms.channel';
import { SmtpEmailChannel } from '@/modules/notifications/infrastructure/channels/smtp-email.channel';
import { PrismaNotificationOverviewRepository } from '@/modules/notifications/infrastructure/repositories/prisma-notification-overview.repository';
import { NotificationsController } from '@/modules/notifications/presentation/notifications.controller';

@Global()
@Module({
  controllers: [NotificationsController],
  exports: [NotificationsService],
  providers: [
    NotificationsService,
    GetNotificationOverviewUseCase,
    MockSmsChannel,
    SmtpEmailChannel,
    {
      provide: SMS_CHANNEL,
      useExisting: MockSmsChannel
    },
    {
      provide: EMAIL_CHANNEL,
      useExisting: SmtpEmailChannel
    },
    {
      provide: NOTIFICATION_OVERVIEW_REPOSITORY,
      useClass: PrismaNotificationOverviewRepository
    }
  ]
})
export class NotificationsModule {}
