import { Module } from '@nestjs/common';

import { CartModule } from '@/modules/cart/presentation/cart.module';
import { CheckoutService } from '@/modules/checkout/application/checkout.service';
import { CHECKOUT_CAPABILITIES_REPOSITORY } from '@/modules/checkout/domain/repositories/checkout-capabilities.repository';
import { PrismaCheckoutCapabilitiesRepository } from '@/modules/checkout/infrastructure/repositories/prisma-checkout-capabilities.repository';
import { PaymentsModule } from '@/modules/payments/presentation/payments.module';
import { CheckoutController } from '@/modules/checkout/presentation/checkout.controller';

@Module({
  controllers: [CheckoutController],
  imports: [CartModule, PaymentsModule],
  providers: [
    CheckoutService,
    {
      provide: CHECKOUT_CAPABILITIES_REPOSITORY,
      useClass: PrismaCheckoutCapabilitiesRepository
    }
  ]
})
export class CheckoutModule {}
