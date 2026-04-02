import { Body, Controller, Get, Inject, Post, Req } from '@nestjs/common';
import type { Request } from 'express';

import { CheckoutService } from '@/modules/checkout/application/checkout.service';
import { SubmitCheckoutDto } from '@/modules/checkout/presentation/dto/submit-checkout.dto';
import { CustomerAuthService } from '@/modules/customers/application/customer-auth.service';
import { CUSTOMER_AUTH_COOKIE } from '@/modules/customers/domain/constants/customer-auth.constants';

@Controller('checkout')
export class CheckoutController {
  constructor(
    @Inject(CheckoutService)
    private readonly checkoutService: CheckoutService,
    @Inject(CustomerAuthService)
    private readonly customerAuthService: CustomerAuthService
  ) {}

  @Get('capabilities')
  getCapabilities() {
    return this.checkoutService.getCapabilities();
  }

  @Post('submit')
  async submit(@Body() dto: SubmitCheckoutDto, @Req() request: Request) {
    const token = request.cookies?.[CUSTOMER_AUTH_COOKIE] as string | undefined;
    let customerId: string | undefined;

    if (token) {
      try {
        const customer = await this.customerAuthService.verifyToken(token);
        customerId = customer.id;
      } catch {
        customerId = undefined;
      }
    }

    return this.checkoutService.submit(customerId ? { ...dto, customerId } : dto);
  }
}
