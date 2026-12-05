// @ts-check
import { defineConfig } from 'astro/config';

import vue from '@astrojs/vue';

// https://astro.build/config
export default defineConfig({
  integrations: [vue()],
  redirects: {
    '/history': '/about#history',
    // 最新動態 was merged into 活動成果 (2026-12)
    '/news': '/activities#news',
  },
});