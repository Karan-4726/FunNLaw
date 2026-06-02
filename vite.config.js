import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    allowedHosts: ['c36a-2a09-bac5-3d92-1aa0-00-2a7-e4.ngrok-free.app']
  }
})
