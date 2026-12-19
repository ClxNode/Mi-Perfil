import { ArrowDown, Github, Linkedin } from 'lucide-react'
import avatar from '../assets/avatar.png'
import { profile } from '../data/profile'

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen scroll-mt-24 items-center overflow-hidden pt-28 pb-20"
    >
      {/* fondo decorativo */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(99,102,241,0.18),transparent_45%),radial-gradient(circle_at_80%_0%,rgba(34,211,238,0.12),transparent_40%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      </div>

      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-6 lg:grid-cols-[3fr_2fr] lg:px-8">
        <div className="animate-fade-up">
          <p className="font-display mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-surface-2 px-4 py-1.5 text-sm text-muted">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Disponible para prácticas preprofesionales
          </p>

          <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Hola, soy {profile.name}
            <span className="text-accent">.</span>
          </h1>

          <p className="font-display mt-4 text-xl font-medium text-muted sm:text-2xl">
            {profile.role}
          </p>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted">
            Construyo software con atención al detalle y me interesa la intersección entre
            desarrollo, inteligencia artificial e ingeniería de datos. Actualmente en{' '}
            {profile.location}.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-bg transition-transform hover:-translate-y-0.5"
            >
              <Github size={18} />
              GitHub
            </a>
            {profile.linkedin ? (
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-text transition-colors hover:border-accent hover:text-white"
              >
                <Linkedin size={18} />
                LinkedIn
              </a>
            ) : null}
          </div>
        </div>

        <div className="relative mx-auto animate-fade-in [animation-delay:150ms]">
          <div className="animate-float relative mx-auto aspect-square w-56 sm:w-72 lg:w-80">
            <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-accent/40 to-accent-2/20 blur-2xl" />
            <img
              src={avatar}
              alt={`Avatar de ${profile.fullName}`}
              className="relative h-full w-full rounded-[2rem] border border-border object-cover shadow-2xl"
            />
          </div>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Ir a la sección Sobre mí"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 text-muted transition-colors hover:text-text sm:block"
      >
        <ArrowDown size={22} className="animate-bounce" />
      </a>
    </section>
  )
}
