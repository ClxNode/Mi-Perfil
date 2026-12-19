# Juan Vidal — Portafolio

Portafolio personal construido con **React + TypeScript + Vite + Tailwind CSS**, con tema oscuro, animaciones al hacer scroll y diseño responsive.

🔗 Demo: https://clxnode.github.io/Mi-Perfil/

## Stack

- React 19 + TypeScript
- Vite 8
- Tailwind CSS 4
- lucide-react (iconos)

## Desarrollo local

```bash
npm install
npm run dev      # servidor de desarrollo
npm run build    # build de producción (incluye chequeo de tipos)
npm run preview  # sirve el build de producción localmente
```

## Estructura

```
src/
  components/      # secciones y componentes de UI
  components/ui/   # piezas reutilizables (Badge, Reveal, SectionHeading)
  data/            # contenido editable (perfil, proyectos, tech stack, certificaciones)
  hooks/           # hooks de scroll-reveal y sección activa
  types/           # tipos compartidos
```

## Pendientes de contenido

Estos campos se dejaron vacíos a propósito (no se inventó información):

- `src/data/profile.ts` → agregar URL de LinkedIn.
- `src/data/certifications.ts` → agregar certificaciones reales.
- `src/data/projects.ts` → tiene una plantilla comentada para agregar LIGURA y EcoLettuce cuando tengas sus datos (descripción, stack, link de repo).
