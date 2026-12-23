import type { ComponentProps, MouseEvent } from 'react'
import { Link } from 'react-router'
import { getContent } from '../../content'

type PageCornerProps = ComponentProps<typeof Link> & { side: 'previous' | 'next' }

/** Enlace de la hoja que quedó debajo de la esquina, en el punto tocado. */
function linkBelow({ clientX, clientY, currentTarget }: MouseEvent) {
  return document
    .elementsFromPoint(clientX, clientY)
    .map((element) => element.closest<HTMLElement>('.sheet__front a'))
    .find((link) => link && link !== currentTarget)
}

/** Esquina de la hoja: un doblez pequeño, con nombre para lectores de pantalla. */
export function PageCorner({ side, onClick, ...link }: PageCornerProps) {
  const { ui } = getContent()

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event)
    // Con el teclado (detail 0) no hay un punto tocado.
    if (event.defaultPrevented || event.detail === 0) return
    const below = linkBelow(event)
    if (!below) return
    event.preventDefault()
    below.click()
  }

  return (
    <Link {...link} onClick={handleClick} className={`corner corner--${side}`} rel={side === 'next' ? 'next' : 'prev'}>
      <span className="sr-only">{side === 'next' ? ui.next : ui.previous}</span>
    </Link>
  )
}
