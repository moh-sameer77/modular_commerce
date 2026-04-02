"use client";

import {
  Box,
  Breadcrumbs,
  Container,
  Grid,
  Stack,
  Typography,
} from "@mui/material";
import NavigateNextRounded from "@mui/icons-material/NavigateNextRounded";
import LocalShippingRounded from "@mui/icons-material/LocalShippingRounded";
import ShieldRounded from "@mui/icons-material/ShieldRounded";
import SpaRounded from "@mui/icons-material/SpaRounded";

import type { AppLocale } from "@modular-commerce/types";
import { formatCurrency } from "@modular-commerce/shared-utils";
import { Badge, Button } from "@modular-commerce/ui";

import { AddToCartButton } from "@/components/add-to-cart-button";
import type {
  StoreConfigurationResponse,
  StorefrontProductDetail,
} from "@/lib/api";

type Props = {
  locale: AppLocale;
  product: StorefrontProductDetail;
  storeConfig: StoreConfigurationResponse;
};

function buildMediaBackground(
  imageUrl: string | null | undefined,
  fallback: string,
) {
  if (!imageUrl) {
    return fallback;
  }

  return `linear-gradient(180deg, rgba(28, 42, 31, 0.06), rgba(28, 42, 31, 0.34)), url(${imageUrl})`;
}

