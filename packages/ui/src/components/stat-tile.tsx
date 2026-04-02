'use client';

import type { ReactNode } from 'react';

import { Stack, Typography } from '@mui/material';

export type StatTileProps = {
  label: ReactNode;
  value: ReactNode;
};

export function StatTile({ label, value }: StatTileProps) {
  return (
    <Stack
      spacing={1.25}
      sx={{
        bgcolor: 'rgba(255,255,255,0.72)',
        border: '1px solid',
        borderColor: 'divider',
        borderRadius: 5,
        p: 2.25
      }}
    >
      <Typography variant="overline">{label}</Typography>
      <Typography variant="h4">{value}</Typography>
    </Stack>
  );
}
