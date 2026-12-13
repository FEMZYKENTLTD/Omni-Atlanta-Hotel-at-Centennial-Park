import path from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// `BASE_PATH` lets the same source deploy to a GitHub Pages project site
// (`/repo-name/`) and to a root-domain host such as Vercel or Netlify (`/`).
const base = process.env.BASE_PATH ?? '/Omni-Atlanta-Hotel-at-Centennial-Park/'

export default defineConfig({
  base,
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, 'src'),
    },
  },
  build: {
    target: 'es2022',
    cssCodeSplit: true,
    assetsInlineLimit: 2048,
    outDir: 'dist',
  },
  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: false,
    // The sandbox preview is served from a proxied host, so accepted hosts are
    // opened up rather than hard-coded to localhost.
    allowedHosts: true,
  },
  preview: {
    host: '0.0.0.0',
    port: 4173,
  },
})
