import { computed } from 'vue'
import cvData from '~/assets/data/cv.json'
import { useLocale, type Locale } from '~/composables/useLocale'

export type ProjectVisualType = 'bottom-sheet' | 'gis-map' | 'notifications' | 'migration'

export interface TextSegment {
  text: string
  accent?: 'blue' | 'amber' | 'strong'
}

export interface HeroProof {
  meta: string
  title: string
  detail: string
  href: string
  external?: boolean
  accent?: 'amber' | 'blue'
}

export interface ProfileView {
  name: string
  lastName: string
  shortName: string
  location: string
  timezone: string
  timezoneIana: string
  email: string
  phone: string
  github: string
  linkedin: string
  website: string
  npm: string
  currentCompany: string
  title: string
  eyebrow: string
  headline: string
  lead: string
  leadSegments: TextSegment[]
  availability: string
  availabilityShort: string
  languages: string
  experienceBrief: string
  previousCompany: string
  coreStackBrief: string
  degreeBrief: string
  heroProofs: HeroProof[]
  currentFocus: string
  aboutTitle: string
  aboutParagraphs: string[]
  teachingHighlight: {
    label: string
    title: string
    detail: string
  }
}

export interface SkillGroupView {
  id: string
  label: string
  primary: string[]
  secondary: string[]
}

export interface ExperienceView {
  id: string
  role: string
  company: string
  location: string
  period: string
  summary: string
  accomplishments: string[]
  technologies: string[]
}

export interface ProjectLinks {
  github?: string
  demo?: string
  npm?: string
}

export interface ProjectView {
  id: string
  year: string
  visual: ProjectVisualType
  featured: boolean
  private: boolean
  category: string
  status: string
  title: string
  description: string
  highlight: string
  tags: string[]
  links?: ProjectLinks
}

export interface EducationView {
  year: string
  degree: string
  institution: string
  location: string
}

export interface CourseView {
  year: string
  name: string
  provider: string
}

interface UiDictionary {
  nav: {
    projects: string
    experience: string
    stack: string
    about: string
    contact: string
    skipToContent: string
    openMenu: string
    closeMenu: string
    switchLang: string
  }
  hero: {
    viewWork: string
    viewExperience: string
    copyEmail: string
    copied: string
    summaryLabel: string
    experienceLabel: string
    stackLabel: string
    availabilityLabel: string
    languagesLabel: string
    proofsLabel: string
  }
  sections: {
    projectsEyebrow: string
    projectsTitle: string
    projectsSubtitle: string
    experienceEyebrow: string
    experienceTitle: string
    experienceSubtitle: string
    stackEyebrow: string
    stackTitle: string
    stackSubtitle: string
    stackPrimary: string
    stackSecondary: string
    aboutEyebrow: string
    aboutTitle: string
    educationTitle: string
    coursesTitle: string
    showAllCourses: string
    hideCourses: string
    contactEyebrow: string
    contactTitle: string
    contactLead: string
  }
  projects: {
    github: string
    demo: string
    npm: string
    trySnap: string
    snapStates: [string, string, string]
    gisActiveZones: string
    gisSynced: string
    notifChannels: string
    migrationBefore: string
    migrationAfter: string
  }
  contact: {
    sendEmail: string
    copyEmail: string
    copied: string
    locationLabel: string
    languagesLabel: string
    availabilityLabel: string
  }
  footer: {
    backToTop: string
    builtWith: string
  }
  seo: {
    title: string
    description: string
    ogDescription: string
  }
}

