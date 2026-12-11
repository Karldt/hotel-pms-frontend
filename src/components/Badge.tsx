// QUÉ: etiqueta de estado semántico reutilizable.
// POR QUÉ: folios, CRM, facturación y tablas necesitan badges consistentes (diseño §3).
import type { ReactNode } from 'react'

/** Variantes semánticas aprobadas (incluye el distintivo [SIMULADO]). */
export type BadgeVariant =
  | 'success'
  | 'warning'
  | 'danger'
  | 'info'
  | 'neutral'
  | 'simulated'

export interface BadgeProps {
  variant?: BadgeVariant
  /** Contenido; ignorado cuando variant === 'simulated'. */
  children?: ReactNode
  className?: string
}

// QUÉ: clases por variante usando los tokens Obsidian.
// POR QUÉ: mantiene el color semántico único y evita duplicar estilos en cada pantalla.
const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  success: 'border-success/30 bg-success/10 text-success',
  warning: 'border-warning/30 bg-warning/10 text-warning',
  danger: 'border-danger/30 bg-danger/10 text-danger',
  info: 'border-info/30 bg-info/10 text-info',
  neutral: 'border-border bg-obsidian-700 text-text-secondary',
  simulated: 'border-accent/30 bg-accent-soft text-accent',
}

/**
 * QUÉ: badge de estado.
 * POR QUÉ: variante `simulated` renderiza SIEMPRE `[SIMULADO]` (regla AGENTS/§9),
 *          sin depender de que cada pantalla escriba el texto manualmente.
 */
export function Badge({ variant = 'neutral', children, className = '' }: BadgeProps) {
  // QUÉ: fuerza el texto del distintivo simulado.
  // POR QUÉ: evita inconsistencias y olvidos en flujos DIAN/email/CRM.
  const content = variant === 'simulated' ? '[SIMULADO]' : children

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium ${VARIANT_CLASSES[variant]} ${className}`}
    >
      {content}
    </span>
  )
}
