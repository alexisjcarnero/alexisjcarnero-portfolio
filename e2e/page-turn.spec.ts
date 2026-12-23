import { expect, test, type Page } from '@playwright/test'

let errors: string[]

const HOME = 'Alexis Carnero: ¿Héroe o amenaza?'
const SKILLS = 'Clasificados'
const CONTACT = 'Cartas al editor'

// El formulario llega en la fase 6: mientras tanto, las pruebas agregan un campo.
const addField = (page: Page, key: string) =>
  front(page, key).evaluate((element) => {
    const input = document.createElement('input')
    input.setAttribute('aria-label', 'Campo de prueba')
    element.querySelector('main')!.append(input)
  })

test.beforeEach(({ page }) => {
  errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
  })
})

test.afterEach(() => expect(errors).toEqual([]))

const sheets = (page: Page) => page.locator('.sheet')
const front = (page: Page, key: string) => page.locator(`.sheet[data-page="${key}"] .sheet__front`)
const h1 = (page: Page, name: string) => page.getByRole('heading', { level: 1, name })
const index = (page: Page, name: string) =>
  page.getByRole('navigation', { name: 'Índice' }).getByRole('link', { name })

async function settled(page: Page, name: string) {
  // Primero la página nueva: antes de que empiece el giro también hay una sola hoja.
  await expect(h1(page, name)).toBeVisible()
  await expect(sheets(page)).toHaveCount(1)
}

test('gira con el índice y deja foco, título y hoja sin transform', async ({ page }) => {
  await page.goto('/')
  await expect(h1(page, HOME)).not.toBeFocused()

  await index(page, 'Habilidades').click()
  await expect(sheets(page)).toHaveCount(2)
  await expect(page.locator('.sheet[data-role="outgoing"]')).toHaveAttribute('inert', '')

  await settled(page, SKILLS)
  await expect(h1(page, SKILLS)).toBeFocused()
  await expect(page).toHaveTitle(/Habilidades/)
  await expect(sheets(page)).toHaveCSS('transform', 'none')
  await expect(sheets(page)).toHaveCSS('clip-path', 'none')
  await expect(page.locator('.fold')).toHaveCount(0)
})

test('gira con las esquinas', async ({ page }) => {
  await page.goto('/sobre-mi')
  await page.getByRole('link', { name: /Siguiente/ }).click()
  await settled(page, 'Trayectoria')
  await page.getByRole('link', { name: /Anterior/ }).click()
  await settled(page, 'Sobre mí')
})

test('gira con las flechas, salvo con modificadores o en un campo', async ({ page }) => {
  await page.goto('/habilidades')
  await expect(h1(page, SKILLS)).toBeVisible() // la app ya escucha el teclado
  await page.keyboard.press('ArrowRight')
  await settled(page, CONTACT)
  await expect(h1(page, CONTACT)).toBeFocused()

  await addField(page, 'contact')
  await page.getByLabel('Campo de prueba').focus()
  await page.keyboard.press('ArrowLeft')
  await page.getByLabel('Campo de prueba').blur()
  await page.keyboard.press('Shift+ArrowLeft')
  await expect(page).toHaveURL(/contacto$/)

  await page.keyboard.press('ArrowLeft')
  await settled(page, SKILLS)
})

test('no quita el foco de un campo tocado durante el giro', async ({ page }) => {
  await page.goto('/habilidades')
  await index(page, 'Contáctame').click()
  await expect(sheets(page)).toHaveCount(2)
  await addField(page, 'contact')
  await page.getByLabel('Campo de prueba').focus()
  await settled(page, CONTACT)
  await expect(page.getByLabel('Campo de prueba')).toBeFocused()
})

test('ignora los controles propios durante un giro', async ({ page }) => {
  await page.goto('/')
  await expect(h1(page, HOME)).toBeVisible() // la app ya escucha el teclado
  await page.keyboard.press('ArrowRight')
  await expect(sheets(page)).toHaveCount(2)
  // Desde la propia página, para que lleguen antes de que termine el giro.
  await page.evaluate(() => {
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }))
    document.querySelector<HTMLElement>('.corner--next')!.click()
  })
  await settled(page, 'Sobre mí')
  await expect(page).toHaveURL(/sobre-mi$/)
})

test('Atrás durante un giro muestra la ruta anterior de inmediato', async ({ page }) => {
  await page.goto('/')
  await index(page, 'Habilidades').click()
  await expect(sheets(page)).toHaveCount(2)
  await page.goBack()
  await expect(sheets(page)).toHaveCount(1, { timeout: 300 })
  await settled(page, HOME)
})

