"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import {
  Alert,
  alpha,
  Box,
  Divider,
  FormControlLabel,
  Paper,
  Radio,
  RadioGroup,
  Skeleton,
  Stack,
  Step,
  StepLabel,
  Stepper,
  TextField,
  Typography,
} from "@mui/material";
import CheckCircleRounded from "@mui/icons-material/CheckCircleRounded";
import CreditCardRounded from "@mui/icons-material/CreditCardRounded";
import LocalAtmRounded from "@mui/icons-material/LocalAtmRounded";
import LockRounded from "@mui/icons-material/LockRounded";
import ShoppingBagRounded from "@mui/icons-material/ShoppingBagRounded";

import type { AppLocale } from "@modular-commerce/types";
import { formatCurrency } from "@modular-commerce/shared-utils";
import { Button, useSnackbar } from "@modular-commerce/ui";

import type {
  CartSnapshot,
  CheckoutCapabilities,
  CustomerAccount,
  CustomerAddressSummary,
  StoreConfigurationResponse,
} from "@/lib/api";
import {
  getCart,
  getCheckoutCapabilities,
  getCurrentCustomer,
  getCustomerAddresses,
  submitCheckout,
} from "@/lib/api";
import {
  clearStoredCartId,
  getStoredCartId,
  setStoredCartId,
} from "@/lib/cart-storage";

const localizedLabels = {
  ar: {
    continueShopping: "تابع التسوق",
    empty: "السلة فارغة. أضف منتجاً أولاً قبل متابعة الطلب.",
    emptyTitle: "لا يوجد منتجات",
    intro:
      "تدفق شراء أكثر هدوءاً مع وضوح أفضل للعناوين والدفع وملخص الطلب داخل لغة بصرية مستوحاة من تصميم الجمال والعناية.",
    orderSummary: "ملخص الطلب",
    paymentMethod: "طريقة الدفع",
    placeOrder: "تأكيد الطلب",
    savedAddresses: "العناوين المحفوظة",
    secureBadge: "بياناتك مشفرة وآمنة",
    shippingDetails: "بيانات الشحن",
    shipping: "الشحن",
    stepCart: "السلة",
    stepPayment: "الدفع",
    stepShipping: "الشحن",
    subtotal: "المجموع الفرعي",
    tax: "الضريبة",
    title: "إتمام الطلب",
    total: "الإجمالي",
    cod: "الدفع عند الاستلام",
    codDesc: "ادفع نقداً عند استلام طلبك",
    meps: "بطاقة ائتمان / MEPS",
    mepsDesc: "ادفع ببطاقتك عبر البوابة المحلية",
  },
  en: {
    continueShopping: "Continue shopping",
    empty: "Your cart is empty. Add a product before continuing to checkout.",
    emptyTitle: "Nothing here yet",
    intro:
      "A calmer checkout flow with more space around address selection, payment choice, and order review.",
    orderSummary: "Order summary",
    paymentMethod: "Payment method",
    placeOrder: "Place order",
    savedAddresses: "Saved addresses",
    secureBadge: "Your data is encrypted & secure",
    shippingDetails: "Shipping details",
    shipping: "Shipping",
    stepCart: "Cart",
    stepPayment: "Payment",
    stepShipping: "Shipping",
    subtotal: "Subtotal",
    tax: "Tax",
    title: "Checkout",
    total: "Total",
    cod: "Cash on Delivery",
    codDesc: "Pay cash when your order arrives",
    meps: "Credit Card / MEPS",
    mepsDesc: "Pay with your card via local gateway",
  },
} as const;

const paymentIcons: Record<string, ReactNode> = {
  cod: <LocalAtmRounded />,
  meps: <CreditCardRounded />,
};

function buildMediaBackground(
  imageUrl: string | null | undefined,
  fallback: string,
) {
  if (!imageUrl) {
    return fallback;
  }

  return `linear-gradient(180deg, rgba(29, 44, 29, 0.06), rgba(29, 44, 29, 0.22)), url(${imageUrl})`;
}

type CheckoutWorkspaceProps = {
  locale: AppLocale;
  storeConfig: StoreConfigurationResponse;
};

