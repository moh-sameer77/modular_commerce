"use client";

import { useEffect, useState } from "react";

import {
  alpha,
  Box,
  Divider,
  Skeleton,
  Stack,
  Typography,
} from "@mui/material";
import AddRounded from "@mui/icons-material/AddRounded";
import LocalShippingRounded from "@mui/icons-material/LocalShippingRounded";
import LockRounded from "@mui/icons-material/LockRounded";
import RemoveRounded from "@mui/icons-material/RemoveRounded";
import ShoppingBagRounded from "@mui/icons-material/ShoppingBagRounded";

import type { AppLocale } from "@modular-commerce/types";
import { formatCurrency } from "@modular-commerce/shared-utils";
import { Button, SectionHeading, useSnackbar } from "@modular-commerce/ui";

import type { CartSnapshot, StoreConfigurationResponse } from "@/lib/api";
import { getCart, removeCartItem, updateCartItem } from "@/lib/api";
import { getStoredCartId, setStoredCartId } from "@/lib/cart-storage";

const copy = {
  ar: {
    checkout: "انتقل إلى الدفع",
    continueShopping: "تابع التسوق",
    empty: "السلة فارغة حالياً.",
    emptyBody:
      "أضف منتجاتك المفضلة أولاً ثم عد لإتمام الطلب داخل تجربة أكثر هدوءاً ووضوحاً.",
    intro:
      "مراجعة الطلب أصبحت أقرب إلى صفحة تنسيق للمنتجات، مع وضوح أكبر للكميات والأسعار والإجمالي.",
    items: "العناصر",
    remove: "حذف",
    removed: "تم حذف المنتج من السلة",
    secureBadge: "دفع آمن",
    shippingBadge: "شحن واضح",
    shipping: "الشحن",
    subtotal: "المجموع الفرعي",
    summary: "ملخص السلة",
    tax: "الضريبة",
    title: "سلة المشتريات",
    total: "الإجمالي",
  },
  en: {
    checkout: "Proceed to checkout",
    continueShopping: "Continue shopping",
    empty: "Your cart is empty.",
    emptyBody:
      "Add a few favorites first, then return here for a calmer and clearer checkout review.",
    intro:
      "The cart now reads more like a curated order review, with stronger spacing around quantity, price, and totals.",
    items: "Items",
    remove: "Remove",
    removed: "Item removed from cart",
    secureBadge: "Secure checkout",
    shippingBadge: "Transparent shipping",
    shipping: "Shipping",
    subtotal: "Subtotal",
    summary: "Cart summary",
    tax: "Tax",
    title: "Shopping Cart",
    total: "Total",
  },
} as const;

function buildMediaBackground(
  imageUrl: string | null | undefined,
  fallback: string,
) {
  if (!imageUrl) {
    return fallback;
  }

  return `linear-gradient(180deg, rgba(29, 44, 29, 0.06), rgba(29, 44, 29, 0.22)), url(${imageUrl})`;
}

type CartWorkspaceProps = {
  locale: AppLocale;
  storeConfig: StoreConfigurationResponse;
};

