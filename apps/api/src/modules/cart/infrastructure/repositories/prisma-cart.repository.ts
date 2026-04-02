import { Inject, Injectable, NotFoundException } from '@nestjs/common';

import type { AppLocale } from '@modular-commerce/types';

import { DEFAULT_STORE_SLUG } from '@/modules/common/domain/constants/default-store.constants';
import { PrismaService } from '@/modules/common/infrastructure/prisma/prisma.service';
import type {
  AddCartItemInput,
  CartLineItem,
  CartMutationInput,
  CartSnapshot,
  RemoveCartItemInput,
  UpdateCartItemInput
} from '@/modules/cart/domain/entities/cart-snapshot.entity';
import type { CartRepository } from '@/modules/cart/domain/repositories/cart.repository';

@Injectable()
export class PrismaCartRepository implements CartRepository {
  constructor(@Inject(PrismaService) private readonly prisma: PrismaService) {}

  async addItem(input: AddCartItemInput): Promise<CartSnapshot> {
    const [store, cart] = await Promise.all([
      this.getStoreOrThrow(),
      this.getOrCreateCart(input)
    ]);

    const product = await this.prisma.product.findFirst({
      include: {
        variants: {
          include: {
            inventory: true
          },
          orderBy: {
            createdAt: 'asc'
          },
          take: 1
        }
      },
      where: {
        deletedAt: null,
        id: input.productId,
        status: 'PUBLISHED',
        storeId: store.id,
        visibility: 'PUBLIC'
      }
    });

    if (!product) {
      throw new NotFoundException(`Product '${input.productId}' was not found.`);
    }

    const variant = product.variants[0];
    if (!variant) {
      throw new NotFoundException(`No purchasable variant found for product '${input.productId}'.`);
    }

    const existing = await this.prisma.cartItem.findFirst({
      where: {
        cartId: cart.id,
        productVariantId: variant.id
      }
    });

    if (existing) {
      await this.prisma.cartItem.update({
        data: {
          quantity: existing.quantity + input.quantity,
          unitPrice: variant.price
        },
        where: {
          id: existing.id
        }
      });
    } else {
      await this.prisma.cartItem.create({
        data: {
          cartId: cart.id,
          productVariantId: variant.id,
          quantity: input.quantity,
          unitPrice: variant.price
        }
      });
    }

    return this.getCart({ cartId: cart.id, locale: input.locale });
  }

  async clear(cartId: string): Promise<void> {
    await this.prisma.cartItem.deleteMany({
      where: {
        cartId
      }
    });
  }

  async getCart(input: CartMutationInput): Promise<CartSnapshot> {
    const cart = await this.getOrCreateCart(input);

    return this.buildSnapshot(cart.id, input.locale);
  }

  async removeItem(input: RemoveCartItemInput): Promise<CartSnapshot> {
    const cart = await this.getOrCreateCart(input);

    await this.prisma.cartItem.deleteMany({
      where: {
        cartId: cart.id,
        id: input.itemId
      }
    });

    return this.buildSnapshot(cart.id, input.locale);
  }

  async updateItem(input: UpdateCartItemInput): Promise<CartSnapshot> {
    const cart = await this.getOrCreateCart(input);

    if (input.quantity <= 0) {
      await this.prisma.cartItem.deleteMany({
        where: {
          cartId: cart.id,
          id: input.itemId
        }
      });
    } else {
      await this.prisma.cartItem.updateMany({
        data: {
          quantity: input.quantity
        },
        where: {
          cartId: cart.id,
          id: input.itemId
        }
      });
    }

    return this.buildSnapshot(cart.id, input.locale);
  }

