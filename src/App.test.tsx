import { cleanup, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { afterEach, describe, expect, it } from 'vitest'
import App from './App'
import { getContent } from './content'
import { SITE_TITLE } from './content/site'
import { routes } from './routes'

const { titles, ui, home, skills, contact } = getContent()

// El titular de cada página; el título de la pestaña usa el nombre de la sección.
const headlines = { ...titles, home: `${home.kicker} ${home.title}`, skills: skills.title, contact: contact.title }

afterEach(cleanup)

function renderAt(path: string) {
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  )
}

describe('rutas', () => {
  it('respeta el orden de las páginas del plan', () => {
    expect(routes.map((route) => route.path)).toEqual([
      '/',
      '/sobre-mi',
      '/trayectoria',
      '/habilidades',
      '/contacto',
    ])
  })

  it.each(routes)('muestra la sección de $path', ({ id, path }) => {
    renderAt(path)

    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(headlines[id])
    expect(document.title).toContain(id === 'home' ? SITE_TITLE : titles[id])
  })

  it('muestra "Edición agotada" en una ruta inexistente', () => {
    renderAt('/no-existe')

    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(ui.notFoundTitle)
    expect(screen.getByRole('link', { name: ui.backHome }).getAttribute('href')).toBe('/')
  })
})
