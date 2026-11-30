import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // In development the API runs on Spring Boot's default port.
    proxy: { '/api': 'http://localhost:8080' },
  },
})
