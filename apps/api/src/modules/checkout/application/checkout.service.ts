import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { PaymentMethodCode, PaymentStatus } from '@prisma/client';

import { normalizePhoneNumber } from '@modular-commerce/shared-utils';

import { CHECKOUT_CAPABILITIES_REPOSITORY, type CheckoutCapabilitiesRepository } from '@/modules/checkout/domain/repositories/checkout-capabilities.repository';
import type { SubmitCheckoutInput } from '@/modules/checkout/domain/entities/checkout-capabilities.entity';
import { DEFAULT_STORE_SLUG } from '@/modules/common/domain/constants/default-store.constants';
import { PrismaService } from '@/modules/common/infrastructure/prisma/prisma.service';
import { CART_REPOSITORY, type CartRepository } from '@/modules/cart/domain/repositories/cart.repository';
import { NotificationsService } from '@/modules/notifications/application/notifications.service';
import { PaymentFlowService } from '@/modules/payments/application/payment-flow.service';

@Injectable()
export class CheckoutService {
  constructor(
    @Inject(CHECKOUT_CAPABILITIES_REPOSITORY)
    private readonly checkoutCapabilitiesRepository: CheckoutCapabilitiesRepository,
    @Inject(CART_REPOSITORY)
    private readonly cartRepository: CartRepository,
    @Inject(PaymentFlowService)
    private readonly paymentFlowService: PaymentFlowService,
    @Inject(NotificationsService)
    private readonly notificationsService: NotificationsService,
    @Inject(PrismaService)
    private readonly prisma: PrismaService
  ) {}

  getCapabilities() {
    return this.checkoutCapabilitiesRepository.getCapabilities();
  }

