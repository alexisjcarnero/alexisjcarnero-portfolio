import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'

const respond = (page: Page, status: number) =>
  page.route('https://formspree.io/**', (route) =>
    route.fulfill({ status, contentType: 'application/json', body: '{}' }),
  )

const fill = async (page: Page) => {
  await page.getByLabel('Nombre').fill('Ana')
  await page.getByLabel('Correo').fill('ana@ejemplo.com')
  await page.getByLabel('Mensaje').fill('Hola')
}

const submit = (page: Page) => page.getByRole('button', { name: 'Despachar telegrama' }).click()

test('marca los campos obligatorios y enfoca el primero', async ({ page }) => {
  await page.goto('/contacto')
  await submit(page)
  await expect(page.getByLabel('Nombre')).toBeFocused()
  await expect(page.getByLabel('Nombre')).toHaveAttribute('aria-invalid', 'true')
  await expect(page.getByLabel('Nombre')).toHaveAccessibleDescription(/obligatorio/)
  await expect(page.getByRole('status')).toHaveText('Revise los campos marcados.')
  const { violations } = await new AxeBuilder({ page }).include('.contact-form').analyze()
  expect(violations).toEqual([])
})

test('envía y vacía el formulario', async ({ page }) => {
  await respond(page, 200)
  await page.goto('/contacto')
  await fill(page)
  await submit(page)
  await expect(page.getByRole('status')).toHaveText('Telegrama despachado.')
  await expect(page.getByLabel('Mensaje')).toHaveValue('')
})

for (const [status, text] of [
  [429, /saturada/],
  [500, /no salió/],
] as const) {
  test(`con un error ${status} conserva lo escrito`, async ({ page }) => {
    await respond(page, status)
    await page.goto('/contacto')
    await fill(page)
    await submit(page)
    await expect(page.getByRole('status')).toHaveText(text)
    await expect(page.getByLabel('Mensaje')).toHaveValue('Hola')
  })
}
