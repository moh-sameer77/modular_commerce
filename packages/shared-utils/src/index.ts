import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

import type { AppLocale } from '@modular-commerce/types';

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

export function getIntlLocale(locale: AppLocale): string {
  return locale === 'ar' ? 'ar-JO' : 'en-JO';
}

export function formatCurrency(amount: number, locale: AppLocale, currency = 'JOD'): string {
  return new Intl.NumberFormat(getIntlLocale(locale), {
    currency,
    maximumFractionDigits: 2,
    minimumFractionDigits: 2,
    style: 'currency'
  }).format(amount);
}

export function formatPercent(value: number, locale: AppLocale): string {
  return new Intl.NumberFormat(getIntlLocale(locale), {
    maximumFractionDigits: 0,
    style: 'percent'
  }).format(value);
}

export function normalizePhoneNumber(phoneNumber: string): string {
  const cleaned = phoneNumber.replace(/[^\d+]/g, '');
  if (cleaned.startsWith('+')) {
    return cleaned;
  }
  if (cleaned.startsWith('962')) {
    return `+${cleaned}`;
  }
  if (cleaned.startsWith('0')) {
    return `+962${cleaned.slice(1)}`;
  }
  return `+962${cleaned}`;
}
