// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Dominio propio (public/CNAME): se sirve desde la raíz, por eso no hay `base`.
export default defineConfig({
  site: 'https://sagiafoods.pe',
  // URLs con barra final (/productos/espinaca/): así las sirve GitHub Pages y así quedan los canonical.
  trailingSlash: 'always',
  integrations: [sitemap()],
  // Fuentes instaladas como paquetes npm (@fontsource-variable): Astro las sirve desde el propio dominio,
  // sin depender de Google Fonts ni de la red durante el build.
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Bricolage Grotesque',
      cssVariable: '--font-display',
      fallbacks: ['system-ui', 'sans-serif'],
      options: {
        variants: [
          {
            src: ['@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2'],
            weight: '200 800',
            style: 'normal',
          },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'DM Sans',
      cssVariable: '--font-sans',
      fallbacks: ['system-ui', 'sans-serif'],
      options: {
        variants: [
          {
            src: ['@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2'],
            weight: '100 1000',
            style: 'normal',
          },
        ],
      },
    },
  ],
});
