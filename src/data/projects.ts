import type { Project } from '../types'

/**
 * Proyectos verificados desde github.com/ClxNode.
 *
 * LIGURA y EcoLettuce no se encontraron como repositorios públicos en tu
 * GitHub, así que no se incluyeron con datos inventados. Copia el bloque de
 * ejemplo de abajo y complétalo con la descripción, tecnologías y enlace
 * reales para agregarlos.
 *
 * {
 *   id: 'ligura',
 *   name: 'LIGURA',
 *   description: 'Descripción real del proyecto...',
 *   tech: ['...'],
 *   repoUrl: 'https://github.com/...',
 *   category: 'proyecto',
 *   featured: true,
 * }
 */
export const projects: Project[] = [
  {
    id: 'andescope-synaptix',
    name: 'AndeScope · SYNAPTIX',
    description:
      'Downscaling de datos GFS a 3 km de resolución para generar alertas tempranas de heladas en zonas altoandinas.',
    tech: ['Python', 'Jupyter Notebook', 'Machine Learning'],
    repoUrl: 'https://github.com/ClxNode/andescope-synaptix',
    category: 'hackathon',
    featured: true,
  },
  {
    id: 'kuyaypet',
    name: 'KuyayPet',
    description:
      'Proyecto de ingeniería de software: aplicación móvil que conecta mascotas con familias, promoviendo la adopción responsable y el bienestar animal.',
    tech: ['TypeScript', 'React Native'],
    repoUrl: 'https://github.com/ClxNode/KuyayPet',
    category: 'proyecto',
    featured: true,
  },
  {
    id: 'challenge-2-iras',
    name: 'Análisis de IRAs en el Perú',
    description:
      'Análisis de infecciones respiratorias agudas en niños menores de 5 años usando BFS, DFS, A* y regresión lineal. Challenge del curso de Machine Learning (UPCH).',
    tech: ['Python', 'Jupyter Notebook', 'BFS/DFS', 'A*', 'Regresión lineal'],
    repoUrl: 'https://github.com/ClxNode/challenge-2-analisis-iras-peru',
    liveUrl: 'https://clxnode.github.io/challenge-2-analisis-iras-peru/',
    category: 'challenge',
  },
  {
    id: 'challenge-1-rutas',
    name: 'Ruta óptima para camiones mineros',
    description:
      'Optimización de rutas para camiones mineros comparando BFS, DFS, fuerza bruta, A*, aprendizaje basado en datos y Hill Climbing.',
    tech: ['Python', 'Jupyter Notebook', 'Algoritmos de búsqueda'],
    repoUrl: 'https://github.com/ClxNode/challenge-1-ruta-optima-camiones-mineros',
    category: 'challenge',
  },
  {
    id: 'bd-ii',
    name: 'BD_II',
    description: 'Diseño y práctica de base de datos relacional con PostgreSQL.',
    tech: ['PostgreSQL', 'SQL'],
    repoUrl: 'https://github.com/ClxNode/BD_II',
    category: 'proyecto',
  },
]
