"use client";

import type { ReactNode } from "react";
import { useState } from "react";

import {
  alpha,
  AppBar,
  Box,
  Button as MuiButton,
  Chip,
  Collapse,
  Container,
  Divider,
  IconButton,
  Paper,
  Stack,
  Toolbar,
  Typography,
} from "@mui/material";
import AccountCircleRounded from "@mui/icons-material/AccountCircleRounded";
import CloseRounded from "@mui/icons-material/CloseRounded";
import LocalMallRounded from "@mui/icons-material/LocalMallRounded";
import ShoppingBagRounded from "@mui/icons-material/ShoppingBagRounded";
import HomeRounded from "@mui/icons-material/HomeRounded";

import { getClientText, localeLabels } from "@modular-commerce/config";
import type { AppLocale } from "@modular-commerce/types";
import {
  BrandMark,
  CommerceThemeProvider,
  LocaleSwitcher,
  SnackbarProvider,
} from "@modular-commerce/ui";

import type { CustomerAccount, StoreConfigurationResponse } from "@/lib/api";

type StorefrontShellProps = {
  children: ReactNode;
  currentCustomer?: CustomerAccount | null;
  locale: AppLocale;
  storeConfig: StoreConfigurationResponse;
};

export function StorefrontShell({
  children,
  currentCustomer,
  locale,
  storeConfig,
}: StorefrontShellProps) {
  const nav = {
    account: getClientText(storeConfig.content, "storefront.nav.account", locale),
    cart: getClientText(storeConfig.content, "storefront.nav.cart", locale),
    checkout: getClientText(storeConfig.content, "storefront.nav.checkout", locale),
    home: getClientText(storeConfig.content, "storefront.nav.home", locale),
    products: getClientText(storeConfig.content, "storefront.nav.products", locale),
  };
  const footer = {
    aboutBody: getClientText(storeConfig.content, "storefront.footer.aboutBody", locale),
    contactUs: getClientText(storeConfig.content, "storefront.footer.contactUs", locale),
    copyright: getClientText(storeConfig.content, "storefront.footer.copyright", locale),
    faq: getClientText(storeConfig.content, "storefront.footer.faq", locale),
    madeInJordan: getClientText(storeConfig.content, "storefront.footer.madeInJordan", locale),
    paymentTitle: getClientText(storeConfig.content, "storefront.footer.paymentTitle", locale),
    quickLinks: getClientText(storeConfig.content, "storefront.footer.quickLinks", locale),
    returns: getClientText(storeConfig.content, "storefront.footer.returns", locale),
    shipping: getClientText(storeConfig.content, "storefront.footer.shipping", locale),
    support: getClientText(storeConfig.content, "storefront.footer.support", locale),
  };
  const [announcementVisible, setAnnouncementVisible] = useState(true);

  return (
    <CommerceThemeProvider locale={locale} mode="storefront" themeConfig={storeConfig.theme}>
      <SnackbarProvider>
        <Box
          dir={locale === "ar" ? "rtl" : "ltr"}
          lang={locale}
          sx={{
            minHeight: "100vh",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
            pb: { xs: 10, md: 0 },
            position: "relative",
            "&::before": {
              background:
                "radial-gradient(circle at top center, rgba(223, 231, 213, 0.42), transparent 24%), repeating-linear-gradient(90deg, rgba(219, 211, 195, 0.1) 0px, rgba(219, 211, 195, 0.1) 24px, transparent 24px, transparent 104px)",
              content: '""',
              inset: 0,
              opacity: 0.72,
              pointerEvents: "none",
              position: "absolute",
            },
          }}
        >
          {/* ── Announcement Banner ── */}
          <Collapse in={announcementVisible}>
            <Box
              sx={{
                backdropFilter: "blur(14px)",
                background:
                  "linear-gradient(135deg, rgba(78, 98, 69, 0.96) 0%, rgba(100, 120, 88, 0.94) 52%, rgba(142, 162, 122, 0.92) 100%)",
                color: "#fff",
                py: 1,
                px: 2,
                position: "relative",
              }}
            >
              <Container maxWidth="xl">
                <Stack
                  direction="row"
                  alignItems="center"
                  justifyContent="center"
                  spacing={1}
                  sx={{
                    backgroundColor: "rgba(255,255,255,0.08)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: 999,
                    marginInline: "auto",
                    maxWidth: 720,
                    px: 2.25,
                    py: 0.35,
                  }}
                >
                  <Typography
                    variant="body2"
                    sx={{ fontWeight: 600, fontSize: "0.82rem", color: "#fff" }}
                  >
                    {getClientText(storeConfig.content, "storefront.announcement", locale)}
                  </Typography>
                  <IconButton
                    aria-label={getClientText(storeConfig.content, "common.close", locale)}
                    onClick={() => setAnnouncementVisible(false)}
                    size="small"
                    sx={{
                      color: "rgba(255,255,255,0.8)",
                      "&:hover": { color: "#fff" },
                    }}
                  >
                    <CloseRounded fontSize="small" />
                  </IconButton>
                </Stack>
              </Container>
            </Box>
          </Collapse>

          {/* ── Header ── */}
          <AppBar position="sticky">
            <Toolbar
              sx={{ minHeight: { xs: 64, md: 72 }, px: { xs: 0.5, md: 0 } }}
            >
              <Container maxWidth="xl">
                <Stack
                  direction="row"
                  alignItems="center"
                  justifyContent="space-between"
                  spacing={2}
                  sx={{
                    backgroundColor: "rgba(250, 245, 236, 0.72)",
                    border: "1px solid rgba(214, 222, 203, 0.78)",
                    borderRadius: 999,
                    px: { xs: 1.25, md: 1.5 },
                    py: 0.75,
                  }}
                >
                  <BrandMark
                    branding={storeConfig.branding}
                    href={`/${locale}`}
                    locale={locale}
                    subtitle={getClientText(storeConfig.content, "storefront.header.marketLabel", locale)}
                  />

                  {/* Desktop Navigation */}
                  <Stack
                    direction="row"
                    spacing={0.5}
                    sx={{
                      display: { xs: "none", md: "flex" },
                      bgcolor: (theme) => alpha(theme.palette.divider, 0.26),
                      border: "1px solid rgba(214, 222, 203, 0.76)",
                      borderRadius: 999,
                      p: 0.5,
                    }}
                  >
                    {[
                      { href: `/${locale}`, label: nav.home },
                      { href: `/${locale}/products`, label: nav.products },
                      { href: `/${locale}/cart`, label: nav.cart },
                      { href: `/${locale}/checkout`, label: nav.checkout },
                    ].map((link) => (
                      <MuiButton
                        key={link.href}
                        component="a"
                        href={link.href}
                        size="small"
                        sx={{
                          borderRadius: 2.5,
                          color: "text.primary",
                          fontWeight: 600,
                          fontSize: "0.85rem",
                          minHeight: 38,
                          px: 2,
                          textTransform: "none",
                          "&:hover": {
                            bgcolor: "rgba(78, 98, 69, 0.08)",
                          },
                        }}
                      >
                        {link.label}
                      </MuiButton>
                    ))}
                  </Stack>

                  {/* Right section: Locale + Account + Cart */}
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Box sx={{ display: { xs: "none", sm: "block" } }}>
                      <LocaleSwitcher
                        currentLocale={locale}
                        labels={localeLabels}
                        pathForLocale={(nextLocale) => `/${nextLocale}`}
                      />
                    </Box>
                    <MuiButton
                      component="a"
                      href={`/${locale}/account`}
                      size="small"
                      startIcon={<AccountCircleRounded />}
                      sx={{
                        borderRadius: 2.5,
                        color: "text.primary",
                        fontWeight: 600,
                        fontSize: "0.85rem",
                        textTransform: "none",
                        display: { xs: "none", md: "inline-flex" },
                      }}
                    >
                      {currentCustomer ? currentCustomer.fullName : nav.account}
                    </MuiButton>
                    <MuiButton
                      component="a"
                      href={`/${locale}/checkout`}
                      size="small"
                      startIcon={<LocalMallRounded sx={{ fontSize: 20 }} />}
                      variant="contained"
                      disableElevation
                      sx={{
                        borderRadius: 2.5,
                        fontWeight: 700,
                        fontSize: "0.82rem",
                        textTransform: "none",
                        minHeight: 38,
                        px: 2,
                        boxShadow: (theme) =>
                          `0 8px 24px ${alpha(theme.palette.primary.main, 0.25)}`,
                      }}
                    >
                      {nav.checkout}
                    </MuiButton>
                  </Stack>
                </Stack>
              </Container>
            </Toolbar>
          </AppBar>

          {/* ── Main Content ── */}
          <Box
            component="main"
            sx={{ flex: 1, position: "relative", zIndex: 1 }}
          >
            {children}
          </Box>

          {/* ── Footer ── */}
          <Box
            component="footer"
            sx={{
              mt: "auto",
              pt: 8,
              pb: { xs: 4, md: 6 },
              px: 2,
              position: "relative",
            }}
          >
            <Container maxWidth="xl">
              <Stack
                spacing={5}
                sx={{
                  background:
                    "linear-gradient(180deg, rgba(251,247,239,0.92) 0%, rgba(247,241,232,0.9) 100%)",
                  border: "1px solid rgba(214, 222, 203, 0.78)",
                  borderRadius: { md: "40px 40px 28px 28px", xs: "28px" },
                  boxShadow: "0 24px 54px rgba(83, 99, 74, 0.08)",
                  px: { md: 4.5, xs: 2.75 },
                  py: { md: 4.5, xs: 3 },
                }}
              >
                <Stack
                  direction={{ xs: "column", md: "row" }}
                  spacing={{ xs: 4, md: 8 }}
                  justifyContent="space-between"
                >
                  {/* Brand column */}
                  <Stack spacing={2} sx={{ maxWidth: 320 }}>
                    <BrandMark branding={storeConfig.branding} locale={locale} />
                    <Typography variant="body2" color="text.secondary">
                      {footer.aboutBody}
                    </Typography>
                  </Stack>

                  {/* Quick links */}
                  <Stack spacing={2}>
                    <Typography variant="overline" sx={{ fontWeight: 700 }}>
                      {footer.quickLinks}
                    </Typography>
                    <Stack spacing={1.25}>
                      {[
                        { href: `/${locale}`, label: nav.home },
                        { href: `/${locale}/products`, label: nav.products },
                        { href: `/${locale}/cart`, label: nav.cart },
                        { href: `/${locale}/account`, label: nav.account },
                      ].map((link) => (
                        <Typography
                          key={link.href}
                          component="a"
                          href={link.href}
                          variant="body2"
                          sx={{
                            alignSelf: "flex-start",
                            backgroundColor: "rgba(78, 98, 69, 0.06)",
                            borderRadius: 999,
                            color: "text.secondary",
                            px: 1.5,
                            py: 0.75,
                            "&:hover": { color: "primary.main" },
                            transition:
                              "color 150ms ease, background-color 150ms ease",
                          }}
                        >
                          {link.label}
                        </Typography>
                      ))}
                    </Stack>
                  </Stack>

                  {/* Support */}
                  <Stack spacing={2}>
                    <Typography variant="overline" sx={{ fontWeight: 700 }}>
                      {footer.support}
                    </Typography>
                    <Stack spacing={1.25}>
                      {[
                        footer.faq,
                        footer.shipping,
                        footer.returns,
                        footer.contactUs,
                      ].map((label) => (
                        <Typography
                          key={label}
                          variant="body2"
                          sx={{
                            alignSelf: "flex-start",
                            backgroundColor: "rgba(78, 98, 69, 0.06)",
                            borderRadius: 999,
                            color: "text.secondary",
                            cursor: "pointer",
                            px: 1.5,
                            py: 0.75,
                            "&:hover": { color: "primary.main" },
                            transition:
                              "color 150ms ease, background-color 150ms ease",
                          }}
                        >
                          {label}
                        </Typography>
                      ))}
                    </Stack>
                  </Stack>

                  {/* Payment methods */}
                  <Stack spacing={2}>
                    <Typography variant="overline" sx={{ fontWeight: 700 }}>
                      {footer.paymentTitle}
                    </Typography>
                    <Stack direction="row" spacing={1} flexWrap="wrap">
                      <Chip
                        label="COD"
                        size="small"
                        sx={{
                          bgcolor: "rgba(15, 159, 118, 0.1)",
                          color: "#0f9f76",
                          fontWeight: 700,
                          borderRadius: 2,
                        }}
                      />
                      <Chip
                        label="MEPS"
                        size="small"
                        sx={{
                          bgcolor: "rgba(78, 98, 69, 0.1)",
                          color: "#4e6245",
                          fontWeight: 700,
                          borderRadius: 2,
                        }}
                      />
                    </Stack>
                    <Box sx={{ mt: 1 }}>
                      <LocaleSwitcher
                        currentLocale={locale}
                        labels={localeLabels}
                        pathForLocale={(nextLocale) => `/${nextLocale}`}
                      />
                    </Box>
                  </Stack>
                </Stack>

                <Divider />

                <Stack
                  direction={{ xs: "column", sm: "row" }}
                  justifyContent="space-between"
                  alignItems="center"
                  spacing={1}
                >
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ fontSize: "0.8rem" }}
                  >
                    {footer.copyright}
                  </Typography>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ fontSize: "0.8rem" }}
                  >
                    {footer.madeInJordan}
                  </Typography>
                </Stack>
              </Stack>
            </Container>
          </Box>

          {/* ── Mobile Bottom Navigation ── */}
          <Paper
            elevation={0}
            sx={{
              backdropFilter: "blur(20px)",
              backgroundColor: "rgba(251,247,239,0.92)",
              border: "1px solid",
              borderColor: "divider",
              borderRadius: 999,
              bottom: 12,
              display: { md: "none", xs: "block" },
              left: 12,
              p: 0.75,
              position: "fixed",
              right: 12,
              zIndex: 1200,
              boxShadow: "0 8px 32px rgba(64, 78, 57, 0.12)",
            }}
          >
            <Stack direction="row" justifyContent="space-around" spacing={0.5}>
              {[
                {
                  href: `/${locale}`,
                  icon: <HomeRounded fontSize="small" />,
                  label: nav.home,
                },
                {
                  href: `/${locale}/products`,
                  icon: <ShoppingBagRounded fontSize="small" />,
                  label: nav.products,
                },
                {
                  href: `/${locale}/cart`,
                  icon: <LocalMallRounded fontSize="small" />,
                  label: nav.cart,
                },
                {
                  href: `/${locale}/account`,
                  icon: <AccountCircleRounded fontSize="small" />,
                  label: nav.account,
                },
              ].map((item) => (
                <MuiButton
                  key={item.href}
                  component="a"
                  href={item.href}
                  size="small"
                  sx={{
                    borderRadius: 2.5,
                    color: "text.secondary",
                    display: "flex",
                    flexDirection: "column",
                    fontSize: "0.65rem",
                    fontWeight: 600,
                    gap: 0.25,
                    minWidth: 0,
                    px: 1.5,
                    py: 0.75,
                    textTransform: "none",
                    "&:hover": {
                      bgcolor: "rgba(78, 98, 69, 0.08)",
                      color: "primary.main",
                    },
                  }}
                >
                  {item.icon}
                  {item.label}
                </MuiButton>
              ))}
            </Stack>
          </Paper>
        </Box>
      </SnackbarProvider>
    </CommerceThemeProvider>
  );
}
