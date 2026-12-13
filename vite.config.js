import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base must match the GitHub repo name, or the live site shows a blank screen
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/faizalsaha23-portfolio/',
})