export function ProductDetailView({ locale, product, storeConfig }: Props) {
  const savingsPercent = product.compareAtPrice
    ? Math.round(
        ((product.compareAtPrice - product.price) / product.compareAtPrice) *
          100,
      )
    : null;

  const isArabic = locale === "ar";
  const shellBorder = "rgba(201, 210, 195, 0.74)";
  const highlights = [
    {
      body: isArabic
        ? "مساحة أوضح للاسم والسعر والوصف لتبدو الصفحة أقرب إلى عرض تحريري لمنتج العناية."
        : "A clearer layout for image, naming, and pricing so the page feels more editorial than transactional.",
      icon: <SpaRounded fontSize="small" />,
      title: isArabic ? "عرض هادئ للمنتج" : "Editorial presentation",
    },
    {
      body: isArabic
        ? `رسوم الشحن ${formatCurrency(storeConfig.shippingFee, locale, storeConfig.currencyCode)} وتظهر بوضوح قبل إتمام الطلب.`
        : `Shipping is ${formatCurrency(storeConfig.shippingFee, locale, storeConfig.currencyCode)} and remains visible before checkout.`,
      icon: <LocalShippingRounded fontSize="small" />,
      title: isArabic ? "شحن واضح" : "Transparent shipping",
    },
    {
      body: isArabic
        ? "الدفع الآمن والوسائل المحلية يبقيان جزءاً من التجربة بدون ازدحام بصري."
        : "Secure payment and local checkout options stay visible without crowding the page.",
      icon: <ShieldRounded fontSize="small" />,
      title: isArabic ? "ثقة في الدفع" : "Payment confidence",
    },
  ];

  return (
    <Box
      sx={{
        overflow: "hidden",
        pb: { md: 14, xs: 10 },
        position: "relative",
        pt: { md: 3, xs: 2 },
        "&::before": {
          background:
            "radial-gradient(circle at top center, rgba(223, 231, 213, 0.42), transparent 26%), repeating-linear-gradient(90deg, rgba(219, 211, 195, 0.1) 0px, rgba(219, 211, 195, 0.1) 24px, transparent 24px, transparent 104px)",
          content: '""',
          inset: 0,
          opacity: 0.66,
          pointerEvents: "none",
          position: "absolute",
        },
      }}
    >
      <Container>
        <Stack spacing={{ md: 5, xs: 4 }}>
          <Breadcrumbs
            separator={
              <NavigateNextRounded
                fontSize="small"
                sx={{ color: "text.secondary" }}
              />
            }
          >
            <Typography
              color="text.secondary"
              component="a"
              href={`/${locale}`}
              sx={{
                "&:hover": { color: "primary.main" },
                transition: "color 150ms",
              }}
              variant="body2"
            >
              {isArabic ? "الرئيسية" : "Home"}
            </Typography>
            <Typography
              color="text.secondary"
              component="a"
              href={`/${locale}/products`}
              sx={{
                "&:hover": { color: "primary.main" },
                transition: "color 150ms",
              }}
              variant="body2"
            >
              {isArabic ? "المنتجات" : "Products"}
            </Typography>
            <Typography color="text.primary" fontWeight={600} variant="body2">
              {product.name}
            </Typography>
          </Breadcrumbs>

          <Grid alignItems="stretch" container spacing={3}>
            <Grid size={{ lg: 7, xs: 12 }}>
              <Stack spacing={3}>
                <Box
                  sx={{
                    background: buildMediaBackground(
                      product.imageUrl,
                      "radial-gradient(circle at top center, rgba(236, 243, 228, 0.42), transparent 34%), linear-gradient(150deg, rgba(218, 228, 205, 0.94), rgba(236, 226, 210, 0.94))",
                    ),
                    backgroundPosition: "center",
                    backgroundSize: "cover",
                    border: `1px solid ${shellBorder}`,
                    borderRadius: { md: "56px", xs: "34px" },
                    boxShadow: "0 28px 66px rgba(83, 99, 74, 0.12)",
                    minHeight: { lg: 720, xs: 440 },
                    overflow: "hidden",
                    position: "relative",
                  }}
                >
                  <Box
                    sx={{
                      background:
                        "linear-gradient(180deg, rgba(255,255,255,0.03), rgba(28, 42, 31, 0.68))",
                      inset: 0,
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
                    <Stack direction="row" flexWrap="wrap" gap={1}>
                      {product.categories.map((category) => (
                        <Box
                          key={category.id}
                          sx={{
                            backdropFilter: "blur(10px)",
                            backgroundColor: "rgba(245,241,232,0.12)",
                            border: "1px solid rgba(245,241,232,0.18)",
                            borderRadius: 999,
                            color: "#f5f1e8",
                            px: 1.5,
                            py: 0.75,
                          }}
                        >
                          <Typography
                            sx={{
                              color: "#f5f1e8",
                              fontSize: "0.72rem",
                              fontWeight: 700,
                            }}
                          >
                            {category.name}
                          </Typography>
                        </Box>
                      ))}
                    </Stack>

                    <Stack spacing={1} sx={{ maxWidth: 420 }}>
                      <Typography
                        sx={{ color: "rgba(245,241,232,0.74)" }}
                        variant="overline"
                      >
                        {product.categoryName ?? storeConfig.storeName}
                      </Typography>
                      <Typography
                        sx={{ color: "#f5f1e8", textWrap: "balance" }}
                        variant="h2"
                      >
                        {product.name}
                      </Typography>
                      <Typography
                        sx={{ color: "rgba(245,241,232,0.84)" }}
                        variant="body2"
                      >
                        {product.shortDescription}
                      </Typography>
                    </Stack>
                  </Stack>
                </Box>

                <Box
                  sx={{
                    background:
                      "linear-gradient(180deg, rgba(250,245,236,0.96), rgba(246,240,231,0.92))",
                    border: `1px solid ${shellBorder}`,
                    borderRadius: { md: "40px", xs: "28px" },
                    boxShadow: "0 20px 46px rgba(83, 99, 74, 0.08)",
                    p: { md: 4, xs: 3 },
                  }}
                >
                  <Stack spacing={2.25}>
                    <Typography variant="overline">
                      {isArabic ? "عن المنتج" : "About this ritual"}
                    </Typography>
                    <Typography
                      sx={{ maxWidth: 620, textWrap: "balance" }}
                      variant="h3"
                    >
                      {isArabic
                        ? "منتج مصاغ ليظهر بوضوح داخل تجربة شراء أهدأ وأكثر توازناً."
                        : "A product page shaped to feel calmer, clearer, and more brand-led."}
                    </Typography>
                    <Typography
                      color="text.secondary"
                      sx={{ maxWidth: 640 }}
                      variant="subtitle1"
                    >
                      {product.description ?? product.shortDescription}
                    </Typography>
                  </Stack>
                </Box>
              </Stack>
            </Grid>

            <Grid size={{ lg: 5, xs: 12 }}>
              <Stack
                spacing={3}
                sx={{ position: { lg: "sticky" }, top: { lg: 100 } }}
              >
                <Box
                  sx={{
                    background:
                      "linear-gradient(180deg, rgba(250,245,236,0.96), rgba(246,240,231,0.92))",
                    border: `1px solid ${shellBorder}`,
                    borderRadius: { md: "40px", xs: "28px" },
                    boxShadow: "0 20px 46px rgba(83, 99, 74, 0.08)",
                    p: { md: 4, xs: 3 },
                  }}
                >
                  <Stack spacing={2.5}>
                    <Stack spacing={1}>
                      <Typography variant="overline">
                        {product.categoryName ??
                          storeConfig.countryName[locale]}
                      </Typography>
                      <Typography sx={{ textWrap: "balance" }} variant="h3">
                        {product.name}
                      </Typography>
                      <Typography color="text.secondary" variant="body2">
                        {product.shortDescription}
                      </Typography>
                    </Stack>

                    <Stack spacing={0.75}>
                      <Stack
                        alignItems="baseline"
                        direction="row"
                        spacing={1.5}
                      >
                        <Typography sx={{ color: "primary.main" }} variant="h2">
                          {formatCurrency(
                            product.price,
                            locale,
                            storeConfig.currencyCode,
                          )}
                        </Typography>
                        {savingsPercent ? (
                          <Badge variant="solid">
                            {isArabic
                              ? `خصم ${savingsPercent}%`
                              : `SAVE ${savingsPercent}%`}
                          </Badge>
                        ) : null}
                      </Stack>
                      {product.compareAtPrice ? (
                        <Typography
                          color="text.secondary"
                          sx={{ textDecoration: "line-through" }}
                          variant="body2"
                        >
                          {formatCurrency(
                            product.compareAtPrice,
                            locale,
                            storeConfig.currencyCode,
                          )}
                        </Typography>
                      ) : null}
                    </Stack>

                    <Stack direction="row" flexWrap="wrap" gap={1}>
                      {product.categories.map((category) => (
                        <Badge key={category.id} variant="ghost">
                          {category.name}
                        </Badge>
                      ))}
                    </Stack>

                    <Box
                      sx={{
                        background:
                          "linear-gradient(180deg, rgba(243,236,224,0.94), rgba(239,231,218,0.92))",
                        border: `1px solid ${shellBorder}`,
                        borderRadius: { md: "28px", xs: "22px" },
                        p: 2.25,
                      }}
                    >
                      <Stack spacing={0.75}>
                        <Typography variant="overline">
                          {product.sku}
                        </Typography>
                        <Typography
                          sx={{ color: "text.primary", fontWeight: 600 }}
                          variant="body1"
                        >
                          {isArabic
                            ? "جاهز للإضافة إلى السلة"
                            : "Ready to add to cart"}
                        </Typography>
                        <Typography color="text.secondary" variant="body2">
                          {isArabic
                            ? "واجهة أكثر هدوءاً للمنتج مع إبقاء كل معلومات القرار الشرائي واضحة وسهلة المسح."
                            : "A calmer product layout that still keeps every purchase decision point visible and easy to scan."}
                        </Typography>
                      </Stack>
                    </Box>

                    <Stack
                      direction={{ sm: "row", xs: "column" }}
                      spacing={1.5}
                    >
                      <AddToCartButton locale={locale} productId={product.id} />
                      <Button href={`/${locale}/cart`} variant="secondary">
                        {isArabic ? "عرض السلة" : "View cart"}
                      </Button>
                    </Stack>
                  </Stack>
                </Box>

                <Box
                  sx={{
                    background:
                      "linear-gradient(180deg, rgba(223,231,213,0.95), rgba(216,226,204,0.84))",
                    border: `1px solid ${shellBorder}`,
                    borderRadius: { md: "40px", xs: "28px" },
                    boxShadow: "0 20px 46px rgba(83, 99, 74, 0.1)",
                    p: { md: 4, xs: 3 },
                  }}
                >
                  <Stack spacing={2.25}>
                    <Typography
                      sx={{ color: "text.primary", fontWeight: 600 }}
                      variant="h6"
                    >
                      {isArabic ? "لماذا هذا العرض؟" : "Why this layout?"}
                    </Typography>
                    {highlights.map((item) => (
                      <Stack key={item.title} direction="row" spacing={1.5}>
                        <Box
                          sx={{
                            alignItems: "center",
                            backgroundColor: "rgba(255,255,255,0.74)",
                            borderRadius: "50%",
                            color: "primary.main",
                            display: "inline-flex",
                            flexShrink: 0,
                            height: 44,
                            justifyContent: "center",
                            width: 44,
                          }}
                        >
                          {item.icon}
                        </Box>
                        <Stack spacing={0.5}>
                          <Typography
                            sx={{ color: "text.primary", fontWeight: 600 }}
                            variant="body1"
                          >
                            {item.title}
                          </Typography>
                          <Typography color="text.secondary" variant="body2">
                            {item.body}
                          </Typography>
                        </Stack>
                      </Stack>
                    ))}
                  </Stack>
                </Box>
              </Stack>
            </Grid>
          </Grid>
        </Stack>
      </Container>
    </Box>
  );
}
