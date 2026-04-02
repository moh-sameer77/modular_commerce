'use client';

import { useState } from 'react';
import type { FormEvent } from 'react';

import { useRouter } from 'next/navigation';

import { Alert, Box, Grid, Stack, TextField, Typography } from '@mui/material';
import AdminPanelSettingsRounded from '@mui/icons-material/AdminPanelSettingsRounded';
import LockRounded from '@mui/icons-material/LockRounded';
import SecurityRounded from '@mui/icons-material/SecurityRounded';

import { getClientText } from '@modular-commerce/config';
import { Badge, BrandMark, Button, Card, CommerceThemeProvider, SectionHeading } from '@modular-commerce/ui';

import type { StoreConfigurationResponse } from '@/lib/api';
import { loginAdmin } from '@/lib/api';

export function LoginForm({ storeConfig }: { storeConfig: StoreConfigurationResponse }) {
  const router = useRouter();
  const [email, setEmail] = useState('admin@noor-commerce.local');
  const [password, setPassword] = useState('Admin123!');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError(null);

    try {
      await loginAdmin({ email, password });
      router.replace(`/${storeConfig.defaultLocale}`);
      router.refresh();
    } catch (loginError) {
      setError(loginError instanceof Error ? loginError.message : 'Unable to sign in.');
      setBusy(false);
    }
  }

  return (
    <CommerceThemeProvider locale={storeConfig.defaultLocale} mode="admin" themeConfig={storeConfig.theme}>
    <Box sx={{ minHeight: '100vh', px: { md: 4, xs: 2 }, py: { md: 5, xs: 3 } }}>
      <Grid alignItems="center" container spacing={3} sx={{ minHeight: 'calc(100vh - 48px)', maxWidth: 1380, mx: 'auto' }}>
        <Grid size={{ lg: 7, xs: 12 }}>
          <Stack spacing={3}>
            <Stack spacing={2}>
              <Badge>{getClientText(storeConfig.content, 'admin.login.eyebrow', storeConfig.defaultLocale)}</Badge>
              <BrandMark branding={storeConfig.branding} locale={storeConfig.defaultLocale} subtitle={storeConfig.countryName[storeConfig.defaultLocale]} />
            </Stack>
            <SectionHeading
              body={getClientText(storeConfig.content, 'admin.login.body', storeConfig.defaultLocale)}
              eyebrow={storeConfig.storeName}
              title={getClientText(storeConfig.content, 'admin.login.title', storeConfig.defaultLocale)}
            />
            <Grid container spacing={2}>
              {[
                {
                  body: getClientText(storeConfig.content, 'admin.login.item.rbac.body', storeConfig.defaultLocale),
                  icon: <SecurityRounded color="primary" />,
                  title: getClientText(storeConfig.content, 'admin.login.item.rbac.title', storeConfig.defaultLocale)
                },
                {
                  body: getClientText(storeConfig.content, 'admin.login.item.auth.body', storeConfig.defaultLocale),
                  icon: <LockRounded color="secondary" />,
                  title: getClientText(storeConfig.content, 'admin.login.item.auth.title', storeConfig.defaultLocale)
                },
                {
                  body: getClientText(storeConfig.content, 'admin.login.item.locale.body', storeConfig.defaultLocale),
                  icon: <AdminPanelSettingsRounded color="primary" />,
                  title: getClientText(storeConfig.content, 'admin.login.item.locale.title', storeConfig.defaultLocale)
                }
              ].map((item) => (
                <Grid key={item.title} size={{ md: 4, xs: 12 }}>
                  <Card className="h-full">
                    <Stack spacing={1.5}>
                      {item.icon}
                      <Typography variant="h6">{item.title}</Typography>
                      <Typography color="text.secondary" variant="body2">{item.body}</Typography>
                    </Stack>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Stack>
        </Grid>

        <Grid size={{ lg: 5, xs: 12 }}>
          <Card eyebrow={getClientText(storeConfig.content, 'admin.login.formEyebrow', storeConfig.defaultLocale)} heading={getClientText(storeConfig.content, 'admin.login.formTitle', storeConfig.defaultLocale)}>
            <form onSubmit={(event) => void handleSubmit(event)}>
              <Stack spacing={2.5}>
                <TextField label={getClientText(storeConfig.content, 'admin.login.email', storeConfig.defaultLocale)} onChange={(event) => setEmail(event.target.value)} type="email" value={email} />
                <TextField label={getClientText(storeConfig.content, 'admin.login.password', storeConfig.defaultLocale)} onChange={(event) => setPassword(event.target.value)} type="password" value={password} />
                {error ? <Alert severity="error">{error}</Alert> : null}
                <Button disabled={busy} size="lg" type="submit">
                  {busy ? '...' : getClientText(storeConfig.content, 'admin.login.submit', storeConfig.defaultLocale)}
                </Button>
              </Stack>
            </form>
          </Card>
        </Grid>
      </Grid>
    </Box>
    </CommerceThemeProvider>
  );
}
