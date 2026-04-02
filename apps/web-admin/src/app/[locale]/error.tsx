'use client';

import { Stack, Typography } from '@mui/material';

import { Button, Card } from '@modular-commerce/ui';

export default function AdminError({ reset }: { error: Error; reset: () => void }) {
  return (
    <Card heading="Admin page error">
      <Stack spacing={2.5}>
        <Typography color="text.secondary" variant="body2">This admin screen failed to load. Try the action again.</Typography>
        <Button onClick={() => reset()}>Retry</Button>
      </Stack>
    </Card>
  );
}
