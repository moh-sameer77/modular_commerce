'use client';

import { startTransition, useState } from 'react';

import { useRouter } from 'next/navigation';

import { Alert, MenuItem, Stack, TextField } from '@mui/material';

import { getClientText } from '@modular-commerce/config';
import type { ClientContentMap } from '@modular-commerce/types';
import { Button } from '@modular-commerce/ui';

import { getApiBaseUrl } from '@/lib/api';

type OrderStatusActionsProps = {
  content: ClientContentMap;
  id: string;
  locale: 'ar' | 'en';
  status: string;
};

const availableStatuses = ['PENDING', 'CONFIRMED', 'PROCESSING', 'SHIPPED', 'DELIVERED', 'CANCELLED', 'REFUNDED'] as const;

export function OrderStatusActions({ content, id, locale, status }: OrderStatusActionsProps) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [nextStatus, setNextStatus] = useState(status.toUpperCase());

  async function updateStatus() {
    setBusy(true);
    setError(null);
    try {
      const response = await fetch(`${getApiBaseUrl()}/orders/${id}/status`, {
        body: JSON.stringify({ status: nextStatus }),
        headers: {
          'Content-Type': 'application/json'
        },
        method: 'PATCH'
      });
      if (!response.ok) {
        throw new Error('Unable to update order status.');
      }
      startTransition(() => router.refresh());
    } catch (statusError) {
      setError(statusError instanceof Error ? statusError.message : 'Unable to update order status.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <Stack spacing={2}>
      <TextField fullWidth label={getClientText(content, 'admin.status.next', locale)} onChange={(event) => setNextStatus(event.target.value)} select value={nextStatus}>
        {availableStatuses.map((entry) => <MenuItem key={entry} value={entry}>{entry}</MenuItem>)}
      </TextField>
      {error ? <Alert severity="error">{error}</Alert> : null}
      <Button disabled={busy} onClick={() => void updateStatus()}>{busy ? '...' : getClientText(content, 'admin.status.update', locale)}</Button>
    </Stack>
  );
}
