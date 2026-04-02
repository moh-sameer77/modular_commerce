"use client";

import { alpha, Box, Container, Grid, Stack, Typography } from "@mui/material";
import ArrowOutwardRounded from "@mui/icons-material/ArrowOutwardRounded";
import StarRounded from "@mui/icons-material/StarRounded";

import type { AppLocale } from "@modular-commerce/types";
import { formatCurrency } from "@modular-commerce/shared-utils";
import { Button } from "@modular-commerce/ui";

import type {
  StoreConfigurationResponse,
  StorefrontProductCard,
} from "@/lib/api";

const productLabels = {
  ar: {
    browseAll: "استعرض المجموعة الكاملة",
    cta: "اكتشف التفاصيل",
    intro:
      "تجربة منتجات أكثر هدوءاً واتزاناً، مع حضور بصري أقرب إلى صفحات العلامات الجمالية الراقية.",
    kicker: "مختارات المتجر",
    subtitle:
      "مجموعات يومية مصاغة بلغة بصرية هادئة مع تركيز أكبر على الصورة، الاسم، والسعر.",
    title: "منتجات مرتبة كطقوس يومية لا كشبكة بيع تقليدية.",
    viewCheckout: "إتمام الطلب",
  },
  en: {
    browseAll: "Browse the full collection",
    cta: "Discover details",
    intro:
      "A calmer product experience with more breathing room, softer tones, and a stronger beauty-editorial rhythm.",
    kicker: "Store selection",
    subtitle:
      "Curated daily rituals presented with more space for image, naming, and price clarity.",
    title: "Products arranged like rituals instead of a generic commerce grid.",
    viewCheckout: "Checkout",
  },
} as const;

function buildMediaBackground(
  imageUrl: string | null | undefined,
  fallback: string,
) {
  if (!imageUrl) {
    return fallback;
  }

  return `linear-gradient(180deg, rgba(29, 44, 29, 0.06), rgba(29, 44, 29, 0.32)), url(${imageUrl})`;
}

type Props = {
  locale: AppLocale;
  products: StorefrontProductCard[];
  storeConfig: StoreConfigurationResponse;
};

