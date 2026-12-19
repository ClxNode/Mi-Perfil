export interface Profile {
  name: string
  fullName: string
  role: string
  location: string
  github: string
  /**
   * TODO: reemplaza con tu URL real de LinkedIn.
   * No se encontró ningún enlace de LinkedIn en el proyecto original,
   * así que este campo queda vacío a propósito en vez de inventar uno.
   */
  linkedin: string
  email?: string
}

export type ProjectCategory = 'proyecto' | 'hackathon' | 'challenge'

export interface Project {
  id: string
  name: string
  description: string
  tech: string[]
  features?: string[]
  repoUrl?: string
  liveUrl?: string
  category: ProjectCategory
  featured?: boolean
}

export interface TechItem {
  name: string
}

export interface TechCategory {
  title: string
  icon: 'code' | 'layout' | 'wrench' | 'sparkles'
  items: TechItem[]
}

export interface Certification {
  id: string
  name: string
  issuer: string
  date?: string
  url?: string
}
