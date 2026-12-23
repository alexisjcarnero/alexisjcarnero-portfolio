import type { CareerContent } from '../types'
import { conaiisi } from './links'

export const career: CareerContent = {
  projectsLink: 'Ir a Casos resueltos',
  jobsTitle: 'Experiencia',
  jobs: [
    {
      role: 'Desarrollador Fullstack',
      company: 'Freelance',
      period: 'Octubre de 2026 a la actualidad',
      tasks: [
        'Fabrica sitios web para concesionarias de automóviles: catálogo de vehículos y sitio institucional.',
        'Entre sus herramientas figuran Next.js 16, React 19, Astro, TypeScript y Tailwind CSS; PostgreSQL (Neon), Drizzle ORM y Zod.',
        'Carga fotos con compresión y las hace circular optimizadas mediante Cloudinary.',
        'Opera en Netlify con dominio, DNS y HTTPS, y mantiene separados los entornos de desarrollo y producción.',
        'No deja rastros sin copia: backup semanal con GitHub Actions, pg_dump cifrado con AES-256 y retención programada.',
      ],
    },
    {
      role: 'Desarrollador Fullstack',
      company: 'KLG Desarrollos Tecnológicos',
      period: '2025 a octubre de 2026',
      tasks: [
        'Se lo vio desarrollando con ASP.NET, JavaScript/TypeScript, Node.js, React y SQL Server.',
        'Dejó pruebas escritas: documentación técnica y casos de prueba.',
        'Interrogaba a los clientes para relevar requerimientos y estimar tareas.',
      ],
    },
    {
      role: 'Desarrollador / Pentester',
      company: 'GISSIC, Universidad Tecnológica Nacional - Facultad Regional Córdoba',
      period: '2025 a la actualidad',
      tasks: [
        'Becario en el GISSIC (Grupo de Investigación en Seguridad de Sistemas de Información y Ciberseguridad). Allí desarrolla herramientas de ciberseguridad y ejecuta pentesting básico, con soporte técnico y documentación.',
        'Figura como coautor de un proyecto seleccionado y presentado en el CoNaIISI 2025.',
      ],
      more: { to: '/trayectoria#proyectos', label: 'Ver el caso' },
    },
  ],
  studiesTitle: 'Estudios',
  studies: [
    {
      title: 'Ingeniería en Sistemas de Información',
      institution: 'Universidad Tecnológica Nacional - Facultad Regional Córdoba',
      period: '2018 a la actualidad',
      note: 'Cursado terminado. Se espera que en cualquier momento presente el Proyecto Final.',
    },
    {
      title: 'Bachiller en Ciencias Económicas',
      institution: 'Instituto Privado Santísimo Rosario',
      period: '2012 a 2017',
    },
  ],
  brief: {
    role: 'Atención al cliente',
    company: 'Tienda de ropa y regalería, y local de insumos de limpieza',
    period: '2020 a 2022',
    tasks: ['Antes de su vida informática atendía y asesoraba clientes a cara descubierta.'],
  },
  projectsTitle: 'Casos resueltos',
  cases: [
    {
      title: 'Sitios para concesionarias',
      // PENDIENTE: problema del cliente, enlaces, capturas y permiso para nombrarlo.
      problem: '',
      solution:
        'El sospechoso entregó un catálogo de vehículos y un sitio institucional, con gestión de fotos, entornos separados y backup cifrado.',
      technologies: [
        'Next.js',
        'React',
        'Astro',
        'TypeScript',
        'Tailwind CSS',
        'PostgreSQL',
        'Drizzle ORM',
        'Cloudinary',
        'Netlify',
      ],
      links: [],
      images: [],
    },
    {
      title: 'Herramienta Integrada para la Captura de Tráfico en Aplicaciones Móviles en Android',
      summary:
        'No actuó solo: proyecto en coautoría, presentado en el CoNaIISI 2025 con paper, póster y presentación.',
      // PENDIENTE: coautores, tecnologías y aporte personal.
      technologies: [],
      links: conaiisi,
    },
    // PENDIENTE: Proyecto Final de Ingeniería. No se publica hasta confirmar tema y tecnologías.
  ],
}