test('llega a un ancla desde otra página y dentro de la misma', async ({ page }) => {
  // Pantalla baja: debajo del ancla queda contenido de sobra para llevarla arriba.
  await page.setViewportSize({ width: 390, height: 500 })
  const anchor = page.getByRole('heading', { name: 'Casos resueltos' }).last()
  const offset = () =>
    front(page, 'career').evaluate(
      (element) => element.querySelector<HTMLElement>('#proyectos')!.offsetTop +
        element.querySelector<HTMLElement>('.paper')!.offsetTop -
        // El ancla queda justo debajo del índice fijo.
        element.querySelector<HTMLElement>('.index-bar')!.offsetHeight -
        element.scrollTop,
    )

  await page.goto('/')
  await page.getByRole('link', { name: 'Ver los expedientes' }).click()
  // La hoja entrante ya está desplazada antes de terminar el giro.
  expect(Math.abs(await offset())).toBeLessThan(5)
  await expect(anchor).toBeInViewport()
  await expect(sheets(page)).toHaveCount(1)
  expect(await page.evaluate(() => window.scrollY)).toBe(0)

  await front(page, 'career').evaluate((element) => (element.scrollTop = 0))
  await page.getByRole('link', { name: 'Ir a Casos resueltos' }).click()
  await expect(anchor).toBeInViewport()
  await expect(sheets(page)).toHaveCount(1)

  await page.reload()
  await expect(anchor).toBeInViewport()
})

test('la hoja saliente conserva su scroll', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 700 })
  await page.goto('/trayectoria')
  // Con las tipografías ya cargadas: al cambiar la altura, el navegador ajusta el scroll.
  await expect(h1(page, 'Trayectoria')).toBeVisible()
  await page.evaluate(() => document.fonts.ready)
  await front(page, 'career').evaluate((element) => (element.scrollTop = 500))
  await page.keyboard.press('ArrowRight')
  await expect(sheets(page)).toHaveCount(2)
  expect(await front(page, 'career').evaluate((element) => element.scrollTop)).toBe(500)
  await settled(page, SKILLS)
})

test('Atrás y Adelante recuperan la posición de cada página', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 700 })
  await page.goto('/trayectoria')
  await expect(h1(page, 'Trayectoria')).toBeVisible()
  await page.evaluate(() => document.fonts.ready)
  const top = (key: string) => front(page, key).evaluate((element) => element.scrollTop)
  await front(page, 'career').evaluate((element) => (element.scrollTop = 900))

  await index(page, 'Habilidades').click()
  await settled(page, SKILLS)
  expect(await top('skills')).toBe(0)
  await front(page, 'skills').evaluate((element) => (element.scrollTop = 300))

  await page.goBack()
  await settled(page, 'Trayectoria')
  expect(await top('career')).toBe(900)
  await page.goForward()
  await settled(page, SKILLS)
  expect(await top('skills')).toBe(300)
})

test('el índice queda fijo arriba al desplazarse', async ({ page }) => {
  for (const [width, height] of [[320, 640], [390, 700], [1280, 700]]) {
    await page.setViewportSize({ width, height })
    await page.goto('/trayectoria')
    await expect(h1(page, 'Trayectoria')).toBeVisible()
    await page.evaluate(() => document.fonts.ready)
    await front(page, 'career').evaluate((element) => (element.scrollTop = 900))
    const bar = page.locator('.index-bar')
    await expect(bar).toHaveAttribute('data-stuck', 'true')
    const box = (await bar.boundingBox())!
    expect(box.y).toBeCloseTo(0, 0)
    // Una sola línea y sin recortes.
    expect(box.height).toBeLessThan(60)
    const last = (await index(page, 'Contáctame').boundingBox())!
    expect(last.x + last.width).toBeLessThanOrEqual(width)
  }
  await index(page, 'Contáctame').click()
  await settled(page, CONTACT)
})

test('la sección del índice se resalta al pasar el mouse', async ({ page }) => {
  await page.goto('/')
  const link = index(page, 'Trayectoria')
  await expect(link).toHaveCSS('color', 'rgb(28, 28, 28)')
  await link.hover()
  await expect(link).toHaveCSS('background-color', 'rgb(28, 28, 28)')
  await expect(link).toHaveCSS('color', 'rgb(235, 235, 235)')
  await page.mouse.move(0, 0)
  await expect(link).toHaveCSS('color', 'rgb(28, 28, 28)')
})

