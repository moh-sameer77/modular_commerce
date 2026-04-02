import { z } from 'zod';

import { appLocales, type AppLocale, type Direction, type StoreConfig } from '@modular-commerce/types';

export * from './client-config';

import { defaultClientContent, defaultStoreBranding } from './client-config';

export const localeLabels: Record<AppLocale, { label: string; nativeName: string }> = {
  ar: {
    label: 'Arabic',
    nativeName: 'العربية'
  },
  en: {
    label: 'English',
    nativeName: 'English'
  }
};

export function getDirection(locale: AppLocale): Direction {
  return locale === 'ar' ? 'rtl' : 'ltr';
}

export const defaultStoreConfig: StoreConfig = {
  branding: defaultStoreBranding,
  content: defaultClientContent,
  storeName: 'Noor Commerce',
  market: {
    countryCode: 'JO',
    countryName: {
      ar: 'الأردن',
      en: 'Jordan'
    },
    currencyCode: 'JOD',
    taxRate: 0.16
  },
  locales: {
    defaultLocale: 'en',
    supported: [...appLocales]
  },
  paymentMethods: ['cod', 'meps'],
  theme: {
    name: 'Amber Dusk',
    radius: '1.5rem',
    palette: {
      accent: '#d97706',
      accentSoft: '#fff1d6',
      canvas: '#fffaf3',
      foreground: '#1f1a14',
      muted: '#706458',
      border: '#e9dcc7'
    },
    fontStacks: {
      body: 'Inter, "IBM Plex Sans Arabic", system-ui, sans-serif',
      display: 'Fraunces, "IBM Plex Sans Arabic", system-ui, sans-serif'
    }
  }
};

export const sampleCategoryCards = [
  {
    id: 'skincare',
    label: {
      ar: 'العناية اليومية',
      en: 'Daily care'
    },
    summary: {
      ar: 'تركيبات لطيفة للاستخدام اليومي مع جودة عرض راقية.',
      en: 'Daily essentials with a calm premium look and clean composition.'
    }
  },
  {
    id: 'gift-boxes',
    label: {
      ar: 'صناديق الهدايا',
      en: 'Gift boxes'
    },
    summary: {
      ar: 'تجارب جاهزة للإهداء مع تغليف أنيق وإمكانية تخصيص عالية.',
      en: 'Curated gifting experiences with premium presentation and flexible merchandising.'
    }
  },
  {
    id: 'home-living',
    label: {
      ar: 'المنزل والمعيشة',
      en: 'Home and living'
    },
    summary: {
      ar: 'منتجات موسمية مهيأة للعرض البصري والبيع المتكرر.',
      en: 'Seasonal lifestyle pieces built for strong visual merchandising.'
    }
  }
] as const;

export const sampleHeroMetrics = [
  {
    label: {
      ar: 'تجارب قابلة للتخصيص',
      en: 'Configurable experiences'
    },
    value: '24'
  },
  {
    label: {
      ar: 'قنوات دفع جاهزة',
      en: 'Ready payment rails'
    },
    value: '02'
  },
  {
    label: {
      ar: 'لغات مدعومة',
      en: 'Supported languages'
    },
    value: '02'
  }
] as const;

export const sampleCheckoutFields = [
  {
    id: 'phone',
    inputMode: 'tel',
    key: 'phone',
    required: true,
    type: 'text'
  },
  {
    id: 'fullName',
    inputMode: 'text',
    key: 'fullName',
    required: true,
    type: 'text'
  },
  {
    id: 'city',
    inputMode: 'text',
    key: 'city',
    required: true,
    type: 'text'
  },
  {
    id: 'addressLine',
    inputMode: 'text',
    key: 'addressLine',
    required: true,
    type: 'text'
  },
  {
    id: 'notes',
    inputMode: 'text',
    key: 'notes',
    required: false,
    type: 'textarea'
  }
] as const;

export const apiEnvSchema = z.object({
  DATABASE_URL: z.string().min(1),
  MEPS_BASE_URL: z.string().url().or(z.string().startsWith('https://sandbox.')),
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  REDIS_URL: z.string().min(1),
  STORE_CURRENCY: z.string().length(3),
  STORE_DEFAULT_LOCALE: z.enum(appLocales),
  STORE_TAX_RATE: z.coerce.number().min(0).max(1)
});

export type ApiEnv = z.infer<typeof apiEnvSchema>;
