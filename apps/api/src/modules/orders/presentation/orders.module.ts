import { Module } from '@nestjs/common';

import { OrdersService } from '@/modules/orders/application/orders.service';
import { OrdersController } from '@/modules/orders/presentation/orders.controller';

@Module({
  controllers: [OrdersController],
  providers: [OrdersService]
})
export class OrdersModule {}
