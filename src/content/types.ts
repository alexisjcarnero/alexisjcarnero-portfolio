export type Locale = 'es'

export type SectionId =
  | 'home'
  | 'about'
  | 'career'
  | 'skills'
  | 'contact'

export type PageKey = SectionId | 'notFound'

export interface UiContent {
  indexLabel: string
  notFoundTitle: string
  notFoundText: string
  backHome: string
  skipToContent: string
  pagesLabel: string
  previous: string
  next: string
  dateLocale: string
  edition: string
  /** Aclaración al pie sobre material ajeno. */
  rightsNotice: string
  musicPlay: string
  musicStop: string
  problem: string
  solution: string
  technologies: string
}

export interface Content {
  locale: Locale
  ui: UiContent
  titles: Record<SectionId, string>
  home: HomeContent
  about: AboutContent
  career: CareerContent
  skills: SkillsContent
  contact: ContactContent
}

// Formas de los textos de cada sección.
// Los campos opcionales son datos que todavía pueden faltar.

export interface Link {
  label: string
  href: string
  /** Nombre con el que se guarda, si el enlace es una descarga. */
  download?: string
}

export interface Job {
  role: string
  company: string
  period: string
  tasks: string[]
  links?: Link[]
  /** Enlace a otra parte del diario. */
  more?: { to: string; label: string }
}

export interface CaseStudy {
  title: string
  summary?: string
  problem?: string
  solution?: string
  technologies?: string[]
  links?: Link[]
  images?: { src: string; alt: string }[]
}

export interface Study {
  title: string
  institution: string
  period: string
  note?: string
}

export interface SkillGroup {
  title: string
  items: string[]
}

export interface HomeContent {
  kicker: string
  title: string
  author: string
  authorDetail: string
  photoAlt: string
  banner: string
  /** Columna junto a la foto de tapa. */
  profileTitle: string
  profile: string[]
  /** Enlace a "Sobre mí" desde el adelanto de la portada. */
  aboutLink: string
  cv: Link
  notes: { title: string; summary: string; link: { to: string; label: string } }[]
}

export interface Photo {
  alt: string
  caption: string
}

export interface AboutContent {
  paragraphs: string[]
  mugshot: Photo
  /** Intereses personales y sus fotos. */
  leisureTitle: string
  leisure: string[]
  sierras: Photo
  guitar: Photo
}

export interface CareerContent {
  jobsTitle: string
  studiesTitle: string
  studies: Study[]
  projectsLink: string
  jobs: Job[]
  /** Empleo anterior, como nota breve. */
  brief: Job
  projectsTitle: string
  cases: CaseStudy[]
}

export interface SkillsContent {
  title: string
  intro: string
  groups: SkillGroup[]
}

export interface ContactFormContent {
  title: string
  labels: { name: string; email: string; subject: string; message: string }
  errors: { required: string; email: string; tooLong: string }
  submit: string
  status: {
    sending: string
    sent: string
    invalid: string
    limit: string
    error: string
    unavailable: string
  }
}

export interface ContactContent {
  form: ContactFormContent
  title: string
  photo: Photo
  intro: string
  linksTitle: string
  links: Link[]
  locationTitle: string
  location: string
}
