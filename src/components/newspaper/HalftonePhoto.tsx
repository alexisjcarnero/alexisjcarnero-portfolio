import { photos } from '../../photos'

/** El original es pequeño: no se muestra a más de 380 px. */
interface HalftonePhotoProps {
  alt: string
  caption?: string
}

export function HalftonePhoto({ alt, caption }: HalftonePhotoProps) {
  return (
    <figure className="mx-auto w-full max-w-[380px]">
      <img className="block w-full border border-rule" {...photos.portrait} alt={alt} decoding="async" />
      {caption && <figcaption className="mt-1 text-center text-sm italic">{caption}</figcaption>}
    </figure>
  )
}
