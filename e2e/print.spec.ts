import { expect, test } from '@playwright/test'

test('al imprimir sale la página entera, sin decoración ni controles', async ({ page }) => {
  await page.goto('/trayectoria')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await page.emulateMedia({ media: 'print' })

  for (const selector of ['.rain-layer', '.noir-background', '.corners', '.music-button', '.index-bar']) {
    await expect(page.locator(selector)).toBeHidden()
  }
  // Sin una ventana con desplazamiento, nada queda recortado.
  const front = page.locator('.sheet__front')
  await expect(front).toHaveCSS('overflow-y', 'visible')
  await expect(front).toHaveCSS('position', 'static')
  const { page: whole, content } = await front.evaluate((element) => ({
    page: document.documentElement.scrollHeight,
    content: element.getBoundingClientRect().height,
  }))
  expect(content).toBeGreaterThan(900)
  expect(whole).toBeGreaterThanOrEqual(Math.floor(content))
})
