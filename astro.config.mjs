import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://gonzaorellana.com.ar',
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'tap',
  },
  vite: {
    build: {
      // Navegadores objetivo del CSS: sin esto el minificador deja solo una de las dos
      // versiones de backdrop-filter (con o sin -webkit-) y el desenfoque se pierde
      // en Chrome o en Safari/iPhone (iOS < 18 necesita -webkit-).
      cssTarget: ['chrome100', 'edge100', 'firefox100', 'safari15', 'ios15'],
    },
  },
});