  private async buildSnapshot(cartId: string, locale: AppLocale): Promise<CartSnapshot> {
    const cart = await this.prisma.cart.findUnique({
      include: {
        items: {
          include: {
            productVariant: {
              include: {
                product: {
                  include: {
                    categories: {
                      include: {
                        translations: true
                      }
                    },
                    images: {
                      orderBy: {
                        sortOrder: 'asc'
                      },
                      take: 1
                    },
                    translations: true
                  }
                }
              }
            }
          },
          orderBy: {
            createdAt: 'asc'
          }
        },
        store: {
          include: {
            storeConfig: true
          }
        }
      },
      where: {
        id: cartId
      }
    });

    if (!cart) {
      throw new NotFoundException(`Cart '${cartId}' was not found.`);
    }

    const paymentConfig = this.toJsonObject(cart.store.storeConfig?.paymentConfig ?? null);
    const checkoutConfig = this.toJsonObject(cart.store.storeConfig?.checkoutConfig ?? null);
    const shippingConfig = this.toJsonObject(cart.store.storeConfig?.shippingConfig ?? null);
    const paymentMethods = Array.isArray(paymentConfig.availableMethods)
      ? paymentConfig.availableMethods.filter((entry): entry is string => typeof entry === 'string')
      : ['cod', 'meps'];
    const shippingFee = typeof shippingConfig.fee === 'number' ? shippingConfig.fee : 2;
    const taxRate = typeof checkoutConfig.taxRate === 'number' ? checkoutConfig.taxRate : 0.16;

    const items = cart.items.map((item) => this.mapItem(item, locale));
    const subtotal = items.reduce((sum, item) => sum + item.lineTotal, 0);
    const shipping = items.length > 0 ? shippingFee : 0;
    const tax = Number(((subtotal + shipping) * taxRate).toFixed(2));
    const total = Number((subtotal + shipping + tax).toFixed(2));

    return {
      accountMode: 'guest-or-phone',
      cartId: cart.id,
      currencyCode: cart.currency,
      itemCount: items.reduce((sum, item) => sum + item.quantity, 0),
      items,
      locale,
      market: cart.store.countryCode,
      paymentMethods,
      summary: {
        discount: 0,
        shipping,
        subtotal: Number(subtotal.toFixed(2)),
        tax,
        taxRate,
        total
      }
    };
  }

  private async getOrCreateCart(input: CartMutationInput) {
    if (input.cartId) {
      const existing = await this.prisma.cart.findUnique({
        where: {
          id: input.cartId
        }
      });

      if (existing) {
        return existing;
      }
    }

    const store = await this.getStoreOrThrow();

    return this.prisma.cart.create({
      data: {
        currency: store.currencyCode,
        storeId: store.id
      }
    });
  }

  private async getStoreOrThrow() {
    const store = await this.prisma.store.findUnique({
      include: {
        storeConfig: true
      },
      where: {
        slug: DEFAULT_STORE_SLUG
      }
    });

    if (!store) {
      throw new NotFoundException('Default store was not found. Run the database seed first.');
    }

    return store;
  }

  private mapItem(
    item: Awaited<ReturnType<PrismaCartRepository['buildSnapshot']>>['items'][number] extends never
      ? never
      : {
          id: string;
          quantity: number;
          unitPrice: { toNumber?: () => number } | number;
          productVariant: {
            sku: string;
            product: {
              id: string;
              slug: string;
              categories: Array<{ translations: Array<{ locale: string; name: string }> }>;
              images: Array<{ url: string }>;
              translations: Array<{ locale: string; name: string }>;
            };
          };
        },
    locale: AppLocale
  ): CartLineItem {
    const unitPrice = typeof item.unitPrice === 'number' ? item.unitPrice : item.unitPrice.toNumber?.() ?? 0;
    const product = item.productVariant.product;
    const localizedName =
      product.translations.find((translation) => translation.locale === locale)?.name ??
      product.translations.find((translation) => translation.locale === 'en')?.name ??
      product.slug;
    const categoryName =
      product.categories[0]?.translations.find((translation) => translation.locale === locale)?.name ??
      product.categories[0]?.translations.find((translation) => translation.locale === 'en')?.name ??
      null;

    return {
      cartItemId: item.id,
      categoryName,
      imageUrl: product.images[0]?.url ?? null,
      lineTotal: Number((unitPrice * item.quantity).toFixed(2)),
      productId: product.id,
      productName: localizedName,
      productSlug: product.slug,
      quantity: item.quantity,
      sku: item.productVariant.sku,
      unitPrice: Number(unitPrice.toFixed(2))
    };
  }

  private toJsonObject(value: unknown): Record<string, unknown> {
    return value && typeof value === 'object' && !Array.isArray(value) ? (value as Record<string, unknown>) : {};
  }
}
