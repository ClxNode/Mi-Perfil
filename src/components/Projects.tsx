import { ArrowUpRight } from 'lucide-react'
import type { Project } from '../types'
import { projects } from '../data/projects'
import { Reveal } from './ui/Reveal'
import { Badge } from './ui/Badge'
import { StatusBadge } from './ui/StatusBadge'
import { SectionHeading } from './ui/SectionHeading'

function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  return (
    <div
      className={`group flex h-full flex-col rounded-2xl border bg-surface p-6 transition-all duration-300 hover:-translate-y-1 ${
        featured ? 'border-accent/50 hover:border-accent' : 'border-border hover:border-accent/40'
      }`}
    >
      <div className="mb-3 flex flex-wrap items-center gap-2">
        {project.categories.map((category) => (
          <Badge key={category}>{category}</Badge>
        ))}
        {project.status && <StatusBadge status={project.status} />}
      </div>

      <h3 className="font-display mb-2 text-lg font-semibold text-white">{project.name}</h3>
      <p className="mb-6 flex-1 text-sm leading-relaxed text-muted">{project.description}</p>

      <a
        href={project.repoUrl}
        target="_blank"
        rel="noreferrer"
        className="inline-flex w-fit items-center gap-1.5 rounded-full border border-border px-4 py-2 text-sm font-semibold text-text transition-colors group-hover:border-accent group-hover:text-white"
      >
        View Project
        <ArrowUpRight
          size={16}
          className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </a>
    </div>
  )
}

export function Projects() {
  const featured = projects.filter((p) => p.featured)
  const rest = projects.filter((p) => !p.featured)

  return (
    <section id="projects" className="scroll-mt-24 border-t border-border py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Proyectos"
            title="En qué he estado trabajando"
            description="Proyectos académicos, de hackatones y personales disponibles en mi GitHub."
          />
        </Reveal>

        {featured.length > 0 && (
          <div className="mb-6 grid gap-6 sm:grid-cols-2">
            {featured.map((project, i) => (
              <Reveal key={project.id} delay={i * 100}>
                <ProjectCard project={project} featured />
              </Reveal>
            ))}
          </div>
        )}

        {rest.length > 0 && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((project, i) => (
              <Reveal key={project.id} delay={(i % 3) * 100}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
