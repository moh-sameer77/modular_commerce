"use client";

import { startTransition, useState, type FormEvent } from "react";

import { useRouter } from "next/navigation";

import {
  Alert,
  alpha,
  Box,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Grid,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import type { AppLocale } from "@modular-commerce/types";
import { formatCurrency } from "@modular-commerce/shared-utils";
import { Badge, Button, useSnackbar } from "@modular-commerce/ui";

import type {
  CustomerAccount,
  CustomerAddressSummary,
  CustomerOrderSummary,
  StoreConfigurationResponse,
} from "@/lib/api";
import { createCustomerAddress, logoutCustomer } from "@/lib/api";

const statusColors: Record<
  string,
  "default" | "error" | "info" | "primary" | "secondary" | "success" | "warning"
> = {
  cancelled: "error",
  confirmed: "success",
  delivered: "success",
  "payment-pending": "warning",
  pending: "warning",
  processing: "info",
  shipped: "info",
};

type CustomerAccountDashboardProps = {
  addresses: CustomerAddressSummary[];
  customer: CustomerAccount;
  locale: AppLocale;
  orders: CustomerOrderSummary[];
  storeConfig: StoreConfigurationResponse;
};

export function CustomerAccountDashboard({
  addresses,
  customer,
  locale,
  orders,
  storeConfig,
}: CustomerAccountDashboardProps) {
  const router = useRouter();
  const shellBorder = alpha("#c8d1c1", 0.72);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [logoutDialogOpen, setLogoutDialogOpen] = useState(false);
  const { showSnackbar } = useSnackbar();
  const [addressForm, setAddressForm] = useState({
    addressLine: "",
    city: locale === "ar" ? "عمّان" : "Amman",
    fullName: customer.fullName,
    label: locale === "ar" ? "المنزل" : "Home",
    landmark: "",
    phoneNumber: customer.phoneNumber,
  });

  async function handleCreateAddress(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError(null);

    try {
      await createCustomerAddress(addressForm);
      showSnackbar(
        locale === "ar" ? "تم حفظ العنوان!" : "Address saved!",
        "success",
      );
      startTransition(() => router.refresh());
    } catch (addressError) {
      setError(
        addressError instanceof Error
          ? addressError.message
          : locale === "ar"
            ? "تعذر حفظ العنوان."
            : "Unable to save address.",
      );
    } finally {
      setBusy(false);
    }
  }

  async function handleLogout() {
    setBusy(true);
    setLogoutDialogOpen(false);
    try {
      await logoutCustomer();
      showSnackbar(
        locale === "ar" ? "تم تسجيل الخروج" : "Logged out successfully",
        "info",
      );
    } finally {
      router.replace(`/${locale}`);
      router.refresh();
      setBusy(false);
    }
  }

  const isArabic = locale === "ar";

  return (
    <Stack
      spacing={4}
      sx={{
        overflow: "hidden",
        pb: 14,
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
      <Grid alignItems="stretch" container spacing={3}>
        <Grid size={{ lg: 7, xs: 12 }}>
          <Box
            sx={{
              background:
                "linear-gradient(135deg, #4e6245 0%, #617556 56%, #849673 100%)",
              border: "1px solid rgba(237,242,230,0.08)",
              borderRadius: { md: "48px", xs: "32px" },
              boxShadow: "0 24px 56px rgba(83, 99, 74, 0.16)",
              color: "#edf2e6",
              height: "100%",
              p: { md: 5, xs: 3 },
              position: "relative",
              overflow: "hidden",
            }}
          >
            <Box
              sx={{
                backgroundColor: "rgba(255,255,255,0.06)",
                borderRadius: "50%",
                height: 220,
                position: "absolute",
                right: -60,
                top: -70,
                width: 220,
              }}
            />

            <Stack
              justifyContent="space-between"
              spacing={5}
              sx={{ height: "100%", position: "relative", zIndex: 1 }}
            >
              <Stack spacing={2.25}>
                <Typography
                  sx={{ color: "rgba(237,242,230,0.74)" }}
                  variant="overline"
                >
                  {customer.phoneNumber}
                </Typography>
                <Typography
                  sx={{ color: "#edf2e6", textWrap: "balance" }}
                  variant="h2"
                >
                  {isArabic
                    ? `مرحباً، ${customer.fullName}`
                    : `Welcome, ${customer.fullName}`}
                </Typography>
                <Typography
                  sx={{ color: "rgba(237,242,230,0.84)", maxWidth: 620 }}
                  variant="subtitle1"
                >
                  {isArabic
                    ? "لوحة الحساب أصبحت أكثر هدوءاً واتزاناً، مع وضوح أكبر للطلبات والعناوين والإجراءات الرئيسية."
                    : "Your account now uses the same calmer editorial language, with clearer spacing for orders, addresses, and next actions."}
                </Typography>
              </Stack>

              <Stack direction={{ sm: "row", xs: "column" }} spacing={1.5}>
                <Button href={`/${locale}/checkout`} size="lg">
                  {isArabic ? "تابع الطلب" : "Continue to checkout"}
                </Button>
                <Button
                  onClick={() => setLogoutDialogOpen(true)}
                  size="lg"
                  variant="ghost"
                >
                  {isArabic ? "تسجيل الخروج" : "Log out"}
                </Button>
              </Stack>
            </Stack>
          </Box>
        </Grid>

        <Grid size={{ lg: 5, xs: 12 }}>
          <Box
            sx={{
              background:
                "linear-gradient(180deg, rgba(250,245,236,0.96), rgba(246,240,231,0.92))",
              border: `1px solid ${shellBorder}`,
              borderRadius: { md: "48px", xs: "32px" },
              boxShadow: "0 22px 48px rgba(83, 99, 74, 0.08)",
              height: "100%",
              p: { md: 4, xs: 3 },
            }}
          >
            <Stack spacing={2.5}>
              <Stack alignItems="center" direction="row" spacing={1.5}>
                <Box
                  sx={{
                    alignItems: "center",
                    background: "linear-gradient(135deg, #4e6245, #647858)",
                    borderRadius: "50%",
                    color: "#fff",
                    display: "inline-flex",
                    flexShrink: 0,
                    fontSize: "1.1rem",
                    fontWeight: 700,
                    height: 52,
                    justifyContent: "center",
                    width: 52,
                  }}
                >
                  {customer.fullName.charAt(0).toUpperCase()}
                </Box>
                <Box>
                  <Typography
                    sx={{ color: "text.primary", fontWeight: 650 }}
                    variant="subtitle1"
                  >
                    {customer.fullName}
                  </Typography>
                  <Typography color="text.secondary" variant="body2">
                    {customer.phoneNumber}
                  </Typography>
                </Box>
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
                <Stack spacing={1.25}>
                  <Typography variant="overline">
                    {isArabic ? "حالة الحساب" : "Account status"}
                  </Typography>
                  <Typography
                    sx={{ color: "text.primary", fontWeight: 600 }}
                    variant="body1"
                  >
                    {isArabic
                      ? "جاهز للعناوين والطلبات المتكررة"
                      : "Ready for saved addresses and repeat orders"}
                  </Typography>
                  <Typography color="text.secondary" variant="body2">
                    {isArabic
                      ? "كل ما تحتاجه للعودة إلى الشراء محفوظ ضمن تجربة أكثر ترتيباً وراحة."
                      : "Everything you need for returning purchases is preserved in a calmer, more organized view."}
                  </Typography>
                </Stack>
              </Box>

              <Grid container spacing={2}>
                <Grid size={{ sm: 6, xs: 12 }}>
                  <Box
                    sx={{
                      borderTop: "1px solid",
                      borderColor: "divider",
                      pt: 1.5,
                    }}
                  >
                    <Typography variant="overline">
                      {isArabic ? "الطلبات" : "Orders"}
                    </Typography>
                    <Typography
                      sx={{ color: "text.primary", fontWeight: 700, mt: 0.5 }}
                      variant="h5"
                    >
                      {String(orders.length).padStart(2, "0")}
                    </Typography>
                  </Box>
                </Grid>
                <Grid size={{ sm: 6, xs: 12 }}>
                  <Box
                    sx={{
                      borderTop: "1px solid",
                      borderColor: "divider",
                      pt: 1.5,
                    }}
                  >
                    <Typography variant="overline">
                      {isArabic ? "العناوين" : "Addresses"}
                    </Typography>
                    <Typography
                      sx={{ color: "text.primary", fontWeight: 700, mt: 0.5 }}
                      variant="h5"
                    >
                      {String(addresses.length).padStart(2, "0")}
                    </Typography>
                  </Box>
                </Grid>
              </Grid>
            </Stack>
          </Box>
        </Grid>
      </Grid>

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
            <Stack spacing={2.5}>
              <Typography variant="h4">
                {isArabic ? "الطلبات الأخيرة" : "Recent orders"}
              </Typography>

              {orders.length === 0 ? (
                <Stack spacing={2} sx={{ py: 2 }}>
                  <Typography color="text.secondary" variant="body2">
                    {isArabic ? "لا توجد طلبات حتى الآن." : "No orders yet."}
                  </Typography>
                  <Button
                    href={`/${locale}/products`}
                    size="sm"
                    variant="ghost"
                  >
                    {isArabic ? "استكشف المنتجات" : "Browse products"}
                  </Button>
                </Stack>
              ) : (
                <Stack spacing={1.5}>
                  {orders.map((order) => (
                    <Box
                      key={order.orderNumber}
                      sx={{
                        background:
                          "linear-gradient(180deg, rgba(243,236,224,0.94), rgba(239,231,218,0.92))",
                        border: `1px solid ${shellBorder}`,
                        borderRadius: { md: "28px", xs: "22px" },
                        p: 2.25,
                        transition:
                          "transform 180ms ease, border-color 180ms ease, box-shadow 180ms ease",
                        "&:hover": {
                          borderColor: alpha("#4e6245", 0.35),
                          boxShadow: "0 14px 28px rgba(64, 78, 57, 0.08)",
                          transform: "translateY(-2px)",
                        },
                      }}
                    >
                      <Stack
                        alignItems={{ sm: "center", xs: "flex-start" }}
                        direction={{ sm: "row", xs: "column" }}
                        justifyContent="space-between"
                        spacing={1.5}
                      >
                        <Stack spacing={0.75}>
                          <Typography
                            sx={{ color: "text.primary", fontWeight: 600 }}
                            variant="body1"
                          >
                            {order.orderNumber}
                          </Typography>
                          <Stack
                            alignItems="center"
                            direction="row"
                            spacing={1}
                          >
                            <Chip
                              color={statusColors[order.status] ?? "default"}
                              label={order.status}
                              size="small"
                              sx={{ fontSize: "0.68rem", height: 24 }}
                            />
                            <Typography color="text.secondary" variant="body2">
                              {order.paymentMethod.toUpperCase()}
                            </Typography>
                          </Stack>
                        </Stack>
                        <Typography
                          sx={{ color: "primary.main", fontWeight: 700 }}
                          variant="h6"
                        >
                          {formatCurrency(
                            order.total,
                            locale,
                            storeConfig.currencyCode,
                          )}
                        </Typography>
                      </Stack>
                    </Box>
                  ))}
                </Stack>
              )}
            </Stack>
          </Box>
        </Grid>

        <Grid size={{ lg: 5, xs: 12 }}>
          <Box
            sx={{
              background:
                "linear-gradient(180deg, rgba(223,231,213,0.95), rgba(216,226,204,0.84))",
              border: `1px solid ${shellBorder}`,
              borderRadius: { md: "40px", xs: "28px" },
              boxShadow: "0 20px 46px rgba(83, 99, 74, 0.1)",
              height: "100%",
              p: { md: 4, xs: 3 },
            }}
          >
            <Stack spacing={2.5}>
              <Typography
                sx={{ color: "text.primary", textWrap: "balance" }}
                variant="h4"
              >
                {isArabic
                  ? "العناوين المحفوظة للشراء السريع"
                  : "Saved addresses for faster repeat checkout"}
              </Typography>

              {addresses.length === 0 ? (
                <Typography color="text.secondary" variant="body2">
                  {isArabic
                    ? "لا توجد عناوين محفوظة حتى الآن."
                    : "No saved addresses yet."}
                </Typography>
              ) : (
                <Stack spacing={1.5}>
                  {addresses.map((address) => (
                    <Box
                      key={address.id}
                      sx={{
                        backgroundColor: "rgba(255,255,255,0.68)",
                        border: `1px solid ${alpha("#ffffff", 0.55)}`,
                        borderRadius: { md: "28px", xs: "22px" },
                        p: 2.25,
                      }}
                    >
                      <Stack spacing={1}>
                        <Stack direction="row" flexWrap="wrap" gap={1}>
                          {address.label ? (
                            <Badge variant="soft">{address.label}</Badge>
                          ) : null}
                          <Badge variant="ghost">{address.city}</Badge>
                        </Stack>
                        <Typography
                          sx={{ color: "text.primary", fontWeight: 600 }}
                          variant="body1"
                        >
                          {address.fullName}
                        </Typography>
                        <Typography color="text.secondary" variant="body2">
                          {address.addressLine}
                        </Typography>
                      </Stack>
                    </Box>
                  ))}
                </Stack>
              )}
            </Stack>
          </Box>
        </Grid>
      </Grid>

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
        <Grid container spacing={3}>
          <Grid size={{ lg: 5, xs: 12 }}>
            <Stack spacing={2.25}>
              <Typography variant="overline">
                {isArabic ? "عنوان جديد" : "New address"}
              </Typography>
              <Typography sx={{ textWrap: "balance" }} variant="h3">
                {isArabic
                  ? "أضف عنواناً جديداً داخل نفس اللغة البصرية الهادئة."
                  : "Add a new address in the same calmer visual flow."}
              </Typography>
              <Typography color="text.secondary" variant="body2">
                {isArabic
                  ? "الهدف هنا إبقاء المهام الوظيفية واضحة لكن مريحة بصرياً، حتى داخل نماذج الحساب."
                  : "The goal is to keep the utility work clear without dropping back to a colder admin-like form style."}
              </Typography>
            </Stack>
          </Grid>

          <Grid size={{ lg: 7, xs: 12 }}>
            <form onSubmit={(event) => void handleCreateAddress(event)}>
              <Stack spacing={2}>
                <TextField
                  fullWidth
                  label={isArabic ? "اسم العنوان" : "Label"}
                  onChange={(event) =>
                    setAddressForm((c) => ({ ...c, label: event.target.value }))
                  }
                  placeholder={isArabic ? "المنزل، العمل..." : "Home, Work..."}
                  value={addressForm.label}
                />
                <TextField
                  fullWidth
                  label={isArabic ? "الاسم الكامل" : "Full name"}
                  onChange={(event) =>
                    setAddressForm((c) => ({
                      ...c,
                      fullName: event.target.value,
                    }))
                  }
                  value={addressForm.fullName}
                />
                <TextField
                  fullWidth
                  label={isArabic ? "رقم الهاتف" : "Phone number"}
                  onChange={(event) =>
                    setAddressForm((c) => ({
                      ...c,
                      phoneNumber: event.target.value,
                    }))
                  }
                  value={addressForm.phoneNumber}
                />
                <TextField
                  fullWidth
                  label={isArabic ? "المدينة" : "City"}
                  onChange={(event) =>
                    setAddressForm((c) => ({ ...c, city: event.target.value }))
                  }
                  value={addressForm.city}
                />
                <TextField
                  fullWidth
                  label={isArabic ? "العنوان" : "Address line"}
                  multiline
                  onChange={(event) =>
                    setAddressForm((c) => ({
                      ...c,
                      addressLine: event.target.value,
                    }))
                  }
                  rows={3}
                  value={addressForm.addressLine}
                />
                <TextField
                  fullWidth
                  label={isArabic ? "علامة مميزة" : "Landmark"}
                  onChange={(event) =>
                    setAddressForm((c) => ({
                      ...c,
                      landmark: event.target.value,
                    }))
                  }
                  value={addressForm.landmark}
                />
                {error ? <Alert severity="error">{error}</Alert> : null}
                <Button loading={busy} type="submit">
                  {isArabic ? "حفظ العنوان" : "Save address"}
                </Button>
              </Stack>
            </form>
          </Grid>
        </Grid>
      </Box>

      <Dialog
        onClose={() => setLogoutDialogOpen(false)}
        open={logoutDialogOpen}
      >
        <DialogTitle>{isArabic ? "تسجيل الخروج" : "Log out"}</DialogTitle>
        <DialogContent>
          <DialogContentText>
            {isArabic
              ? "هل أنت متأكد أنك تريد تسجيل الخروج؟"
              : "Are you sure you want to log out?"}
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ pb: 2.5, px: 3 }}>
          <Button
            onClick={() => setLogoutDialogOpen(false)}
            size="sm"
            variant="ghost"
          >
            {isArabic ? "إلغاء" : "Cancel"}
          </Button>
          <Button
            color="error"
            loading={busy}
            onClick={() => void handleLogout()}
            size="sm"
          >
            {isArabic ? "تسجيل الخروج" : "Log out"}
          </Button>
        </DialogActions>
      </Dialog>
    </Stack>
  );
}
