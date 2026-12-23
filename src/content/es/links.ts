import type { Link } from '../types'

export const linkedin: Link = {
  label: 'LinkedIn',
  href: 'https://www.linkedin.com/in/alexis-carnero/',
}

/** PENDIENTE: enlace a GitHub. Con `href` vacío no se muestra. */
export const github: Link = { label: 'GitHub', href: '' }

export const instagram: Link = {
  label: 'Instagram: @ale.carnero',
  href: 'https://www.instagram.com/ale.carnero/',
}

// Codificado para que no lo recojan los robots de correo basura más simples.
const address = atob('YWxleGlzamNhcm5lcm9AZ21haWwuY29t')

export const email: Link = { label: address, href: `mailto:${address}` }

/** Versión pública, sin teléfono. El archivo está en `public/`. */
export const cv: Link = {
  label: 'Descargar el expediente completo (CV, PDF)',
  href: '/alexis-carnero-cv.pdf',
  download: 'Alexis-Carnero-CV.pdf',
}

export const profiles: Link[] = [cv, email, instagram, linkedin, github].filter((link) => link.href)

/** Trabajo de GISSIC presentado en el CoNaIISI 2025. */
export const conaiisi: Link[] = [
  { label: 'Paper', href: 'https://drive.google.com/file/d/1qXxbV40IwnBhGdIIGd5VQaUcHgPn25Yg/view?usp=sharing' },
  { label: 'Póster', href: 'https://drive.google.com/file/d/1_aPRptq67Jc7HEOeN2xOTBwP_s9cyEnm/view?usp=sharing' },
  { label: 'Publicación en LinkedIn', href: 'https://lnkd.in/p/d-nng7zf' },
]
