import {
  Body,
  Controller,
  Delete,
  Get,
  Inject,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query
} from '@nestjs/common';

import { CartService } from '@/modules/cart/application/cart.service';
import { AddCartItemDto } from '@/modules/cart/presentation/dto/add-cart-item.dto';
import { CartLocaleQueryDto } from '@/modules/cart/presentation/dto/cart-locale-query.dto';
import { UpdateCartItemDto } from '@/modules/cart/presentation/dto/update-cart-item.dto';

@Controller('cart')
export class CartController {
  constructor(
    @Inject(CartService)
    private readonly cartService: CartService
  ) {}

  @Get()
  getCart(@Query() query: CartLocaleQueryDto) {
    const input = {
      locale: query.locale ?? 'en'
    } as const;

    return this.cartService.getCart(query.cartId ? { ...input, cartId: query.cartId } : input);
  }

  @Post('items')
  addItem(@Body() dto: AddCartItemDto) {
    const input = {
      locale: dto.locale ?? 'en',
      productId: dto.productId,
      quantity: dto.quantity
    } as const;

    return this.cartService.addItem(dto.cartId ? { ...input, cartId: dto.cartId } : input);
  }

  @Patch('items/:itemId')
  updateItem(@Param('itemId', ParseUUIDPipe) itemId: string, @Body() dto: UpdateCartItemDto) {
    const input = {
      itemId,
      locale: dto.locale ?? 'en',
      quantity: dto.quantity
    } as const;

    return this.cartService.updateItem(dto.cartId ? { ...input, cartId: dto.cartId } : input);
  }

  @Delete('items/:itemId')
  removeItem(
    @Param('itemId', ParseUUIDPipe) itemId: string,
    @Query() query: CartLocaleQueryDto
  ) {
    const input = {
      itemId,
      locale: query.locale ?? 'en'
    } as const;

    return this.cartService.removeItem(query.cartId ? { ...input, cartId: query.cartId } : input);
  }
}
