import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'
import { fileURLToPath, URL } from 'node:url'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(fileURLToPath(new URL('.', import.meta.url)), 'index.html'),
        versionA: resolve(fileURLToPath(new URL('.', import.meta.url)), 'versionA.html'),
        versionB: resolve(fileURLToPath(new URL('.', import.meta.url)), 'versionB.html'),
        edgeComputing: resolve(fileURLToPath(new URL('.', import.meta.url)), 'edge-computing.html'),
      },
    },
  },
})

