export type OrderSummary = {
  createdAt: string;
  customerLabel: string;
  id: string;
  itemCount: number;
  orderNumber: string;
  paymentMethod: string;
  paymentStatus: string;
  status: string;
  total: number;
};

export type OrderDetail = {
  createdAt: string;
  currencyCode: string;
  customerEmail: string | null;
  customerName: string;
  customerPhone: string;
  id: string;
  items: Array<{
    id: string;
    lineTotal: number;
    productName: string;
    quantity: number;
    sku: string;
    unitPrice: number;
    variantName: string | null;
  }>;
  notes: string | null;
  orderNumber: string;
  payment: {
    amount: number | null;
    method: string;
    provider: string | null;
    providerReference: string | null;
    status: string;
  };
  paymentStatus: string;
  shipping: number;
  shippingAddress: unknown;
  status: string;
  subtotal: number;
  tax: number;
  total: number;
  updatedAt: string;
};
