import { CanActivate, ExecutionContext, Inject, Injectable } from '@nestjs/common';
import type { Request } from 'express';

import { CustomerAuthService } from '@/modules/customers/application/customer-auth.service';
import { CUSTOMER_AUTH_COOKIE } from '@/modules/customers/domain/constants/customer-auth.constants';

type AuthenticatedCustomerRequest = Request & {
  customerUser?: Awaited<ReturnType<CustomerAuthService['verifyToken']>>;
};

@Injectable()
export class CustomerAuthGuard implements CanActivate {
  constructor(@Inject(CustomerAuthService) private readonly customerAuthService: CustomerAuthService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<AuthenticatedCustomerRequest>();
    const token = request.cookies?.[CUSTOMER_AUTH_COOKIE] as string | undefined;

    if (!token) {
      return false;
    }

    request.customerUser = await this.customerAuthService.verifyToken(token);
    return true;
  }
}
