import { Module } from '@nestjs/common';

import { CartService } from '@/modules/cart/application/cart.service';
import { CART_REPOSITORY } from '@/modules/cart/domain/repositories/cart.repository';
import { PrismaCartRepository } from '@/modules/cart/infrastructure/repositories/prisma-cart.repository';
import { CartController } from '@/modules/cart/presentation/cart.controller';

@Module({
  controllers: [CartController],
  exports: [CART_REPOSITORY],
  providers: [
    CartService,
    {
      provide: CART_REPOSITORY,
      useClass: PrismaCartRepository
    }
  ]
})
export class CartModule {}
