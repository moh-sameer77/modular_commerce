import type {
  CreateStoreFormFieldInput,
  CheckoutFieldConfiguration,
  StoreFormDefinitionConfiguration,
  StoreConfiguration,
  UpdateCheckoutFieldInput,
  UpdateStoreConfigurationInput
} from '@/modules/store-config/domain/entities/store-configuration.entity';
import type { FormTarget } from '@modular-commerce/types';

export const STORE_CONFIGURATION_REPOSITORY = Symbol('STORE_CONFIGURATION_REPOSITORY');

export interface StoreConfigurationRepository {
  createFormField(target: FormTarget, input: CreateStoreFormFieldInput): Promise<CheckoutFieldConfiguration>;
  deleteFormField(fieldId: string): Promise<void>;
  getCurrent(): Promise<StoreConfiguration>;
  listForms(): Promise<StoreFormDefinitionConfiguration[]>;
  listCheckoutFields(): Promise<CheckoutFieldConfiguration[]>;
  updateCheckoutField(fieldId: string, input: UpdateCheckoutFieldInput): Promise<CheckoutFieldConfiguration>;
  updateCurrent(input: UpdateStoreConfigurationInput): Promise<StoreConfiguration>;
}
