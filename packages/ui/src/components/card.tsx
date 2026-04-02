'use client';

import type { CSSProperties, MouseEventHandler, ReactNode } from 'react';

import { Box, Card as MuiCard, CardContent, Stack, Typography } from '@mui/material';
import { alpha } from '@mui/material/styles';
import type { SxProps, Theme } from '@mui/material/styles';

import { cn } from '@modular-commerce/shared-utils';

export type CardProps = {
  eyebrow?: ReactNode;
  heading?: ReactNode;
  inset?: ReactNode;
  children?: ReactNode;
  className?: string;
  id?: string;
  onClick?: MouseEventHandler<HTMLDivElement>;
  style?: CSSProperties;
  sx?: SxProps<Theme>;
};

export function Card({ children, className, eyebrow, heading, id, inset, onClick, style, sx }: CardProps) {
  return (
    <MuiCard
      className={cn(className)}
      {...(id ? { id } : {})}
      {...(onClick ? { onClick } : {})}
      {...(style ? { style } : {})}
      sx={{
        '&:hover': {
          boxShadow: (theme) => `0 18px 44px ${alpha(theme.palette.primary.main, 0.12)}`,
        },
        ...((typeof sx === 'object' && !Array.isArray(sx)) ? sx : {}),
        ...(Array.isArray(sx) ? Object.assign({}, ...sx) : {}),
      }}
    >
      <CardContent sx={{ p: { xs: 2.75, sm: 3.5 }, '&:last-child': { pb: { xs: 2.75, sm: 3.5 } } }}>
        <Stack spacing={eyebrow || heading || inset ? 2.5 : 0}>
          {(eyebrow || heading) && (
            <Stack spacing={0.5}>
              {eyebrow ? <Typography variant="overline">{eyebrow}</Typography> : null}
              {heading ? (
                <Typography variant="h6" sx={{ fontWeight: 650 }}>
                  {heading}
                </Typography>
              ) : null}
            </Stack>
          )}
          {inset ? (
            <Box
              sx={{
                bgcolor: 'rgba(255,255,255,0.7)',
                border: '1px solid',
                borderColor: 'divider',
                borderRadius: 4,
                overflow: 'hidden',
                p: 0,
              }}
            >
              {inset}
            </Box>
          ) : null}
          <Box>{children}</Box>
        </Stack>
      </CardContent>
    </MuiCard>
  );
}