export function CheckoutWorkspace({
  locale,
  storeConfig,
}: CheckoutWorkspaceProps) {
  const labels = localizedLabels[locale];
  const shellBorder = alpha("#c8d1c1", 0.72);
  const [cart, setCart] = useState<CartSnapshot | null>(null);
  const [capabilities, setCapabilities] = useState<CheckoutCapabilities | null>(
    null,
  );
  const [customer, setCustomer] = useState<CustomerAccount | null>(null);
  const [savedAddresses, setSavedAddresses] = useState<
    CustomerAddressSummary[]
  >([]);
  const [selectedAddressId, setSelectedAddressId] = useState<string | null>(
    null,
  );
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { showSnackbar } = useSnackbar();

  const schema = useMemo(
    () =>
      z.object({
        addressLine: z
          .string()
          .min(
            6,
            locale === "ar"
              ? "العنوان يجب أن يكون 6 أحرف على الأقل"
              : "Address must be at least 6 characters",
          ),
        city: z
          .string()
          .min(2, locale === "ar" ? "المدينة مطلوبة" : "City is required"),
        fullName: z
          .string()
          .min(
            2,
            locale === "ar" ? "الاسم الكامل مطلوب" : "Full name is required",
          ),
        notes: z.string().optional(),
        paymentMethod: z.enum(["cod", "meps"]),
        phone: z
          .string()
          .min(
            9,
            locale === "ar"
              ? "رقم الهاتف يجب أن يكون 9 أرقام على الأقل"
              : "Phone must be at least 9 digits",
          ),
      }),
    [locale],
  );

  const form = useForm<z.infer<typeof schema>>({
    defaultValues: {
      addressLine: "",
      city: locale === "ar" ? "عمّان" : "Amman",
      fullName: "",
      notes: "",
      paymentMethod: "cod",
      phone: "",
    },
    mode: "onBlur",
    resolver: zodResolver(schema),
  });

  useEffect(() => {
    let mounted = true;

    async function load() {
      const [cartSnapshot, checkoutCapabilities] = await Promise.all([
        getCart(locale, getStoredCartId() ?? undefined),
        getCheckoutCapabilities(),
      ]);

      let currentCustomer: CustomerAccount | null = null;
      let addresses: CustomerAddressSummary[] = [];

      try {
        currentCustomer = await getCurrentCustomer();
        addresses = await getCustomerAddresses();
      } catch {
        currentCustomer = null;
        addresses = [];
      }

      if (!mounted) return;

      setStoredCartId(cartSnapshot.cartId);
      setCart(cartSnapshot);
      setCapabilities(checkoutCapabilities);
      setCustomer(currentCustomer);
      setSavedAddresses(addresses);

      if (checkoutCapabilities.paymentMethods[0] === "meps") {
        form.setValue("paymentMethod", "meps");
      }

      if (currentCustomer) {
        form.setValue("fullName", currentCustomer.fullName);
        form.setValue("phone", currentCustomer.phoneNumber);
      }
    }

    void load();
    return () => {
      mounted = false;
    };
  }, [form, locale]);

  async function onSubmit(values: z.infer<typeof schema>) {
    if (!cart) return;
    setBusy(true);
    setError(null);

    try {
      const result = await submitCheckout({
        addressLine: values.addressLine,
        cartId: cart.cartId,
        city: values.city,
        fullName: values.fullName,
        locale,
        paymentMethod: values.paymentMethod,
        phone: values.phone,
        ...(values.notes ? { notes: values.notes } : {}),
      });

      clearStoredCartId();
      window.location.assign(result.redirectUrl ?? result.successUrl);
    } catch (submissionError) {
      const msg =
        submissionError instanceof Error
          ? submissionError.message
          : "Unable to submit checkout.";
      setError(msg);
      showSnackbar(msg, "error");
      setBusy(false);
    }
  }

  const handleSubmit = form.handleSubmit((values) => {
    void onSubmit(values);
  });

  if (!cart || !capabilities) {
    return (
      <Stack spacing={4}>
        <Skeleton height={52} sx={{ maxWidth: 420 }} />
        <Skeleton height={148} sx={{ borderRadius: 6 }} variant="rounded" />
        <Stack direction={{ lg: "row", xs: "column" }} spacing={3}>
          <Stack spacing={3} sx={{ flex: 1 }}>
            <Skeleton height={220} sx={{ borderRadius: 6 }} variant="rounded" />
            <Skeleton height={260} sx={{ borderRadius: 6 }} variant="rounded" />
            <Skeleton height={220} sx={{ borderRadius: 6 }} variant="rounded" />
          </Stack>
          <Skeleton
            height={360}
            sx={{ borderRadius: 6, width: { lg: 380, xs: "100%" } }}
            variant="rounded"
          />
        </Stack>
      </Stack>
    );
  }

  if (cart.items.length === 0) {
    return (
      <Box
        sx={{
          background:
            "linear-gradient(180deg, rgba(250,245,236,0.96), rgba(246,240,231,0.92))",
          border: `1px solid ${shellBorder}`,
          borderRadius: { md: "44px", xs: "30px" },
          boxShadow: "0 22px 48px rgba(83, 99, 74, 0.08)",
          py: { md: 10, xs: 8 },
          px: { md: 4, xs: 2.5 },
          textAlign: "center",
        }}
      >
        <Box
          sx={{
            alignItems: "center",
            backgroundColor: "#dfe7d5",
            borderRadius: "50%",
            display: "inline-flex",
            height: 108,
            justifyContent: "center",
            mb: 3,
            width: 108,
          }}
        >
          <ShoppingBagRounded sx={{ color: "primary.main", fontSize: 44 }} />
        </Box>
        <Typography sx={{ fontWeight: 650, mb: 1 }} variant="h4">
          {labels.emptyTitle}
        </Typography>
        <Typography
          color="text.secondary"
          sx={{ marginInline: "auto", maxWidth: 420, mb: 3 }}
          variant="body2"
        >
          {labels.empty}
        </Typography>
        <Button href={`/${locale}/products`} size="lg">
          {labels.continueShopping}
        </Button>
      </Box>
    );
  }

  const selectedPayment = form.watch("paymentMethod");
  const isArabic = locale === "ar";

  return (
    <Stack
      spacing={4}
      sx={{
        overflow: "hidden",
        position: "relative",
        "&::before": {
          background:
            "radial-gradient(circle at top center, rgba(223, 231, 213, 0.42), transparent 26%), repeating-linear-gradient(90deg, rgba(219, 211, 195, 0.1) 0px, rgba(219, 211, 195, 0.1) 24px, transparent 24px, transparent 104px)",
          content: '""',
          inset: 0,
          opacity: 0.5,
          pointerEvents: "none",
          position: "absolute",
        },
      }}
    >
      <Box
        sx={{
          background:
            "linear-gradient(180deg, rgba(250,245,236,0.96), rgba(246,240,231,0.92))",
          border: `1px solid ${shellBorder}`,
          borderRadius: { md: "44px", xs: "30px" },
          boxShadow: "0 22px 48px rgba(83, 99, 74, 0.08)",
          p: { md: 4.5, xs: 3 },
        }}
      >
        <Stack spacing={3}>
          <Stack spacing={1.25} sx={{ maxWidth: 760 }}>
            <Typography variant="overline">{storeConfig.storeName}</Typography>
            <Typography sx={{ textWrap: "balance" }} variant="h2">
              {labels.title}
            </Typography>
            <Typography color="text.secondary" variant="subtitle1">
              {labels.intro}
            </Typography>
          </Stack>

          <Stepper
            activeStep={1}
            alternativeLabel
            sx={{
              "& .MuiStepLabel-label": { fontSize: "0.82rem", fontWeight: 600 },
              "& .MuiStepIcon-root.Mui-active": { color: "primary.main" },
              "& .MuiStepIcon-root.Mui-completed": { color: "success.main" },
            }}
          >
            <Step completed>
              <StepLabel>{labels.stepCart}</StepLabel>
            </Step>
            <Step>
              <StepLabel>{labels.stepShipping}</StepLabel>
            </Step>
            <Step>
              <StepLabel>{labels.stepPayment}</StepLabel>
            </Step>
          </Stepper>
        </Stack>
      </Box>

      <Stack direction={{ lg: "row", xs: "column" }} spacing={3}>
        <Box sx={{ flex: 1 }}>
          <form onSubmit={(event) => void handleSubmit(event)}>
            <Stack spacing={3}>
              {customer && savedAddresses.length > 0 ? (
                <Box
                  sx={{
                    background:
                      "linear-gradient(180deg, rgba(250,245,236,0.96), rgba(246,240,231,0.92))",
                    border: `1px solid ${shellBorder}`,
                    borderRadius: { md: "40px", xs: "28px" },
                    boxShadow: "0 18px 44px rgba(83, 99, 74, 0.08)",
                    p: { md: 3.5, xs: 3 },
                  }}
                >
                  <Stack spacing={2.5}>
                    <Typography variant="h5">
                      {labels.savedAddresses}
                    </Typography>
                    <Stack
                      direction={{ sm: "row", xs: "column" }}
                      spacing={1.5}
                    >
                      {savedAddresses.map((address) => {
                        const isSelected = selectedAddressId === address.id;

                        return (
                          <Paper
                            key={address.id}
                            onClick={() => {
                              setSelectedAddressId(address.id);
                              form.setValue("addressLine", address.addressLine);
                              form.setValue("city", address.city);
                              form.setValue("fullName", address.fullName);
                              form.setValue("phone", address.phoneNumber);
                            }}
                            sx={{
                              backgroundColor: isSelected
                                ? "#eef4e6"
                                : "#f3ece0",
                              border: "1px solid",
                              borderColor: isSelected
                                ? "primary.main"
                                : shellBorder,
                              borderRadius: { md: "28px", xs: "22px" },
                              cursor: "pointer",
                              flex: 1,
                              p: 2.25,
                              position: "relative",
                              transition:
                                "transform 180ms ease, border-color 180ms ease, box-shadow 180ms ease",
                              "&:hover": {
                                boxShadow: "0 14px 28px rgba(64, 78, 57, 0.08)",
                                transform: "translateY(-2px)",
                              },
                            }}
                          >
                            {isSelected ? (
                              <CheckCircleRounded
                                sx={{
                                  color: "primary.main",
                                  fontSize: 20,
                                  position: "absolute",
                                  right: 14,
                                  top: 14,
                                }}
                              />
                            ) : null}
                            <Stack spacing={0.75}>
                              <Typography
                                sx={{ color: "text.primary", fontWeight: 600 }}
                                variant="body1"
                              >
                                {address.label ?? address.city}
                              </Typography>
                              <Typography
                                color="text.secondary"
                                variant="body2"
                              >
                                {address.fullName}
                              </Typography>
                              <Typography
                                color="text.secondary"
                                variant="body2"
                              >
                                {address.addressLine}
                              </Typography>
                            </Stack>
                          </Paper>
                        );
                      })}
                    </Stack>
                  </Stack>
                </Box>
              ) : null}

              <Box
                sx={{
                  background:
                    "linear-gradient(180deg, rgba(250,245,236,0.96), rgba(246,240,231,0.92))",
                  border: `1px solid ${shellBorder}`,
                  borderRadius: { md: "40px", xs: "28px" },
                  boxShadow: "0 18px 44px rgba(83, 99, 74, 0.08)",
                  p: { md: 3.5, xs: 3 },
                }}
              >
                <Stack spacing={2.5}>
                  <Typography variant="h5">{labels.shippingDetails}</Typography>
                  <Stack spacing={2.25}>
                    {capabilities.fields.map((field) => {
                      const key = field.key as keyof z.infer<typeof schema>;
                      const errorMessage = form.formState.errors[key]?.message;

                      return (
                        <TextField
                          {...form.register(key)}
                          error={Boolean(errorMessage)}
                          fullWidth
                          helperText={errorMessage}
                          key={field.key}
                          label={field.label[locale]}
                          multiline={field.type === "textarea"}
                          {...(field.type === "textarea" ? { rows: 3 } : {})}
                        />
                      );
                    })}
                  </Stack>
                </Stack>
              </Box>

              <Box
                sx={{
                  background:
                    "linear-gradient(180deg, rgba(250,245,236,0.96), rgba(246,240,231,0.92))",
                  border: `1px solid ${shellBorder}`,
                  borderRadius: { md: "40px", xs: "28px" },
                  boxShadow: "0 18px 44px rgba(83, 99, 74, 0.08)",
                  p: { md: 3.5, xs: 3 },
                }}
              >
                <Stack spacing={2.5}>
                  <Typography variant="h5">{labels.paymentMethod}</Typography>
                  <RadioGroup
                    {...form.register("paymentMethod")}
                    value={selectedPayment}
                  >
                    <Stack spacing={1.5}>
                      {capabilities.paymentMethods.map((method) => {
                        const isMethodSelected = selectedPayment === method;
                        const methodLabel =
                          method === "cod" ? labels.cod : labels.meps;
                        const methodDesc =
                          method === "cod" ? labels.codDesc : labels.mepsDesc;

                        return (
                          <Paper
                            key={method}
                            onClick={() =>
                              form.setValue(
                                "paymentMethod",
                                method as "cod" | "meps",
                              )
                            }
                            sx={{
                              backgroundColor: isMethodSelected
                                ? "#eef4e6"
                                : "#f3ece0",
                              border: "1px solid",
                              borderColor: isMethodSelected
                                ? "primary.main"
                                : shellBorder,
                              borderRadius: { md: "28px", xs: "22px" },
                              cursor: "pointer",
                              p: 2.25,
                              transition:
                                "transform 180ms ease, border-color 180ms ease, box-shadow 180ms ease",
                              "&:hover": {
                                boxShadow: "0 14px 28px rgba(64, 78, 57, 0.08)",
                                transform: "translateY(-2px)",
                              },
                            }}
                          >
                            <Stack
                              alignItems="center"
                              direction="row"
                              spacing={2}
                            >
                              <Box
                                sx={{
                                  alignItems: "center",
                                  backgroundColor: isMethodSelected
                                    ? alpha("#4e6245", 0.12)
                                    : "rgba(255,255,255,0.7)",
                                  borderRadius: "50%",
                                  color: isMethodSelected
                                    ? "primary.main"
                                    : "text.secondary",
                                  display: "inline-flex",
                                  flexShrink: 0,
                                  height: 46,
                                  justifyContent: "center",
                                  width: 46,
                                }}
                              >
                                {paymentIcons[method] ?? <CreditCardRounded />}
                              </Box>
                              <Box sx={{ flex: 1 }}>
                                <FormControlLabel
                                  control={<Radio size="small" />}
                                  label={
                                    <Stack spacing={0.35}>
                                      <Typography
                                        sx={{
                                          color: "text.primary",
                                          fontWeight: 600,
                                        }}
                                        variant="body1"
                                      >
                                        {methodLabel}
                                      </Typography>
                                      <Typography
                                        color="text.secondary"
                                        variant="body2"
                                      >
                                        {methodDesc}
                                      </Typography>
                                    </Stack>
                                  }
                                  sx={{ m: 0 }}
                                  value={method}
                                />
                              </Box>
                            </Stack>
                          </Paper>
                        );
                      })}
                    </Stack>
                  </RadioGroup>
                </Stack>
              </Box>

              {error ? <Alert severity="error">{error}</Alert> : null}

              <Button fullWidth loading={busy} size="lg" type="submit">
                {labels.placeOrder}
              </Button>

              <Stack
                alignItems="center"
                direction="row"
                justifyContent="center"
                spacing={1}
              >
                <LockRounded sx={{ color: "text.secondary", fontSize: 16 }} />
                <Typography color="text.secondary" variant="caption">
                  {labels.secureBadge}
                </Typography>
              </Stack>
            </Stack>
          </form>
        </Box>

        <Box
          sx={{
            alignSelf: "flex-start",
            position: { lg: "sticky" },
            top: { lg: 100 },
            width: { lg: 380, xs: "100%" },
          }}
        >
          <Box
            sx={{
              background:
                "linear-gradient(180deg, rgba(250,245,236,0.96), rgba(246,240,231,0.92))",
              border: `1px solid ${shellBorder}`,
              borderRadius: { md: "40px", xs: "28px" },
              boxShadow: "0 20px 46px rgba(83, 99, 74, 0.08)",
              p: { md: 3.5, xs: 3 },
            }}
          >
            <Stack spacing={2.5}>
              <Stack spacing={0.75}>
                <Typography variant="overline">
                  {labels.orderSummary}
                </Typography>
                <Typography sx={{ textWrap: "balance" }} variant="h4">
                  {isArabic
                    ? "مراجعة الطلب قبل التأكيد"
                    : "Review before confirmation"}
                </Typography>
              </Stack>

              <Stack spacing={1.5}>
                {cart.items.map((item, index) => (
                  <Stack key={item.cartItemId} direction="row" spacing={1.25}>
                    <Box
                      sx={{
                        background: buildMediaBackground(
                          item.imageUrl,
                          index % 2 === 0
                            ? "radial-gradient(circle at top center, rgba(236, 243, 228, 0.38), transparent 34%), linear-gradient(150deg, rgba(218, 228, 205, 0.92), rgba(236, 226, 210, 0.94))"
                            : "radial-gradient(circle at top center, rgba(236, 243, 228, 0.38), transparent 34%), linear-gradient(150deg, rgba(236, 226, 210, 0.94), rgba(218, 228, 205, 0.92))",
                        ),
                        backgroundPosition: "center",
                        backgroundSize: "cover",
                        borderRadius: { md: "22px", xs: "18px" },
                        flexShrink: 0,
                        height: 72,
                        width: 72,
                      }}
                    />
                    <Stack
                      direction="row"
                      justifyContent="space-between"
                      spacing={1.5}
                      sx={{ flex: 1, minWidth: 0 }}
                    >
                      <Box sx={{ minWidth: 0 }}>
                        <Typography
                          sx={{
                            color: "text.primary",
                            fontWeight: 600,
                            textWrap: "balance",
                          }}
                          variant="body1"
                        >
                          {item.productName}
                        </Typography>
                        <Typography color="text.secondary" variant="body2">
                          {item.quantity} x{" "}
                          {formatCurrency(
                            item.unitPrice,
                            locale,
                            storeConfig.currencyCode,
                          )}
                        </Typography>
                      </Box>
                      <Typography
                        sx={{ flexShrink: 0, fontWeight: 700 }}
                        variant="body1"
                      >
                        {formatCurrency(
                          item.lineTotal,
                          locale,
                          storeConfig.currencyCode,
                        )}
                      </Typography>
                    </Stack>
                  </Stack>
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
                <Stack spacing={1.5}>
                  <Stack direction="row" justifyContent="space-between">
                    <Typography color="text.secondary">
                      {labels.subtotal}
                    </Typography>
                    <Typography fontWeight={600}>
                      {formatCurrency(
                        cart.summary.subtotal,
                        locale,
                        storeConfig.currencyCode,
                      )}
                    </Typography>
                  </Stack>
                  <Stack direction="row" justifyContent="space-between">
                    <Typography color="text.secondary">
                      {labels.shipping}
                    </Typography>
                    <Typography fontWeight={600}>
                      {formatCurrency(
                        cart.summary.shipping,
                        locale,
                        storeConfig.currencyCode,
                      )}
                    </Typography>
                  </Stack>
                  <Stack direction="row" justifyContent="space-between">
                    <Typography color="text.secondary">{labels.tax}</Typography>
                    <Typography fontWeight={600}>
                      {formatCurrency(
                        cart.summary.tax,
                        locale,
                        storeConfig.currencyCode,
                      )}
                    </Typography>
                  </Stack>
                  <Divider />
                  <Stack direction="row" justifyContent="space-between">
                    <Typography variant="h6">{labels.total}</Typography>
                    <Typography sx={{ color: "primary.main" }} variant="h6">
                      {formatCurrency(
                        cart.summary.total,
                        locale,
                        storeConfig.currencyCode,
                      )}
                    </Typography>
                  </Stack>
                </Stack>
              </Box>

              <Button fullWidth href={`/${locale}/products`} variant="ghost">
                {labels.continueShopping}
              </Button>
            </Stack>
          </Box>
        </Box>
      </Stack>
    </Stack>
  );
}