test('el encabezado no cambia de alto cuando llegan las tipografías', async ({ page, browserName }) => {
  // El reloj fijo muestra la fecha más larga posible.
  await page.clock.setFixedTime(new Date('2026-09-23T12:00:00'))
  const mainTop = () =>
    page.locator('.paper > main').evaluate((element) => (element as HTMLElement).offsetTop)
  for (const width of [320, 390]) {
    await page.setViewportSize({ width, height: 700 })
    let release = () => {}
    const gate = new Promise<void>((resolve) => (release = resolve))
    await page.route(/\.woff2/, async (route) => {
      await gate
      await route.continue()
    })
    await page.goto('/trayectoria', { waitUntil: 'commit' })
    await expect(page.locator('.paper > main')).toBeAttached()
    const before = await mainTop()
    release()
    await page.evaluate(() => document.fonts.ready)
    expect(await mainTop(), `${browserName} ${width}`).toBe(before)
    const clipped = await page
      .locator('.masthead__date, .masthead__name')
      .evaluateAll((rows) => rows.map((row) => row.scrollWidth - row.clientWidth))
    expect(clipped).toEqual([0, 0])
    await page.unroute(/\.woff2/)
  }
})

test('un enlace debajo de la esquina se abre en vez de pasar la hoja', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 700 })
  await page.goto('/')
  await expect(h1(page, HOME)).toBeVisible()
  await page.evaluate(() => document.fonts.ready)
  // Se lleva un enlace del contenido hasta el centro de la esquina.
  await front(page, 'home').evaluate((element) => {
    const link = [...element.querySelectorAll('a')].find((a) => a.textContent === 'Ver los clasificados')!
    link.style.cssText = 'position: fixed; right: 20px; bottom: 20px; z-index: 1'
  })
  const corner = (await page.getByRole('link', { name: /Siguiente/ }).boundingBox())!
  await page.mouse.click(corner.x + corner.width / 2, corner.y + corner.height / 2)
  await settled(page, SKILLS)
  await expect(page).toHaveURL(/habilidades$/)
})

test('la rueda sobre el margen desplaza la hoja', async ({ page }) => {
  await page.setViewportSize({ width: 1600, height: 500 })
  await page.goto('/trayectoria')
  await page.mouse.move(40, 400)
  await page.mouse.wheel(0, 600)
  await expect
    .poll(() => front(page, 'career').evaluate((element) => element.scrollTop))
    .toBeGreaterThan(0)
})

test('pasa la página con un swipe horizontal', async ({ page }) => {
  await page.goto('/sobre-mi')
  const swipe = (from: number, to: number, dy = 0) =>
    page.locator('.sheet__front').evaluate(
      (element, { from, to, dy }) => {
        const options = { bubbles: true, pointerType: 'touch', isPrimary: true, pointerId: 1 }
        element.dispatchEvent(
          new PointerEvent('pointerdown', { ...options, clientX: from, clientY: 300 }),
        )
        element.dispatchEvent(
          new PointerEvent('pointerup', { ...options, clientX: to, clientY: 300 + dy }),
        )
      },
      { from, to, dy },
    )

  await swipe(10, 300) // empieza en el borde
  await swipe(300, 260) // demasiado corto
  await swipe(300, 150, 200) // más vertical que horizontal
  await expect(page).toHaveURL(/sobre-mi$/)
  await swipe(300, 150)
  await settled(page, 'Trayectoria')
  await swipe(150, 300)
  await settled(page, 'Sobre mí')
})

test('una ruta inexistente y su enlace a la Portada', async ({ page }) => {
  await page.goto('/no-existe')
  await page.getByRole('link', { name: 'Volver a la Portada' }).click()
  await settled(page, HOME)
})

test('"Saltar al contenido" es lo primero y enfoca el contenido', async ({ page, browserName }) => {
  await page.goto('/sobre-mi')
  const skip = page.getByRole('button', { name: 'Saltar al contenido' })
  // WebKit no incluye botones en el tabulador con la configuración por defecto.
  if (browserName === 'webkit') await skip.focus()
  else await page.keyboard.press('Tab')
  await expect(skip).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.locator('main')).toBeFocused()
})

test('con movimiento reducido hace un fundido sin doblez', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await index(page, 'Sobre mí').click()
  const state = await page.evaluate(() => ({
    folds: document.querySelectorAll('.fold').length,
    transforms: [...document.querySelectorAll('.sheet')].map((s) => getComputedStyle(s).transform),
  }))
  expect(state.folds).toBe(0)
  expect(state.transforms.every((transform) => transform === 'none')).toBe(true)
  await settled(page, 'Sobre mí')
  await expect(h1(page, 'Sobre mí')).toBeFocused()
})

