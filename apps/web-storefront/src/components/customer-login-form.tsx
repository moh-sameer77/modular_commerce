"use client";

import { useState, type FormEvent } from "react";

import { useRouter } from "next/navigation";

import {
  Alert,
  Box,
  Grid,
  IconButton,
  InputAdornment,
  Stack,
  Tab,
  Tabs,
  TextField,
  Typography,
} from "@mui/material";
import PhonelinkLockRounded from "@mui/icons-material/PhonelinkLockRounded";
import SmartphoneRounded from "@mui/icons-material/SmartphoneRounded";
import VisibilityOffRounded from "@mui/icons-material/VisibilityOffRounded";
import VisibilityRounded from "@mui/icons-material/VisibilityRounded";

import type { AppLocale } from "@modular-commerce/types";
import { Badge, Button } from "@modular-commerce/ui";

import {
  loginCustomer,
  requestCustomerLoginOtp,
  verifyCustomerLoginOtp,
} from "@/lib/api";

export function CustomerLoginForm({
  locale,
  otpEnabled,
}: {
  locale: AppLocale;
  otpEnabled: boolean;
}) {
  const router = useRouter();
  const [phoneNumber, setPhoneNumber] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [otpCode, setOtpCode] = useState("");
  const [otpRequested, setOtpRequested] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loginMode, setLoginMode] = useState<"password" | "otp">("password");
  const [phoneError, setPhoneError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  function validatePhone(value: string) {
    if (value.length > 0 && value.length < 9) {
      setPhoneError(
        locale === "ar"
          ? "رقم الهاتف يجب أن يكون 9 أرقام على الأقل"
          : "Phone must be at least 9 digits",
      );
    } else {
      setPhoneError("");
    }
  }

  function validatePassword(value: string) {
    if (value.length > 0 && value.length < 6) {
      setPasswordError(
        locale === "ar"
          ? "كلمة المرور يجب أن تكون 6 أحرف على الأقل"
          : "Password must be at least 6 characters",
      );
    } else {
      setPasswordError("");
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError(null);

    try {
      await loginCustomer({ password, phoneNumber });
      router.replace(`/${locale}/account`);
      router.refresh();
    } catch (loginError) {
      setError(
        loginError instanceof Error
          ? loginError.message
          : locale === "ar"
            ? "تعذر تسجيل الدخول."
            : "Unable to sign in.",
      );
      setBusy(false);
    }
  }

  async function handleRequestOtp() {
    setBusy(true);
    setError(null);

    try {
      await requestCustomerLoginOtp({ phoneNumber });
      setOtpRequested(true);
    } catch (otpError) {
      setError(
        otpError instanceof Error
          ? otpError.message
          : locale === "ar"
            ? "تعذر إرسال الرمز."
            : "Unable to request OTP.",
      );
    } finally {
      setBusy(false);
    }
  }

  async function handleVerifyOtp() {
    setBusy(true);
    setError(null);

    try {
      await verifyCustomerLoginOtp({ code: otpCode, phoneNumber });
      router.replace(`/${locale}/account`);
      router.refresh();
    } catch (otpError) {
      setError(
        otpError instanceof Error
          ? otpError.message
          : locale === "ar"
            ? "رمز غير صحيح."
            : "Unable to verify OTP.",
      );
      setBusy(false);
    }
  }

  const isArabic = locale === "ar";

  return (
    <Box
      sx={{
        overflow: "hidden",
        position: "relative",
        py: { md: 6, xs: 3 },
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
      <Grid
        alignItems="stretch"
        container
        spacing={3}
        sx={{ marginInline: "auto", maxWidth: 1200, px: { md: 3, xs: 2 } }}
      >
        <Grid size={{ lg: 5, xs: 12 }}>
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
            }}
          >
            <Stack
              justifyContent="space-between"
              spacing={5}
              sx={{ height: "100%" }}
            >
              <Stack spacing={2.25}>
                <Badge>{isArabic ? "حساب العملاء" : "Customer account"}</Badge>
                <Typography
                  sx={{ color: "#edf2e6", textWrap: "balance" }}
                  variant="h2"
                >
                  {isArabic
                    ? "عودة هادئة إلى حسابك."
                    : "A calmer return to your account."}
                </Typography>
                <Typography
                  sx={{ color: "rgba(237,242,230,0.84)" }}
                  variant="subtitle1"
                >
                  {isArabic
                    ? "واجهة الدخول أصبحت جزءاً من نفس اللغة البصرية الجديدة: مساحات أهدأ، ألوان طبيعية، وتسلسل أوضح للخطوات."
                    : "The sign-in experience now follows the same softer editorial language with more room, calmer tones, and clearer action flow."}
                </Typography>
              </Stack>

              <Stack spacing={1.25}>
                {[
                  isArabic ? "الوصول إلى الطلبات" : "Access your orders",
                  isArabic
                    ? "إدارة العناوين المحفوظة"
                    : "Manage saved addresses",
                  isArabic
                    ? "متابعة الطلبات المتكررة بسهولة"
                    : "Return to repeat purchases faster",
                ].map((item) => (
                  <Box
                    key={item}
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
                      {item}
                    </Typography>
                  </Box>
                ))}
              </Stack>
            </Stack>
          </Box>
        </Grid>

        <Grid size={{ lg: 7, xs: 12 }}>
          <Box
            sx={{
              background:
                "linear-gradient(180deg, rgba(250,245,236,0.96), rgba(246,240,231,0.92))",
              border: "1px solid rgba(201, 210, 195, 0.72)",
              borderRadius: { md: "48px", xs: "32px" },
              boxShadow: "0 22px 48px rgba(83, 99, 74, 0.08)",
              p: { md: 4.5, xs: 3 },
            }}
          >
            <Stack spacing={3}>
              <Stack spacing={1}>
                <Typography variant="overline">
                  {isArabic ? "تسجيل الدخول" : "Sign in"}
                </Typography>
                <Typography sx={{ textWrap: "balance" }} variant="h3">
                  {isArabic ? "مرحباً بعودتك" : "Welcome back"}
                </Typography>
                <Typography color="text.secondary" variant="body2">
                  {isArabic
                    ? "سجّل دخولك للوصول إلى طلباتك وعناوينك المحفوظة."
                    : "Sign in to access your orders and saved addresses."}
                </Typography>
              </Stack>

              {otpEnabled ? (
                <Tabs
                  onChange={(_, val) => {
                    setLoginMode(val as "password" | "otp");
                    setError(null);
                  }}
                  sx={{
                    "& .MuiTab-root": {
                      fontSize: "0.88rem",
                      fontWeight: 600,
                      textTransform: "none",
                    },
                  }}
                  value={loginMode}
                >
                  <Tab
                    label={isArabic ? "كلمة المرور" : "Password"}
                    value="password"
                  />
                  <Tab
                    icon={<PhonelinkLockRounded sx={{ fontSize: 18 }} />}
                    iconPosition="start"
                    label={isArabic ? "رمز OTP" : "OTP Code"}
                    value="otp"
                  />
                </Tabs>
              ) : null}

              <TextField
                error={Boolean(phoneError)}
                fullWidth
                helperText={phoneError}
                label={isArabic ? "رقم الهاتف" : "Phone number"}
                onBlur={() => validatePhone(phoneNumber)}
                onChange={(event) => setPhoneNumber(event.target.value)}
                placeholder="07XXXXXXXX"
                value={phoneNumber}
              />

              {loginMode === "password" ? (
                <form onSubmit={(event) => void handleSubmit(event)}>
                  <Stack spacing={2.5}>
                    <TextField
                      error={Boolean(passwordError)}
                      fullWidth
                      helperText={passwordError}
                      label={isArabic ? "كلمة المرور" : "Password"}
                      onBlur={() => validatePassword(password)}
                      onChange={(event) => setPassword(event.target.value)}
                      slotProps={{
                        input: {
                          endAdornment: (
                            <InputAdornment position="end">
                              <IconButton
                                aria-label="toggle password visibility"
                                edge="end"
                                onClick={() => setShowPassword(!showPassword)}
                                size="small"
                              >
                                {showPassword ? (
                                  <VisibilityOffRounded fontSize="small" />
                                ) : (
                                  <VisibilityRounded fontSize="small" />
                                )}
                              </IconButton>
                            </InputAdornment>
                          ),
                        },
                      }}
                      type={showPassword ? "text" : "password"}
                      value={password}
                    />
                    {error && loginMode === "password" ? (
                      <Alert severity="error">{error}</Alert>
                    ) : null}
                    <Stack
                      direction={{ sm: "row", xs: "column" }}
                      spacing={1.5}
                    >
                      <Button loading={busy} type="submit">
                        {isArabic ? "تسجيل الدخول" : "Sign in"}
                      </Button>
                      <Button
                        href={`/${locale}/account/register`}
                        variant="secondary"
                      >
                        {isArabic ? "إنشاء حساب" : "Create account"}
                      </Button>
                    </Stack>
                  </Stack>
                </form>
              ) : (
                <Stack spacing={2.5}>
                  <Stack alignItems="flex-start" direction="row" spacing={1.25}>
                    <SmartphoneRounded
                      color="primary"
                      sx={{ flexShrink: 0, mt: 0.25 }}
                    />
                    <Typography color="text.secondary" variant="body2">
                      {isArabic
                        ? "سنرسل رمز تحقق لمرة واحدة إلى هاتفك."
                        : "We will send a one-time verification code to your phone."}
                    </Typography>
                  </Stack>

                  {!otpRequested ? (
                    <Button
                      loading={busy}
                      onClick={() => void handleRequestOtp()}
                    >
                      {isArabic ? "إرسال الرمز" : "Send OTP"}
                    </Button>
                  ) : (
                    <>
                      <TextField
                        fullWidth
                        label={isArabic ? "رمز التحقق" : "Verification code"}
                        onChange={(event) => setOtpCode(event.target.value)}
                        placeholder="000000"
                        slotProps={{
                          htmlInput: {
                            maxLength: 6,
                            style: {
                              fontWeight: 700,
                              letterSpacing: "0.3em",
                              textAlign: "center",
                            },
                          },
                        }}
                        value={otpCode}
                      />
                      <Button
                        loading={busy}
                        onClick={() => void handleVerifyOtp()}
                      >
                        {isArabic ? "تحقق وسجّل الدخول" : "Verify & Sign in"}
                      </Button>
                    </>
                  )}
                  {error && loginMode === "otp" ? (
                    <Alert severity="error">{error}</Alert>
                  ) : null}
                </Stack>
              )}
            </Stack>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
}
