import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Relative base so the build works from any subpath (e.g. GitHub Pages /Mutuals/).
export default defineConfig({
  base: './',
  plugins: [react()],
})
