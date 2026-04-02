import { Controller, Get, Inject, Query, Res } from '@nestjs/common';
import type { Response } from 'express';
import { IsIn, IsOptional, IsString } from 'class-validator';

import { PaymentFlowService } from '@/modules/payments/application/payment-flow.service';
import { ListAvailablePaymentMethodsUseCase } from '@/modules/payments/application/use-cases/list-available-payment-methods.use-case';

class MepsReturnQueryDto {
  @IsOptional()
  @IsString()
  cancel?: string;

  @IsString()
  orderNumber!: string;

  @IsOptional()
  @IsString()
  redirect?: string;

  @IsIn(['cancelled', 'failed', 'paid', 'pending'])
  status!: 'cancelled' | 'failed' | 'paid' | 'pending';
}

@Controller('payments')
export class PaymentsController {
  constructor(
    @Inject(ListAvailablePaymentMethodsUseCase)
    private readonly listAvailablePaymentMethodsUseCase: ListAvailablePaymentMethodsUseCase,
    @Inject(PaymentFlowService)
    private readonly paymentFlowService: PaymentFlowService
  ) {}

  @Get('methods')
  getMethods() {
    return this.listAvailablePaymentMethodsUseCase.execute();
  }

  @Get('meps/return')
  async handleMepsReturn(@Query() query: MepsReturnQueryDto, @Res() response: Response) {
    await this.paymentFlowService.handleMepsReturn(query.orderNumber, query.status);

    const target = query.status === 'paid' ? query.redirect : query.cancel ?? query.redirect;
    response.redirect(target ?? 'http://localhost:3000/en/checkout');
  }
}
