"use client";

import { alpha, Box, Container, Grid, Stack, Typography } from "@mui/material";
import ArrowOutwardRounded from "@mui/icons-material/ArrowOutwardRounded";
import AutoAwesomeRounded from "@mui/icons-material/AutoAwesomeRounded";
import SpaRounded from "@mui/icons-material/SpaRounded";
import StarRounded from "@mui/icons-material/StarRounded";
import WaterDropRounded from "@mui/icons-material/WaterDropRounded";

import { getClientText } from "@modular-commerce/config";
import type { AppLocale } from "@modular-commerce/types";
import { formatCurrency, formatPercent } from "@modular-commerce/shared-utils";

import type {
  StoreConfigurationResponse,
  StorefrontCatalogSnapshot,
} from "@/lib/api";

type Props = {
  locale: AppLocale;
  snapshot: StorefrontCatalogSnapshot;
  storeConfig: StoreConfigurationResponse;
};

function buildMediaBackground(
  imageUrl: string | null | undefined,
  fallback: string,
) {
  if (!imageUrl) {
    return fallback;
  }

  return `radial-gradient(circle at top center, rgba(236, 243, 228, 0.34), transparent 38%), linear-gradient(180deg, rgba(28, 42, 31, 0.06), rgba(28, 42, 31, 0.42)), url(${imageUrl})`;
}

