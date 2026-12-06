import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://gonzaorellana.com.ar',
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'tap',
  },
});