async function dragCorner(page: Page, name: RegExp, dx: number, dy: number) {
  const box = (await page.getByRole('link', { name }).boundingBox())!
  const x = box.x + box.width / 2
  const y = box.y + box.height / 2
  await page.mouse.move(x, y)
  await page.mouse.down()
  await page.mouse.move(x + dx, y + dy, { steps: 8 })
  // Quieto un momento antes de soltar: decide la distancia, no el envión.
  await page.waitForTimeout(150)
}

test('arrastra la esquina y la hoja se dobla siguiendo al puntero', async ({ page }) => {
  await page.goto('/sobre-mi')
  await dragCorner(page, /Siguiente/, -600, -200)
  await expect(sheets(page)).toHaveCount(2)
  await expect(page.locator('.sheet--top')).toHaveCSS('clip-path', /polygon/)
  await expect(page).toHaveURL(/sobre-mi$/)
  await page.mouse.up()
  await settled(page, 'Trayectoria')
  await expect(page).toHaveURL(/trayectoria$/)
  await expect(sheets(page)).toHaveCSS('clip-path', 'none')

  await dragCorner(page, /Anterior/, 600, -100)
  await page.mouse.up()
  await settled(page, 'Sobre mí')
})

test('si se suelta la esquina cerca, la hoja vuelve', async ({ page }) => {
  await page.goto('/sobre-mi')
  await dragCorner(page, /Siguiente/, -80, -60)
  await expect(sheets(page)).toHaveCount(2)
  await page.mouse.up()
  await settled(page, 'Sobre mí')
  await expect(page).toHaveURL(/sobre-mi$/)
})

test('el título anterior no se mezcla con el nuevo al final del giro', async ({ page }) => {
  await page.goto('/sobre-mi')
  await expect(h1(page, 'Sobre mí')).toBeVisible()

  // Registra cada posición del pliegue, sin depender de la velocidad del equipo.
  await page.evaluate(() => {
    const frames: { edge: number; titleEnd: number; opacity: number }[] = []
    new MutationObserver(() => {
      const sheet = document.querySelector<HTMLElement>('.sheet--top')
      if (!sheet?.style.clipPath) return
      const xs = [...sheet.style.clipPath.matchAll(/(-?[\d.e-]+)px -?[\d.e-]+px/g)].map((m) => +m[1])
      const range = document.createRange()
      range.selectNodeContents(sheet.querySelector('h1')!)
      frames.push({
        edge: xs.length ? Math.max(...xs) : 0,
        titleEnd: range.getBoundingClientRect().right - sheet.getBoundingClientRect().left,
        opacity:
          Number(getComputedStyle(sheet.querySelector('main')!).opacity) *
          Number(getComputedStyle(sheet.querySelector('.headline')!).opacity),
      })
    }).observe(document.body, { subtree: true, attributes: true, attributeFilter: ['style'] })
    Object.assign(window, { frames })
  })

  await page.getByRole('link', { name: /Siguiente/ }).click()
  await settled(page, 'Trayectoria')

  const frames = await page.evaluate(
    () => (window as unknown as { frames: { edge: number; titleEnd: number; opacity: number }[] }).frames,
  )
  // Cuando el pliegue alcanza el título viejo, ya no se ve.
  const nearSpine = frames.filter((frame) => frame.edge < frame.titleEnd)
  expect(nearSpine.length).toBeGreaterThan(0)
  expect(nearSpine.map((frame) => frame.opacity)).toEqual(nearSpine.map(() => 0))
})

test('en escritorio se pasa la hoja desde cualquier altura del costado', async ({ page }) => {
  await page.goto('/sobre-mi')
  await expect(h1(page, 'Sobre mí')).toBeVisible()
  const { width, height } = page.viewportSize()!
  const edge = (width - Math.min(width, 1100)) / 2

  // Arrastre desde el medio del costado derecho.
  await page.mouse.move(width - edge - 25, height * 0.4)
  await page.mouse.down()
  await page.mouse.move(width - edge - 600, height * 0.4, { steps: 8 })
  await expect(sheets(page)).toHaveCount(2)
  await page.waitForTimeout(150)
  await page.mouse.up()
  await settled(page, 'Trayectoria')

  // Clic en el costado izquierdo, arriba.
  await page.mouse.click(edge + 10, 80)
  await settled(page, 'Sobre mí')
})

test('en pantallas angostas no hay zonas de costado', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 })
  await page.goto('/sobre-mi')
  await expect(h1(page, 'Sobre mí')).toBeVisible()
  await expect(page.locator('.side').first()).toBeHidden()
})
