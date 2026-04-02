const CART_STORAGE_KEY = 'mc_guest_cart_id';

export function clearStoredCartId() {
  if (typeof window === 'undefined') {
    return;
  }

  window.localStorage.removeItem(CART_STORAGE_KEY);
}

export function getStoredCartId() {
  if (typeof window === 'undefined') {
    return null;
  }

  return window.localStorage.getItem(CART_STORAGE_KEY);
}

export function setStoredCartId(cartId: string) {
  if (typeof window === 'undefined') {
    return;
  }

  window.localStorage.setItem(CART_STORAGE_KEY, cartId);
}
