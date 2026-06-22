import { defineConfig, fontProviders } from 'astro/config';

import node from '@astrojs/node';
import sitemap from '@astrojs/sitemap';
import mdx from "@astrojs/mdx";
import { unified } from '@astrojs/markdown-remark';

import tailwindcss from '@tailwindcss/vite';
import icon from 'astro-icon';
import swup from '@swup/astro';

import { getSiteURL } from './src/config';

export default defineConfig({
  site: getSiteURL(),

  image: {
    dangerouslyProcessSVG: false,
    service: {
      entrypoint: 'astro/assets/services/sharp',
    }
  },

  markdown: {
    processor: unified(),
    syntaxHighlight: false,
  },

  fonts: [{
    provider: fontProviders.fontsource(),
    name: "Inter",
    cssVariable: "--font-base",
  }],

  prefetch: true,

  integrations: [
    sitemap(),
    mdx(),
    icon({
      include: {
        mdi: ['*'],
      },
    }),
    swup({
      theme: 'fade',
      native: true,
      cache: true,
      preload: true,
      accessibility: true,
      smoothScrolling: true,
      morph: ['#nav'],
    }),
    (await import('@playform/compress')).default({
      CSS: true,
      JavaScript: true,
      HTML: {
        'html-minifier-terser': {
          collapseWhitespace: true,
          minifyCSS: true,
          minifyJS: true,
        },
      },
      Image: false,
      SVG: false,
    }),
  ],

  plugins: {
    '@tailwindcss/postcss': {},
  },

  vite: {
    plugins: [tailwindcss()],
  },

  output: 'static',

  adapter: node({
    mode: 'standalone',
  }),
});