export function CartWorkspace({ locale, storeConfig }: CartWorkspaceProps) {
  const labels = copy[locale];
  const shellBorder = alpha("#c8d1c1", 0.72);
  const [cart, setCart] = useState<CartSnapshot | null>(null);
  const [loading, setLoading] = useState(true);
  const [updatingItems, setUpdatingItems] = useState<Set<string>>(new Set());
  const { showSnackbar } = useSnackbar();

  useEffect(() => {
    let mounted = true;

    async function loadCart() {
      setLoading(true);
      const snapshot = await getCart(locale, getStoredCartId() ?? undefined);
      if (!mounted) return;
      setStoredCartId(snapshot.cartId);
      setCart(snapshot);
      setLoading(false);
    }

    void loadCart();
    return () => {
      mounted = false;
    };
  }, [locale]);

  async function sync(action: () => Promise<CartSnapshot>, itemId?: string) {
    if (itemId) {
      setUpdatingItems((prev) => new Set(prev).add(itemId));
    }

    try {
      const snapshot = await action();
      setStoredCartId(snapshot.cartId);
      setCart(snapshot);
    } finally {
      if (itemId) {
        setUpdatingItems((prev) => {
          const next = new Set(prev);
          next.delete(itemId);
          return next;
        });
      }
    }
  }

  if (loading) {
    return (
      <Stack spacing={4}>
        <Skeleton height={52} sx={{ maxWidth: 420 }} />
        <Stack direction={{ lg: "row", xs: "column" }} spacing={3}>
          <Stack spacing={3} sx={{ flex: 1 }}>
            {[1, 2].map((item) => (
              <Skeleton
                key={item}
                height={190}
                sx={{ borderRadius: 6 }}
                variant="rounded"
              />
            ))}
          </Stack>
          <Skeleton
            height={360}
            sx={{ borderRadius: 6, width: { lg: 360, xs: "100%" } }}
            variant="rounded"
          />
        </Stack>
      </Stack>
    );
  }

  if (!cart || cart.items.length === 0) {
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
          {labels.empty}
        </Typography>
        <Typography
          color="text.secondary"
          sx={{ marginInline: "auto", maxWidth: 420, mb: 3 }}
          variant="body2"
        >
          {labels.emptyBody}
        </Typography>
        <Button href={`/${locale}/products`} size="lg">
          {labels.continueShopping}
        </Button>
      </Box>
    );
  }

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
      <SectionHeading
        body={labels.intro}
        eyebrow={storeConfig.storeName}
        title={labels.title}
      />

      <Stack direction={{ lg: "row", xs: "column" }} spacing={3}>
        <Stack spacing={3} sx={{ flex: 1 }}>
          {cart.items.map((item, index) => {
            const isUpdating = updatingItems.has(item.cartItemId);

            return (
              <Box
                key={item.cartItemId}
                sx={{
                  background:
                    index % 2 === 0
                      ? "linear-gradient(180deg, rgba(250,245,236,0.96), rgba(246,240,231,0.92))"
                      : "linear-gradient(180deg, rgba(247,241,231,0.96), rgba(243,236,224,0.92))",
                  border: `1px solid ${shellBorder}`,
                  borderRadius: { md: "40px", xs: "28px" },
                  boxShadow: "0 18px 44px rgba(83, 99, 74, 0.08)",
                  opacity: isUpdating ? 0.55 : 1,
                  p: { md: 2.5, xs: 2 },
                  transition:
                    "opacity 200ms ease, transform 200ms ease, box-shadow 200ms ease",
                  "&:hover": {
                    boxShadow: "0 22px 44px rgba(64, 78, 57, 0.08)",
                    transform: "translateY(-2px)",
                  },
                }}
              >
                <Stack direction={{ sm: "row", xs: "column" }} spacing={2.5}>
                  <Box
                    sx={{
                      background: buildMediaBackground(
                        item.imageUrl,
                        "radial-gradient(circle at top center, rgba(236, 243, 228, 0.38), transparent 34%), linear-gradient(150deg, rgba(218, 228, 205, 0.92), rgba(236, 226, 210, 0.94))",
                      ),
                      backgroundPosition: "center",
                      backgroundSize: "cover",
                      borderRadius: { md: "28px", xs: "22px" },
                      flexShrink: 0,
                      height: { sm: 148, xs: 220 },
                      overflow: "hidden",
                      position: "relative",
                      width: { sm: 148, xs: "100%" },
                    }}
                  >
                    <Box
                      sx={{
                        background:
                          "linear-gradient(180deg, rgba(255,255,255,0.03), rgba(28, 42, 31, 0.44))",
                        inset: 0,
                        position: "absolute",
                      }}
                    />
                    <Box
                      sx={{
                        bottom: 16,
                        left: 16,
                        position: "absolute",
                        zIndex: 1,
                      }}
                    >
                      <Typography
                        sx={{ color: "rgba(245,241,232,0.82)" }}
                        variant="overline"
                      >
                        {item.categoryName ?? item.sku}
                      </Typography>
                    </Box>
                  </Box>

                  <Stack
                    justifyContent="space-between"
                    spacing={2}
                    sx={{ flex: 1, minWidth: 0 }}
                  >
                    <Stack spacing={0.75}>
                      <Typography color="text.secondary" variant="overline">
                        {item.categoryName ?? item.sku}
                      </Typography>
                      <Typography
                        sx={{
                          color: "text.primary",
                          fontWeight: 650,
                          textWrap: "balance",
                        }}
                        variant="h6"
                      >
                        {item.productName}
                      </Typography>
                      <Typography color="text.secondary" variant="body2">
                        {formatCurrency(
                          item.unitPrice,
                          locale,
                          storeConfig.currencyCode,
                        )}{" "}
                        {locale === "ar" ? "للقطعة" : "each"}
                      </Typography>
                    </Stack>

                    <Stack
                      alignItems={{ sm: "center", xs: "flex-start" }}
                      direction={{ sm: "row", xs: "column" }}
                      justifyContent="space-between"
                      spacing={1.5}
                    >
                      <Stack
                        alignItems="center"
                        direction="row"
                        spacing={0}
                        sx={{
                          backgroundColor: "rgba(243,236,224,0.92)",
                          border: `1px solid ${shellBorder}`,
                          borderRadius: 999,
                          overflow: "hidden",
                        }}
                      >
                        <Box
                          component="button"
                          onClick={() =>
                            void sync(
                              () =>
                                updateCartItem(item.cartItemId, {
                                  cartId: cart.cartId,
                                  locale,
                                  quantity: item.quantity - 1,
                                }),
                              item.cartItemId,
                            )
                          }
                          sx={{
                            alignItems: "center",
                            backgroundColor: "transparent",
                            border: "none",
                            color: "text.primary",
                            cursor: "pointer",
                            display: "flex",
                            height: 40,
                            justifyContent: "center",
                            width: 40,
                            "&:hover": {
                              backgroundColor: alpha("#4e6245", 0.06),
                            },
                          }}
                        >
                          <RemoveRounded fontSize="small" />
                        </Box>
                        <Typography
                          sx={{
                            minWidth: 42,
                            textAlign: "center",
                            fontWeight: 700,
                          }}
                        >
                          {item.quantity}
                        </Typography>
                        <Box
                          component="button"
                          onClick={() =>
                            void sync(
                              () =>
                                updateCartItem(item.cartItemId, {
                                  cartId: cart.cartId,
                                  locale,
                                  quantity: item.quantity + 1,
                                }),
                              item.cartItemId,
                            )
                          }
                          sx={{
                            alignItems: "center",
                            backgroundColor: "transparent",
                            border: "none",
                            color: "text.primary",
                            cursor: "pointer",
                            display: "flex",
                            height: 40,
                            justifyContent: "center",
                            width: 40,
                            "&:hover": {
                              backgroundColor: alpha("#4e6245", 0.06),
                            },
                          }}
                        >
                          <AddRounded fontSize="small" />
                        </Box>
                      </Stack>

                      <Stack
                        alignItems={{ sm: "flex-end", xs: "flex-start" }}
                        spacing={0.75}
                      >
                        <Typography
                          sx={{ color: "text.primary", fontWeight: 700 }}
                          variant="h6"
                        >
                          {formatCurrency(
                            item.lineTotal,
                            locale,
                            storeConfig.currencyCode,
                          )}
                        </Typography>
                        <Button
                          color="error"
                          onClick={() => {
                            void sync(
                              () =>
                                removeCartItem(item.cartItemId, {
                                  cartId: cart.cartId,
                                  locale,
                                }),
                              item.cartItemId,
                            ).then(() => showSnackbar(labels.removed, "info"));
                          }}
                          size="sm"
                          variant="ghost"
                        >
                          {labels.remove}
                        </Button>
                      </Stack>
                    </Stack>
                  </Stack>
                </Stack>
              </Box>
            );
          })}
        </Stack>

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
                <Typography variant="overline">{labels.summary}</Typography>
                <Typography sx={{ textWrap: "balance" }} variant="h4">
                  {labels.items} ({cart.items.length})
                </Typography>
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

              <Button fullWidth href={`/${locale}/checkout`} size="lg">
                {labels.checkout}
              </Button>

              <Stack spacing={1.25}>
                <Stack alignItems="center" direction="row" spacing={1}>
                  <LockRounded sx={{ color: "text.secondary", fontSize: 16 }} />
                  <Typography color="text.secondary" variant="caption">
                    {labels.secureBadge}
                  </Typography>
                </Stack>
                <Stack alignItems="center" direction="row" spacing={1}>
                  <LocalShippingRounded
                    sx={{ color: "text.secondary", fontSize: 16 }}
                  />
                  <Typography color="text.secondary" variant="caption">
                    {labels.shippingBadge}
                  </Typography>
                </Stack>
              </Stack>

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