export function StorefrontProductsView({
  locale,
  products,
  storeConfig,
}: Props) {
  const labels = productLabels[locale];
  const leadProduct = products[0] ?? null;
  const shellBorder = alpha("#c8d1c1", 0.72);

  return (
    <Box
      sx={{
        overflow: "hidden",
        pb: { md: 14, xs: 10 },
        position: "relative",
        pt: { md: 4, xs: 2 },
        "&::before": {
          background:
            "radial-gradient(circle at top center, rgba(223, 231, 213, 0.46), transparent 26%), repeating-linear-gradient(90deg, rgba(219, 211, 195, 0.1) 0px, rgba(219, 211, 195, 0.1) 24px, transparent 24px, transparent 104px)",
          content: '""',
          inset: 0,
          opacity: 0.66,
          pointerEvents: "none",
          position: "absolute",
        },
      }}
    >
      <Container>
        <Stack spacing={{ md: 7, xs: 5 }}>
          <Grid alignItems="stretch" container spacing={3}>
            <Grid size={{ lg: 7, xs: 12 }}>
              <Box
                sx={{
                  background:
                    "linear-gradient(180deg, rgba(250,245,236,0.96), rgba(246,240,231,0.92))",
                  border: `1px solid ${shellBorder}`,
                  borderRadius: { md: "48px", xs: "32px" },
                  boxShadow: "0 24px 54px rgba(83, 99, 74, 0.08)",
                  height: "100%",
                  p: { md: 5.5, xs: 3 },
                }}
              >
                <Stack
                  justifyContent="space-between"
                  spacing={5}
                  sx={{ height: "100%" }}
                >
                  <Stack spacing={2.25}>
                    <Typography variant="overline">{labels.kicker}</Typography>
                    <Typography
                      sx={{ maxWidth: 720, textWrap: "balance" }}
                      variant="h1"
                    >
                      {labels.title}
                    </Typography>
                    <Typography
                      color="text.secondary"
                      sx={{ maxWidth: 620 }}
                      variant="subtitle1"
                    >
                      {labels.intro}
                    </Typography>
                  </Stack>

                  <Stack direction={{ sm: "row", xs: "column" }} spacing={1.5}>
                    <Button href={`/${locale}/checkout`} size="lg">
                      {labels.viewCheckout}
                    </Button>
                    <Box
                      component="a"
                      href={`/${locale}/products`}
                      sx={{
                        alignItems: "center",
                        backgroundColor: alpha("#4e6245", 0.08),
                        borderRadius: 999,
                        color: "text.primary",
                        display: "inline-flex",
                        gap: 0.75,
                        minHeight: 52,
                        px: 2,
                        py: 1,
                        textDecoration: "none",
                      }}
                    >
                      <Typography sx={{ fontWeight: 600 }} variant="body2">
                        {labels.browseAll}
                      </Typography>
                      <ArrowOutwardRounded sx={{ fontSize: 18 }} />
                    </Box>
                  </Stack>
                </Stack>
              </Box>
            </Grid>

            <Grid size={{ lg: 5, xs: 12 }}>
              <Box
                sx={{
                  background:
                    "linear-gradient(180deg, rgba(224, 232, 214, 0.96), rgba(214, 224, 203, 0.84))",
                  border: `1px solid ${shellBorder}`,
                  borderRadius: { md: "56px", xs: "34px" },
                  boxShadow: "0 24px 54px rgba(83, 99, 74, 0.11)",
                  minHeight: { md: 500, xs: 360 },
                  overflow: "hidden",
                  p: { md: 3.25, xs: 2.5 },
                }}
              >
                <Box
                  sx={{
                    background: buildMediaBackground(
                      leadProduct?.imageUrl,
                      "radial-gradient(circle at top center, rgba(236, 243, 228, 0.42), transparent 34%), linear-gradient(150deg, rgba(219, 229, 207, 0.92), rgba(236, 226, 210, 0.94))",
                    ),
                    backgroundPosition: "center",
                    backgroundSize: "cover",
                    borderRadius: { md: "46px", xs: "28px" },
                    height: "100%",
                    minHeight: { md: 430, xs: 300 },
                    overflow: "hidden",
                    position: "relative",
                  }}
                >
                  <Box
                    sx={{
                      background:
                        "linear-gradient(180deg, rgba(255,255,255,0.04), rgba(28, 42, 31, 0.72))",
                      inset: 0,
                      position: "absolute",
                    }}
                  />
                  <Stack
                    justifyContent="space-between"
                    sx={{
                      color: "#f5f1e8",
                      height: "100%",
                      p: 3,
                      position: "relative",
                      zIndex: 1,
                    }}
                  >
                    <Typography
                      sx={{ color: "rgba(245,241,232,0.76)" }}
                      variant="overline"
                    >
                      {storeConfig.storeName}
                    </Typography>
                    <Stack spacing={0.75} sx={{ maxWidth: 320 }}>
                      <Typography
                        sx={{ color: "#f5f1e8", textWrap: "balance" }}
                        variant="h3"
                      >
                        {leadProduct?.name ?? storeConfig.storeName}
                      </Typography>
                      <Typography
                        sx={{ color: "rgba(245,241,232,0.84)" }}
                        variant="body2"
                      >
                        {leadProduct?.shortDescription ?? labels.subtitle}
                      </Typography>
                    </Stack>
                  </Stack>
                </Box>
              </Box>
            </Grid>
          </Grid>

          <Grid container spacing={3}>
            {products.map((product, index) => (
              <Grid key={product.id} size={{ lg: 4, md: 6, xs: 12 }}>
                <Box
                  sx={{
                    background:
                      index % 2 === 0
                        ? "linear-gradient(180deg, rgba(250,245,236,0.96), rgba(246,240,231,0.92))"
                        : "linear-gradient(180deg, rgba(247,241,231,0.96), rgba(243,236,224,0.92))",
                    border: `1px solid ${shellBorder}`,
                    borderRadius: { md: "44px", xs: "30px" },
                    boxShadow: "0 18px 46px rgba(83, 99, 74, 0.08)",
                    height: "100%",
                    overflow: "hidden",
                    p: { md: 2.5, xs: 2 },
                    transition:
                      "transform 220ms ease, box-shadow 220ms ease, border-color 220ms ease",
                    "&:hover": {
                      borderColor: alpha("#4e6245", 0.38),
                      boxShadow: "0 28px 56px rgba(64, 78, 57, 0.12)",
                      transform: "translateY(-4px)",
                    },
                  }}
                >
                  <Stack spacing={2.5} sx={{ height: "100%" }}>
                    <Box
                      sx={{
                        background: buildMediaBackground(
                          product.imageUrl,
                          index % 2 === 0
                            ? "radial-gradient(circle at top center, rgba(236, 243, 228, 0.38), transparent 34%), linear-gradient(150deg, rgba(214, 225, 201, 0.94), rgba(236, 226, 210, 0.94))"
                            : "radial-gradient(circle at top center, rgba(236, 243, 228, 0.38), transparent 34%), linear-gradient(150deg, rgba(236, 226, 210, 0.94), rgba(214, 225, 201, 0.94))",
                        ),
                        backgroundPosition: "center",
                        backgroundSize: "cover",
                        borderRadius: { md: "42px", xs: "26px" },
                        minHeight: 410,
                        overflow: "hidden",
                        position: "relative",
                      }}
                    >
                      <Box
                        sx={{
                          background:
                            "linear-gradient(180deg, rgba(255,255,255,0.02), rgba(28, 42, 31, 0.5))",
                          inset: 0,
                          position: "absolute",
                        }}
                      />

                      <Stack
                        justifyContent="space-between"
                        sx={{
                          color: "#f5f1e8",
                          height: "100%",
                          p: 2.5,
                          position: "relative",
                          zIndex: 1,
                        }}
                      >
                        <Typography
                          sx={{ color: "rgba(245,241,232,0.76)" }}
                          variant="overline"
                        >
                          {product.categoryName ??
                            storeConfig.countryName[locale]}
                        </Typography>

                        <Stack
                          direction="row"
                          justifyContent="space-between"
                          spacing={2}
                        >
                          <Stack spacing={0.5} sx={{ minWidth: 0 }}>
                            <Typography
                              sx={{ color: "#f5f1e8", textWrap: "balance" }}
                              variant="h5"
                            >
                              {product.name}
                            </Typography>
                            <Typography
                              sx={{ color: "rgba(245,241,232,0.84)" }}
                              variant="body2"
                            >
                              {formatCurrency(
                                product.price,
                                locale,
                                storeConfig.currencyCode,
                              )}
                            </Typography>
                          </Stack>
                          <Stack
                            alignItems="flex-end"
                            spacing={0.5}
                            sx={{ flexShrink: 0 }}
                          >
                            <Stack direction="row" spacing={0.25}>
                              {Array.from({ length: 5 }).map((_, starIndex) => (
                                <StarRounded
                                  key={starIndex}
                                  sx={{ color: "#efd28d", fontSize: 16 }}
                                />
                              ))}
                            </Stack>
                            <Typography
                              sx={{ color: "rgba(245,241,232,0.84)" }}
                              variant="caption"
                            >
                              {["4.9", "5.0", "4.8"][index % 3]}
                            </Typography>
                          </Stack>
                        </Stack>
                      </Stack>
                    </Box>

                    <Stack spacing={1.25} sx={{ flex: 1 }}>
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
                        {product.shortDescription ?? labels.subtitle}
                      </Typography>
                      <Stack
                        direction={{ sm: "row", xs: "column" }}
                        spacing={1.25}
                      >
                        <Button
                          href={`/${locale}/products/${product.slug}`}
                          size="sm"
                        >
                          {labels.cta}
                        </Button>
                        <Button
                          href={`/${locale}/checkout`}
                          size="sm"
                          variant="secondary"
                        >
                          {labels.viewCheckout}
                        </Button>
                      </Stack>
                    </Stack>
                  </Stack>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Stack>
      </Container>
    </Box>
  );
}
