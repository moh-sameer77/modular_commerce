import { Inject, Injectable } from '@nestjs/common';

import type {
  AddCartItemInput,
  CartMutationInput,
  RemoveCartItemInput,
  UpdateCartItemInput
} from '@/modules/cart/domain/entities/cart-snapshot.entity';
import { CART_REPOSITORY, type CartRepository } from '@/modules/cart/domain/repositories/cart.repository';

@Injectable()
export class CartService {
  constructor(
    @Inject(CART_REPOSITORY)
    private readonly cartRepository: CartRepository
  ) {}

  addItem(input: AddCartItemInput) {
    return this.cartRepository.addItem(input);
  }

  getCart(input: CartMutationInput) {
    return this.cartRepository.getCart(input);
  }

  removeItem(input: RemoveCartItemInput) {
    return this.cartRepository.removeItem(input);
  }

  updateItem(input: UpdateCartItemInput) {
    return this.cartRepository.updateItem(input);
  }
}
