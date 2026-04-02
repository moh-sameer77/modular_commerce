import type { ReactNode } from 'react';

import { Fraunces, IBM_Plex_Sans_Arabic, Inter } from 'next/font/google';

import './globals.css';

const bodyFont = Inter({
  display: 'swap',
  subsets: ['latin'],
  variable: '--font-inter'
});

const arabicFont = IBM_Plex_Sans_Arabic({
  display: 'swap',
  subsets: ['arabic', 'latin'],
  variable: '--font-arabic',
  weight: ['400', '500', '600', '700']
});

const displayFont = Fraunces({
  display: 'swap',
  subsets: ['latin'],
  variable: '--font-fraunces'
});

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html suppressHydrationWarning>
      <body className={`${bodyFont.variable} ${arabicFont.variable} ${displayFont.variable}`}>{children}</body>
    </html>
  );
}
