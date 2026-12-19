import { Code2, LayoutGrid, Sparkles, Wrench } from 'lucide-react'
import type { TechCategory } from '../types'
import { techStack } from '../data/techStack'
import { Reveal } from './ui/Reveal'
import { SectionHeading } from './ui/SectionHeading'

const ICONS: Record<TechCategory['icon'], typeof Code2> = {
  code: Code2,
  layout: LayoutGrid,
  wrench: Wrench,
  sparkles: Sparkles,
}

export function TechStack() {
  return (
    <section id="stack" className="scroll-mt-24 border-t border-border py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Tech Stack"
            title="Con qué trabajo"
            description="Tecnologías y herramientas que uso en mis proyectos académicos y personales."
          />
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {techStack.map((category, i) => {
            const Icon = ICONS[category.icon]
            return (
              <Reveal key={category.title} delay={i * 90}>
                <div className="h-full rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-accent/40">
                  <div className="mb-4 inline-flex rounded-xl bg-surface-2 p-2.5 text-accent">
                    <Icon size={20} />
                  </div>
                  <h3 className="font-display mb-3 font-semibold text-white">{category.title}</h3>
                  <ul className="space-y-2">
                    {category.items.map((item) => (
                      <li key={item.name} className="text-sm text-muted">
                        {item.name}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
