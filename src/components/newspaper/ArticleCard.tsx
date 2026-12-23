import { PencilCircle } from './PencilCircle'
import { Link } from 'react-router'

interface ArticleCardProps {
  title: string
  summary?: string
  link?: { to: string; label: string }
}

/** Nota de tapa: titular breve, resumen y enlace a la sección. */
export function ArticleCard({ title, summary, link }: ArticleCardProps) {
  return (
    <article className="border-t-4 border-rule pt-2">
      <h2 className="font-headline text-xl font-bold">{title}</h2>
      {summary && <p className="my-2">{summary}</p>}
      {link && (
        <Link className="font-typewriter text-sm underline" to={link.to}>
          {link.label}
          <PencilCircle />
        </Link>
      )}
    </article>
  )
}
