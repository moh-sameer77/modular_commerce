import { Inject, Injectable } from '@nestjs/common';

import { PaymentFlowService } from '@/modules/payments/application/payment-flow.service';

@Injectable()
export class ListAvailablePaymentMethodsUseCase {
  constructor(
    @Inject(PaymentFlowService)
    private readonly paymentFlowService: PaymentFlowService
  ) {}

  async execute() {
    const methods = this.paymentFlowService.listMethods();

    return {
      methods,
      previewInitialization: await Promise.all(
        methods.map((method) =>
          this.paymentFlowService.initialize(method.code as 'cod' | 'meps', {
            amount: 27.84,
            callbackUrl: 'http://localhost:4000/api/v1/payments/meps/return',
            cancelUrl: 'http://localhost:3000/en/checkout',
            currencyCode: 'JOD',
            locale: 'en',
            orderId: 'preview-order',
            orderNumber: 'ORD-1042',
            successUrl: 'http://localhost:3000/en/checkout/success?orderNumber=ORD-1042'
          })
        )
      )
    };
  }
}
