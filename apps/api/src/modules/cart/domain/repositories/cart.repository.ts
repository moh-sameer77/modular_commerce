import type {
  AddCartItemInput,
  CartMutationInput,
  CartSnapshot,
  RemoveCartItemInput,
  UpdateCartItemInput
} from '@/modules/cart/domain/entities/cart-snapshot.entity';

export const CART_REPOSITORY = Symbol('CART_REPOSITORY');

export interface CartRepository {
  addItem(input: AddCartItemInput): Promise<CartSnapshot>;
  clear(cartId: string): Promise<void>;
  getCart(input: CartMutationInput): Promise<CartSnapshot>;
  removeItem(input: RemoveCartItemInput): Promise<CartSnapshot>;
  updateItem(input: UpdateCartItemInput): Promise<CartSnapshot>;
}
