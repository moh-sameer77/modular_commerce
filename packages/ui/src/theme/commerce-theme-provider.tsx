'use client';

import type { ReactNode } from 'react';
import { useMemo } from 'react';

import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter';
import { CssBaseline, ThemeProvider } from '@mui/material';

import type { AppLocale, StoreTheme } from '@modular-commerce/types';

import { createCommerceTheme, type CommerceThemeMode } from './commerce-theme';

type CommerceThemeProviderProps = {
  children: ReactNode;
  locale: AppLocale;
  mode: CommerceThemeMode;
  themeConfig?: StoreTheme;
};

export function CommerceThemeProvider({ children, locale, mode, themeConfig }: CommerceThemeProviderProps) {
  const theme = useMemo(() => createCommerceTheme(mode, locale, themeConfig), [locale, mode, themeConfig]);

  return (
    <AppRouterCacheProvider options={{ key: `${mode}-${locale}` }}>
      <ThemeProvider theme={theme}>
        <CssBaseline enableColorScheme />
        {children}
      </ThemeProvider>
    </AppRouterCacheProvider>
  );
}
