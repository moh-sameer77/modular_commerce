export const appLocales = ['en', 'ar'] as const;

export type AppLocale = (typeof appLocales)[number];

export type Direction = 'ltr' | 'rtl';

export type LocaleLabel = {
  nativeName: string;
  label: string;
};

export type LocalizedValue<T> = Record<AppLocale, T>;

export type ClientContentMap = Record<string, LocalizedValue<string>>;

export type HeroMetric = {
  label: LocalizedValue<string>;
  value: string;
};

export type NavigationItem = {
  href: string;
  label: LocalizedValue<string>;
};

export type PaymentMethodCode = 'cod' | 'meps';

export type FormTarget = 'CHECKOUT' | 'REGISTRATION' | 'ADDRESS';

export type FormFieldType =
  | 'text'
  | 'textarea'
  | 'phone'
  | 'email'
  | 'number'
  | 'date'
  | 'dropdown'
  | 'checkbox'
  | 'radio'
  | 'toggle';

export type ThemePalette = {
  accent: string;
  accentSoft: string;
  canvas: string;
  foreground: string;
  muted: string;
  border: string;
};

export type StoreTheme = {
  name: string;
  radius: string;
  palette: ThemePalette;
  fontStacks: {
    body: string;
    display: string;
  };
};

export type StoreBranding = {
  logo: {
    alt: LocalizedValue<string>;
    imageUrl: string | null;
    mark: string;
  };
  wordmark: LocalizedValue<string>;
};

export type StoreConfig = {
  branding: StoreBranding;
  content: ClientContentMap;
  storeName: string;
  market: {
    countryCode: string;
    countryName: LocalizedValue<string>;
    currencyCode: string;
    taxRate: number;
  };
  locales: {
    defaultLocale: AppLocale;
    supported: AppLocale[];
  };
  paymentMethods: PaymentMethodCode[];
  theme: StoreTheme;
};

export type StoreFormField = {
  helpText: LocalizedValue<string>;
  id: string;
  key: string;
  label: LocalizedValue<string>;
  placeholder: LocalizedValue<string>;
  required: boolean;
  sortOrder: number;
  type: FormFieldType;
};

export type StoreFormDefinition = {
  fields: StoreFormField[];
  id: string;
  isActive: boolean;
  name: LocalizedValue<string>;
  target: FormTarget;
};
