import { defineConfig } from 'eslint/config';
import nextPlugin from '@next/eslint-plugin-next';

import { baseConfig } from '../../packages/eslint-config/base.mjs';

export default defineConfig(
  {
    ignores: ['.next/**', 'dist/**', 'next-env.d.ts']
  },
  ...baseConfig,
  {
    files: ['src/**/*.{ts,tsx}'],
    plugins: {
      '@next/next': nextPlugin
    },
    rules: {
      ...nextPlugin.configs['core-web-vitals'].rules
    }
  }
);
