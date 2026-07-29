import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  // Production domain (matches the legal PDFs + app links already referenced in
  // the footer). Drives absolute canonical, Open Graph, and sitemap URLs.
  site: 'https://www.dashdrop.ke',
  build: {
    format: 'file'
  }
});
