import { Inject, Injectable } from '@nestjs/common';

import {
  CHECKOUT_CAPABILITIES_REPOSITORY,
  type CheckoutCapabilitiesRepository
} from '@/modules/checkout/domain/repositories/checkout-capabilities.repository';

@Injectable()
export class GetCheckoutCapabilitiesUseCase {
  constructor(
    @Inject(CHECKOUT_CAPABILITIES_REPOSITORY)
    private readonly checkoutCapabilitiesRepository: CheckoutCapabilitiesRepository
  ) {}

  execute() {
    return this.checkoutCapabilitiesRepository.getCapabilities();
  }
}
