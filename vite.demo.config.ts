import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const root = import.meta.dirname
const demoRoot = resolve(root, 'demo')

export default defineConfig({
  plugins: [react()],
  root: demoRoot,
  publicDir: resolve(root, 'public'),
  cacheDir: resolve(root, 'node_modules/.vite-demo'),
  resolve: {
    alias: {
      '@': resolve(root, 'src'),
    },
  },
  build: {
    outDir: resolve(root, 'dist-demo'),
    emptyOutDir: true,
  },
  preview: {
    port: 4173,
  },
})
