import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Tailwind v4 is wired in here via the official Vite plugin.
// You do NOT need tailwind.config.js or postcss.config.js for the basics.
export default defineConfig({
  plugins: [react(), tailwindcss()],
})
