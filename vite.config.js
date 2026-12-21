import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// '/' by default. The GitHub Pages workflow passes the repository sub-folder.
const base = (process.env.BASE_PATH || '').replace(/\/+$/, '') + '/'

export default defineConfig({
  base,
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        ar: 'ar/index.html',
        en: 'en/index.html',
      },
    },
  },
})
