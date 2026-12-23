import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

const paths = ['/', '/sobre-mi', '/trayectoria', '/habilidades', '/contacto', '/no-existe']

for (const path of paths) {
  test(`${path} no tiene infracciones de accesibilidad`, async ({ page }) => {
    await page.goto(path)
    await page.evaluate(() => document.fonts.ready)
    // "region" (aviso moderado) marca el contenedor que desplaza la hoja: tiene que recibir
    // el foco para usarlo con teclado, y si fuera una región, encabezado, contenido y pie
    // quedarían anidados dentro de otra.
    const { violations } = await new AxeBuilder({ page }).disableRules(['region']).analyze()
    expect(violations.map(({ id, impact, nodes }) => ({ id, impact, at: nodes.map((n) => n.target.join(' ')) }))).toEqual([])
  })
}

// 640 × 400 es lo que queda de una pantalla de 1280 × 800 con zoom al 200 %.
for (const [width, height] of [[360, 740], [640, 400], [768, 1024], [1280, 800], [1920, 1080]]) {
  test(`a ${width} × ${height} no hay desplazamiento horizontal`, async ({ page }) => {
    await page.setViewportSize({ width, height })
    for (const path of paths) {
      await page.goto(path)
      await page.evaluate(() => document.fonts.ready)
      const overflow = await page.locator('.sheet__front').evaluate((el) => el.scrollWidth - el.clientWidth)
      expect(overflow, path).toBe(0)
    }
  })
}
