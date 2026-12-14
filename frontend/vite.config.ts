import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // 1. Cấu hình lại cho Frontend chạy cổng 3000
  server: {
    port: 3000,
  },
})
