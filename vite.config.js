import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    allowedHosts: [
      '1ccb7345-0ec1-45e5-a4f7-893dc2d12232--5173.eastus.adcproxy.io',
    ],
  },
})
