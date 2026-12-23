import { expect, test } from '@playwright/test'

const pages = [
  ['/', 'Alexis Carnero: ¿Héroe o amenaza?'],
  ['/sobre-mi', 'Sobre mí'],
  ['/trayectoria', 'Trayectoria'],
  ['/habilidades', 'Clasificados'],
  ['/contacto', 'Cartas al editor'],
  ['/no-existe', 'Edición agotada'],
]

for (const [path, title] of pages) {
  test(`${path} abre y funciona al recargar`, async ({ page }) => {
    const errors: string[] = []
    page.on('pageerror', (error) => errors.push(error.message))
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text())
    })

    const heading = page.getByRole('heading', { level: 1, name: title })
    await page.goto(path)
    await expect(heading).toBeVisible()
    await page.reload()
    await expect(heading).toBeVisible()
    expect(errors).toEqual([])
  })
}
