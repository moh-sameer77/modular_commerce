import { notFound } from 'next/navigation';

import { appLocales, type AppLocale } from '@modular-commerce/types';

export function resolveLocale(locale: string): AppLocale {
  if ((appLocales as readonly string[]).includes(locale)) {
    return locale as AppLocale;
  }

  notFound();
}
