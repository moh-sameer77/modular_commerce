import type {
  AppLocale,
  ClientContentMap,
  FormFieldType,
  FormTarget,
  LocalizedValue,
  StoreBranding,
  StoreTheme
} from '@modular-commerce/types';

export type StoreConfiguration = {
  branding: StoreBranding;
  content: ClientContentMap;
  countryCode: string;
  countryName: LocalizedValue<string>;
  currencyCode: string;
  defaultLocale: AppLocale;
  enabledModules: string[];
  market: string;
  paymentMethods: string[];
  customerOtpEnabled: boolean;
  storeId: string;
  storeName: string;
  storeSlug: string;
  supportedLocales: AppLocale[];
  theme: StoreTheme;
  shippingFee: number;
  taxRate: number;
  themeName: string;
};

export type CheckoutFieldConfiguration = {
  helpText: LocalizedValue<string>;
  id: string;
  key: string;
  label: LocalizedValue<string>;
  placeholder: LocalizedValue<string>;
  required: boolean;
  sortOrder: number;
  type: FormFieldType;
};

export type StoreFormDefinitionConfiguration = {
  fields: CheckoutFieldConfiguration[];
  id: string;
  isActive: boolean;
  name: LocalizedValue<string>;
  target: FormTarget;
};

export type UpdateCheckoutFieldInput = {
  helpText?: Partial<LocalizedValue<string>>;
  key?: string;
  label?: Partial<LocalizedValue<string>>;
  placeholder?: Partial<LocalizedValue<string>>;
  required?: boolean;
  sortOrder?: number;
  type?: FormFieldType;
};

export type CreateStoreFormFieldInput = {
  helpText?: Partial<LocalizedValue<string>>;
  key: string;
  label?: Partial<LocalizedValue<string>>;
  placeholder?: Partial<LocalizedValue<string>>;
  required?: boolean;
  sortOrder?: number;
  type: FormFieldType;
};

export type UpdateStoreConfigurationInput = {
  branding?: Record<string, unknown>;
  content?: Record<string, unknown>;
  customerOtpEnabled?: boolean;
  paymentMethods?: string[];
  shippingFee?: number;
  storeName?: string;
  taxRate?: number;
  theme?: Record<string, unknown>;
  themeName?: string;
};
