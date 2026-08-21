import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    port: 5173,
    proxy: {
      '/login': { target: 'http://localhost:9080', changeOrigin: true },
      '/admin': { target: 'http://localhost:9080', changeOrigin: true },
      '/health': { target: 'http://localhost:9080', changeOrigin: true },
      '/swagger': { target: 'http://localhost:9080', changeOrigin: true },
    },
  },
})