export function StorefrontHomeView({
  locale,
  snapshot,
  storeConfig,
}: Props) {
  const featuredProducts = snapshot.featuredProducts.slice(0, 3);
  const categories = snapshot.categories.slice(0, 3);
  const heroProduct = featuredProducts[0] ?? null;
  const supportingProduct = featuredProducts[1] ?? featuredProducts[0] ?? null;

  const copy = {
    checkoutIntro: getClientText(storeConfig.content, "storefront.home.checkoutIntro", locale),
    collectionsEyebrow: getClientText(storeConfig.content, "storefront.home.collectionsEyebrow", locale),
    collectionsTitle: getClientText(storeConfig.content, "storefront.home.collectionsTitle", locale),
    featuredTitle: getClientText(storeConfig.content, "storefront.home.featuredTitle", locale),
    heroBody: getClientText(storeConfig.content, "storefront.home.heroBody", locale),
    heroCaption: getClientText(storeConfig.content, "storefront.home.heroCaption", locale),
    heroEyebrow: getClientText(storeConfig.content, "storefront.home.heroEyebrow", locale),
    heroTitle: getClientText(storeConfig.content, "storefront.home.heroTitle", locale),
    ingredientBody: getClientText(storeConfig.content, "storefront.home.ingredientBody", locale),
    ingredientEyebrow: getClientText(storeConfig.content, "storefront.home.ingredientEyebrow", locale),
    ingredientTitle: getClientText(storeConfig.content, "storefront.home.ingredientTitle", locale),
    listingAction: getClientText(storeConfig.content, "storefront.home.listingAction", locale),
    partners: getClientText(storeConfig.content, "storefront.home.partners", locale),
    productIntro: getClientText(storeConfig.content, "storefront.home.productIntro", locale),
    sectionTitle: getClientText(storeConfig.content, "storefront.home.sectionTitle", locale),
    storyBody: getClientText(storeConfig.content, "storefront.home.storyBody", locale),
    storyEyebrow: getClientText(storeConfig.content, "storefront.home.storyEyebrow", locale),
    storyNote: getClientText(storeConfig.content, "storefront.home.storyNote", locale),
    storyTitle: getClientText(storeConfig.content, "storefront.home.storyTitle", locale),
    trustSignals: [
      {
        body: getClientText(storeConfig.content, "storefront.home.trust.palette.body", locale),
        icon: <AutoAwesomeRounded fontSize="small" />,
        title: getClientText(storeConfig.content, "storefront.home.trust.palette.title", locale),
      },
      {
        body: getClientText(storeConfig.content, "storefront.home.trust.products.body", locale),
        icon: <SpaRounded fontSize="small" />,
        title: getClientText(storeConfig.content, "storefront.home.trust.products.title", locale),
      },
      {
        body: getClientText(storeConfig.content, "storefront.home.trust.operational.body", locale),
        icon: <WaterDropRounded fontSize="small" />,
        title: getClientText(storeConfig.content, "storefront.home.trust.operational.title", locale),
      },
    ],
  };

  const heroStats = [
    {
      label: getClientText(storeConfig.content, "storefront.home.stats.payments", locale),
      value: String(storeConfig.paymentMethods.length).padStart(2, "0"),
    },
    {
      label: getClientText(storeConfig.content, "storefront.home.stats.locales", locale),
      value: String(storeConfig.supportedLocales.length).padStart(2, "0"),
    },
    {
      label: getClientText(storeConfig.content, "storefront.home.stats.tax", locale),
      value: formatPercent(storeConfig.taxRate, locale),
    },
  ];

  const partnerMarks = [
    storeConfig.branding.wordmark[locale],
    snapshot.categories[0]?.name ?? storeConfig.countryName[locale],
    snapshot.categories[1]?.name ?? storeConfig.storeName,
    snapshot.categories[2]?.name ?? storeConfig.theme.name,
  ];
  const shellBorder = alpha("#bcc9b6", 0.62);
  const editorialRatings = ["4.8", "5.0", "4.9"];

  return (
    <Box
      sx={{
        overflow: "hidden",
        pb: { md: 14, xs: 10 },
        position: "relative",
        pt: { md: 4, xs: 2 },
        "&::before": {
          background:
            "radial-gradient(circle at top center, rgba(223, 231, 213, 0.58), transparent 28%), repeating-linear-gradient(90deg, rgba(219, 211, 195, 0.12) 0px, rgba(219, 211, 195, 0.12) 24px, transparent 24px, transparent 108px), linear-gradient(180deg, rgba(255,255,255,0.3), rgba(255,255,255,0))",
          content: '""',
          inset: 0,
          opacity: 0.58,
          pointerEvents: "none",
          position: "absolute",
        },
      }}
    >
      <Container sx={{ position: "relative" }}>
        <Stack spacing={{ md: 11, xs: 8.5 }}>
          <Box component="section">
            <Grid alignItems="stretch" container spacing={{ md: 3, xs: 2.5 }}>
              <Grid size={{ lg: 7, xs: 12 }}>
                <Box
                  sx={{
                    background:
                      "linear-gradient(145deg, #4d6145 0%, #586f4f 48%, #738765 100%)",
                    border: `1px solid ${alpha("#edf2e6", 0.08)}`,
                    borderRadius: { md: "64px", xs: "40px" },
                    boxShadow: "0 34px 80px rgba(66, 83, 60, 0.18)",
                    color: "#edf2e6",
                    minHeight: { lg: 720, xs: 560 },
                    overflow: "hidden",
                    p: { md: 6, sm: 4.75, xs: 3 },
                    position: "relative",
                  }}
                >
                  <Box
                    sx={{
                      backgroundColor: "rgba(255,255,255,0.08)",
                      borderRadius: "50%",
                      height: 280,
                      position: "absolute",
                      right: { md: -48, xs: -80 },
                      top: { md: -72, xs: -56 },
                      width: 280,
                    }}
                  />
                  <Box
                    sx={{
                      backgroundColor: "rgba(255,255,255,0.05)",
                      borderRadius: "50%",
                      bottom: -140,
                      height: 300,
                      left: -90,
                      position: "absolute",
                      width: 300,
                    }}
                  />

                  <Stack
                    justifyContent="space-between"
                    spacing={6}
                    sx={{ height: "100%", position: "relative", zIndex: 1 }}
                  >
                    <Stack spacing={3.5}>
                      <Typography
                        sx={{ color: "rgba(237,242,230,0.74)" }}
                        variant="overline"
                      >
                        {copy.heroEyebrow}
                      </Typography>
                      <Typography
                        sx={{
                          color: "#edf2e6",
                          fontSize: {
                            lg: "5.45rem",
                            md: "4.4rem",
                            sm: "3.7rem",
                            xs: "2.8rem",
                          },
                          lineHeight: 0.95,
                          maxWidth: 720,
                          textWrap: "balance",
                        }}
                        variant="h1"
                      >
                        {copy.heroTitle}
                      </Typography>
                      <Typography
                        sx={{
                          color: "rgba(237,242,230,0.78)",
                          maxWidth: 560,
                          textWrap: "pretty",
                        }}
                        variant="subtitle1"
                      >
                        {copy.heroCaption}. {copy.heroBody}
                      </Typography>
                      <Stack
                        direction={{ sm: "row", xs: "column" }}
                        spacing={1.5}
                      >
                        <Box
                          component="a"
                          href={`/${locale}/products`}
                          sx={{
                            alignItems: "center",
                            backgroundColor: "#eff4e8",
                            borderRadius: 999,
                            color: "#213021",
                            display: "inline-flex",
                            gap: 1,
                            justifyContent: "center",
                            minHeight: 58,
                            px: 3,
                            textDecoration: "none",
                            transition:
                              "transform 180ms ease, box-shadow 180ms ease",
                            "&:hover": {
                              boxShadow: "0 18px 38px rgba(21, 33, 22, 0.18)",
                              transform: "translateY(-1px)",
                            },
                          }}
                        >
                          <Typography
                            sx={{ fontSize: "0.98rem", fontWeight: 700 }}
                          >
                            {getClientText(storeConfig.content, "common.explore", locale)}
                          </Typography>
                          <ArrowOutwardRounded sx={{ fontSize: 20 }} />
                        </Box>
                        <Box
                          component="a"
                          href={`/${locale}/checkout`}
                          sx={{
                            alignItems: "center",
                            backdropFilter: "blur(10px)",
                            backgroundColor: "rgba(255,255,255,0.04)",
                            border: "1px solid rgba(237,242,230,0.26)",
                            borderRadius: 999,
                            color: "#edf2e6",
                            display: "inline-flex",
                            justifyContent: "center",
                            minHeight: 58,
                            px: 3,
                            textDecoration: "none",
                            transition:
                              "background-color 180ms ease, border-color 180ms ease",
                            "&:hover": {
                              backgroundColor: "rgba(255,255,255,0.06)",
                              borderColor: "rgba(237,242,230,0.42)",
                            },
                          }}
                        >
                          <Typography
                            sx={{ fontSize: "0.98rem", fontWeight: 600 }}
                          >
                            {getClientText(storeConfig.content, "storefront.nav.checkout", locale)}
                          </Typography>
                        </Box>
                      </Stack>
                    </Stack>

                    <Grid container spacing={1.5}>
                      {heroStats.map((metric) => (
                        <Grid key={metric.label} size={{ md: 4, xs: 12 }}>
                          <Box
                            sx={{
                              backdropFilter: "blur(16px)",
                              backgroundColor: "rgba(255,255,255,0.08)",
                              border: "1px solid rgba(255,255,255,0.14)",
                              borderRadius: "30px",
                              height: "100%",
                              p: 2.4,
                            }}
                          >
                            <Typography
                              sx={{ color: "rgba(237,242,230,0.68)" }}
                              variant="overline"
                            >
                              {metric.label}
                            </Typography>
                            <Typography
                              sx={{ color: "#edf2e6", mt: 0.5 }}
                              variant="h4"
                            >
                              {metric.value}
                            </Typography>
                          </Box>
                        </Grid>
                      ))}
                    </Grid>
                  </Stack>
                </Box>
              </Grid>

              <Grid size={{ lg: 5, xs: 12 }}>
                <Stack spacing={2} sx={{ height: "100%" }}>
                  <Box
                    sx={{
                      background:
                        "linear-gradient(180deg, rgba(224, 232, 214, 0.96) 0%, rgba(214, 224, 203, 0.84) 100%)",
                      border: `1px solid ${shellBorder}`,
                      borderRadius: { md: "72px", xs: "42px" },
                      boxShadow: "0 28px 60px rgba(83, 99, 74, 0.13)",
                      minHeight: { md: 620, xs: 430 },
                      overflow: "hidden",
                      p: { md: 3.25, xs: 2.25 },
                      position: "relative",
                    }}
                  >
                    <Box
                      sx={{
                        background: buildMediaBackground(
                          heroProduct?.imageUrl,
                          "radial-gradient(circle at top center, rgba(236, 243, 228, 0.42), transparent 34%), linear-gradient(160deg, rgba(86, 110, 79, 0.46), rgba(233, 223, 207, 0.82))",
                        ),
                        backgroundPosition: "center",
                        backgroundSize: "cover",
                        borderRadius: { md: "60px", xs: "34px" },
                        height: "100%",
                        minHeight: { md: 540, xs: 360 },
                        overflow: "hidden",
                        position: "relative",
                      }}
                    >
                      <Box
                        sx={{
                          background:
                            "linear-gradient(180deg, rgba(34, 46, 33, 0.04) 0%, rgba(34, 46, 33, 0.18) 42%, rgba(34, 46, 33, 0.78) 100%)",
                          inset: 0,
                          position: "absolute",
                        }}
                      />
                      <Box
                        sx={{
                          background:
                            "radial-gradient(circle at top center, rgba(236, 243, 228, 0.52), transparent 44%)",
                          inset: 0,
                          mixBlendMode: "screen",
                          opacity: 0.65,
                          position: "absolute",
                        }}
                      />

                      <Stack
                        justifyContent="space-between"
                        sx={{
                          color: "#f5f1e8",
                          height: "100%",
                          p: { md: 4, xs: 2.75 },
                          position: "relative",
                          zIndex: 1,
                        }}
                      >
                        <Stack
                          alignItems="flex-start"
                          direction="row"
                          justifyContent="space-between"
                          spacing={2}
                        >
                          <Typography
                            sx={{
                              color: "rgba(245,241,232,0.84)",
                              lineHeight: 1.5,
                              maxWidth: "60%",
                              textWrap: "balance",
                            }}
                            variant="overline"
                          >
                            {heroProduct?.categoryName ??
                              storeConfig.countryName[locale]}
                          </Typography>
                          <Box
                            sx={{
                              backdropFilter: "blur(14px)",
                              backgroundColor: "rgba(245,241,232,0.1)",
                              border: "1px solid rgba(245,241,232,0.18)",
                              borderRadius: 999,
                              flexShrink: 0,
                              px: 1.5,
                              py: 0.75,
                            }}
                          >
                            <Typography
                              sx={{
                                color: "#f5f1e8",
                                fontWeight: 700,
                                whiteSpace: "nowrap",
                              }}
                              variant="body2"
                            >
                              {heroProduct
                                ? formatCurrency(
                                    heroProduct.price,
                                    locale,
                                    storeConfig.currencyCode,
                                  )
                                : storeConfig.storeName}
                            </Typography>
                          </Box>
                        </Stack>

                        <Stack spacing={1.25} sx={{ maxWidth: 360 }}>
                          <Typography
                            sx={{
                              color: "#f5f1e8",
                              fontSize: { md: "3.95rem", xs: "2.75rem" },
                              lineHeight: 0.96,
                              textWrap: "balance",
                            }}
                            variant="h2"
                          >
                            {heroProduct?.name ?? storeConfig.storeName}
                          </Typography>
                          <Typography
                            sx={{
                              color: "rgba(245,241,232,0.84)",
                              maxWidth: 320,
                              textWrap: "pretty",
                            }}
                            variant="subtitle1"
                          >
                            {heroProduct?.shortDescription ??
                              copy.productIntro}
                          </Typography>
                        </Stack>
                      </Stack>
                    </Box>
                  </Box>

                  <Grid container spacing={2.5}>
                    <Grid size={{ sm: 6, xs: 12 }}>
                      <Box
                        sx={{
                          background:
                            "linear-gradient(180deg, rgba(251, 247, 239, 0.96), rgba(247, 241, 232, 0.9))",
                          border: `1px solid ${alpha("#cad3c4", 0.82)}`,
                          borderRadius: { md: "56px", xs: "32px" },
                          boxShadow: "0 18px 36px rgba(96, 111, 87, 0.08)",
                          height: "100%",
                          p: { md: 3.25, xs: 2.5 },
                        }}
                      >
                        <Typography variant="overline">
                          {getClientText(storeConfig.content, "storefront.home.localShipping", locale)}
                        </Typography>
                        <Typography sx={{ mt: 0.75 }} variant="h5">
                          {formatCurrency(
                            storeConfig.shippingFee,
                            locale,
                            storeConfig.currencyCode,
                          )}
                        </Typography>
                        <Typography
                          color="text.secondary"
                          sx={{ mt: 0.75 }}
                          variant="body2"
                        >
                          {getClientText(storeConfig.content, "storefront.home.transparentFees", locale)}
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid size={{ sm: 6, xs: 12 }}>
                      <Box
                        sx={{
                          background:
                            "linear-gradient(180deg, rgba(223, 231, 213, 0.86), rgba(246, 241, 232, 0.94))",
                          border: `1px solid ${alpha("#cad3c4", 0.82)}`,
                          borderRadius: { md: "56px", xs: "32px" },
                          boxShadow: "0 18px 36px rgba(96, 111, 87, 0.08)",
                          height: "100%",
                          p: { md: 3.25, xs: 2.5 },
                        }}
                      >
                        <Typography variant="overline">
                          {getClientText(storeConfig.content, "storefront.home.checkoutReady", locale)}
                        </Typography>
                        <Typography
                          sx={{
                            mt: 0.75,
                            textWrap: "balance",
                          }}
                          variant="h5"
                        >
                          {storeConfig.paymentMethods.join(" + ").toUpperCase()}
                        </Typography>
                        <Typography
                          color="text.secondary"
                          sx={{ mt: 0.75 }}
                          variant="body2"
                        >
                          {copy.checkoutIntro}
                        </Typography>
                      </Box>
                    </Grid>
                  </Grid>
                </Stack>
              </Grid>
            </Grid>
          </Box>

          <Box component="section">
            <Grid container spacing={{ md: 2.5, xs: 2.5 }}>
              <Grid size={{ lg: 5, xs: 12 }}>
                <Box
                  sx={{
                    background:
                      "linear-gradient(180deg, rgba(250, 244, 235, 0.95), rgba(246, 240, 230, 0.92))",
                    border: `1px solid ${alpha("#cfd7c7", 0.68)}`,
                    borderRadius: { md: "48px", xs: "32px" },
                    boxShadow: "0 24px 54px rgba(90, 101, 82, 0.08)",
                    height: "100%",
                    p: { md: 5, xs: 3 },
                  }}
                >
                  <Stack
                    justifyContent="space-between"
                    spacing={5}
                    sx={{ height: "100%" }}
                  >
                    <Stack spacing={2.5}>
                      <Typography variant="overline">
                        {copy.ingredientEyebrow}
                      </Typography>
                      <Typography
                        sx={{ maxWidth: 520, textWrap: "balance" }}
                        variant="h2"
                      >
                        {copy.ingredientTitle}
                      </Typography>
                      <Typography
                        color="text.secondary"
                        sx={{ maxWidth: 520 }}
                        variant="subtitle1"
                      >
                        {copy.ingredientBody}
                      </Typography>
                    </Stack>

                    <Box
                      sx={{
                        background:
                          "linear-gradient(180deg, rgba(223, 231, 213, 0.92), rgba(236, 226, 210, 0.72))",
                        border: `1px solid ${alpha("#c6d2c0", 0.7)}`,
                        borderRadius: { md: "60px", xs: "36px" },
                        minHeight: 320,
                        p: { md: 2.75, xs: 2 },
                      }}
                    >
                      <Box
                        sx={{
                          background: buildMediaBackground(
                            supportingProduct?.imageUrl,
                            "radial-gradient(circle at top center, rgba(236, 243, 228, 0.42), transparent 34%), linear-gradient(150deg, rgba(224, 231, 213, 0.88), rgba(232, 221, 205, 0.94))",
                          ),
                          backgroundPosition: "center",
                          backgroundSize: "cover",
                          borderRadius: { md: "48px", xs: "28px" },
                          minHeight: 264,
                          overflow: "hidden",
                          position: "relative",
                        }}
                      >
                        <Box
                          sx={{
                            background:
                              "linear-gradient(180deg, rgba(255,255,255,0.02) 0%, rgba(27, 40, 28, 0.16) 42%, rgba(27, 40, 28, 0.58) 100%)",
                            inset: 0,
                            position: "absolute",
                          }}
                        />
                        <Stack
                          justifyContent="space-between"
                          sx={{
                            color: "#f5f1e8",
                            height: "100%",
                            p: { md: 3.25, xs: 2.5 },
                            position: "relative",
                            zIndex: 1,
                          }}
                        >
                          <Typography
                            sx={{
                              color: "rgba(245,241,232,0.84)",
                              maxWidth: 360,
                              textWrap: "balance",
                            }}
                            variant="overline"
                          >
                            {copy.partners}
                          </Typography>
                          <Typography
                            sx={{
                              color: "#f5f1e8",
                              fontSize: { md: "3.25rem", xs: "2.4rem" },
                              maxWidth: 340,
                              lineHeight: 1,
                              textWrap: "balance",
                            }}
                            variant="h3"
                          >
                            {supportingProduct?.name ?? storeConfig.storeName}
                          </Typography>
                        </Stack>
                      </Box>
                    </Box>
                  </Stack>
                </Box>
              </Grid>

              <Grid size={{ lg: 7, xs: 12 }}>
                <Box
                  sx={{
                    background:
                      "linear-gradient(180deg, rgba(223, 231, 213, 0.95), rgba(216, 226, 204, 0.84))",
                    border: `1px solid ${alpha("#c1cebb", 0.72)}`,
                    borderRadius: { md: "48px", xs: "32px" },
                    boxShadow: "0 24px 54px rgba(90, 101, 82, 0.08)",
                    height: "100%",
                    p: { md: 5, xs: 3 },
                  }}
                >
                  <Stack spacing={2}>
                    {copy.trustSignals.map((item, index) => (
                      <Box
                        key={item.title}
                        sx={{
                          backgroundColor: "rgba(255,255,255,0.48)",
                          border: "1px solid rgba(255,255,255,0.42)",
                          borderRadius: 4.5,
                          p: { md: 2.75, xs: 2.25 },
                        }}
                      >
                        <Stack
                          direction={{ sm: "row", xs: "column" }}
                          spacing={2}
                        >
                          <Stack
                            alignItems="center"
                            direction="row"
                            spacing={1.25}
                            sx={{ minWidth: { sm: 150, xs: "auto" } }}
                          >
                            <Box
                              sx={{
                                alignItems: "center",
                                backgroundColor: "rgba(255,255,255,0.78)",
                                borderRadius: "50%",
                                color: "#4e6245",
                                display: "inline-flex",
                                flexShrink: 0,
                                height: 58,
                                justifyContent: "center",
                                width: 58,
                              }}
                            >
                              {item.icon}
                            </Box>
                            <Typography
                              sx={{
                                color: alpha("#2a3727", 0.36),
                                fontSize: "1.9rem",
                                letterSpacing: "-0.04em",
                                lineHeight: 1,
                              }}
                            >
                              {String(index + 1).padStart(2, "0")}
                            </Typography>
                          </Stack>
                          <Stack spacing={0.75}>
                            <Typography
                              sx={{ color: "text.primary", fontWeight: 600 }}
                              variant="h6"
                            >
                              {item.title}
                            </Typography>
                            <Typography
                              color="text.secondary"
                              sx={{ maxWidth: 520 }}
                              variant="body2"
                            >
                              {item.body}
                            </Typography>
                          </Stack>
                        </Stack>
                      </Box>
                    ))}
                  </Stack>
                </Box>
              </Grid>
            </Grid>
          </Box>

          {featuredProducts.length > 0 ? (
            <Box component="section">
              <Stack
                direction={{ md: "row", xs: "column" }}
                justifyContent="space-between"
                spacing={2.5}
                sx={{ mb: 3.5 }}
              >
                <Stack spacing={1.5} sx={{ maxWidth: 780 }}>
                  <Typography variant="overline">
                    {copy.featuredTitle}
                  </Typography>
                  <Typography sx={{ textWrap: "balance" }} variant="h2">
                    {copy.sectionTitle}
                  </Typography>
                  <Typography color="text.secondary" variant="subtitle1">
                    {copy.productIntro}
                  </Typography>
                </Stack>

                <Box
                  component="a"
                  href={`/${locale}/products`}
                  sx={{
                    alignItems: "center",
                    alignSelf: { md: "flex-end", xs: "flex-start" },
                    backgroundColor: alpha("#4e6245", 0.08),
                    borderRadius: 999,
                    color: "text.primary",
                    display: "inline-flex",
                    gap: 0.75,
                    px: 2,
                    py: 1,
                    textDecoration: "none",
                    transition: "background-color 180ms ease",
                    "&:hover": {
                      backgroundColor: alpha("#4e6245", 0.12),
                    },
                  }}
                >
                  <Typography sx={{ fontWeight: 600 }} variant="body2">
                    {copy.listingAction}
                  </Typography>
                  <ArrowOutwardRounded sx={{ fontSize: 18 }} />
                </Box>
              </Stack>

              <Grid container spacing={3}>
                {featuredProducts.map((product, index) => (
                  <Grid key={product.id} size={{ md: 4, xs: 12 }}>
                    <Box
                      sx={{
                        background:
                          "linear-gradient(180deg, rgba(250, 245, 236, 0.96), rgba(246, 240, 231, 0.92))",
                        border: `1px solid ${alpha("#ccd4c5", 0.72)}`,
                        borderRadius: { md: "48px", xs: "32px" },
                        boxShadow: "0 18px 48px rgba(73, 90, 67, 0.08)",
                        height: "100%",
                        overflow: "hidden",
                        p: { md: 2.5, xs: 2 },
                        transition:
                          "transform 220ms ease, box-shadow 220ms ease, border-color 220ms ease",
                        "&:hover": {
                          borderColor: alpha("#4e6245", 0.34),
                          boxShadow: "0 30px 66px rgba(73, 90, 67, 0.12)",
                          transform: "translateY(-6px)",
                        },
                      }}
                    >
                      <Stack spacing={2.25} sx={{ height: "100%" }}>
                        <Box
                          sx={{
                            background: buildMediaBackground(
                              product.imageUrl,
                              index === 1
                                ? "radial-gradient(circle at top center, rgba(236, 243, 228, 0.4), transparent 34%), linear-gradient(150deg, rgba(215, 225, 203, 0.96), rgba(234, 223, 206, 0.92))"
                                : "radial-gradient(circle at top center, rgba(236, 243, 228, 0.4), transparent 34%), linear-gradient(150deg, rgba(232, 221, 205, 0.92), rgba(215, 225, 203, 0.92))",
                            ),
                            backgroundPosition: "center",
                            backgroundSize: "cover",
                            borderRadius: { md: "46px", xs: "28px" },
                            minHeight: { md: 392, xs: 320 },
                            overflow: "hidden",
                            position: "relative",
                          }}
                        >
                          <Box
                            sx={{
                              background:
                                "linear-gradient(180deg, rgba(255,255,255,0.02) 0%, rgba(28, 42, 31, 0.14) 42%, rgba(28, 42, 31, 0.58) 100%)",
                              inset: 0,
                              position: "absolute",
                            }}
                          />

                          <Stack
                            justifyContent="space-between"
                            sx={{
                              color: "#f5f1e8",
                              height: "100%",
                              p: { md: 2.75, xs: 2.25 },
                              position: "relative",
                              zIndex: 1,
                            }}
                          >
                            <Typography
                              sx={{
                                color: "rgba(245,241,232,0.78)",
                                maxWidth: "70%",
                                textWrap: "balance",
                              }}
                              variant="overline"
                            >
                              {product.categoryName ?? storeConfig.storeName}
                            </Typography>

                            <Stack
                              direction="row"
                              justifyContent="space-between"
                              spacing={2}
                            >
                              <Stack spacing={0.25}>
                                <Typography
                                  sx={{ color: "#f5f1e8", textWrap: "balance" }}
                                  variant="h5"
                                >
                                  {product.name}
                                </Typography>
                                <Typography
                                  sx={{ color: "rgba(245,241,232,0.78)" }}
                                  variant="body2"
                                >
                                  {formatCurrency(
                                    product.price,
                                    locale,
                                    storeConfig.currencyCode,
                                  )}
                                </Typography>
                              </Stack>

                              <Stack alignItems="flex-end" spacing={0.5}>
                                <Stack
                                  alignItems="center"
                                  direction="row"
                                  spacing={0.25}
                                >
                                  {Array.from({ length: 5 }).map(
                                    (_, starIndex) => (
                                      <StarRounded
                                        key={starIndex}
                                        sx={{ color: "#f1d494", fontSize: 16 }}
                                      />
                                    ),
                                  )}
                                </Stack>
                                <Typography
                                  sx={{ color: "rgba(245,241,232,0.8)" }}
                                  variant="caption"
                                >
                                  {editorialRatings[index] ?? "4.9"}
                                </Typography>
                              </Stack>
                            </Stack>
                          </Stack>
                        </Box>

                        <Stack
                          spacing={1.35}
                          sx={{
                            flex: 1,
                            px: { md: 0.75, xs: 0.5 },
                            pb: { md: 0.5, xs: 0 },
                          }}
                        >
                          <Typography
                            sx={{
                              color: "text.primary",
                              fontWeight: 600,
                              textWrap: "balance",
                            }}
                            variant="h6"
                          >
                            {product.name}
                          </Typography>
                          <Typography
                            color="text.secondary"
                            sx={{ flex: 1 }}
                            variant="body2"
                          >
                            {product.shortDescription ??
                              copy.productIntro}
                          </Typography>
                          <Box
                            component="a"
                            href={`/${locale}/products/${product.slug}`}
                            sx={{
                              alignItems: "center",
                              alignSelf: "flex-start",
                              backgroundColor: alpha("#4e6245", 0.08),
                              borderRadius: 999,
                              color: "#4e6245",
                              display: "inline-flex",
                              gap: 0.85,
                              mt: "auto",
                              px: 2,
                              py: 1.05,
                              textDecoration: "none",
                              transition: "background-color 180ms ease",
                              "&:hover": {
                                backgroundColor: alpha("#4e6245", 0.12),
                              },
                            }}
                          >
                            <Typography
                              sx={{ fontWeight: 700 }}
                              variant="body2"
                            >
                              {getClientText(storeConfig.content, "common.viewDetails", locale)}
                            </Typography>
                            <ArrowOutwardRounded sx={{ fontSize: 18 }} />
                          </Box>
                        </Stack>
                      </Stack>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </Box>
          ) : null}

          {categories.length > 0 ? (
            <Box component="section">
              <Stack spacing={1.5} sx={{ mb: 3.5, maxWidth: 760 }}>
                <Typography variant="overline">
                  {copy.collectionsEyebrow}
                </Typography>
                <Typography sx={{ textWrap: "balance" }} variant="h2">
                  {copy.collectionsTitle}
                </Typography>
              </Stack>

              <Grid container spacing={3}>
                {categories.map((category, index) => (
                  <Grid key={category.id} size={{ md: 4, xs: 12 }}>
                    <Box
                      sx={{
                        background:
                          index === 1
                            ? "linear-gradient(135deg, rgba(223, 231, 213, 0.98), rgba(240, 245, 235, 0.92))"
                            : "linear-gradient(135deg, rgba(250, 245, 236, 0.98), rgba(244, 237, 227, 0.94))",
                        border: `1px solid ${alpha("#cfd7c7", 0.72)}`,
                        borderRadius: { md: "48px", xs: "32px" },
                        boxShadow: "0 18px 44px rgba(90, 101, 82, 0.08)",
                        height: "100%",
                        minHeight: { md: 284, xs: 240 },
                        p: { md: 3.25, xs: 2.75 },
                        transition:
                          "transform 220ms ease, box-shadow 220ms ease, border-color 220ms ease",
                        "&:hover": {
                          boxShadow: "0 28px 52px rgba(90, 101, 82, 0.12)",
                          transform: "translateY(-4px)",
                        },
                      }}
                    >
                      <Stack
                        justifyContent="space-between"
                        spacing={7}
                        sx={{ height: "100%" }}
                      >
                        <Typography
                          sx={{
                            color: alpha("#2a3727", 0.36),
                            fontSize: { md: "3rem", xs: "2.45rem" },
                            letterSpacing: "-0.05em",
                            lineHeight: 0.9,
                          }}
                        >
                          {String(index + 1).padStart(2, "0")}
                        </Typography>
                        <Stack spacing={1.5}>
                          <Typography
                            sx={{ color: "text.primary", textWrap: "balance" }}
                            variant="h4"
                          >
                            {category.name}
                          </Typography>
                          <Typography color="text.secondary" variant="body2">
                            {category.summary ??
                              copy.productIntro}
                          </Typography>
                          <Box
                            component="a"
                            href={`/${locale}/products`}
                            sx={{
                              alignItems: "center",
                              alignSelf: "flex-start",
                              backgroundColor:
                                index === 1
                                  ? "rgba(255,255,255,0.56)"
                                  : "rgba(78, 98, 69, 0.06)",
                              borderRadius: 999,
                              color: "text.primary",
                              display: "inline-flex",
                              gap: 0.75,
                              mt: 0.75,
                              px: 1.75,
                              py: 0.9,
                              textDecoration: "none",
                            }}
                          >
                            <Typography
                              sx={{ fontWeight: 600 }}
                              variant="body2"
                            >
                              {category.productCount}{" "}
                              {getClientText(storeConfig.content, "common.items", locale)}
                            </Typography>
                            <ArrowOutwardRounded sx={{ fontSize: 18 }} />
                          </Box>
                        </Stack>
                      </Stack>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </Box>
          ) : null}

          <Box component="section">
            <Grid alignItems="stretch" container spacing={3}>
              <Grid size={{ lg: 7, xs: 12 }}>
                <Box
                  sx={{
                    background:
                      "linear-gradient(180deg, rgba(250, 245, 236, 0.96), rgba(246, 240, 231, 0.92))",
                    border: `1px solid ${alpha("#d1d8c9", 0.76)}`,
                    borderRadius: { md: "44px", xs: "32px" },
                    boxShadow: "0 20px 46px rgba(90, 101, 82, 0.08)",
                    height: "100%",
                    p: { md: 4.5, xs: 3 },
                  }}
                >
                  <Stack spacing={2.5}>
                    <Typography variant="overline">
                      {copy.storyEyebrow}
                    </Typography>
                    <Typography
                      sx={{ maxWidth: 680, textWrap: "balance" }}
                      variant="h2"
                    >
                      {copy.storyTitle}
                    </Typography>
                    <Typography
                      color="text.secondary"
                      sx={{ maxWidth: 680 }}
                      variant="subtitle1"
                    >
                      {copy.storyBody}
                    </Typography>
                    <Typography
                      color="text.secondary"
                      sx={{ maxWidth: 680 }}
                      variant="body2"
                    >
                      {copy.storyNote}
                    </Typography>

                    <Grid container spacing={2} sx={{ pt: 1 }}>
                      <Grid size={{ sm: 4, xs: 12 }}>
                        <Box
                          sx={{
                            borderTop: "1px solid",
                            borderColor: "divider",
                            pt: 1.5,
                          }}
                        >
                          <Typography variant="overline">
                            {getClientText(storeConfig.content, "storefront.home.market", locale)}
                          </Typography>
                          <Typography
                            sx={{
                              color: "text.primary",
                              mt: 0.5,
                              fontWeight: 600,
                            }}
                            variant="body1"
                          >
                            {storeConfig.countryName[locale]}
                          </Typography>
                        </Box>
                      </Grid>
                      <Grid size={{ sm: 4, xs: 12 }}>
                        <Box
                          sx={{
                            borderTop: "1px solid",
                            borderColor: "divider",
                            pt: 1.5,
                          }}
                        >
                          <Typography variant="overline">
                            {getClientText(storeConfig.content, "storefront.home.payments", locale)}
                          </Typography>
                          <Typography
                            sx={{
                              color: "text.primary",
                              mt: 0.5,
                              fontWeight: 600,
                            }}
                            variant="body1"
                          >
                            {storeConfig.paymentMethods
                              .join(" + ")
                              .toUpperCase()}
                          </Typography>
                        </Box>
                      </Grid>
                      <Grid size={{ sm: 4, xs: 12 }}>
                        <Box
                          sx={{
                            borderTop: "1px solid",
                            borderColor: "divider",
                            pt: 1.5,
                          }}
                        >
                          <Typography variant="overline">
                            {getClientText(storeConfig.content, "storefront.home.localesLabel", locale)}
                          </Typography>
                          <Typography
                            sx={{
                              color: "text.primary",
                              mt: 0.5,
                              fontWeight: 600,
                            }}
                            variant="body1"
                          >
                            {storeConfig.supportedLocales
                              .join(" / ")
                              .toUpperCase()}
                          </Typography>
                        </Box>
                      </Grid>
                    </Grid>
                  </Stack>
                </Box>
              </Grid>

              <Grid size={{ lg: 5, xs: 12 }}>
                <Stack spacing={3} sx={{ height: "100%" }}>
                  <Box
                    sx={{
                      background:
                        "linear-gradient(135deg, #4e6245 0%, #5c7152 100%)",
                      border: `1px solid ${alpha("#edf2e6", 0.08)}`,
                      borderRadius: { md: "44px", xs: "32px" },
                      boxShadow: "0 24px 54px rgba(66, 83, 60, 0.18)",
                      color: "#edf2e6",
                      p: { md: 4, xs: 3 },
                    }}
                  >
                    <Stack spacing={2}>
                      <Typography
                        sx={{ color: "rgba(237,242,230,0.72)" }}
                        variant="overline"
                      >
                        {getClientText(storeConfig.content, "storefront.home.asSeenIn", locale)}
                      </Typography>
                      <Grid container spacing={1.25}>
                        {partnerMarks.map((mark) => (
                          <Grid key={mark} size={{ sm: 6, xs: 12 }}>
                            <Box
                              sx={{
                                backgroundColor: "rgba(255,255,255,0.08)",
                                border: "1px solid rgba(255,255,255,0.12)",
                                borderRadius: 999,
                                px: 2.25,
                                py: 1.25,
                              }}
                            >
                              <Typography
                                sx={{ color: "#edf2e6", fontWeight: 600 }}
                                variant="body2"
                              >
                                {mark}
                              </Typography>
                            </Box>
                          </Grid>
                        ))}
                      </Grid>
                    </Stack>
                  </Box>

                  <Box
                    sx={{
                      background:
                        "linear-gradient(180deg, rgba(223, 231, 213, 0.94), rgba(238, 243, 232, 0.88))",
                      border: `1px solid ${alpha("#c9d2c3", 0.72)}`,
                      borderRadius: { md: "44px", xs: "32px" },
                      boxShadow: "0 18px 42px rgba(90, 101, 82, 0.08)",
                      p: { md: 4, xs: 3 },
                    }}
                  >
                    <Typography
                      sx={{ color: "#2b3828", textWrap: "balance" }}
                      variant="h4"
                    >
                      {copy.partners}
                    </Typography>
                  </Box>
                </Stack>
              </Grid>
            </Grid>
          </Box>
        </Stack>
      </Container>
    </Box>
  );
}
