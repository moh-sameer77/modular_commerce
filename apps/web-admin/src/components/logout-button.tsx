'use client';

import { useState } from 'react';

import { useRouter } from 'next/navigation';

import { getClientText } from '@modular-commerce/config';
import type { AppLocale, ClientContentMap } from '@modular-commerce/types';
import { Button } from '@modular-commerce/ui';

import { logoutAdmin } from '@/lib/api';

export function LogoutButton({ content, locale }: { content: ClientContentMap; locale: AppLocale }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function handleLogout() {
    setBusy(true);

    try {
      await logoutAdmin();
    } finally {
      router.replace('/login');
      router.refresh();
      setBusy(false);
    }
  }

  return (
    <Button onClick={() => void handleLogout()} size="sm" variant="ghost">
      {busy ? '...' : getClientText(content, 'admin.shell.signOut', locale)}
    </Button>
  );
}
