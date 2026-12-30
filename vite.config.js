import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { startupFallback } from './startupFallback.js'

export default defineConfig({
  clearScreen: false,
  plugins: [react(), startupFallback()],
})
