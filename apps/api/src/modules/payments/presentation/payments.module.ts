import { Module } from '@nestjs/common';

import { PaymentFlowService } from '@/modules/payments/application/payment-flow.service';
import { ListAvailablePaymentMethodsUseCase } from '@/modules/payments/application/use-cases/list-available-payment-methods.use-case';
import { PAYMENT_PROVIDERS } from '@/modules/payments/domain/providers/payment-provider';
import { CodPaymentProvider } from '@/modules/payments/infrastructure/providers/cod-payment.provider';
import { MepsPaymentProvider } from '@/modules/payments/infrastructure/providers/meps-payment.provider';
import { PaymentsController } from '@/modules/payments/presentation/payments.controller';

@Module({
  controllers: [PaymentsController],
  exports: [PaymentFlowService],
  providers: [
    PaymentFlowService,
    ListAvailablePaymentMethodsUseCase,
    CodPaymentProvider,
    MepsPaymentProvider,
    {
      inject: [CodPaymentProvider, MepsPaymentProvider],
      provide: PAYMENT_PROVIDERS,
      useFactory: (codPaymentProvider: CodPaymentProvider, mepsPaymentProvider: MepsPaymentProvider) => [
        codPaymentProvider,
        mepsPaymentProvider
      ]
    }
  ]
})
export class PaymentsModule {}
