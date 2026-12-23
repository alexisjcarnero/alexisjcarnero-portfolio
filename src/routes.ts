import type { ComponentType } from 'react'
import type { SectionId } from './content/types'
import About from './pages/About'
import Contact from './pages/Contact'
import Career from './pages/Career'
import Home from './pages/Home'
import Skills from './pages/Skills'

export interface SectionRoute {
  id: SectionId
  path: string
  component: ComponentType
}

/** El orden del arreglo es el orden de las páginas del diario. */
export const routes: readonly SectionRoute[] = [
  { id: 'home', path: '/', component: Home },
  { id: 'about', path: '/sobre-mi', component: About },
  { id: 'career', path: '/trayectoria', component: Career },
  { id: 'skills', path: '/habilidades', component: Skills },
  { id: 'contact', path: '/contacto', component: Contact },
]
