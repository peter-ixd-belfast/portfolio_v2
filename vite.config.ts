import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Replace 'ux-portfolio' with your exact GitHub repository name.
  // If your repo is named 'YOUR-USERNAME.github.io', use '/' instead.
  base: '/portfoliomk2/',
})