const uiCopy: Record<Locale, UiDictionary> = {
  es: {
    nav: {
      projects: 'Proyectos',
      experience: 'Experiencia',
      stack: 'Stack',
      about: 'Sobre mí',
      contact: 'Contacto',
      skipToContent: 'Ir al contenido principal',
      openMenu: 'Abrir menú',
      closeMenu: 'Cerrar menú',
      switchLang: 'Cambiar idioma',
    },
    hero: {
      viewWork: 'Ver proyectos',
      viewExperience: 'Ver experiencia',
      copyEmail: 'Copiar',
      copied: 'Copiado',
      summaryLabel: 'Resumen rápido',
      experienceLabel: 'Experiencia',
      stackLabel: 'Stack principal',
      availabilityLabel: 'Modalidad',
      languagesLabel: 'Idiomas y grado',
      proofsLabel: 'Evidencia destacada',
    },
    sections: {
      projectsEyebrow: 'Trabajo seleccionado',
      projectsTitle: 'Proyectos y casos reales',
      projectsSubtitle: 'Combinación de librerías abiertas que mantengo en GitHub/NPM y módulos que desarrollé en producción.',
      experienceEyebrow: 'Trayectoria',
      experienceTitle: 'Experiencia profesional',
      experienceSubtitle: 'Equipos y sistemas en los que he trabajado desde 2023.',
      stackEyebrow: 'Herramientas',
      stackTitle: 'Stack técnico',
      stackSubtitle: 'Separado entre lo que uso a diario en producción y las tecnologías con las que he trabajado en proyectos previos.',
      stackPrimary: 'Uso diario',
      stackSecondary: 'Experiencia complementaria',
      aboutEyebrow: 'Perfil',
      aboutTitle: 'Sobre mí y formación',
      educationTitle: 'Educación',
      coursesTitle: 'Certificaciones y cursos',
      showAllCourses: 'Ver todos los cursos',
      hideCourses: 'Mostrar menos',
      contactEyebrow: 'Contacto',
      contactTitle: '¿Conversamos sobre un proyecto o rol?',
      contactLead: 'Si buscas un perfil Full Stack con base sólida en Vue, TypeScript, Node.js y despliegue continuo, escríbeme directo.',
    },
    projects: {
      github: 'Código',
      demo: 'Demo en vivo',
      npm: 'NPM',
      trySnap: 'Prueba los estados del sheet:',
      snapStates: ['Colapsado', 'Medio', 'Expandido'],
      gisActiveZones: '3 zonas activas · OpenLayers',
      gisSynced: 'Cola sincronizada',
      notifChannels: 'Domain → Ports → Push / Email / SMS',
      migrationBefore: 'SQL Legacy SPs',
      migrationAfter: 'Express API + React + CI/CD',
    },
    contact: {
      sendEmail: 'Enviar correo',
      copyEmail: 'Copiar email',
      copied: '¡Copiado!',
      locationLabel: 'Ubicación',
      languagesLabel: 'Idiomas',
      availabilityLabel: 'Disponibilidad',
    },
    footer: {
      backToTop: 'Volver arriba',
      builtWith: 'Construido con Nuxt 3',
    },
    seo: {
      title: 'Roberto Carlos Chambi — Desarrollador Full Stack & DevOps',
      description: 'Desarrollador Full Stack con +3 años de experiencia en Vue 3, Nuxt, TypeScript, Node.js, OpenLayers y Docker. Disponible para roles remotos.',
      ogDescription: 'Full Stack Developer enfocado en Vue 3, TypeScript, Node.js, mapas con OpenLayers y Docker. Disponible para trabajo remoto.',
    },
  },
  en: {
    nav: {
      projects: 'Projects',
      experience: 'Experience',
      stack: 'Stack',
      about: 'About',
      contact: 'Contact',
      skipToContent: 'Skip to main content',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      switchLang: 'Switch language',
    },
    hero: {
      viewWork: 'Selected projects',
      viewExperience: 'Work history',
      copyEmail: 'Copy',
      copied: 'Copied',
      summaryLabel: 'Recruiter snapshot',
      experienceLabel: 'Experience',
      stackLabel: 'Core stack',
      availabilityLabel: 'Availability',
      languagesLabel: 'Languages & degree',
      proofsLabel: 'Key proof points',
    },
    sections: {
      projectsEyebrow: 'Selected work',
      projectsTitle: 'Projects & production case studies',
      projectsSubtitle: 'A mix of open-source packages I maintain on GitHub/NPM and production modules I built at work.',
      experienceEyebrow: 'Experience',
      experienceTitle: 'Work history',
      experienceSubtitle: 'Teams and production systems I have contributed to since 2023.',
      stackEyebrow: 'Toolkit',
      stackTitle: 'Technical stack',
      stackSubtitle: 'Split between the technologies I ship with every day and tools I have used across previous projects.',
      stackPrimary: 'Daily production',
      stackSecondary: 'Additional experience',
      aboutEyebrow: 'Background',
      aboutTitle: 'About & education',
      educationTitle: 'Education',
      coursesTitle: 'Certifications & courses',
      showAllCourses: 'Show all courses',
      hideCourses: 'Show fewer',
      contactEyebrow: 'Contact',
      contactTitle: 'Want to talk about a role or project?',
      contactLead: 'If you need a Full Stack engineer strong in Vue, TypeScript, Node.js, and automated deployments, send me a message directly.',
    },
    projects: {
      github: 'Source',
      demo: 'Live demo',
      npm: 'NPM',
      trySnap: 'Try sheet snap points:',
      snapStates: ['Peek', 'Half', 'Full'],
      gisActiveZones: '3 active zones · OpenLayers',
      gisSynced: 'Queue synced',
      notifChannels: 'Domain → Ports → Push / Email / SMS',
      migrationBefore: 'Legacy SQL SPs',
      migrationAfter: 'Express API + React + CI/CD',
    },
    contact: {
      sendEmail: 'Send email',
      copyEmail: 'Copy email',
      copied: 'Copied!',
      locationLabel: 'Location',
      languagesLabel: 'Languages',
      availabilityLabel: 'Availability',
    },
    footer: {
      backToTop: 'Back to top',
      builtWith: 'Built with Nuxt 3',
    },
    seo: {
      title: 'Roberto Carlos Chambi — Full Stack Developer & DevOps',
      description: 'Full Stack Developer with 3+ years of experience in Vue 3, Nuxt, TypeScript, Node.js, OpenLayers, and Docker. Open to remote roles.',
      ogDescription: 'Full Stack Developer focused on Vue 3, TypeScript, Node.js, OpenLayers mapping, and Docker. Open to remote work.',
    },
  },
}

