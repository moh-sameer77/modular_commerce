import { CanActivate, ExecutionContext, Inject, Injectable } from '@nestjs/common';
import type { Request } from 'express';

import { AuthService } from '@/modules/auth/application/auth.service';
import { ADMIN_AUTH_COOKIE } from '@/modules/auth/domain/constants/admin-auth.constants';

type AuthenticatedRequest = Request & {
  adminUser?: Awaited<ReturnType<AuthService['verifyToken']>>;
};

@Injectable()
export class AdminAuthGuard implements CanActivate {
  constructor(@Inject(AuthService) private readonly authService: AuthService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();
    const token = request.cookies?.[ADMIN_AUTH_COOKIE] as string | undefined;

    if (!token) {
      return false;
    }

    request.adminUser = await this.authService.verifyToken(token);
    return true;
  }
}
