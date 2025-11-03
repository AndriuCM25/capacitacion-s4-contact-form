import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss()
  ],
  server: {
    port: 3000,
  },
  // Forzar el modo de construcción para evitar problemas con CSS
  build: {
    cssMinify: true,
  }
})