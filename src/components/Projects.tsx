import { ExternalLink, Github } from 'lucide-react'
import type { Project } from '../types'
import { projects } from '../data/projects'
import { profile } from '../data/profile'
import { Reveal } from './ui/Reveal'
import { Badge } from './ui/Badge'
import { SectionHeading } from './ui/SectionHeading'

const CATEGORY_LABEL: Record<Project['category'], string> = {
  proyecto: 'Proyecto',
  hackathon: 'Hackathon',
  challenge: 'Challenge',
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="flex h-full flex-col rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-accent/40">
      <div className="mb-3 flex items-center justify-between gap-3">
        <span className="font-display text-xs font-semibold tracking-widest text-accent-2 uppercase">
          {CATEGORY_LABEL[project.category]}
        </span>
        <div className="flex items-center gap-3">
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`Repositorio de ${project.name}`}
              className="text-muted transition-colors hover:text-white"
            >
              <Github size={18} />
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`Demo de ${project.name}`}
              className="text-muted transition-colors hover:text-white"
            >
              <ExternalLink size={18} />
            </a>
          )}
        </div>
      </div>

      <h3 className="font-display mb-2 text-lg font-semibold text-white">{project.name}</h3>
      <p className="mb-5 flex-1 text-sm leading-relaxed text-muted">{project.description}</p>

      {project.features && project.features.length > 0 && (
        <ul className="mb-5 space-y-1.5">
          {project.features.map((feature) => (
            <li key={feature} className="flex gap-2 text-sm text-muted">
              <span className="mt-2 h-1 w-1 flex-none rounded-full bg-accent" />
              {feature}
            </li>
          ))}
        </ul>
      )}

      <div className="flex flex-wrap gap-2">
        {project.tech.map((tech) => (
          <Badge key={tech}>{tech}</Badge>
        ))}
      </div>
    </div>
  )
}

export function Projects() {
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

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <Reveal key={project.id} delay={(i % 3) * 100}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={150} className="mt-10 text-center">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-text transition-colors hover:border-accent hover:text-white"
          >
            <Github size={18} />
            Ver más en mi GitHub
          </a>
        </Reveal>
      </div>
    </section>
  )
}
