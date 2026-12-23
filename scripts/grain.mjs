// Genera el grano del papel: un mosaico estático con motas oscuras y claras.
// Uso: node scripts/grain.mjs
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const SIZE = 256
const OUTPUT = fileURLToPath(new URL('../src/assets/grano.png', import.meta.url))

// Generador con semilla fija: el archivo sale siempre igual.
let seed = 1930
const random = () => (seed = (seed * 48271) % 2147483647) / 2147483647

const pixels = Buffer.alloc(SIZE * SIZE * 2) // gris + alfa
for (let i = 0; i < SIZE * SIZE; i++) {
  pixels[i * 2] = random() < 0.65 ? 20 : 255
  pixels[i * 2 + 1] = Math.round(random() ** 2 * 150)
}

await sharp(pixels, { raw: { width: SIZE, height: SIZE, channels: 2 } })
  .toColourspace('b-w')
  .png({ compressionLevel: 9 })
  .toFile(OUTPUT)
console.log(`Grano generado en ${OUTPUT}`)
