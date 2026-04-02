import { defineConfig } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals.js';

import { baseConfig } from './base.mjs';

export default defineConfig(...baseConfig, nextVitals, {
  ignores: ['.next/**', 'dist/**', 'next-env.d.ts']
});
