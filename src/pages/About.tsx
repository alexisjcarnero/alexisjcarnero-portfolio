import guitar from '../assets/guitarra.webp'
import sierras from '../assets/sierras.webp'
import { DropCap } from '../components/newspaper/DropCap'
import { HalftonePhoto } from '../components/newspaper/HalftonePhoto'
import { Headline } from '../components/newspaper/Headline'
import { Rule } from '../components/newspaper/Rule'
import { getContent } from '../content'

export default function About() {
  const { about, titles } = getContent()
  const [lead, ...body] = about.paragraphs
  const evidence = [
    { src: sierras, ...about.sierras },
    { src: guitar, ...about.guitar },
  ]

  return (
    <>
      <Headline title={titles.about} />
      <Rule variant="double" />
      <div className="mx-auto grid max-w-[900px] items-start gap-6 md:grid-cols-[minmax(0,1fr)_260px]">
        <div className="space-y-3">
          <DropCap>{lead}</DropCap>
          {body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <div className="order-first mx-auto w-full max-w-[240px] md:order-none md:max-w-none">
          <HalftonePhoto alt={about.mugshot.alt} caption={about.mugshot.caption} />
        </div>
      </div>
      <Rule variant="heavy" />
      <section className="mx-auto max-w-[900px] space-y-4">
        <Headline level={2} title={about.leisureTitle} />
        <div className="mx-auto grid max-w-[65ch] gap-3">
          {about.leisure.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <div className="grid items-start gap-4 sm:grid-cols-2">
          {evidence.map((photo) => (
            <figure key={photo.src} className="mx-auto w-full max-w-[420px]">
              <img
                className="block w-full border border-rule"
                src={photo.src}
                alt={photo.alt}
                width={800}
                height={1067}
              />
              <figcaption className="mt-1 text-center text-sm italic">{photo.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </>
  )
}
