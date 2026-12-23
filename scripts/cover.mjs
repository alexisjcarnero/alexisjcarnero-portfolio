// Prepara las fotos en blanco y negro. Los originales quedan fuera del repositorio.
// Uso: npm run cover
// Las fotos de iPhone (HEIC) se pasan antes a JPG: sharp no las abre.
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

// El primer ancho es el archivo principal; los demás se guardan como "nombre-ancho".
// Al cambiarlos, actualiza también src/photos.ts.
const PHOTOS = [
  { name: 'portada', widths: [1016, 720] },
  { name: 'sierras', widths: [640, 480] },
  { name: 'guitarra', widths: [800, 480] },
  { name: 'contactenos', widths: [1000, 640] },
]

const files = PHOTOS.flatMap(({ name, widths }) =>
  widths.map((width, index) => ({ name, width, file: index === 0 ? name : `${name}-${width}` })),
)

for (const { name, width, file } of files) {
  const source = fileURLToPath(new URL(`../../${name}.jpg`, import.meta.url))
  const output = fileURLToPath(new URL(`../src/assets/${file}.webp`, import.meta.url))
  // Al guardar, sharp descarta los metadatos (fecha y ubicación incluidas).
  await sharp(source)
    .rotate()
    .resize(width)
    .greyscale()
    .normalise()
    .linear(1.12, -14)
    .sharpen({ sigma: 1.2 })
    .webp({ quality: 70, effort: 6 })
    .toFile(output)
  console.log(`Foto generada en ${output}`)
}
