import type { TechCategory } from '../types'

export const techStack: TechCategory[] = [
  {
    title: 'Languages',
    icon: 'code',
    items: [{ name: 'Python' }, { name: 'JavaScript' }, { name: 'TypeScript' }, { name: 'SQL' }],
  },
  {
    title: 'Frontend',
    icon: 'layout',
    items: [{ name: 'React' }, { name: 'HTML' }, { name: 'CSS' }, { name: 'Tailwind CSS' }],
  },
  {
    title: 'Tools',
    icon: 'wrench',
    items: [{ name: 'Git' }, { name: 'GitHub' }, { name: 'VS Code' }],
  },
  {
    title: 'Interests',
    icon: 'sparkles',
    items: [
      { name: 'Inteligencia Artificial' },
      { name: 'Data Engineering' },
      { name: 'Cloud' },
      { name: 'Cybersecurity' },
    ],
  },
]
