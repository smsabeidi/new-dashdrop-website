import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  site: 'https://project-nine-rho-57.vercel.app',
  build: {
    format: 'file'
  }
});
