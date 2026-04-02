import {
  alpha,
  Box,
  Container,
  Divider,
  Grid,
  Stack,
  Typography,
} from "@mui/material";
import CheckCircleRounded from "@mui/icons-material/CheckCircleRounded";
import LocalShippingRounded from "@mui/icons-material/LocalShippingRounded";
import StorefrontRounded from "@mui/icons-material/StorefrontRounded";

import { formatCurrency } from "@modular-commerce/shared-utils";
import { Badge, Button } from "@modular-commerce/ui";

import { getOrderByNumber, getStoreConfiguration } from "@/lib/api";
import { resolveLocale } from "@/lib/resolve-locale";

export default async function CheckoutSuccessPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ orderNumber?: string }>;
}) {
  const { locale } = await params;
  const { orderNumber } = await searchParams;
  const resolvedLocale = resolveLocale(locale);

  if (!orderNumber) {
    return null;
  }

  const [storeConfig, order] = await Promise.all([
    getStoreConfiguration(),
    getOrderByNumber(orderNumber),
  ]);
  const isArabic = resolvedLocale === "ar";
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
            "radial-gradient(circle at top center, rgba(223, 231, 213, 0.42), transparent 26%), repeating-linear-gradient(90deg, rgba(219, 211, 195, 0.1) 0px, rgba(219, 211, 195, 0.1) 24px, transparent 24px, transparent 104px)",
          content: '""',
          inset: 0,
          opacity: 0.56,
          pointerEvents: "none",
          position: "absolute",
        },
      }}
    >
      <Container>
        <Stack spacing={4}>
          <Box
            sx={{
              background:
                "linear-gradient(135deg, #4e6245 0%, #617556 56%, #849673 100%)",
              border: "1px solid rgba(237,242,230,0.08)",
              borderRadius: { md: "48px", xs: "32px" },
              boxShadow: "0 24px 56px rgba(83, 99, 74, 0.16)",
              color: "#edf2e6",
              overflow: "hidden",
              p: { md: 5, xs: 3 },
              position: "relative",
            }}
          >
            <Box
              sx={{
                backgroundColor: "rgba(255,255,255,0.06)",
                borderRadius: "50%",
                height: 220,
                position: "absolute",
                right: -40,
                top: -60,
                width: 220,
              }}
            />

            <Stack
              alignItems="center"
              spacing={2.25}
              sx={{ position: "relative", textAlign: "center", zIndex: 1 }}
            >
              <Box
                sx={{
                  alignItems: "center",
                  backgroundColor: "#edf2e6",
                  borderRadius: "50%",
                  color: "#4e6245",
                  display: "inline-flex",
                  height: 78,
                  justifyContent: "center",
                  width: 78,
                }}
              >
                <CheckCircleRounded sx={{ fontSize: 40 }} />
              </Box>
              <Typography
                sx={{ color: "#edf2e6", textWrap: "balance" }}
                variant="h2"
              >
                {isArabic
                  ? "تم استلام طلبك بنجاح"
                  : "Your order has been received"}
              </Typography>
              <Typography
                sx={{ color: "rgba(237,242,230,0.84)", maxWidth: 560 }}
                variant="subtitle1"
              >
                {isArabic
                  ? `شكراً لتسوقك معنا، ${order.customerName}. سنبدأ تجهيز الطلب الآن ضمن نفس التجربة الهادئة والواضحة التي رافقتك حتى الدفع.`
                  : `Thank you for your purchase, ${order.customerName}. We are now processing your order inside the same calmer, more polished storefront flow.`}
              </Typography>
            </Stack>
          </Box>

          <Grid container spacing={3}>
            <Grid size={{ lg: 7, xs: 12 }}>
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
                <Stack spacing={3}>
                  <Stack direction="row" flexWrap="wrap" gap={3}>
                    <Box>
                      <Typography color="text.secondary" variant="overline">
                        {isArabic ? "رقم الطلب" : "Order number"}
                      </Typography>
                      <Typography
                        sx={{ fontWeight: 650, mt: 0.5 }}
                        variant="subtitle2"
                      >
                        {order.orderNumber}
                      </Typography>
                    </Box>
                    <Box>
                      <Typography color="text.secondary" variant="overline">
                        {isArabic ? "طريقة الدفع" : "Payment method"}
                      </Typography>
                      <Typography
                        sx={{ fontWeight: 650, mt: 0.5 }}
                        variant="subtitle2"
                      >
                        {order.payment.method.toUpperCase()}
                      </Typography>
                    </Box>
                    <Box>
                      <Typography color="text.secondary" variant="overline">
                        {isArabic ? "حالة الطلب" : "Status"}
                      </Typography>
                      <Box sx={{ mt: 0.5 }}>
                        <Badge variant="soft">{order.status}</Badge>
                      </Box>
                    </Box>
                  </Stack>

                  <Divider />

                  <Stack spacing={1.5}>
                    <Typography sx={{ fontWeight: 600 }} variant="subtitle2">
                      {isArabic ? "المنتجات المطلوبة" : "Items ordered"}
                    </Typography>
                    {order.items.map((item, index) => (
                      <Box
                        key={item.id}
                        sx={{
                          backgroundColor:
                            index % 2 === 0
                              ? "#f3ece0"
                              : alpha("#dfe7d5", 0.62),
                          border: `1px solid ${shellBorder}`,
                          borderRadius: { md: "28px", xs: "22px" },
                          p: 2.25,
                        }}
                      >
                        <Stack
                          alignItems={{ sm: "center", xs: "flex-start" }}
                          direction={{ sm: "row", xs: "column" }}
                          justifyContent="space-between"
                          spacing={1.5}
                        >
                          <Box sx={{ minWidth: 0 }}>
                            <Typography
                              sx={{ fontWeight: 600 }}
                              variant="subtitle2"
                            >
                              {item.productName}
                            </Typography>
                            <Typography color="text.secondary" variant="body2">
                              {item.quantity} x{" "}
                              {formatCurrency(
                                item.unitPrice,
                                resolvedLocale,
                                order.currencyCode,
                              )}
                            </Typography>
                          </Box>
                          <Typography sx={{ flexShrink: 0, fontWeight: 700 }}>
                            {formatCurrency(
                              item.lineTotal,
                              resolvedLocale,
                              order.currencyCode,
                            )}
                          </Typography>
                        </Stack>
                      </Box>
                    ))}
                  </Stack>
                </Stack>
              </Box>
            </Grid>

            <Grid size={{ lg: 5, xs: 12 }}>
              <Stack spacing={3}>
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
                    <Typography variant="h4">
                      {isArabic ? "ملخص الطلب" : "Order summary"}
                    </Typography>
                    <Box
                      sx={{
                        backgroundColor: "#f3ece0",
                        borderRadius: 5,
                        p: 2.25,
                      }}
                    >
                      <Stack spacing={1.5}>
                        <Stack direction="row" justifyContent="space-between">
                          <Typography color="text.secondary">
                            {isArabic ? "المجموع الفرعي" : "Subtotal"}
                          </Typography>
                          <Typography fontWeight={600}>
                            {formatCurrency(
                              order.subtotal,
                              resolvedLocale,
                              storeConfig.currencyCode,
                            )}
                          </Typography>
                        </Stack>
                        <Stack direction="row" justifyContent="space-between">
                          <Typography color="text.secondary">
                            {isArabic ? "الشحن" : "Shipping"}
                          </Typography>
                          <Typography fontWeight={600}>
                            {formatCurrency(
                              order.shipping,
                              resolvedLocale,
                              storeConfig.currencyCode,
                            )}
                          </Typography>
                        </Stack>
                        <Stack
                          alignItems="center"
                          direction="row"
                          justifyContent="space-between"
                        >
                          <Typography color="text.secondary">
                            {isArabic ? "الضريبة" : "Tax"}
                          </Typography>
                          <Stack
                            alignItems="center"
                            direction="row"
                            spacing={1}
                          >
                            <Typography fontWeight={600}>
                              {formatCurrency(
                                order.tax,
                                resolvedLocale,
                                storeConfig.currencyCode,
                              )}
                            </Typography>
                            {order.subtotal > 0 ? (
                              <Badge variant="ghost">
                                {((order.tax / order.subtotal) * 100).toFixed(
                                  0,
                                )}
                                %
                              </Badge>
                            ) : null}
                          </Stack>
                        </Stack>
                        <Divider />
                        <Stack direction="row" justifyContent="space-between">
                          <Typography variant="h6">
                            {isArabic ? "الإجمالي" : "Total"}
                          </Typography>
                          <Typography
                            sx={{ color: "primary.main" }}
                            variant="h6"
                          >
                            {formatCurrency(
                              order.total,
                              resolvedLocale,
                              storeConfig.currencyCode,
                            )}
                          </Typography>
                        </Stack>
                      </Stack>
                    </Box>
                  </Stack>
                </Box>

                <Box
                  sx={{
                    backgroundColor: "#dfe7d5",
                    borderRadius: 6,
                    p: { md: 4, xs: 3 },
                  }}
                >
                  <Stack spacing={2}>
                    <Stack alignItems="center" direction="row" spacing={1.5}>
                      <Box
                        sx={{
                          alignItems: "center",
                          backgroundColor: "rgba(255,255,255,0.74)",
                          borderRadius: "50%",
                          display: "inline-flex",
                          height: 42,
                          justifyContent: "center",
                          width: 42,
                        }}
                      >
                        <LocalShippingRounded
                          sx={{ color: "primary.main", fontSize: 20 }}
                        />
                      </Box>
                      <Typography sx={{ fontWeight: 600 }} variant="subtitle2">
                        {isArabic
                          ? "تابع طلبك من الحساب"
                          : "Track this order from your account"}
                      </Typography>
                    </Stack>
                    <Typography color="text.secondary" variant="body2">
                      {isArabic
                        ? "يمكنك متابعة حالة الطلب والعودة للتسوق أو مراجعة الطلبات السابقة من لوحة حسابك."
                        : "You can track status updates, return to the catalog, or review previous purchases from your account dashboard."}
                    </Typography>
                    <Button
                      href={`/${resolvedLocale}/account`}
                      variant="secondary"
                    >
                      {isArabic ? "الذهاب إلى حسابي" : "Go to my account"}
                    </Button>
                    <Button
                      href={`/${resolvedLocale}/products`}
                      startIcon={<StorefrontRounded />}
                      variant="ghost"
                    >
                      {isArabic ? "متابعة التسوق" : "Continue shopping"}
                    </Button>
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
