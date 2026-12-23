import type { SkillsContent } from '../types'

export const skills: SkillsContent = {
  title: 'Clasificados',
  intro: 'Inventario de lo hallado en poder del sospechoso.',
  groups: [
    { title: 'Frontend', items: ['React', 'Next.js', 'Astro', 'Tailwind CSS', 'React Native'] },
    {
      title: 'Backend',
      items: ['Node.js', 'NestJS', 'ASP.NET', 'APIs REST', 'WebSockets (Socket.IO)'],
    },
    {
      title: 'Bases de datos',
      items: ['PostgreSQL', 'SQL Server', 'MySQL', 'Prisma', 'Drizzle ORM'],
    },
    {
      title: 'Despliegue y herramientas',
      items: ['Netlify', 'GitHub Actions', 'Git/GitHub', 'Jira', 'Linux', 'Azure', 'Claude Code'],
    },
    {
      title: 'Seguridad',
      items: ['Pentesting básico', 'OAuth 2.0 / JWT', 'Seguridad de aplicaciones web'],
    },
    { title: 'Metodologías', items: ['Scrum', 'Documentación técnica', 'Pruebas de software'] },
    {
      title: 'Habilidades blandas',
      items: ['Comunicación con clientes', 'Autonomía', 'Trabajo en equipo'],
    },
    { title: 'Idiomas', items: ['Español: nativo', 'Inglés: medio/avanzado'] },
  ],
}
