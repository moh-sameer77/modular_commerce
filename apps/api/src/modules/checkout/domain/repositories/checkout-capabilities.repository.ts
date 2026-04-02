import type { CheckoutCapabilities } from '@/modules/checkout/domain/entities/checkout-capabilities.entity';

export const CHECKOUT_CAPABILITIES_REPOSITORY = Symbol('CHECKOUT_CAPABILITIES_REPOSITORY');

export interface CheckoutCapabilitiesRepository {
  getCapabilities(): Promise<CheckoutCapabilities>;
}
