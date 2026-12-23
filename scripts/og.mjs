// Imagen que aparece al compartir el enlace (1200 x 630).
// Uso: npm run og            (necesita antes: npx playwright install chromium)
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { chromium } from '@playwright/test'

const path = (relative) => fileURLToPath(new URL(relative, import.meta.url))
const data = (relative, type) => `data:${type};base64,${readFileSync(path(relative)).toString('base64')}`
const font = (family, file) =>
  `@font-face{font-family:'${family}';src:url(${data(`../node_modules/@fontsource/${file}.woff2`, 'font/woff2')})}`

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
await page.setContent(`<style>
  ${font('Gothic', 'unifrakturcook/files/unifrakturcook-latin-700-normal')}
  ${font('Tabloid', 'anton/files/anton-latin-400-normal')}
  ${font('Typewriter', 'special-elite/files/special-elite-latin-400-normal')}
  * { box-sizing: border-box; margin: 0 }
  body { display: flex; height: 630px; padding: 36px; gap: 40px; background: #ebebeb; color: #1c1c1c }
  img { width: 485px; height: 558px; border: 3px solid #1a1a1a }
  div { flex: 1; display: flex; flex-direction: column; justify-content: center; text-align: center }
  .name { padding: 18px 0 22px; border-block: 8px double #1a1a1a; font: 66px/1 Gothic; white-space: nowrap }
  .title { margin-top: 44px; font: 84px/1.1 Tabloid; text-transform: uppercase }
  .role { margin-top: 32px; padding: 14px; background: #1c1c1c; color: #ebebeb; font: 34px/1.2 Typewriter }
</style>
<img src="${data('../src/assets/portada.webp', 'image/webp')}">
<div>
  <p class="name">El Cronista Fullstack</p>
  <p class="title">Alexis Carnero</p>
  <p class="role">Desarrollador Fullstack</p>
</div>`)
await page.evaluate(() => Promise.all([document.fonts.ready, document.images[0].decode()]))
await page.screenshot({ path: path('../public/og.jpg'), type: 'jpeg', quality: 82 })
await browser.close()
