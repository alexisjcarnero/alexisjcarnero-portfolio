import { PencilCircle } from './PencilCircle'
import type { Link } from '../../content/types'

/** Enlaces externos; los de correo se abren en la aplicación de correo. */
export function LinkList({ links, className = '' }: { links: Link[]; className?: string }) {
  return (
    <ul className={className}>
      {links.map((link) => {
        const external = link.href.startsWith('https:')
        return (
          <li key={link.href}>
            <a
              className="underline wrap-break-word"
              href={link.href}
              download={link.download}
              target={external ? '_blank' : undefined}
              rel={external ? 'noreferrer' : undefined}
            >
              {link.label}
              <PencilCircle />
            </a>
          </li>
        )
      })}
    </ul>
  )
}
