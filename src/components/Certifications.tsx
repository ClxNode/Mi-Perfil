import { Award, ExternalLink } from 'lucide-react'
import { certifications } from '../data/certifications'
import { Reveal } from './ui/Reveal'
import { SectionHeading } from './ui/SectionHeading'

export function Certifications() {
  return (
    <section id="certifications" className="scroll-mt-24 border-t border-border py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Certificaciones"
            title="Credenciales técnicas"
            description="Cursos y certificaciones que respaldan mi aprendizaje continuo."
          />
        </Reveal>

        {certifications.length === 0 ? (
          <Reveal>
            <div className="rounded-2xl border border-dashed border-border bg-surface/50 p-10 text-center">
              <Award className="mx-auto mb-3 text-muted" size={28} />
              <p className="text-sm text-muted">
                Próximamente — agrega tus certificaciones en{' '}
                <code className="rounded bg-surface-2 px-1.5 py-0.5 text-xs text-text">
                  src/data/certifications.ts
                </code>
              </p>
            </div>
          </Reveal>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((cert, i) => (
              <Reveal key={cert.id} delay={i * 90}>
                <a
                  href={cert.url}
                  target={cert.url ? '_blank' : undefined}
                  rel={cert.url ? 'noreferrer' : undefined}
                  className="block h-full rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-accent/40"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <span className="inline-flex rounded-xl bg-surface-2 p-2.5 text-accent">
                      <Award size={20} />
                    </span>
                    {cert.url && <ExternalLink size={16} className="text-muted" />}
                  </div>
                  <h3 className="font-display mb-1 font-semibold text-white">{cert.name}</h3>
                  <p className="text-sm text-muted">
                    {cert.issuer}
                    {cert.date ? ` · ${cert.date}` : ''}
                  </p>
                </a>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
