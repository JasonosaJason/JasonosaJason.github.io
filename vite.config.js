import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base './' : fonctionne aussi bien sur ton-pseudo.github.io que sur ton-pseudo.github.io/portfolio
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
