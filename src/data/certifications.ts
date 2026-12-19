import type { Certification } from '../types'

/**
 * No se proporcionaron certificaciones verificadas, así que este arreglo
 * empieza vacío en vez de mostrar credenciales inventadas. Agrega las tuyas
 * así:
 *
 * {
 *   id: 'nombre-slug',
 *   name: 'Nombre del curso o certificación',
 *   issuer: 'Plataforma o institución emisora',
 *   date: '2026',
 *   url: 'https://...',
 * }
 */
export const certifications: Certification[] = []
