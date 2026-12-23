import type { SectionId, UiContent } from '../types'

export const ui: UiContent = {
  indexLabel: 'Índice',
  notFoundTitle: 'Edición agotada',
  notFoundText: 'La página que buscas no existe.',
  backHome: 'Volver a la Portada',
  skipToContent: 'Saltar al contenido',
  pagesLabel: 'Pasar página',
  previous: 'Anterior',
  next: 'Siguiente',
  dateLocale: 'es-AR',
  edition: 'Edición digital',
  rightsNotice:
    'La canción de fondo y la fotografía de "Contáctame" no son propiedad de este diario ni de su autor. Se usan sin fines de lucro y todos los derechos están reservados a sus respectivos dueños.',
  musicPlay: '¿Ambientamos la persecución?',
  musicStop: 'Silenciar la persecución',
  problem: 'Problema',
  solution: 'Solución',
  technologies: 'Tecnologías',
}

export const titles: Record<SectionId, string> = {
  home: 'Portada',
  about: 'Sobre mí',
  career: 'Trayectoria',
  skills: 'Habilidades',
  contact: 'Contáctame',
}
