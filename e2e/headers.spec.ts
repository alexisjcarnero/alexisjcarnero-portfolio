import { readFileSync } from 'node:fs'
import { expect, test } from '@playwright/test'

// Las cabeceras las pone Netlify: acá se simulan para comprobar que no rompan el sitio.
const policy = readFileSync(new URL('../public/_headers', import.meta.url), 'utf8').match(
  /Content-Security-Policy: (.+)/,
)![1].trim()

test('el sitio funciona con la política de seguridad publicada', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
  })
  await page.route('/', async (route) => {
    const response = await route.fetch()
    await route.fulfill({
      response,
      headers: { ...response.headers(), 'content-security-policy': policy },
    })
  })
  await page.goto('/')
  await expect(page).toHaveTitle('Alexis Carnero · Desarrollador Fullstack')
  // Tiempo para la preparación del doblez y las fotos.
  await page.waitForTimeout(1500)
  await expect(page.locator('.warm-up')).toHaveCount(0)
  for (const name of ['Sobre mí', 'Contáctame']) {
    await page.getByRole('navigation', { name: 'Índice' }).getByRole('link', { name }).click()
    await expect(page.locator('.sheet')).toHaveCount(1)
    await expect(page).toHaveTitle(new RegExp(name))
  }
  await page.getByRole('button', { name: '¿Ambientamos la persecución?' }).click()
  expect(errors).toEqual([])
})
