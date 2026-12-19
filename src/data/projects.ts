import type { Project } from '../types'

/**
 * Exactamente los 5 proyectos pedidos. Todos los repositorios fueron
 * verificados como públicos y existentes antes de agregarlos — no hay
 * enlaces inventados.
 */
export const projects: Project[] = [
  {
    id: 'ligura',
    name: 'LIGURA — Evaluación inteligente de la calidad de granadillas',
    description:
      'Sistema mecatrónico que evalúa la condición interna de las granadillas sin abrirlas ni dañarlas, usando excitación vibratoria y acústica controlada. Procesa las señales registradas y estudia patrones para diferenciar su condición interna, integrando electrónica, sensores, procesamiento digital de señales y Machine Learning como enfoque de clasificación.',
    categories: ['Artificial Intelligence', 'IoT', 'Innovation'],
    repoUrl: 'https://github.com/Cesarapcho/PI_Equipo_03',
    featured: true,
  },
  {
    id: 'andescope',
    name: 'ANDESCOPE — Inteligencia meteorológica para los Andes',
    description:
      'Proyecto desarrollado durante el Hackathon de Inteligencia Artificial PUCP 2026. Usa modelos de Deep Learning para mejorar la resolución espacial de pronósticos meteorológicos globales, transformando datos del modelo GFS (~27 km) en mapas de ~3 km para la Cordillera Blanca y el Callejón de Huaylas. Permite visualizar temperatura, humedad y viento, facilitando identificar posibles heladas y apoyar decisiones agrícolas.',
    categories: ['Artificial Intelligence', 'Deep Learning', 'Climate Tech'],
    repoUrl: 'https://github.com/ClxNode/andescope-synaptix',
    featured: true,
  },
  {
    id: 'kuyaypet',
    name: 'KuyayPet — Plataforma de adopción de mascotas',
    description:
      'Plataforma web inspirada en el concepto de Tinder, pero orientada a la adopción de mascotas. Busca conectar personas interesadas en adoptar con animales que necesitan un hogar, facilitando la exploración de perfiles y el descubrimiento de mascotas disponibles mediante una experiencia digital intuitiva.',
    categories: ['Software Development', 'Web Development'],
    repoUrl: 'https://github.com/ClxNode/KuyayPet',
    status: 'en-desarrollo',
  },
  {
    id: 'invernadero-lechuga',
    name: 'Invernadero transportable de lechuga en sistema cerrado',
    description:
      'Propuesta de diseño de un invernadero transportable para el cultivo de lechuga mediante un sistema hidropónico cerrado DWC (Deep Water Culture). Integra iluminación LED, sensores inteligentes, automatización y energía solar para optimizar el uso de agua y energía, facilitando la producción sostenible de alimentos en zonas rurales y urbanas.',
    categories: ['Sustainable Technology', 'IoT', 'Design Engineering'],
    repoUrl: 'https://github.com/ClxNode/Grupo-8_Fundamentos-de-dise-o',
  },
  {
    id: 'iras-peru',
    name: 'Análisis de IRAs en menores de 5 años — Perú',
    description:
      'Proyecto académico de análisis de datos aplicado a un problema de salud pública en el Perú: las infecciones respiratorias agudas (IRAs) en menores de cinco años. Analiza indicadores epidemiológicos y aplica algoritmos de búsqueda (BFS, DFS, A*), además de una demostración de regresión lineal con datos sintéticos para explorar técnicas de Machine Learning.',
    categories: ['Data Science', 'Machine Learning'],
    repoUrl: 'https://github.com/ClxNode/challenge-2-analisis-iras-peru',
  },
]
