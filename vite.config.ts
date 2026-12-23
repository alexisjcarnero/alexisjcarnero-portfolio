import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'
import { NEWSPAPER_NAME, SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from './src/content/site.ts'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'site-data',
      transformIndexHtml: (html) =>
        html
          .replaceAll('%NEWSPAPER_NAME%', NEWSPAPER_NAME)
          .replaceAll('%SITE_TITLE%', SITE_TITLE)
          .replaceAll('%SITE_DESCRIPTION%', SITE_DESCRIPTION)
          .replaceAll('%SITE_URL%', SITE_URL),
    },
  ],
  test: {
    environment: 'jsdom',
    // La prueba de escala de grises lee las hojas de estilo.
    css: true,
    include: ['src/**/*.test.{ts,tsx}'],
  },
})
