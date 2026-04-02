'use client';

import { useMemo, useState } from 'react';

import { Box, Grid, MenuItem, Stack, TextField, Typography } from '@mui/material';

import { getClientText } from '@modular-commerce/config';
import { Badge, Card, SectionHeading } from '@modular-commerce/ui';

import type { EmailLogEntry, NotificationsOverview, SmsLogEntry, StoreConfigurationResponse } from '@/lib/api';

type Props = {
  emailLogs: EmailLogEntry[];
  locale: 'ar' | 'en';
  overview: NotificationsOverview;
  smsLogs: SmsLogEntry[];
  storeConfig: StoreConfigurationResponse;
};

export function NotificationsLogsView({ emailLogs, locale, overview, smsLogs, storeConfig }: Props) {
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const filteredSmsLogs = useMemo(
    () => smsLogs.filter((entry) => {
      const matchesQuery = entry.recipient.toLowerCase().includes(query.toLowerCase()) || entry.message.toLowerCase().includes(query.toLowerCase());
      const matchesStatus = statusFilter === 'all' ? true : entry.status === statusFilter;
      return matchesQuery && matchesStatus;
    }),
    [query, smsLogs, statusFilter]
  );
  const filteredEmailLogs = useMemo(
    () => emailLogs.filter((entry) => {
      const matchesQuery = entry.recipient.toLowerCase().includes(query.toLowerCase()) || entry.subject.toLowerCase().includes(query.toLowerCase());
      const matchesStatus = statusFilter === 'all' ? true : entry.status === statusFilter;
      return matchesQuery && matchesStatus;
    }),
    [emailLogs, query, statusFilter]
  );

  return (
    <Stack spacing={3.5} sx={{ pb: 6 }}>
      <SectionHeading body={getClientText(storeConfig.content, 'admin.notifications.body', locale)} eyebrow={getClientText(storeConfig.content, 'admin.nav.notifications', locale)} title={getClientText(storeConfig.content, 'admin.notifications.title', locale)} />
      <Grid container spacing={2.5}>
        <Grid size={{ md: 6, xs: 12 }}><Card heading={getClientText(storeConfig.content, 'admin.notifications.sms', locale)}><Typography color="text.secondary" variant="body2">{getClientText(storeConfig.content, 'admin.notifications.recent24h', locale)}: {overview.sms.recentCount}</Typography></Card></Grid>
        <Grid size={{ md: 6, xs: 12 }}><Card heading={getClientText(storeConfig.content, 'admin.notifications.email', locale)}><Typography color="text.secondary" variant="body2">{getClientText(storeConfig.content, 'admin.notifications.recent24h', locale)}: {overview.email.recentCount}</Typography></Card></Grid>
      </Grid>
      <Stack direction={{ md: 'row', xs: 'column' }} spacing={2}>
        <TextField fullWidth label={getClientText(storeConfig.content, 'admin.notifications.search', locale)} onChange={(event) => setQuery(event.target.value)} value={query} />
        <TextField label={getClientText(storeConfig.content, 'catalog.status', locale)} onChange={(event) => setStatusFilter(event.target.value)} select sx={{ minWidth: 180 }} value={statusFilter}>
          <MenuItem value="all">{getClientText(storeConfig.content, 'admin.orders.all', locale)}</MenuItem>
          {Array.from(new Set([...smsLogs.map((entry) => entry.status), ...emailLogs.map((entry) => entry.status)])).map((status) => <MenuItem key={status} value={status}>{status}</MenuItem>)}
        </TextField>
      </Stack>
      <Grid container spacing={3}>
        <Grid size={{ lg: 6, xs: 12 }}>
          <Card heading={getClientText(storeConfig.content, 'admin.notifications.smsLogs', locale)}>
            <Stack spacing={1.5}>
              {filteredSmsLogs.length === 0 ? <Typography color="text.secondary" variant="body2">{getClientText(storeConfig.content, 'admin.notifications.noSms', locale)}</Typography> : null}
              {filteredSmsLogs.map((entry) => (
                <Box key={entry.id} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 4, p: 2.25 }}>
                  <Stack spacing={1.25}><Stack alignItems="center" direction="row" justifyContent="space-between" spacing={2}><Badge variant="soft">{entry.status}</Badge><Typography color="text.secondary" variant="body2">{entry.recipient}</Typography></Stack><Typography variant="body2">{entry.message}</Typography></Stack>
                </Box>
              ))}
            </Stack>
          </Card>
        </Grid>
        <Grid size={{ lg: 6, xs: 12 }}>
          <Card heading={getClientText(storeConfig.content, 'admin.notifications.emailLogs', locale)}>
            <Stack spacing={1.5}>
              {filteredEmailLogs.length === 0 ? <Typography color="text.secondary" variant="body2">{getClientText(storeConfig.content, 'admin.notifications.noEmail', locale)}</Typography> : null}
              {filteredEmailLogs.map((entry) => (
                <Box key={entry.id} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 4, p: 2.25 }}>
                  <Stack spacing={1.25}><Stack alignItems="center" direction="row" justifyContent="space-between" spacing={2}><Badge variant="soft">{entry.status}</Badge><Typography color="text.secondary" variant="body2">{entry.recipient}</Typography></Stack><Typography variant="subtitle1">{entry.subject}</Typography></Stack>
                </Box>
              ))}
            </Stack>
          </Card>
        </Grid>
      </Grid>
    </Stack>
  );
}
