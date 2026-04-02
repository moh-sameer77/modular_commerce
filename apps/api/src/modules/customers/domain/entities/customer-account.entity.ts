export type CustomerAccount = {
  fullName: string;
  id: string;
  phoneNumber: string;
};

export type CustomerAddressSummary = {
  addressLine: string;
  city: string;
  fullName: string;
  id: string;
  label: string | null;
  landmark: string | null;
  phoneNumber: string;
};

export type CustomerOrderSummary = {
  createdAt: string;
  orderNumber: string;
  paymentMethod: string;
  status: string;
  total: number;
};
