import { Global, Module } from '@nestjs/common';

import { AuthService } from '@/modules/auth/application/auth.service';
import { ADMIN_USER_REPOSITORY } from '@/modules/auth/domain/repositories/admin-user.repository';
import { PrismaAdminUserRepository } from '@/modules/auth/infrastructure/repositories/prisma-admin-user.repository';
import { AuthController } from '@/modules/auth/presentation/auth.controller';
import { AdminAuthGuard } from '@/modules/auth/presentation/guards/admin-auth.guard';
import { PermissionsGuard } from '@/modules/auth/presentation/guards/permissions.guard';

@Global()
@Module({
  controllers: [AuthController],
  exports: [AuthService, AdminAuthGuard, PermissionsGuard, ADMIN_USER_REPOSITORY],
  providers: [
    AuthService,
    AdminAuthGuard,
    PermissionsGuard,
    {
      provide: ADMIN_USER_REPOSITORY,
      useClass: PrismaAdminUserRepository
    }
  ]
})
export class AuthModule {}
