import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api/auth':  { target: 'http://localhost:8081', changeOrigin: true },
      '/api/users': { target: 'http://localhost:8082', changeOrigin: true },
      '/api/cases': { target: 'http://localhost:8083', changeOrigin: true },
      '/api/chat':  { target: 'http://localhost:8084', changeOrigin: true },
      '/chat':      { target: 'http://localhost:8084', changeOrigin: true, ws: true },
    },
  },
})
