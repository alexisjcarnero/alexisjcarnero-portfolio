import { describe, expect, it } from 'vitest'
import { SITE_URL } from './content/site'
import { routes } from './routes'

const files = import.meta.glob<string>(['/public/_redirects', '/public/robots.txt', '/public/sitemap.xml'], {
  query: '?raw',
  import: 'default',
  eager: true,
})

// Son archivos estáticos: al agregar una página hay que sumarla a mano.
describe('archivos de publicación', () => {
  it('el mapa del sitio tiene exactamente las páginas del diario', () => {
    const urls = [...files['/public/sitemap.xml'].matchAll(/<loc>(.+?)<\/loc>/g)].map((match) => match[1])
    expect(urls).toEqual(routes.map((route) => SITE_URL + route.path))
    expect(files['/public/robots.txt']).toContain(`${SITE_URL}/sitemap.xml`)
  })

  it('Netlify responde 200 en las páginas y 404 en el resto', () => {
    const rules = files['/public/_redirects']
      .split('\n')
      .filter((line) => line && !line.startsWith('#'))
      .map((line) => line.trim().split(/\s+/))
    expect(rules).toEqual([
      ...routes.filter((route) => route.path !== '/').map((route) => [route.path, '/index.html', '200']),
      ['/*', '/index.html', '404'],
    ])
  })
})
