'use client';

import { useState } from 'react';

import { Stack } from '@mui/material';
import CheckCircleOutlineRounded from '@mui/icons-material/CheckCircleOutlineRounded';
import ShoppingCartRounded from '@mui/icons-material/ShoppingCartRounded';

import type { AppLocale } from '@modular-commerce/types';
import { Button, useSnackbar } from '@modular-commerce/ui';

import { addCartItem } from '@/lib/api';
import { getStoredCartId, setStoredCartId } from '@/lib/cart-storage';

const copy = {
  ar: {
    added: 'تمت الإضافة إلى السلة ✓',
    cta: 'أضف إلى السلة',
    error: 'تعذر تحديث السلة.',
  },
  en: {
    added: 'Added to cart ✓',
    cta: 'Add to cart',
    error: 'Unable to update the cart.',
  },
} as const;

type AddToCartButtonProps = {
  locale: AppLocale;
  productId: string;
};

export function AddToCartButton({ locale, productId }: AddToCartButtonProps) {
  const labels = copy[locale];
  const [loading, setLoading] = useState(false);
  const [added, setAdded] = useState(false);
  const { showSnackbar } = useSnackbar();

  async function handleClick() {
    setLoading(true);
    setAdded(false);

    try {
      const storedCartId = getStoredCartId();
      const cart = await addCartItem({
        locale,
        productId,
        quantity: 1,
        ...(storedCartId ? { cartId: storedCartId } : {}),
      });
      setStoredCartId(cart.cartId);
      setAdded(true);
      showSnackbar(labels.added, 'success');

      // Reset the "added" state after 3s
      setTimeout(() => setAdded(false), 3000);
    } catch {
      showSnackbar(labels.error, 'error');
    } finally {
      setLoading(false);
    }
  }

  return (
    <Stack spacing={1}>
      <Button
        loading={loading}
        onClick={() => void handleClick()}
        startIcon={added ? <CheckCircleOutlineRounded /> : <ShoppingCartRounded />}
        variant={added ? 'secondary' : 'primary'}
      >
        {added ? labels.added : labels.cta}
      </Button>
    </Stack>
  );
}
