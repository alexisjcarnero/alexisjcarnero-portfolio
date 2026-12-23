import { PencilCircle } from './PencilCircle'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { getContent } from '../../content'
import { NEWSPAPER_NAME } from '../../content/site'
import type { PageKey } from '../../content/types'
import { routes } from '../../routes'

export function Masthead({ page }: { page?: PageKey }) {
  const { ui, titles } = getContent()
  const [today] = useState(() => new Date())
  const date = new Intl.DateTimeFormat(ui.dateLocale, { dateStyle: 'full' }).format(today)

  // El índice queda fijo al desplazarse; recién ahí necesita fondo para tapar el texto.
  const header = useRef<HTMLElement>(null)
  const [stuck, setStuck] = useState(false)
  useEffect(() => {
    if (!header.current || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(([entry]) => setStuck(!entry.isIntersecting))
    observer.observe(header.current)
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <header ref={header} className="text-center">
        <div className="masthead__date flex justify-between gap-x-4 border-b border-rule pb-1 font-typewriter sm:text-sm">
          <time className="first-letter:uppercase" dateTime={today.toLocaleDateString('en-CA')}>
            {date}
          </time>
          <span>{ui.edition}</span>
        </div>
        <p className="masthead__name py-2 font-masthead text-[clamp(2rem,9vw,4.5rem)] leading-none">
          {NEWSPAPER_NAME}
        </p>
      </header>
      <nav
        aria-label={ui.indexLabel}
        className="index-bar border-y-4 border-double border-rule py-1"
        data-stuck={stuck || undefined}
      >
        <ul className="flex justify-center">
          {routes.map((route) => (
            <li key={route.id}>
              <Link
                className="index-bar__link aria-[current=page]:underline"
                to={route.path}
                aria-current={route.id === page ? 'page' : undefined}
              >
                {titles[route.id]}
                <PencilCircle />
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  )
}
