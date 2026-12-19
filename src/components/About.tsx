import { Brain, Database, GraduationCap } from 'lucide-react'
import { Reveal } from './ui/Reveal'
import { Badge } from './ui/Badge'
import { SectionHeading } from './ui/SectionHeading'

const LEARNING = ['Cloud Computing', 'Ingeniería de Datos', 'Inteligencia Artificial', 'TypeScript']

const HIGHLIGHTS = [
  {
    icon: GraduationCap,
    title: 'Formación académica',
    text: 'Estudiante de 7mo ciclo de Ingeniería Informática en la Universidad Peruana Cayetano Heredia (UPCH), construyendo bases sólidas en algoritmos, estructuras de datos y desarrollo de software.',
  },
  {
    icon: Brain,
    title: 'Intereses principales',
    text: 'Desarrollo de software, inteligencia artificial, ingeniería de datos y tecnologías cloud — áreas donde busco crecer con proyectos reales.',
  },
  {
    icon: Database,
    title: 'Forma de trabajar',
    text: 'Responsable y comprometido con mis proyectos, con foco en análisis de datos y aprendizaje continuo de nuevas herramientas.',
  },
]

export function About() {
  return (
    <section id="about" className="scroll-mt-24 border-t border-border py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Sobre mí"
            title="Un poco más sobre mi perfil"
            description="Estudiante de 7mo ciclo de Ingeniería Informática en la Universidad Peruana Cayetano Heredia. Interesado en el desarrollo de software, inteligencia artificial, ingeniería de datos y tecnologías cloud. Me enfoco en fortalecer mis conocimientos mediante proyectos académicos, personales y participación en hackatones."
          />
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-3">
          {HIGHLIGHTS.map((item, i) => (
            <Reveal key={item.title} delay={i * 100}>
              <div className="h-full rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-accent/40">
                <item.icon className="mb-4 text-accent" size={24} />
                <h3 className="font-display mb-2 text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={300} className="mt-10">
          <h3 className="mb-4 text-sm font-semibold tracking-widest text-muted uppercase">
            Actualmente aprendiendo
          </h3>
          <div className="flex flex-wrap gap-3">
            {LEARNING.map((item) => (
              <Badge key={item}>{item}</Badge>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
