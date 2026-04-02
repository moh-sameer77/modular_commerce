'use client';

import type { ReactNode } from 'react';

import { Stack, Typography } from '@mui/material';

export type SectionHeadingProps = {
  body?: ReactNode;
  eyebrow?: ReactNode;
  title: ReactNode;
};

export function SectionHeading({ body, eyebrow, title }: SectionHeadingProps) {
  return (
    <Stack spacing={1.5} sx={{ maxWidth: 760 }}>
      {eyebrow ? <Typography variant="overline">{eyebrow}</Typography> : null}
      <Typography sx={{ textWrap: 'balance' }} variant="h2">
        {title}
      </Typography>
      {body ? (
        <Typography color="text.secondary" sx={{ maxWidth: 720 }} variant="subtitle1">
          {body}
        </Typography>
      ) : null}
    </Stack>
  );
}
