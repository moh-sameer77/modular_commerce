import { Controller, Get, Inject, UseGuards } from '@nestjs/common';

import { RequirePermissions } from '@/modules/auth/domain/decorators/require-permissions.decorator';
import { AdminAuthGuard } from '@/modules/auth/presentation/guards/admin-auth.guard';
import { PermissionsGuard } from '@/modules/auth/presentation/guards/permissions.guard';
import { NotificationsService } from '@/modules/notifications/application/notifications.service';
import { GetNotificationOverviewUseCase } from '@/modules/notifications/application/use-cases/get-notification-overview.use-case';

@Controller('notifications')
export class NotificationsController {
  constructor(
    @Inject(GetNotificationOverviewUseCase)
    private readonly getNotificationOverviewUseCase: GetNotificationOverviewUseCase,
    @Inject(NotificationsService)
    private readonly notificationsService: NotificationsService
  ) {}

  @UseGuards(AdminAuthGuard, PermissionsGuard)
  @RequirePermissions('notifications.view')
  @Get('overview')
  getOverview() {
    return this.getNotificationOverviewUseCase.execute();
  }

  @UseGuards(AdminAuthGuard, PermissionsGuard)
  @RequirePermissions('notifications.view')
  @Get('email-logs')
  listEmailLogs() {
    return this.notificationsService.listEmailLogs();
  }

  @UseGuards(AdminAuthGuard, PermissionsGuard)
  @RequirePermissions('notifications.view')
  @Get('sms-logs')
  listSmsLogs() {
    return this.notificationsService.listSmsLogs();
  }
}
