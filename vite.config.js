import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { startupFallback } from './startupFallback.js'

export default defineConfig({
  plugins: [react(), startupFallback()],
})