  async submit(input: SubmitCheckoutInput) {
    const cartSnapshot = await this.cartRepository.getCart({
      cartId: input.cartId,
      locale: input.locale
    });

    if (cartSnapshot.items.length === 0) {
      throw new NotFoundException('Cart is empty. Add at least one item before checkout.');
    }

    const store = await this.prisma.store.findUnique({
      include: {
        storeConfig: true
      },
      where: {
        slug: DEFAULT_STORE_SLUG
      }
    });

    if (!store) {
      throw new NotFoundException('Default store was not found. Run the seed first.');
    }

    const paymentConfig =
      store.storeConfig && typeof store.storeConfig.paymentConfig === 'object' && !Array.isArray(store.storeConfig.paymentConfig)
        ? (store.storeConfig.paymentConfig as Record<string, unknown>)
        : {};
    const allowedPaymentMethods = Array.isArray(paymentConfig.availableMethods)
      ? paymentConfig.availableMethods.filter((entry): entry is string => typeof entry === 'string')
      : ['cod', 'meps'];

    if (!allowedPaymentMethods.includes(input.paymentMethod)) {
      throw new NotFoundException(`Payment method '${input.paymentMethod}' is not enabled for the current store.`);
    }

    const cart = await this.prisma.cart.findUnique({
      include: {
        items: {
          include: {
            productVariant: {
              include: {
                product: {
                  include: {
                    translations: true
                  }
                }
              }
            }
          }
        }
      },
      where: {
        id: cartSnapshot.cartId
      }
    });

    if (!cart || cart.items.length === 0) {
      throw new NotFoundException('Cart was not found.');
    }

    const phoneNumber = normalizePhoneNumber(input.phone);
    const orderNumber = this.generateOrderNumber();
    const storefrontBaseUrl = process.env.STOREFRONT_URL ?? 'http://localhost:3000';
    const apiBaseUrl = process.env.API_PUBLIC_URL ?? 'http://localhost:4000/api/v1';
    const successUrl = `${storefrontBaseUrl}/${input.locale}/checkout/success?orderNumber=${orderNumber}`;
    const cancelUrl = `${storefrontBaseUrl}/${input.locale}/checkout?cartId=${cart.id}`;
    const callbackUrl = `${apiBaseUrl}/payments/meps/return`;

    const customer = input.customerId
      ? await this.prisma.customer.findFirst({
          where: {
            deletedAt: null,
            id: input.customerId,
            storeId: store.id,
            type: 'REGISTERED'
          }
        })
      : await this.prisma.customer.upsert({
          create: {
            phoneNumber,
            storeId: store.id,
            type: 'GUEST'
          },
          update: {},
          where: {
            id: (
              await this.prisma.customer.findFirst({
                where: {
                  phoneNumber,
                  storeId: store.id
                }
              })
            )?.id ?? '00000000-0000-0000-0000-000000000000'
          }
        }).catch(async () =>
          this.prisma.customer.create({
            data: {
              phoneNumber,
              storeId: store.id,
              type: 'GUEST'
            }
          })
        );

    if (!customer) {
      throw new NotFoundException('Registered customer session could not be resolved.');
    }

    const order = await this.prisma.order.create({
      data: {
        currency: cartSnapshot.currencyCode,
        customerId: customer.id,
        customerNameSnapshot: input.fullName,
        customerPhoneSnapshot: phoneNumber,
        discountAmount: 0,
        notes: input.notes ?? null,
        orderNumber,
        paymentMethod: input.paymentMethod === 'meps' ? PaymentMethodCode.MEPS : PaymentMethodCode.COD,
        paymentStatus: input.paymentMethod === 'meps' ? PaymentStatus.INITIATED : PaymentStatus.PENDING,
        shippingAddressSnapshot: {
          addressLine: input.addressLine,
          city: input.city,
          fullName: input.fullName,
          notes: input.notes ?? null,
          phone: phoneNumber
        },
        shippingAmount: cartSnapshot.summary.shipping,
        status: input.paymentMethod === 'meps' ? 'PENDING' : 'CONFIRMED',
        storeId: store.id,
        subtotal: cartSnapshot.summary.subtotal,
        taxAmount: cartSnapshot.summary.tax,
        totalAmount: cartSnapshot.summary.total,
        items: {
          create: cart.items.map((item) => {
            const productName =
              item.productVariant.product.translations.find((translation) => translation.locale === input.locale)?.name ??
              item.productVariant.product.translations.find((translation) => translation.locale === 'en')?.name ??
              item.productVariant.product.slug;

            return {
              lineTotal: Number(item.unitPrice) * item.quantity,
              productNameSnapshot: productName,
              productVariantId: item.productVariantId,
              quantity: item.quantity,
              skuSnapshot: item.productVariant.sku,
              unitPrice: item.unitPrice,
              variantNameSnapshot: item.productVariant.title
            };
          })
        },
        payment: {
          create: {
            amount: cartSnapshot.summary.total,
            method: input.paymentMethod === 'meps' ? PaymentMethodCode.MEPS : PaymentMethodCode.COD,
            provider: input.paymentMethod,
            providerReference: null,
            rawPayload: {
              initiatedAt: new Date().toISOString()
            },
            status: input.paymentMethod === 'meps' ? PaymentStatus.INITIATED : PaymentStatus.PENDING
          }
        }
      },
      include: {
        payment: true
      }
    });

    const initialization = await this.paymentFlowService.initialize(input.paymentMethod, {
      amount: cartSnapshot.summary.total,
      callbackUrl,
      cancelUrl,
      currencyCode: cartSnapshot.currencyCode,
      locale: input.locale,
      orderId: order.id,
      orderNumber,
      successUrl
    });

    await this.prisma.payment.update({
      data: {
        providerReference: initialization.providerReference ?? orderNumber,
        rawPayload: initialization,
        status: input.paymentMethod === 'meps' ? PaymentStatus.INITIATED : PaymentStatus.PENDING
      },
      where: {
        orderId: order.id
      }
    });

    await this.notificationsService.sendOrderCreatedNotifications({
      customerName: input.fullName,
      customerPhoneNumber: phoneNumber,
      orderNumber,
      totalAmount: cartSnapshot.summary.total
    });

    await this.cartRepository.clear(cart.id);

    return {
      orderId: order.id,
      orderNumber,
      paymentMethod: input.paymentMethod,
      paymentStatus: input.paymentMethod === 'meps' ? 'initiated' : 'pending',
      redirectUrl: initialization.redirectUrl ?? successUrl,
      status: input.paymentMethod === 'meps' ? 'pending' : 'confirmed',
      successUrl,
      total: cartSnapshot.summary.total
    };
  }

  private generateOrderNumber(): string {
    const timestamp = Date.now().toString().slice(-8);
    const randomPart = Math.floor(Math.random() * 900 + 100).toString();
    return `NC-${timestamp}${randomPart}`;
  }
}
