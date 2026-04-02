'use client';

import type { AppLocale } from '@modular-commerce/types';

import { Button as MuiButton, ButtonGroup } from '@mui/material';

type LocaleSwitcherProps = {
  currentLocale: AppLocale;
  labels: Record<AppLocale, { label: string; nativeName: string }>;
  pathForLocale: (locale: AppLocale) => string;
};

export function LocaleSwitcher({ currentLocale, labels, pathForLocale }: LocaleSwitcherProps) {
  return (
    <ButtonGroup
      sx={{
        bgcolor: 'rgba(255,255,255,0.78)',
        border: '1px solid',
        borderColor: 'divider',
        borderRadius: 99,
        overflow: 'hidden'
      }}
      variant="text"
    >
      {(['en', 'ar'] as const).map((locale) => {
        const active = currentLocale === locale;

        return (
          <MuiButton
            component="a"
            href={pathForLocale(locale)}
            hrefLang={locale}
            key={locale}
            lang={locale}
            sx={{
              bgcolor: active ? 'primary.main' : 'transparent',
              color: active ? 'primary.contrastText' : 'text.secondary',
              minWidth: 74
            }}
          >
            {labels[locale].nativeName}
          </MuiButton>
        );
      })}
    </ButtonGroup>
  );
}
