'use client';

import type { ReactNode } from 'react';

import { alpha, Box, Stack, Typography } from '@mui/material';

import type { AppLocale, StoreBranding } from '@modular-commerce/types';

type BrandMarkProps = {
  branding: StoreBranding;
  href?: string;
  locale: AppLocale;
  subtitle?: ReactNode;
};

export function BrandMark({ branding, href, locale, subtitle }: BrandMarkProps) {
  const RootComponent = href ? 'a' : 'div';

  return (
    <Box
      component={RootComponent}
      {...(href ? { href } : {})}
      sx={{
        alignItems: 'center',
        color: 'inherit',
        display: 'inline-flex',
        gap: 1.5,
        minWidth: 0,
        textDecoration: 'none',
      }}
    >
      <Box
        sx={{
          alignItems: 'center',
          background: (theme) => `linear-gradient(135deg, ${theme.palette.primary.main}, ${alpha(theme.palette.primary.main, 0.72)})`,
          borderRadius: 3,
          color: 'primary.contrastText',
          display: 'inline-flex',
          flexShrink: 0,
          height: 42,
          justifyContent: 'center',
          overflow: 'hidden',
          width: 42
        }}
      >
        {branding.logo.imageUrl ? (
          <Box
            alt={branding.logo.alt[locale]}
            component="img"
            src={branding.logo.imageUrl}
            sx={{ height: '100%', objectFit: 'cover', width: '100%' }}
          />
        ) : (
          <Typography sx={{ color: 'inherit', fontSize: '0.92rem', fontWeight: 800, letterSpacing: '0.08em' }} variant="subtitle2">
            {branding.logo.mark}
          </Typography>
        )}
      </Box>
      <Stack spacing={0.15} sx={{ minWidth: 0 }}>
        <Typography noWrap sx={{ color: 'text.primary', lineHeight: 1.15 }} variant="subtitle1">
          {branding.wordmark[locale]}
        </Typography>
        {subtitle ? (
          <Typography noWrap color="text.secondary" sx={{ fontSize: '0.68rem', letterSpacing: '0.08em', textTransform: 'uppercase' }} variant="caption">
            {subtitle}
          </Typography>
        ) : null}
      </Stack>
    </Box>
  );
}
