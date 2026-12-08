import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';
import { cloudflare } from '@cloudflare/vite-plugin';

export default defineConfig({
  plugins: [react(), tailwindcss(), VitePWA({
    registerType: 'autoUpdate',
    includeAssets: ['assets/*.jpg', 'assets/*.png', 'assets/combat/*.png', 'icons/*.png'],
    manifest: {
      name: 'After Bell: Heartbreak Parry',
      short_name: 'After Bell',
      description: '2D School Action-Romance & Timing/Parry Combat PWA',
      theme_color: '#1E1B4B',
      background_color: '#0F172A',
      display: 'standalone',
      orientation: 'landscape',
      icons: [
        {
          src: '/icons/icon-192.png',
          sizes: '192x192',
          type: 'image/png',
        },
        {
          src: '/icons/icon-512.png',
          sizes: '512x512',
          type: 'image/png',
          purpose: 'any maskable',
        },
      ],
    },
    workbox: {
      globPatterns: ['**/*.{js,css,html,ico,png,jpg,svg}'],
    },
  }), cloudflare()],
});