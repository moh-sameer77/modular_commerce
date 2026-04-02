import type { AppLocale } from '@modular-commerce/types';

import { arMessages } from './messages/ar';
import { enMessages } from './messages/en';

export const messages = {
  ar: arMessages,
  en: enMessages
} as const;

export function getMessages(locale: AppLocale) {
  return messages[locale];
}

export type AppMessages = (typeof messages)[AppLocale];
