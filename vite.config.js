import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Relative base so the build works on GitHub Pages under /elite-barber-demo/ (or any sub-path / custom domain)
export default defineConfig({
  plugins: [react()],
  base: './',
})
