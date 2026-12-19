import type { ReactNode } from 'react'
import { useReveal } from '../../hooks/useReveal'

interface RevealProps {
  children: ReactNode
  delay?: number
  className?: string
}

/**
 * Envuelve contenido en un <div> que aparece con una transición suave
 * (fade + translate) la primera vez que entra en el viewport.
 */
export function Reveal({ children, delay = 0, className = '' }: RevealProps) {
  const { ref, visible } = useReveal<HTMLDivElement>()

  return (
    <div
      ref={ref}
      data-reveal={visible ? 'visible' : undefined}
      style={{ transitionDelay: visible ? `${delay}ms` : '0ms' }}
      className={className}
    >
      {children}
    </div>
  )
}
