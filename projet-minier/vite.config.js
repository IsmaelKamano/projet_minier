import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/**
 * Configuration de Vite pour un projet React + Tailwind CSS
 */
export default defineConfig({
  plugins: [
    react(),        // Active le support React (JSX, Fast Refresh...)
    tailwindcss(),  // Active Tailwind CSS v4 (plugin officiel)
  ],
})
