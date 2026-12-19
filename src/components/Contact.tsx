import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react'
import { profile } from '../data/profile'
import { Reveal } from './ui/Reveal'

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 border-t border-border py-24">
      <div className="mx-auto max-w-3xl px-6 text-center lg:px-8">
        <Reveal>
          <p className="font-display mb-3 text-sm font-semibold tracking-widest text-accent uppercase">
            Contacto
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Conectemos
          </h2>
          <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-muted">
            Estoy buscando oportunidades de prácticas preprofesionales. Si quieres conversar,
            encuéntrame en:
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-bg transition-transform hover:-translate-y-0.5"
            >
              <Github size={18} />
              GitHub
              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>

            {profile.linkedin ? (
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-semibold text-text transition-colors hover:border-accent hover:text-white"
              >
                <Linkedin size={18} />
                LinkedIn
                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 rounded-full border border-dashed border-border px-6 py-3 text-sm font-medium text-muted">
                <Linkedin size={18} />
                Agrega tu LinkedIn en src/data/profile.ts
              </span>
            )}

            {profile.email ? (
              <a
                href={`mailto:${profile.email}`}
                className="group inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-semibold text-text transition-colors hover:border-accent hover:text-white"
              >
                <Mail size={18} />
                Correo
                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 rounded-full border border-dashed border-border px-6 py-3 text-sm font-medium text-muted">
                <Mail size={18} />
                Agrega tu correo en src/data/profile.ts
              </span>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
