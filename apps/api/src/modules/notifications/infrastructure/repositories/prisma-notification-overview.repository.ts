import { Inject, Injectable } from '@nestjs/common';

import { PrismaService } from '@/modules/common/infrastructure/prisma/prisma.service';
import type { NotificationOverviewRepository } from '@/modules/notifications/domain/channels/notification-overview.repository';
import type { ChannelOverview } from '@/modules/notifications/domain/entities/channel-overview.entity';

@Injectable()
export class PrismaNotificationOverviewRepository implements NotificationOverviewRepository {
  constructor(@Inject(PrismaService) private readonly prisma: PrismaService) {}

  async getOverview(): Promise<ChannelOverview> {
    const [emailRecentCount, smsRecentCount] = await Promise.all([
      this.prisma.emailLog.count({
        where: {
          createdAt: {
            gte: new Date(Date.now() - 1000 * 60 * 60 * 24)
          }
        }
      }),
      this.prisma.smsLog.count({
        where: {
          createdAt: {
            gte: new Date(Date.now() - 1000 * 60 * 60 * 24)
          }
        }
      })
    ]);

    return {
      email: {
        mode: 'smtp',
        queued: true,
        recentCount: emailRecentCount
      },
      sms: {
        mode: 'provider-adapter',
        queued: true,
        recentCount: smsRecentCount
      }
    };
  }
}
