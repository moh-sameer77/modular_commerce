'use client';

import { Box, Grid, Stack, Typography } from '@mui/material';
import CategoryRounded from '@mui/icons-material/CategoryRounded';
import CreditScoreRounded from '@mui/icons-material/CreditScoreRounded';
import InsightsRounded from '@mui/icons-material/InsightsRounded';
import TuneRounded from '@mui/icons-material/TuneRounded';

import { getClientText } from '@modular-commerce/config';
import type { AppLocale } from '@modular-commerce/types';
import { Badge, Button, Card, SectionHeading, StatTile } from '@modular-commerce/ui';

import type { CatalogSummaryResponse, StoreConfigurationResponse } from '@/lib/api';

const moduleLabels = [
  { bodyKey: 'admin.dashboard.module.catalog.body', icon: <CategoryRounded color="primary" />, titleKey: 'admin.dashboard.module.catalog.title' },
  { bodyKey: 'admin.dashboard.module.orders.body', icon: <CreditScoreRounded color="secondary" />, titleKey: 'admin.dashboard.module.orders.title' },
  { bodyKey: 'admin.dashboard.module.settings.body', icon: <TuneRounded color="primary" />, titleKey: 'admin.dashboard.module.settings.title' },
  { bodyKey: 'admin.dashboard.module.notifications.body', icon: <InsightsRounded color="secondary" />, titleKey: 'admin.dashboard.module.notifications.title' }
] as const;

type Props = {
  catalogSummary: CatalogSummaryResponse;
  locale: AppLocale;
  storeConfig: StoreConfigurationResponse;
};

export function AdminDashboardView({ catalogSummary, locale, storeConfig }: Props) {
  return (
    <Stack spacing={3.5} sx={{ pb: 6 }}>
      <Card>
        <Grid alignItems="stretch" container spacing={3}>
          <Grid size={{ lg: 8, xs: 12 }}>
            <Stack spacing={3}>
              <Badge>{storeConfig.countryName[locale]}</Badge>
              <SectionHeading
                body={getClientText(storeConfig.content, 'admin.dashboard.body', locale)}
                eyebrow={getClientText(storeConfig.content, 'admin.dashboard.eyebrow', locale)}
                title={getClientText(storeConfig.content, 'admin.dashboard.headline', locale)}
              />
              <Stack direction={{ sm: 'row', xs: 'column' }} spacing={1.5}>
                <Button href={`/${locale}/catalog`} size="lg">{getClientText(storeConfig.content, 'admin.dashboard.catalogCta', locale)}</Button>
                <Button href={`/${locale}/notifications`} size="lg" variant="secondary">{getClientText(storeConfig.content, 'admin.dashboard.viewNotifications', locale)}</Button>
              </Stack>
            </Stack>
          </Grid>
          <Grid size={{ lg: 4, xs: 12 }}>
            <Card className="h-full" heading={getClientText(storeConfig.content, 'admin.dashboard.operationalSnapshot', locale)}>
              <Stack spacing={2}>
                <Typography color="text.secondary" variant="body2">{storeConfig.storeName} {getClientText(storeConfig.content, 'admin.dashboard.operationalBody', locale)}</Typography>
                <Typography variant="subtitle1">{storeConfig.paymentMethods.join(' · ').toUpperCase()}</Typography>
                <Typography color="text.secondary" variant="body2">{getClientText(storeConfig.content, 'admin.dashboard.themeLabel', locale)}: {storeConfig.theme.name}</Typography>
              </Stack>
            </Card>
          </Grid>
        </Grid>
      </Card>
      <Grid container spacing={2.5}>
        <Grid size={{ md: 4, xs: 12 }}><StatTile label={getClientText(storeConfig.content, 'admin.dashboard.productsReady', locale)} value={String(catalogSummary.productsReady)} /></Grid>
        <Grid size={{ md: 4, xs: 12 }}><StatTile label={getClientText(storeConfig.content, 'admin.dashboard.variantsReady', locale)} value={String(catalogSummary.variantsReady)} /></Grid>
        <Grid size={{ md: 4, xs: 12 }}><StatTile label={getClientText(storeConfig.content, 'admin.dashboard.categoriesLive', locale)} value={String(catalogSummary.categories.length)} /></Grid>
      </Grid>
      <Grid container spacing={3}>
        <Grid size={{ lg: 7, xs: 12 }}>
          <Card heading={getClientText(storeConfig.content, 'admin.dashboard.coreCapabilities', locale)}>
            <Grid container spacing={2}>
              {moduleLabels.map((module) => (
                <Grid key={module.titleKey} size={{ sm: 6, xs: 12 }}>
                  <Box sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 5, height: '100%', p: 2.25 }}>
                    <Stack spacing={1.5}><Stack alignItems="center" direction="row" spacing={1.25}>{module.icon}<Typography variant="subtitle1">{getClientText(storeConfig.content, module.titleKey, locale)}</Typography></Stack><Typography color="text.secondary" variant="body2">{getClientText(storeConfig.content, module.bodyKey, locale)}</Typography></Stack>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Card>
        </Grid>
        <Grid size={{ lg: 5, xs: 12 }}>
          <Card heading={getClientText(storeConfig.content, 'admin.dashboard.currentCategories', locale)}>
            <Stack spacing={1.5}>
              {catalogSummary.categories.map((category) => (
                <Box key={category.id} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 4, p: 2 }}>
                  <Stack alignItems="center" direction="row" justifyContent="space-between" spacing={2}><Box><Typography variant="subtitle1">{category.label}</Typography><Typography color="text.secondary" variant="body2">{category.productCount} {getClientText(storeConfig.content, 'admin.dashboard.productsAssigned', locale)}</Typography></Box><Badge variant="ghost">{category.slug}</Badge></Stack>
                </Box>
              ))}
            </Stack>
          </Card>
        </Grid>
      </Grid>
    </Stack>
  );
}
