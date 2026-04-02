import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { AuthModule } from '@/modules/auth/presentation/auth.module';
import { CartModule } from '@/modules/cart/presentation/cart.module';
import { CheckoutModule } from '@/modules/checkout/presentation/checkout.module';
import { CommonModule } from '@/modules/common/presentation/common.module';
import { PrismaModule } from '@/modules/common/infrastructure/prisma/prisma.module';
import { CatalogModule } from '@/modules/catalog/presentation/catalog.module';
import { NotificationsModule } from '@/modules/notifications/presentation/notifications.module';
import { OrdersModule } from '@/modules/orders/presentation/orders.module';
import { PaymentsModule } from '@/modules/payments/presentation/payments.module';
import { StoreConfigModule } from '@/modules/store-config/presentation/store-config.module';
import { CustomersModule } from '@/modules/customers/presentation/customers.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: ['../../.env', '.env'],
      isGlobal: true
    }),
    PrismaModule,
    CommonModule,
    AuthModule,
    CustomersModule,
    StoreConfigModule,
    CatalogModule,
    CartModule,
    CheckoutModule,
    OrdersModule,
    PaymentsModule,
    NotificationsModule
  ]
})
export class AppModule {}
