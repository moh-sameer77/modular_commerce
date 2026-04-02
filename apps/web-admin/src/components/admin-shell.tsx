'use client';

import type { ReactNode } from 'react';

import {
  Avatar,
  Box,
  Card,
  Chip,
  Container,
  Divider,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Paper,
  Stack,
  Typography
} from '@mui/material';
import DashboardRounded from '@mui/icons-material/DashboardRounded';
import Inventory2Rounded from '@mui/icons-material/Inventory2Rounded';
import NotificationsActiveRounded from '@mui/icons-material/NotificationsActiveRounded';
import ReceiptLongRounded from '@mui/icons-material/ReceiptLongRounded';
import SettingsRounded from '@mui/icons-material/SettingsRounded';

import { getClientText, getDirection, localeLabels } from '@modular-commerce/config';
import type { AppLocale } from '@modular-commerce/types';
import { BrandMark, CommerceThemeProvider, LocaleSwitcher } from '@modular-commerce/ui';

import { LogoutButton } from '@/components/logout-button';
import type { AdminCurrentUser, StoreConfigurationResponse } from '@/lib/api';

type AdminShellProps = {
  children: ReactNode;
  currentUser: AdminCurrentUser;
  locale: AppLocale;
  storeConfig: StoreConfigurationResponse;
};

const adminNavigation = [
  { href: '', icon: <DashboardRounded />, key: 'admin.nav.dashboard', permission: 'dashboard.view' },
  { href: '/catalog', icon: <Inventory2Rounded />, key: 'admin.nav.catalog', permission: 'catalog.manage' },
  { href: '/orders', icon: <ReceiptLongRounded />, key: 'admin.nav.orders', permission: 'orders.manage' },
  { href: '/settings', icon: <SettingsRounded />, key: 'admin.nav.settings', permission: 'settings.manage' },
  { href: '/notifications', icon: <NotificationsActiveRounded />, key: 'admin.nav.notifications', permission: 'notifications.view' }
] as const;

export function AdminShell({ children, currentUser, locale, storeConfig }: AdminShellProps) {
  const navigationItems = adminNavigation.filter((item) => currentUser.permissions.includes(item.permission));

  return (
    <CommerceThemeProvider locale={locale} mode="admin" themeConfig={storeConfig.theme}>
    <Box dir={getDirection(locale)} lang={locale} sx={{ minHeight: '100vh' }}>
      <Container maxWidth="xl" sx={{ py: { md: 4, xs: 2 } }}>
        <Stack direction={{ lg: 'row', xs: 'column' }} spacing={3}>
          <Paper
            elevation={0}
            sx={{
              alignSelf: 'flex-start',
              border: '1px solid',
              borderColor: 'divider',
              maxWidth: { lg: 320 },
              p: 2.5,
              position: { lg: 'sticky', xs: 'static' },
              top: 24,
              width: '100%'
            }}
          >
            <Stack spacing={2.5}>
              <Stack spacing={2}>
                <BrandMark
                  branding={storeConfig.branding}
                  href={`/${locale}`}
                  locale={locale}
                  subtitle={storeConfig.countryName[locale]}
                />
                <Avatar sx={{ bgcolor: 'primary.main', color: 'primary.contrastText', height: 48, width: 48 }}>
                  {currentUser.displayName.charAt(0)}
                </Avatar>
              </Stack>

              <Card>
                <Stack spacing={1.25} sx={{ p: 2.25 }}>
                  <Typography variant="subtitle1">{currentUser.displayName}</Typography>
                  <Typography color="text.secondary" variant="body2">{currentUser.email}</Typography>
                  <Stack direction="row" flexWrap="wrap" spacing={1}>
                    {currentUser.roles.map((role) => (
                      <Chip key={role} label={role} size="small" variant="outlined" />
                    ))}
                  </Stack>
                </Stack>
              </Card>

              <LocaleSwitcher currentLocale={locale} labels={localeLabels} pathForLocale={(nextLocale) => `/${nextLocale}`} />

              <Divider />

              <List disablePadding sx={{ display: 'grid', gap: 1 }}>
                {navigationItems.map((item) => (
                  <ListItemButton component="a" href={`/${locale}${item.href}`} key={item.href}>
                    <ListItemIcon sx={{ minWidth: 40 }}>{item.icon}</ListItemIcon>
                    <ListItemText primary={getClientText(storeConfig.content, item.key, locale)} />
                  </ListItemButton>
                ))}
              </List>

              <Card sx={{ bgcolor: 'primary.main', color: 'primary.contrastText' }}>
                <Stack spacing={1} sx={{ p: 2.25 }}>
                  <Typography variant="overline">{getClientText(storeConfig.content, 'admin.shell.operationsEyebrow', locale)}</Typography>
                  <Typography variant="h6">{getClientText(storeConfig.content, 'admin.shell.operationsTitle', locale)}</Typography>
                  <Typography sx={{ color: 'rgba(255,255,255,0.84)' }} variant="body2">
                    {getClientText(storeConfig.content, 'admin.shell.operationsBody', locale)}
                  </Typography>
                </Stack>
              </Card>

              <LogoutButton content={storeConfig.content} locale={locale} />
            </Stack>
          </Paper>

          <Box sx={{ flex: 1, minWidth: 0 }}>{children}</Box>
        </Stack>
      </Container>
    </Box>
    </CommerceThemeProvider>
  );
}
