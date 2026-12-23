import { expect, test } from '@playwright/test'

const DEV = 'http://localhost:4174'
const paths = ['/', '/sobre-mi', '/trayectoria', '/habilidades', '/contacto']

for (const width of [360, 768, 1280]) {
  test(`sin desplazamiento horizontal a ${width} px`, async ({ page }) => {
    const errors: string[] = []
    page.on('pageerror', (error) => errors.push(error.message))
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text())
    })
    await page.setViewportSize({ width, height: 800 })

    for (const url of [`${DEV}/_componentes`, ...paths]) {
      await page.goto(url)
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
      await page.evaluate(() => document.fonts.ready)
      const overflow = await page.evaluate(() =>
        [document.documentElement, ...document.querySelectorAll('.sheet__front')].map(
          (element) => element.scrollWidth - element.clientWidth,
        ),
      )
      expect(overflow, url).toEqual(overflow.map(() => 0))
    }
    expect(errors).toEqual([])
  })
}

test('el retrato carga y tiene texto alternativo', async ({ page }) => {
  await page.goto(`${DEV}/_componentes`)
  const photo = page.getByRole('img', { name: 'Retrato de Alexis Carnero' })
  await expect(photo).toBeVisible()
  await expect
    .poll(() => photo.evaluate((image: HTMLImageElement) => image.naturalWidth))
    .toBeGreaterThan(0)
  expect((await photo.boundingBox())!.width).toBeLessThanOrEqual(380)
})

test('el muestrario no existe en producción', async ({ page }) => {
  await page.goto('/_componentes')
  await expect(page.getByRole('heading', { level: 1, name: 'Edición agotada' })).toBeVisible()
})

for (const [width, height] of [
  [1128, 640],
  [1128, 680],
  [1536, 730],
  [1920, 960],
]) {
  test(`el titular y la franja de la portada se ven sin desplazarse a ${width}x${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height })
    await page.goto('/')

    await expect(page.getByRole('heading', { level: 1 })).toBeInViewport({ ratio: 1 })
    await expect(page.locator('.cover__banner')).toBeInViewport({ ratio: 1 })
  })
}

for (const [width, height] of [
  [390, 844],
  [1128, 680],
  [1920, 960],
]) {
  test(`el aviso de derechos queda al borde inferior a ${width}x${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height })
    await page.goto('/contacto')
    const footer = page.locator('.paper > footer')
    await footer.scrollIntoViewIfNeeded()
    const box = (await footer.boundingBox())!

    expect(height - (box.y + box.height)).toBeLessThanOrEqual(10)
  })
}