export const usePortfolioData = () => {
  const { locale } = useLocale()

  const ui = computed<UiDictionary>(() => uiCopy[locale.value])

  const profile = computed<ProfileView>(() => {
    const localized = cvData.profile.i18n[locale.value]
    return {
      name: cvData.profile.name,
      lastName: cvData.profile.lastName,
      shortName: cvData.profile.shortName,
      location: cvData.profile.location,
      timezone: cvData.profile.timezone,
      timezoneIana: cvData.profile.timezoneIana,
      email: cvData.profile.email,
      phone: cvData.profile.phone,
      github: cvData.profile.github,
      linkedin: cvData.profile.linkedin,
      website: cvData.profile.website,
      npm: cvData.profile.npm,
      currentCompany: cvData.profile.currentCompany,
      ...localized,
      leadSegments: localized.leadSegments as TextSegment[],
      heroProofs: localized.heroProofs as HeroProof[],
    }
  })

  const skills = computed<SkillGroupView[]>(() =>
    cvData.skills.map((group) => ({
      id: group.id,
      label: group.label[locale.value],
      primary: group.primary[locale.value],
      secondary: group.secondary[locale.value],
    }))
  )

  const experience = computed<ExperienceView[]>(() =>
    cvData.experience.map((job) => ({
      id: job.id,
      company: job.company,
      location: job.location,
      technologies: job.technologies,
      ...job.i18n[locale.value],
    }))
  )

  const projects = computed<ProjectView[]>(() =>
    cvData.projects.map((project) => ({
      id: project.id,
      year: project.year,
      visual: project.visual as ProjectVisualType,
      featured: project.featured,
      private: project.private,
      tags: project.tags,
      links: project.links,
      ...project.i18n[locale.value],
    }))
  )

  const education = computed<EducationView[]>(() =>
    cvData.education.map((edu) => ({
      year: edu.year,
      institution: edu.institution,
      location: edu.location,
      ...edu.i18n[locale.value],
    }))
  )

  const courses = computed<CourseView[]>(() =>
    cvData.courses.map((course) => ({
      year: course.year,
      provider: course.provider,
      name: course.name[locale.value],
    }))
  )

  return {
    locale,
    ui,
    profile,
    skills,
    experience,
    projects,
    education,
    courses,
  }
}
