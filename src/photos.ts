import contact640 from './assets/contactenos-640.webp'
import contact1000 from './assets/contactenos.webp'
import guitar480 from './assets/guitarra-480.webp'
import guitar800 from './assets/guitarra.webp'
import cover720 from './assets/portada-720.webp'
import cover1016 from './assets/portada.webp'
import portrait from './assets/retrato.webp'
import sierras480 from './assets/sierras-480.webp'
import sierras640 from './assets/sierras.webp'
import type { SectionId } from './content/types'

/** Atributos de <img>: el navegador elige el archivo según el ancho y la densidad de la pantalla. */
export interface Photo {
  sizes?: string
  srcSet?: string
  src: string
  width: number
  height: number
}

const EVIDENCE = '(min-width: 64rem) 420px, (min-width: 40rem) 45vw, 100vw'

export const photos = {
  cover: {
    sizes: '(min-width: 48rem) min(66vw, 675px), 100vw',
    srcSet: `${cover720} 720w, ${cover1016} 1016w`,
    src: cover1016,
    width: 1016,
    height: 1170,
  },
  portrait: { src: portrait, width: 520, height: 520 },
  sierras: {
    sizes: EVIDENCE,
    srcSet: `${sierras480} 480w, ${sierras640} 640w`,
    src: sierras640,
    width: 640,
    height: 853,
  },
  guitar: {
    sizes: EVIDENCE,
    srcSet: `${guitar480} 480w, ${guitar800} 800w`,
    src: guitar800,
    width: 800,
    height: 1067,
  },
  contact: {
    sizes: '(min-width: 48rem) 530px, 100vw',
    srcSet: `${contact640} 640w, ${contact1000} 1000w`,
    src: contact1000,
    width: 1000,
    height: 635,
  },
} satisfies Record<string, Photo>

const byPage: Partial<Record<SectionId, Photo[]>> = {
  home: [photos.cover],
  about: [photos.portrait, photos.sierras, photos.guitar],
  contact: [photos.contact],
}

// Se conservan las referencias para que el navegador no descarte las fotos ya decodificadas.
const ready = new Map<Photo, HTMLImageElement>()

/**
 * Descarga y decodifica las fotos de las demás páginas, de a una. Si llegaran durante
 * el giro, la animación se trabaría.
 */
export async function preloadPhotos(pages: readonly SectionId[]) {
  const connection = (navigator as { connection?: { saveData?: boolean } }).connection
  if (connection?.saveData || !('decode' in Image.prototype)) return

  for (const photo of pages.flatMap((page) => byPage[page] ?? [])) {
    if (ready.has(photo)) continue
    const image = new Image()
    ready.set(photo, image)
    if (photo.sizes) image.sizes = photo.sizes
    if (photo.srcSet) image.srcset = photo.srcSet
    image.src = photo.src
    // Si falla, la página la vuelve a pedir al mostrarse.
    await image.decode().catch(() => ready.delete(photo))
  }
}
