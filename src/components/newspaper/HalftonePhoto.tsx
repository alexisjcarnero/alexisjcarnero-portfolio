import portrait from '../../assets/retrato.webp'

/** El original es pequeño: no se muestra a más de 380 px. */
interface HalftonePhotoProps {
  alt: string
  caption?: string
  src?: string
}

export function HalftonePhoto({ alt, caption, src = portrait }: HalftonePhotoProps) {
  return (
    <figure className="mx-auto w-full max-w-[380px]">
      <img className="block w-full border border-rule" src={src} alt={alt} width={760} height={760} />
      {caption && <figcaption className="mt-1 text-center text-sm italic">{caption}</figcaption>}
    </figure>
  )
}
