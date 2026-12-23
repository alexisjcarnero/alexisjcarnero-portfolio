import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'
import { NEWSPAPER_NAME } from './src/content/site.ts'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'newspaper-name',
      transformIndexHtml: (html) => html.replaceAll('%NEWSPAPER_NAME%', NEWSPAPER_NAME),
    },
  ],
  test: {
    environment: 'jsdom',
    // La prueba de escala de grises lee las hojas de estilo.
    css: true,
    include: ['src/**/*.test.{ts,tsx}'],
  },
})
