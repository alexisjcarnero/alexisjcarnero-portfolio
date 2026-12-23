// Prepara las fotos en blanco y negro. Los originales quedan fuera del repositorio.
// Uso: npm run cover
// Las fotos de iPhone (HEIC) se pasan antes a JPG: sharp no las abre.
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const PHOTOS = [
  { name: 'portada', width: 1016 },
  { name: 'sierras', width: 800 },
  { name: 'guitarra', width: 800 },
  { name: 'contactenos', width: 1000 },
]

for (const { name, width } of PHOTOS) {
  const source = fileURLToPath(new URL(`../../${name}.jpg`, import.meta.url))
  const output = fileURLToPath(new URL(`../src/assets/${name}.webp`, import.meta.url))
  // Al guardar, sharp descarta los metadatos (fecha y ubicación incluidas).
  await sharp(source)
    .rotate()
    .resize(width)
    .greyscale()
    .normalise()
    .linear(1.12, -14)
    .sharpen({ sigma: 1.2 })
    .webp({ quality: 78 })
    .toFile(output)
  console.log(`Foto generada en ${output}`)
}
