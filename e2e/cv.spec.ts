import { readFile } from 'node:fs/promises'
import { expect, test } from '@playwright/test'

for (const path of ['/', '/contacto']) {
  test(`el CV se descarga desde ${path} y es un PDF`, async ({ page }) => {
    await page.goto(path)
    const [download] = await Promise.all([
      page.waitForEvent('download'),
      page.getByRole('link', { name: /CV, PDF/ }).click(),
    ])
    expect(download.suggestedFilename()).toBe('Alexis-Carnero-CV.pdf')
    // Si faltara el archivo, el servidor entregaría la página de error.
    const file = await readFile(await download.path())
    expect(file.subarray(0, 5).toString()).toBe('%PDF-')
    await expect(page).toHaveURL(path)
  })
}
