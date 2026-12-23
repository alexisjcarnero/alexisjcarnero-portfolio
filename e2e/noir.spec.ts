import { expect, test } from '@playwright/test'

test.use({ viewport: { width: 1600, height: 800 } })

const running = (selector: string) =>
  `getComputedStyle(document.querySelector('${selector}')).animationPlayState`

test('la decoración no se lee ni recibe el puntero', async ({ page }) => {
  await page.goto('/')
  for (const selector of ['.noir-background', '.rain-layer', '.blinds']) {
    const element = page.locator(selector)
    await expect(element).toBeVisible()
    await expect(element).toHaveCSS('pointer-events', 'none')
    expect(await element.evaluate((node) => node.closest('[aria-hidden="true"]') !== null)).toBe(true)
  }
})

test('la lluvia no se detiene al girar ni al sostener la hoja', async ({ page }) => {
  await page.goto('/sobre-mi')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  expect(await page.evaluate(running('.rain'))).toBe('running')

  // Hoja sostenida desde la esquina.
  await page.mouse.move(1320, 770)
  await page.mouse.down()
  await page.mouse.move(900, 500, { steps: 6 })
  await expect(page.locator('.fold')).toHaveCount(1)
  expect(await page.evaluate(running('.rain'))).toBe('running')
  await page.mouse.up()

  await expect(page.locator('.fold')).toHaveCount(0)
  await page.keyboard.press('ArrowRight')
  await expect(page.locator('.fold')).toHaveCount(1)
  expect(await page.evaluate(running('.rain'))).toBe('running')
})

test('en pantallas angostas hay lluvia pero no ciudad', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 })
  await page.goto('/')
  await expect(page.locator('.rain')).toBeVisible()
  await expect(page.locator('.noir-background')).toBeHidden()
})

test('sin lluvia con movimiento reducido', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await expect(page.locator('.rain')).toBeHidden()
})
