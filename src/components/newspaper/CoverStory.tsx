import cover from '../../assets/portada.webp'

interface CoverStoryProps {
  kicker: string
  title: string
  alt: string
  banner: string
}

/** Tapa de tabloide: foto grande, titular encima y franja debajo. */
export function CoverStory({ kicker, title, alt, banner }: CoverStoryProps) {
  return (
    <div>
      <div className="cover">
        <img className="block w-full" src={cover} alt={alt} width={1016} height={1170} />
        {/* El h1 recibe el foco al terminar el giro. */}
        <h1 tabIndex={-1} className="headline cover__title">
          <span className="cover__kicker">{kicker}</span>{' '}
          <span className="cover__question">{title}</span>
        </h1>
      </div>
      <p className="cover__banner text-center">{banner}</p>
    </div>
  )
}
