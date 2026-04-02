import { defineConfig } from 'eslint/config';

import { baseConfig } from './packages/eslint-config/base.mjs';

export default defineConfig(
  {
    ignores: ['**/.next/**', '**/dist/**', '**/node_modules/**', '**/coverage/**', '**/generated/**']
  },
  ...baseConfig
);
