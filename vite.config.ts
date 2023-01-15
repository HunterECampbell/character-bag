import { fileURLToPath, URL } from 'node:url';

import { defineConfig } from 'vite';
import { quasar, transformAssetUrls } from '@quasar/vite-plugin';
import vue from '@vitejs/plugin-vue';
import vueI18nPlugin from '@intlify/unplugin-vue-i18n/vite';

// https://vitejs.dev/config/
export default defineConfig({
  css: {
    preprocessorOptions: {
      scss: {
        additionalData(source: string, fp: string) {
          // will not re-import files ending in "".scss"
          if (fp.endsWith('.scss')) return source;
          return `@import "@/styles/index.scss"; ${source}`;
        },
      },
    },
  },
  plugins: [
    quasar({
      sassVariables: '@/styles/index.scss',
    }),
    vue({
      template: { transformAssetUrls },
    }),
    vueI18nPlugin({}),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
});
