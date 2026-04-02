import { Box, Grid, Stack, Typography } from '@mui/material';

import { getClientText } from '@modular-commerce/config';
import { formatCurrency } from '@modular-commerce/shared-utils';
import { Badge, Card, SectionHeading } from '@modular-commerce/ui';

import { OrderStatusActions } from '@/components/order-status-actions';
import { getOrder, getStoreConfiguration } from '@/lib/server-api';
import { resolveLocale } from '@/lib/resolve-locale';

export default async function AdminOrderDetailPage({ params }: { params: Promise<{ id: string; locale: string }> }) {
  const { id, locale } = await params;
  const resolvedLocale = resolveLocale(locale);
  const [storeConfig, order] = await Promise.all([getStoreConfiguration(), getOrder(id)]);
  const shippingAddress = order.shippingAddress as Record<string, string | null>;

  return (
    <Stack spacing={3.5} sx={{ pb: 6 }}>
      <SectionHeading body={getClientText(storeConfig.content, 'admin.orderDetail.body', resolvedLocale)} eyebrow={order.orderNumber} title={getClientText(storeConfig.content, 'admin.orderDetail.title', resolvedLocale)} />
      <Grid container spacing={3}>
        <Grid size={{ lg: 7, xs: 12 }}>
          <Card heading={getClientText(storeConfig.content, 'admin.orderDetail.items', resolvedLocale)}>
            <Stack spacing={1.5}>
              {order.items.map((item) => (
                <Box key={item.id} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 4, p: 2.25 }}>
                  <Stack alignItems="center" direction="row" justifyContent="space-between" spacing={2}>
                    <Box><Typography variant="subtitle1">{item.productName}</Typography><Typography color="text.secondary" variant="body2">{item.quantity} x {formatCurrency(item.unitPrice, resolvedLocale, order.currencyCode)}</Typography></Box>
                    <Typography fontWeight={700}>{formatCurrency(item.lineTotal, resolvedLocale, order.currencyCode)}</Typography>
                  </Stack>
                </Box>
              ))}
            </Stack>
          </Card>
        </Grid>
        <Grid size={{ lg: 5, xs: 12 }}>
          <Stack spacing={3}>
            <Card heading={getClientText(storeConfig.content, 'admin.orderDetail.status', resolvedLocale)}>
              <Stack spacing={2.25}>
                <Stack alignItems="center" direction="row" flexWrap="wrap" spacing={1}><Badge variant="soft">{order.status}</Badge><Badge variant="ghost">{order.payment.status}</Badge></Stack>
                <OrderStatusActions content={storeConfig.content} id={order.id} locale={resolvedLocale} status={order.status} />
              </Stack>
            </Card>
            <Card heading={getClientText(storeConfig.content, 'admin.orderDetail.customer', resolvedLocale)}>
              <Stack spacing={1}><Typography variant="subtitle1">{order.customerName}</Typography><Typography color="text.secondary" variant="body2">{order.customerPhone}</Typography><Typography color="text.secondary" variant="body2">{shippingAddress.city}</Typography><Typography color="text.secondary" variant="body2">{shippingAddress.addressLine}</Typography></Stack>
            </Card>
            <Card heading={getClientText(storeConfig.content, 'admin.orderDetail.financial', resolvedLocale)}>
              <Stack spacing={1.25}>
                <Stack direction="row" justifyContent="space-between"><Typography color="text.secondary">{getClientText(storeConfig.content, 'admin.orderDetail.subtotal', resolvedLocale)}</Typography><Typography>{formatCurrency(order.subtotal, resolvedLocale, storeConfig.currencyCode)}</Typography></Stack>
                <Stack direction="row" justifyContent="space-between"><Typography color="text.secondary">{getClientText(storeConfig.content, 'admin.orderDetail.shipping', resolvedLocale)}</Typography><Typography>{formatCurrency(order.shipping, resolvedLocale, storeConfig.currencyCode)}</Typography></Stack>
                <Stack direction="row" justifyContent="space-between"><Typography color="text.secondary">{getClientText(storeConfig.content, 'admin.orderDetail.tax', resolvedLocale)}</Typography><Typography>{formatCurrency(order.tax, resolvedLocale, storeConfig.currencyCode)}</Typography></Stack>
                <Stack direction="row" justifyContent="space-between"><Typography variant="h6">{getClientText(storeConfig.content, 'admin.orderDetail.total', resolvedLocale)}</Typography><Typography variant="h6">{formatCurrency(order.total, resolvedLocale, storeConfig.currencyCode)}</Typography></Stack>
              </Stack>
            </Card>
          </Stack>
        </Grid>
      </Grid>
    </Stack>
  );
}
