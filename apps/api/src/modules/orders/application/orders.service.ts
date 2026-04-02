import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { OrderStatus } from '@prisma/client';

import { PrismaService } from '@/modules/common/infrastructure/prisma/prisma.service';

@Injectable()
export class OrdersService {
  constructor(@Inject(PrismaService) private readonly prisma: PrismaService) {}

  async getById(id: string) {
    const order = await this.findOrder({ id });

    if (!order) {
      throw new NotFoundException(`Order '${id}' was not found.`);
    }

    return this.mapOrderDetail(order);
  }

  async getByNumber(orderNumber: string) {
    const order = await this.findOrder({ orderNumber });

    if (!order) {
      throw new NotFoundException(`Order '${orderNumber}' was not found.`);
    }

    return this.mapOrderDetail(order);
  }

  async list() {
    const orders = await this.prisma.order.findMany({
      include: {
        items: true,
        payment: true
      },
      orderBy: {
        createdAt: 'desc'
      }
    });

    return orders.map((order) => ({
      createdAt: order.createdAt.toISOString(),
      customerLabel: `${order.customerNameSnapshot} / ${order.customerPhoneSnapshot}`,
      id: order.id,
      itemCount: order.items.length,
      orderNumber: order.orderNumber,
      paymentMethod: order.paymentMethod.toLowerCase(),
      paymentStatus: order.paymentStatus.toLowerCase(),
      status: order.status.toLowerCase(),
      total: Number(order.totalAmount)
    }));
  }

  async updateStatus(id: string, status: OrderStatus) {
    const order = await this.prisma.order.update({
      data: {
        status
      },
      include: {
        items: true,
        payment: true
      },
      where: {
        id
      }
    });

    return this.mapOrderDetail(order);
  }

  private findOrder(where: { id?: string; orderNumber?: string }) {
    return this.prisma.order.findFirst({
      include: {
        items: true,
        payment: true
      },
      where
    });
  }

  private mapOrderDetail(order: {
    createdAt: Date;
    currency: string;
    customerEmailSnapshot: string | null;
    customerNameSnapshot: string;
    customerPhoneSnapshot: string;
    id: string;
    items: Array<{
      id: string;
      lineTotal: { toNumber?: () => number } | number;
      productNameSnapshot: string;
      quantity: number;
      skuSnapshot: string;
      unitPrice: { toNumber?: () => number } | number;
      variantNameSnapshot: string | null;
    }>;
    notes: string | null;
    orderNumber: string;
    payment: {
      amount: { toNumber?: () => number } | number;
      method: string;
      provider: string | null;
      providerReference: string | null;
      status: string;
    } | null;
    paymentStatus: string;
    shippingAddressSnapshot: unknown;
    shippingAmount: { toNumber?: () => number } | number;
    status: string;
    subtotal: { toNumber?: () => number } | number;
    taxAmount: { toNumber?: () => number } | number;
    totalAmount: { toNumber?: () => number } | number;
    updatedAt: Date;
  }) {
    const toNumber = (value: { toNumber?: () => number } | number) =>
      typeof value === 'number' ? value : value.toNumber?.() ?? 0;

    return {
      createdAt: order.createdAt.toISOString(),
      currencyCode: order.currency,
      customerEmail: order.customerEmailSnapshot,
      customerName: order.customerNameSnapshot,
      customerPhone: order.customerPhoneSnapshot,
      id: order.id,
      items: order.items.map((item) => ({
        id: item.id,
        lineTotal: toNumber(item.lineTotal),
        productName: item.productNameSnapshot,
        quantity: item.quantity,
        sku: item.skuSnapshot,
        unitPrice: toNumber(item.unitPrice),
        variantName: item.variantNameSnapshot
      })),
      notes: order.notes,
      orderNumber: order.orderNumber,
      payment: {
        amount: order.payment ? toNumber(order.payment.amount) : null,
        method: order.payment?.method.toLowerCase() ?? order.paymentStatus.toLowerCase(),
        provider: order.payment?.provider ?? null,
        providerReference: order.payment?.providerReference ?? null,
        status: order.payment?.status.toLowerCase() ?? order.paymentStatus.toLowerCase()
      },
      paymentStatus: order.paymentStatus.toLowerCase(),
      shipping: toNumber(order.shippingAmount),
      shippingAddress: order.shippingAddressSnapshot,
      status: order.status.toLowerCase(),
      subtotal: toNumber(order.subtotal),
      tax: toNumber(order.taxAmount),
      total: toNumber(order.totalAmount),
      updatedAt: order.updatedAt.toISOString()
    };
  }
}
