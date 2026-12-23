import type { ContactContent } from '../types'
import { profiles } from './links'

// El teléfono no se publica.
export const contact: ContactContent = {
  title: 'Cartas al editor',
  photo: {
    alt: 'Un hombre de traje y bigote atiende un teléfono en una oficina',
    caption: 'El director de la redacción, a la espera de su llamado.',
  },
  intro: '¿Tiene una propuesta de trabajo para el sospechoso, o alguna consulta? Esta redacción recibe cartas por estos medios.',
  form: {
    title: 'Envíe su telegrama',
    labels: { name: 'Nombre', email: 'Correo', subject: 'Asunto (opcional)', message: 'Mensaje' },
    errors: {
      required: 'Este dato es obligatorio.',
      email: 'Escriba un correo válido, como nombre@ejemplo.com.',
      tooLong: 'El texto es demasiado largo.',
    },
    submit: 'Despachar telegrama',
    status: {
      sending: 'Despachando…',
      sent: 'Telegrama despachado.',
      invalid: 'Revise los campos marcados.',
      limit: 'La oficina de telégrafos está saturada. Pruebe más tarde o use el contacto directo.',
      error: 'El telegrama no salió. Su texto sigue aquí: pruebe otra vez o use el contacto directo.',
      unavailable: 'El telégrafo está fuera de servicio. Use el contacto directo.',
    },
  },
  linksTitle: 'Contacto directo',
  links: profiles,
  locationTitle: 'Ubicación',
  location: 'Visto por última vez en Córdoba, Argentina.',
}
