import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api-birdeye': {
        target: 'https://public-api.birdeye.so',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api-birdeye/, ''),
      },
    },
  },
})