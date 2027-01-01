// @ts-check
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import mdx from '@astrojs/mdx';
import cloudflare from '@astrojs/cloudflare';
import vercel from '@astrojs/vercel';

const isVercel = Boolean(process.env.VERCEL);

// https://astro.build/config
export default defineConfig({
  adapter: isVercel
    ? vercel()
    : cloudflare({
        platformProxy: {
          enabled: true,
        },
      }),
  integrations: [react(), mdx()],
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'viewport',
  },
  vite: isVercel
    ? {
        ssr: {
          noExternal: ['clsx'],
        },
        resolve: {
          alias: {
            'cloudflare:workers': fileURLToPath(
              new URL('./src/lib/server/cf-stub.js', import.meta.url)
            ),
          },
        },
      }
    : {},
});
