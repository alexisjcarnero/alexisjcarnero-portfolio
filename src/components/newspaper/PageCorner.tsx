import type { ComponentProps } from 'react'
import { Link } from 'react-router'
import { getContent } from '../../content'

type PageCornerProps = ComponentProps<typeof Link> & { side: 'previous' | 'next' }

/** Esquina de la hoja: invisible, con nombre para lectores de pantalla. */
export function PageCorner({ side, ...link }: PageCornerProps) {
  const { ui } = getContent()

  return (
    <Link {...link} className={`corner corner--${side}`} rel={side === 'next' ? 'next' : 'prev'}>
      <span className="sr-only">{side === 'next' ? ui.next : ui.previous}</span>
    </Link>
  )
}
