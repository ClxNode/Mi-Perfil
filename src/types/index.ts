export interface Profile {
  name: string
  fullName: string
  role: string
  location: string
  github: string
  linkedin: string
  /** Opcional: si se define, el botón de contacto por correo se activa. */
  email?: string
}

export type ProjectStatus = 'en-desarrollo'

export interface Project {
  id: string
  name: string
  description: string
  /** Etiquetas de categoría libres, p. ej. ['Data Science', 'Machine Learning']. */
  categories: string[]
  repoUrl: string
  /** Solo se define cuando el estado fue indicado explícitamente. */
  status?: ProjectStatus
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
