import { about } from './es/about'
import { career } from './es/career'
import { contact } from './es/contact'
import { home } from './es/home'
import { skills } from './es/skills'
import { titles, ui } from './es/ui'
import type { Content, Locale } from './types'

const contents: Record<Locale, Content> = {
  es: { locale: 'es', ui, titles, home, about, career, skills, contact },
}

export function getContent(locale: Locale = 'es'): Content {
  return contents[locale]
}
