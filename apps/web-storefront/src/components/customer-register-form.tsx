"use client";

import { useState, type FormEvent } from "react";

import { useRouter } from "next/navigation";

import {
  Alert,
  Box,
  Checkbox,
  FormControlLabel,
  Grid,
  IconButton,
  InputAdornment,
  LinearProgress,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import VisibilityOffRounded from "@mui/icons-material/VisibilityOffRounded";
import VisibilityRounded from "@mui/icons-material/VisibilityRounded";

import type { AppLocale } from "@modular-commerce/types";
import { Badge, Button, useSnackbar } from "@modular-commerce/ui";

import { registerCustomer } from "@/lib/api";

function getPasswordStrength(password: string): {
  color: "error" | "warning" | "success";
  label: string;
  value: number;
} {
  if (password.length === 0) return { color: "error", label: "", value: 0 };
  if (password.length < 6) return { color: "error", label: "Weak", value: 25 };
  if (password.length < 8)
    return { color: "warning", label: "Fair", value: 50 };
  const hasUpper = /[A-Z]/.test(password);
  const hasNumber = /\d/.test(password);
  const hasSpecial = /[!@#$%^&*]/.test(password);
  const score = [hasUpper, hasNumber, hasSpecial].filter(Boolean).length;
  if (score >= 2) return { color: "success", label: "Strong", value: 100 };
  return { color: "warning", label: "Good", value: 75 };
}

export function CustomerRegisterForm({ locale }: { locale: AppLocale }) {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { showSnackbar } = useSnackbar();
  const [nameError, setNameError] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const strength = getPasswordStrength(password);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError(null);

    try {
      await registerCustomer({ fullName, password, phoneNumber });
      showSnackbar(
        locale === "ar"
          ? "تم إنشاء حسابك بنجاح!"
          : "Account created successfully!",
        "success",
      );
      router.replace(`/${locale}/account`);
      router.refresh();
    } catch (registerError) {
      setError(
        registerError instanceof Error
          ? registerError.message
          : locale === "ar"
            ? "تعذر إنشاء الحساب."
            : "Unable to register.",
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
                "linear-gradient(180deg, rgba(250,245,236,0.96), rgba(246,240,231,0.92))",
              border: "1px solid rgba(201, 210, 195, 0.72)",
              borderRadius: { md: "48px", xs: "32px" },
              boxShadow: "0 22px 48px rgba(83, 99, 74, 0.08)",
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
                <Badge>{isArabic ? "عميل جديد" : "New customer"}</Badge>
                <Typography sx={{ textWrap: "balance" }} variant="h2">
                  {isArabic
                    ? "ابدأ تجربة شراء أهدأ من أول تسجيل."
                    : "Start with the same calmer aesthetic from the first signup."}
                </Typography>
                <Typography color="text.secondary" variant="subtitle1">
                  {isArabic
                    ? "إنشاء الحساب جزء من تجربة المتجر الجديدة: أقل ضوضاء، أوضح في الحقول، وأكثر راحة على الجوال."
                    : "Account creation now follows the same editorial storefront tone: less noise, clearer fields, and a more mobile-friendly rhythm."}
                </Typography>
              </Stack>

              <Stack spacing={1.25}>
                {[
                  isArabic ? "حفظ العناوين" : "Save addresses",
                  isArabic ? "الوصول إلى الطلبات" : "Track your orders",
                  isArabic
                    ? "إتمام أسرع للطلبات القادمة"
                    : "Move faster through repeat checkout",
                ].map((item) => (
                  <Box
                    key={item}
                    sx={{
                      backgroundColor: "rgba(243,236,224,0.92)",
                      border: "1px solid rgba(201, 210, 195, 0.62)",
                      borderRadius: 999,
                      px: 2.25,
                      py: 1.25,
                    }}
                  >
                    <Typography
                      sx={{ color: "text.primary", fontWeight: 600 }}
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
                "linear-gradient(180deg, rgba(223,231,213,0.95), rgba(216,226,204,0.84))",
              border: "1px solid rgba(201, 210, 195, 0.72)",
              borderRadius: { md: "48px", xs: "32px" },
              boxShadow: "0 22px 48px rgba(83, 99, 74, 0.1)",
              p: { md: 4.5, xs: 3 },
            }}
          >
            <Stack spacing={3}>
              <Stack spacing={1}>
                <Typography variant="overline">
                  {isArabic ? "إنشاء حساب" : "Create account"}
                </Typography>
                <Typography sx={{ textWrap: "balance" }} variant="h3">
                  {isArabic ? "أنشئ حسابك" : "Open your account"}
                </Typography>
                <Typography color="text.secondary" variant="body2">
                  {isArabic
                    ? "أنشئ حسابك للحصول على تجربة تسوق أسرع مع عناوين وطلبات محفوظة."
                    : "Create your account for a faster shopping experience with saved addresses and orders."}
                </Typography>
              </Stack>

              <form onSubmit={(event) => void handleSubmit(event)}>
                <Stack spacing={2.5}>
                  <TextField
                    error={Boolean(nameError)}
                    fullWidth
                    helperText={nameError}
                    label={isArabic ? "الاسم الكامل" : "Full name"}
                    onBlur={() => {
                      if (fullName.length > 0 && fullName.length < 2) {
                        setNameError(
                          isArabic ? "الاسم مطلوب" : "Name is required",
                        );
                      } else {
                        setNameError("");
                      }
                    }}
                    onChange={(event) => setFullName(event.target.value)}
                    placeholder={isArabic ? "أحمد محمد" : "John Doe"}
                    value={fullName}
                  />

                  <TextField
                    error={Boolean(phoneError)}
                    fullWidth
                    helperText={phoneError}
                    label={isArabic ? "رقم الهاتف" : "Phone number"}
                    onBlur={() => {
                      if (phoneNumber.length > 0 && phoneNumber.length < 9) {
                        setPhoneError(
                          isArabic ? "9 أرقام على الأقل" : "At least 9 digits",
                        );
                      } else {
                        setPhoneError("");
                      }
                    }}
                    onChange={(event) => setPhoneNumber(event.target.value)}
                    placeholder="07XXXXXXXX"
                    value={phoneNumber}
                  />

                  <Box>
                    <TextField
                      error={Boolean(passwordError)}
                      fullWidth
                      helperText={passwordError}
                      label={isArabic ? "كلمة المرور" : "Password"}
                      onBlur={() => {
                        if (password.length > 0 && password.length < 6) {
                          setPasswordError(
                            isArabic
                              ? "6 أحرف على الأقل"
                              : "At least 6 characters",
                          );
                        } else {
                          setPasswordError("");
                        }
                      }}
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

                    {password.length > 0 ? (
                      <Stack
                        alignItems="center"
                        direction="row"
                        spacing={1.5}
                        sx={{ mt: 1.25 }}
                      >
                        <LinearProgress
                          color={strength.color}
                          sx={{ borderRadius: 99, flex: 1, height: 5 }}
                          value={strength.value}
                          variant="determinate"
                        />
                        <Typography
                          color={`${strength.color}.main`}
                          sx={{ fontWeight: 600, minWidth: 40 }}
                          variant="caption"
                        >
                          {strength.label}
                        </Typography>
                      </Stack>
                    ) : null}
                  </Box>

                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={agreedToTerms}
                        onChange={(event) =>
                          setAgreedToTerms(event.target.checked)
                        }
                        size="small"
                      />
                    }
                    label={
                      <Typography color="text.secondary" variant="body2">
                        {isArabic
                          ? "أوافق على الشروط والأحكام وسياسة الخصوصية"
                          : "I agree to the Terms of Service and Privacy Policy"}
                      </Typography>
                    }
                  />

                  {error ? <Alert severity="error">{error}</Alert> : null}

                  <Stack direction={{ sm: "row", xs: "column" }} spacing={1.5}>
                    <Button
                      disabled={!agreedToTerms}
                      loading={busy}
                      type="submit"
                    >
                      {isArabic ? "إنشاء الحساب" : "Create account"}
                    </Button>
                    <Button
                      href={`/${locale}/account/login`}
                      variant="secondary"
                    >
                      {isArabic ? "لديك حساب؟" : "Already have an account?"}
                    </Button>
                  </Stack>
                </Stack>
              </form>
            </Stack>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
}
