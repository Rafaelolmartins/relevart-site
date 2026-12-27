import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        rodada1: resolve(import.meta.dirname, 'rodada-1/index.html'),
        plano2027: resolve(import.meta.dirname, 'plano-2027/index.html'),
      },
    },
  },
})
