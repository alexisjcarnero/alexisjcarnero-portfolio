import { getContent } from '../../content'
import type { CaseStudy } from '../../content/types'
import { LinkList } from './LinkList'

/** Expediente de un proyecto. Los datos que faltan no se muestran. */
export function CaseFile({ study }: { study: CaseStudy }) {
  const { ui } = getContent()
  const { title, summary, problem, solution, technologies, links, images } = study

  return (
    <article className="border-2 border-rule bg-paper-shade p-4">
      <h3 className="font-headline text-xl font-bold">{title}</h3>
      {summary && <p className="mt-2">{summary}</p>}
      <dl className="mt-2">
        {problem && (
          <>
            <dt className="mt-2 font-typewriter text-sm">{ui.problem}</dt>
            <dd>{problem}</dd>
          </>
        )}
        {solution && (
          <>
            <dt className="mt-2 font-typewriter text-sm">{ui.solution}</dt>
            <dd>{solution}</dd>
          </>
        )}
        {technologies && technologies.length > 0 && (
          <>
            <dt className="mt-2 font-typewriter text-sm">{ui.technologies}</dt>
            <dd>{technologies.join(', ')}</dd>
          </>
        )}
      </dl>
      {images?.map((image) => (
        <img key={image.src} className="mt-3 w-full grayscale" src={image.src} alt={image.alt} />
      ))}
      {links && links.length > 0 && <LinkList links={links} className="mt-3 flex flex-wrap gap-4" />}
    </article>
  )
}
