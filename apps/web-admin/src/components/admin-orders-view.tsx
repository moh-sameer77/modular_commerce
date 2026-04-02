'use client';

import { useMemo, useState } from 'react';

import { Box, MenuItem, Stack, TextField, Typography } from '@mui/material';
import ArrowOutwardRounded from '@mui/icons-material/ArrowOutwardRounded';

import { getClientText } from '@modular-commerce/config';
import type { AppLocale } from '@modular-commerce/types';
import { formatCurrency } from '@modular-commerce/shared-utils';
import { Badge, Card, SectionHeading } from '@modular-commerce/ui';

import type { OrderSummary, StoreConfigurationResponse } from '@/lib/api';

type Props = {
  locale: AppLocale;
  orders: OrderSummary[];
  storeConfig: StoreConfigurationResponse;
};

export function AdminOrdersView({ locale, orders, storeConfig }: Props) {
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const filteredOrders = useMemo(
    () => orders.filter((order) => {
      const matchesQuery =
        order.orderNumber.toLowerCase().includes(query.toLowerCase()) ||
        order.customerLabel.toLowerCase().includes(query.toLowerCase());
      const matchesStatus = statusFilter === 'all' ? true : order.status === statusFilter;
      return matchesQuery && matchesStatus;
    }),
    [orders, query, statusFilter]
  );

  return (
    <Stack spacing={3} sx={{ pb: 6 }}>
      <SectionHeading body={getClientText(storeConfig.content, 'admin.orders.body', locale)} eyebrow={getClientText(storeConfig.content, 'admin.nav.orders', locale)} title={getClientText(storeConfig.content, 'admin.orders.title', locale)} />
      <Card heading={`${filteredOrders.length} ${getClientText(storeConfig.content, 'admin.orders.count', locale)}`}>
        <Stack direction={{ md: 'row', xs: 'column' }} spacing={2} sx={{ mb: 2.5 }}>
          <TextField fullWidth label={getClientText(storeConfig.content, 'admin.orders.search', locale)} onChange={(event) => setQuery(event.target.value)} value={query} />
          <TextField label={getClientText(storeConfig.content, 'catalog.status', locale)} onChange={(event) => setStatusFilter(event.target.value)} select sx={{ minWidth: 200 }} value={statusFilter}>
            <MenuItem value="all">{getClientText(storeConfig.content, 'admin.orders.all', locale)}</MenuItem>
            {Array.from(new Set(orders.map((order) => order.status))).map((status) => <MenuItem key={status} value={status}>{status}</MenuItem>)}
          </TextField>
        </Stack>
        <Stack spacing={2}>
          {filteredOrders.map((order) => (
            <Box component="a" href={`/${locale}/orders/${order.id}`} key={order.id} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 5, display: 'block', p: 2.5, transition: 'transform 160ms ease, box-shadow 160ms ease', '&:hover': { boxShadow: '0 20px 40px rgba(16,32,57,0.08)', transform: 'translateY(-2px)' } }}>
              <Stack direction={{ md: 'row', xs: 'column' }} justifyContent="space-between" spacing={2.5}>
                <Stack spacing={1.25}>
                  <Stack alignItems="center" direction="row" flexWrap="wrap" spacing={1}><Badge variant="soft">{order.status}</Badge><Badge variant="ghost">{order.paymentStatus}</Badge></Stack>
                  <Typography variant="h6">{order.orderNumber}</Typography>
                  <Typography color="text.secondary" variant="body2">{order.customerLabel}</Typography>
                </Stack>
                <Stack alignItems={{ md: 'flex-end', xs: 'flex-start' }} spacing={1}><Typography variant="h5">{formatCurrency(order.total, locale, storeConfig.currencyCode)}</Typography><Typography color="text.secondary" variant="body2">{order.paymentMethod.toUpperCase()}</Typography><Stack alignItems="center" direction="row" spacing={0.75}><Typography color="primary.main" variant="body2">{getClientText(storeConfig.content, 'admin.orders.open', locale)}</Typography><ArrowOutwardRounded color="primary" fontSize="small" /></Stack></Stack>
              </Stack>
            </Box>
          ))}
        </Stack>
      </Card>
    </Stack>
  );
}
