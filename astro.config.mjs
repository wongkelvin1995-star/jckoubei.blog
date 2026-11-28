import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://jckoubei.blog',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
  compressHTML: true,
});
