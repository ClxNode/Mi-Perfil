<div align="center">

# Juan Vidal — Portafolio

Portafolio personal con tema oscuro, animaciones al hacer scroll y diseño responsive.

[![Demo](https://img.shields.io/badge/Demo-en%20vivo-22c55e?style=for-the-badge&logo=githubpages&logoColor=white)](https://clxnode.github.io/Mi-Perfil/)

![React](https://img.shields.io/badge/React_19-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite_8-646CFF?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)

<!-- Agrega una captura: guarda la imagen en /docs y descomenta la línea siguiente -->
<!-- <img src="docs/preview.png" alt="Vista previa del portafolio" width="800" /> -->

</div>

---

## Características

- **Tema oscuro** con una paleta cuidada
- **Animaciones al hacer scroll** (*scroll-reveal*) con un hook propio
- **Navegación inteligente** que resalta la sección activa
- **Responsive**: se ve bien en móvil, tablet y escritorio
- **Contenido separado del código**: edita perfil, proyectos y certificaciones sin tocar componentes
- **Tipado estricto** con TypeScript en todo el proyecto

## Stack

| Tecnología | Uso |
|---|---|
| [React 19](https://react.dev/) | Interfaz de usuario |
| [TypeScript](https://www.typescriptlang.org/) | Tipado estático |
| [Vite 8](https://vite.dev/) | Servidor de desarrollo y build |
| [Tailwind CSS 4](https://tailwindcss.com/) | Estilos |
| [lucide-react](https://lucide.dev/) | Iconos |

## Empezar

**Requisitos:** Node.js y npm.

```bash
git clone https://github.com/clxnode/Mi-Perfil.git
cd Mi-Perfil
npm install
npm run dev
```

### Scripts disponibles

| Comando | Descripción |
|---|---|
| `npm run dev` | Inicia el servidor de desarrollo |
| `npm run build` | Genera el build de producción (incluye chequeo de tipos) |
| `npm run preview` | Sirve el build de producción en local |

## Estructura

```
src/
├── components/      # Secciones y componentes de UI
│   └── ui/          # Piezas reutilizables (Badge, Reveal, SectionHeading)
├── data/            # Contenido editable (perfil, proyectos, tech stack, certificaciones)
├── hooks/           # Hooks de scroll-reveal y sección activa
└── types/           # Tipos compartidos
```

## Personalizar el contenido

Todo el texto del portafolio está en `src/data/`. Para agregar un proyecto, una certificación o cambiar tu perfil, edita el archivo que corresponda: los componentes se actualizan solos.

## Contacto

¿Quieres hablar de un proyecto o una oportunidad? Visita la [demo](https://clxnode.github.io/Mi-Perfil/) o abre un *issue* en este repositorio.

---

<div align="center">
Hecho por <b>Juan Vidal</b>
</div>
