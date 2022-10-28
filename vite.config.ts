// Required to configure vitest
/// <reference types="vitest" />

import { resolve, dirname } from 'node:path';
import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import vuetify from 'vite-plugin-vuetify';
import vueI18n from '@intlify/vite-plugin-vue-i18n';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    vuetify({ autoImport: true }),
    vueI18n({
      include: resolve(dirname(fileURLToPath(import.meta.url)), './src/locales'),
    }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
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
  test: {
    environment: 'jsdom',
    setupFiles: 'vuetify.config.js',
    deps: {
      inline: ['vuetify'],
    },
    globals: true,
  },
});
