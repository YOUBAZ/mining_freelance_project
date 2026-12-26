import { defineConfig } from 'astro/config'

// Production values by default. The GitHub Pages workflow passes its own
// address and sub-folder, so the same code builds for either host.
const site = process.env.SITE_URL || 'https://www.maemetalsgroup.com'
const base = process.env.BASE_PATH || '/'

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  build: { format: 'directory' },
})
