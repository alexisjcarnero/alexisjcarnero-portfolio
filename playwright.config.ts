import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  use: { baseURL: 'http://localhost:4173' },
  projects: [
    { name: 'chromium', use: devices['Desktop Chrome'] },
    { name: 'firefox', use: devices['Desktop Firefox'] },
    { name: 'webkit', use: devices['Desktop Safari'] },
  ],
  webServer: [
    {
      command: 'npm run build && npm run preview -- --port 4173 --strictPort',
      url: 'http://localhost:4173',
      reuseExistingServer: false,
      // Dirección falsa: las pruebas responden por ella y nunca escriben al servicio real.
      env: { VITE_CONTACT_ENDPOINT: 'https://formspree.io/f/prueba' },
    },
    // El muestrario de componentes solo existe en desarrollo.
    {
      command: 'node e2e/dev-server.ts',
      url: 'http://localhost:4174',
      reuseExistingServer: false,
    },
  ],
})
