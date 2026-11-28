import { defineConfig } from 'astro/config';

// Set SITE to the production origin (for example https://nihongo-lab.pages.dev)
// so canonical and og:url are absolute. Leave it unset until the domain is known.
export default defineConfig({
  site: process.env.SITE || undefined,
  output: 'static',
  trailingSlash: 'always',
});
