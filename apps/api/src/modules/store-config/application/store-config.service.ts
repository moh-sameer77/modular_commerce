import { Inject, Injectable } from '@nestjs/common';

import type {
  CreateStoreFormFieldInput,
  UpdateCheckoutFieldInput,
  UpdateStoreConfigurationInput
} from '@/modules/store-config/domain/entities/store-configuration.entity';
import type { FormTarget } from '@modular-commerce/types';
import {
  STORE_CONFIGURATION_REPOSITORY,
  type StoreConfigurationRepository
} from '@/modules/store-config/domain/repositories/store-configuration.repository';

@Injectable()
export class StoreConfigService {
  constructor(
    @Inject(STORE_CONFIGURATION_REPOSITORY)
    private readonly storeConfigurationRepository: StoreConfigurationRepository
  ) {}

  getCurrent() {
    return this.storeConfigurationRepository.getCurrent();
  }

  listForms() {
    return this.storeConfigurationRepository.listForms();
  }

  listCheckoutFields() {
    return this.storeConfigurationRepository.listCheckoutFields();
  }

  createFormField(target: FormTarget, input: CreateStoreFormFieldInput) {
    return this.storeConfigurationRepository.createFormField(target, input);
  }

  updateCheckoutField(fieldId: string, input: UpdateCheckoutFieldInput) {
    return this.storeConfigurationRepository.updateCheckoutField(fieldId, input);
  }

  deleteFormField(fieldId: string) {
    return this.storeConfigurationRepository.deleteFormField(fieldId);
  }

  updateCurrent(input: UpdateStoreConfigurationInput) {
    return this.storeConfigurationRepository.updateCurrent(input);
  }
}
