// Convierte la foto original en un retrato con trama de puntos.
// Uso: npm run photo            (lee "../serio.jpg", fuera del repositorio)
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const SOURCE = fileURLToPath(new URL('../../serio.jpg', import.meta.url))
// Opcional: distancia entre puntos y nombre del archivo de salida.
const [pitch = '4', name = 'retrato'] = process.argv.slice(2)
const OUTPUT = fileURLToPath(new URL(`../src/assets/${name}.webp`, import.meta.url))

const SIZE = 760 // tamaño al que se dibuja la trama
const WIDTH = 520 // ancho del archivo: el doble del que ocupa en pantalla
const PITCH = Number(pitch) // distancia entre puntos, en px de la salida
const ANGLE = Math.PI / 4
const PAPER = 235
const INK = 17

const { data } = await sharp(SOURCE)
  .rotate()
  .resize(SIZE, SIZE, { fit: 'cover' })
  .greyscale()
  .normalise()
  // Realza ojos, anteojos y boca para que la cara siga siendo reconocible.
  .sharpen({ sigma: 1.2, m1: 0.8, m2: 1.5 })
  .extractChannel(0)
  .raw()
  .toBuffer({ resolveWithObject: true })

// Niveles: la pared queda casi blanca y los medios tonos (la cara) se aclaran.
const BLACK = 12
const WHITE = 205
for (let i = 0; i < data.length; i++) {
  const level = Math.min(1, Math.max(0, (data[i] - BLACK) / (WHITE - BLACK)))
  data[i] = Math.round(255 * level ** 0.95)
}

const sample = (x, y) => {
  const cx = Math.min(SIZE - 1, Math.max(0, Math.round(x)))
  const cy = Math.min(SIZE - 1, Math.max(0, Math.round(y)))
  return data[cy * SIZE + cx]
}

const cos = Math.cos(ANGLE)
const sin = Math.sin(ANGLE)
const output = Buffer.alloc(SIZE * SIZE)

for (let y = 0; y < SIZE; y++) {
  for (let x = 0; x < SIZE; x++) {
    // Coordenadas en la rejilla girada y centro de la celda más cercana.
    const u = x * cos + y * sin
    const v = -x * sin + y * cos
    const cu = (Math.floor(u / PITCH) + 0.5) * PITCH
    const cv = (Math.floor(v / PITCH) + 0.5) * PITCH

    // Los puntos vecinos también pueden llegar a este píxel en las sombras.
    let coverage = 0
    for (let du = -PITCH; du <= PITCH; du += PITCH) {
      for (let dv = -PITCH; dv <= PITCH; dv += PITCH) {
        const nu = cu + du
        const nv = cv + dv
        const darkness = 1 - sample(nu * cos - nv * sin, nu * sin + nv * cos) / 255
        const radius = PITCH * 0.72 * Math.sqrt(darkness)
        const edge = radius - Math.hypot(u - nu, v - nv) + 0.5
        coverage = Math.max(coverage, Math.min(1, Math.max(0, edge)))
      }
    }
    // Un resto del tono original conserva los detalles finos.
    const dots = PAPER + (INK - PAPER) * coverage
    const tone = INK + (sample(x, y) / 255) * (PAPER - INK)
    output[y * SIZE + x] = Math.round(dots * 0.65 + tone * 0.35)
  }
}

await sharp(output, { raw: { width: SIZE, height: SIZE, channels: 1 } })
  .resize(WIDTH)
  .webp({ quality: 74, effort: 6 })
  .toFile(OUTPUT)
console.log(`Retrato generado en ${OUTPUT}`)
