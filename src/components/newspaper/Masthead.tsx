import { useState } from 'react'
import { Link } from 'react-router'
import { getContent } from '../../content'
import { NEWSPAPER_NAME } from '../../content/site'
import type { PageKey } from '../../content/types'
import { routes } from '../../routes'

export function Masthead({ page }: { page?: PageKey }) {
  const { ui, titles } = getContent()
  const [today] = useState(() => new Date())
  const date = new Intl.DateTimeFormat(ui.dateLocale, { dateStyle: 'full' }).format(today)

  return (
    <header className="text-center">
      <div className="flex flex-wrap justify-between gap-x-4 border-b border-rule pb-1 font-typewriter text-xs sm:text-sm">
        <time className="first-letter:uppercase" dateTime={today.toLocaleDateString('en-CA')}>
          {date}
        </time>
        <span>{ui.edition}</span>
      </div>
      <p className="masthead__name py-2 font-masthead text-[clamp(2rem,9vw,4.5rem)] leading-none">
        {NEWSPAPER_NAME}
      </p>
      <nav aria-label={ui.indexLabel} className="border-y-4 border-double border-rule py-1">
        <ul className="flex flex-wrap justify-center gap-x-4">
          {routes.map((route) => (
            <li key={route.id}>
              <Link
                className="inline-block py-1 text-sm uppercase aria-[current=page]:underline sm:text-base"
                to={route.path}
                aria-current={route.id === page ? 'page' : undefined}
              >
                {titles[route.id]}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
