import { expect, test } from '@playwright/test'

test('la música se descarga y suena solo al pedirla, y sigue al pasar de página', async ({ page }) => {
  const songs: string[] = []
  page.on('request', (request) => {
    if (request.url().endsWith('.mp3')) songs.push(request.url())
  })
  await page.addInitScript(() => {
    // Los navegadores de prueba no siempre tienen salida de audio: se simula el reproductor.
    let playing = false
    Object.defineProperty(HTMLMediaElement.prototype, 'paused', { get: () => !playing })
    HTMLMediaElement.prototype.play = async function () {
      playing = true
      this.dispatchEvent(new Event('play'))
    }
    HTMLMediaElement.prototype.pause = function () {
      playing = false
      this.dispatchEvent(new Event('pause'))
    }
  })
  await page.goto('/')
  const play = page.getByRole('button', { name: '¿Ambientamos la persecución?' })
  const stop = page.getByRole('button', { name: 'Silenciar la persecución' })
  await expect(play).toBeVisible()
  expect(songs).toEqual([])

  await play.click()
  await expect(stop).toBeVisible()

  await page
    .getByRole('navigation', { name: 'Índice' })
    .getByRole('link', { name: 'Sobre mí' })
    .click()
  await expect(page.getByRole('heading', { level: 1, name: 'Sobre mí' })).toBeVisible()
  await expect(stop).toBeVisible()

  await stop.click()
  await expect(play).toBeVisible()
})

for (const [width, height] of [
  [390, 844],
  [1128, 680],
  [1920, 960],
]) {
  test(`el botón de música queda abajo a la derecha sin tapar la esquina a ${width}x${height}`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height })
    await page.goto('/')
    const button = (await page.getByRole('button', { name: /persecución/ }).boundingBox())!
    const corner = (await page.getByRole('link', { name: /Siguiente/ }).boundingBox())!

    expect(button.x + button.width).toBeGreaterThan(width - 40)
    expect(button.y).toBeGreaterThan(height / 2)
    const apart =
      button.y + button.height <= corner.y || button.x >= corner.x + corner.width
    expect(apart).toBe(true)
  })
}

test('el botón de música es redondo y explica qué hace al pasar el mouse', async ({ page }) => {
  await page.goto('/')
  const button = page.getByRole('button', { name: '¿Ambientamos la persecución?' })
  const hint = button.getByText('¿Ambientamos la persecución?')
  const box = (await button.boundingBox())!

  expect(box.width).toBe(box.height)
  expect(box.width).toBeLessThanOrEqual(44)
  await expect(hint).toBeHidden()
  await button.hover()
  await expect(hint).toBeVisible()
})
