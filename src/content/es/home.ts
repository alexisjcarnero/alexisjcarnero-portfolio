import type { HomeContent } from '../types'
import { cv } from './links'

export const home: HomeContent = {
  kicker: 'Alexis Carnero:',
  title: '¿Héroe o amenaza?',
  author: 'De la redacción de Policiales',
  authorDetail: 'Córdoba, Argentina',
  photoAlt: 'Alexis Carnero sentado en un banco junto a la escultura de un extraterrestre',
  banner: 'Desarrollador Fullstack, en compañías sospechosas',
  profileTitle: 'El prontuario',
  profile: [
    'El sospechoso, identificado como Alexis Jesús Carnero, es conocido por estudiar Ingeniería en Sistemas de Información en la Universidad Tecnológica Nacional, donde se estaría por recibir próximamente. Ya terminó de cursar: solo le falta el Proyecto Final.',
    'También se sabe por buena fuente que suele hacer pequeños trabajos por su cuenta con clientes particulares, y que en el último tiempo trabajó en empresas como KLG Desarrollos Tecnológicos.',
    'Testigos lo ubican además en el GISSIC, un grupo de investigación en ciberseguridad, donde admite dedicarse al pentesting básico. Sus defensores aseguran que lo hace con permiso.',
    'En 2025 habría reincidido: fue visto en el CoNaIISI presentando un paper junto a sus cómplices.',
    'La fotografía que acompaña esta nota fue tomada de noche. Su acompañante se negó a hacer declaraciones.',
  ],
  aboutLink: 'Seguir leyendo',
  cv,
  notes: [
    {
      title: 'Experiencia',
      summary:
        'Se le conocen tres guaridas: el trabajo freelance, KLG Desarrollos Tecnológicos y el GISSIC de la Universidad Tecnológica Nacional - Facultad Regional Córdoba.',
      link: { to: '/trayectoria', label: 'Leer la nota' },
    },
    {
      title: 'Casos resueltos',
      summary:
        'Sitios para concesionarias y una herramienta para capturar tráfico en Android. El sospechoso no niega la autoría.',
      link: { to: '/trayectoria#proyectos', label: 'Ver los expedientes' },
    },
    {
      title: 'Habilidades',
      summary:
        'En su poder se hallaron herramientas de frontend, backend, bases de datos, despliegue y seguridad.',
      link: { to: '/habilidades', label: 'Ver los clasificados' },
    },
    {
      title: 'Contáctame',
      summary: '¿Tiene información sobre el sospechoso? ¿O un trabajo para él? Escriba a esta redacción.',
      link: { to: '/contacto', label: 'Escribir' },
    },
  ],
}
