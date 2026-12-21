import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'
import { CSP_META, CSP_PLUGIN } from './src/constants/security.constants.ts'
import pkg from './package.json' with { type: 'json' }

/**
 * Добавляет CSP в собранный index.html.
 *
 * В dev-режиме CSP отключён: Vite использует inline-скрипты,
 * inline-стили и HMR WebSocket.
 */
const cspPlugin = (): Plugin => ({
  name: CSP_PLUGIN.NAME,
  apply: CSP_PLUGIN.APPLY,
  transformIndexHtml: () => [
    {
      tag: CSP_PLUGIN.TAG,
      attrs: {
        'http-equiv': CSP_META.HTTP_EQUIV,
        'content': CSP_META.CONTENT,
      },
      injectTo: CSP_PLUGIN.INJECT_TO,
    },
  ],
})

const BASE = '/twitch-party-bot/'
const LOCAL_APP_PORT = 5173

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    cspPlugin(),
    // PWA: генерация SW/манифеста (без runtime-кэширования и без offline fallback).
    VitePWA({
      registerType: 'prompt',
      injectRegister: false,
      manifestFilename: 'site.webmanifest',
      manifest: {
        name: 'Twitch Party Bot',
        short_name: 'Party Bot',
        description: 'Очередь зрителей Twitch для совместных игр',
        theme_color: '#ffffff',
        background_color: '#ffffff',
        display: 'standalone',
        scope: './',
        start_url: './',
        icons: [
          {
            src: 'android-chrome-192x192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: 'android-chrome-512x512.png',
            sizes: '512x512',
            type: 'image/png',
          },
        ],
      },
      workbox: {
        // Precache только статических ассетов приложения (app shell).
        globPatterns: ['**/*.{js,css,html,ico,png,svg,webmanifest,woff2}'],
        // Навигационный fallback отключён, чтобы не имитировать offline и не влиять на OAuth-редиректы.
        navigateFallback: null,
        cleanupOutdatedCaches: true,
      },
    }),
  ],
  // Dev и preview используют один адрес, чтобы локальный OAuth redirect совпадал.
  server: {
    port: LOCAL_APP_PORT,
    strictPort: true,
  },
  preview: {
    port: LOCAL_APP_PORT,
    strictPort: true,
  },
  base: BASE,
  define: {
    'import.meta.env.VITE_APP_VERSION': JSON.stringify(pkg.version),
  },
})
