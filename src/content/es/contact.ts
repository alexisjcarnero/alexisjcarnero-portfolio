import type { ContactContent } from '../types'
import { profiles } from './links'

// El formulario llega en la fase 6. El teléfono no se publica.
export const contact: ContactContent = {
  title: 'Cartas al editor',
  photo: {
    alt: 'Un hombre de traje y bigote atiende un teléfono en una oficina',
    caption: 'El director de la redacción, a la espera de su llamado.',
  },
  intro: '¿Tiene una propuesta de trabajo para el sospechoso, o alguna consulta? Esta redacción recibe cartas por estos medios.',
  linksTitle: 'Contacto directo',
  links: profiles,
  locationTitle: 'Ubicación',
  location: 'Visto por última vez en Córdoba, Argentina.',
}
