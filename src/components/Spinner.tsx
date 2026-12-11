// QUÉ: indicador de carga reutilizable.
// POR QUÉ: hoy el spinner vive embebido en Button (Loader2); se necesita uno compartido
//          para tablas, modales y estados de carga (T5). No se toca Button.
import { Loader2 } from 'lucide-react'

/** Tamaños disponibles del spinner. */
export type SpinnerSize = 'sm' | 'md' | 'lg'

export interface SpinnerProps {
  /** Tamaño visual; por defecto 'md'. */
  size?: SpinnerSize
  /** Clases adicionales (ej. color explícito). */
  className?: string
}

// QUÉ: mapea tamaño lógico a clases utilitarias de Tailwind.
// POR QUÉ: evita condicionales dispersos y mantiene consistencia entre usos.
const SIZE_CLASSES: Record<SpinnerSize, string> = {
  sm: 'h-4 w-4',
  md: 'h-6 w-6',
  lg: 'h-8 w-8',
}

/**
 * QUÉ: spinner con animación de giro.
 * POR QUÉ: usa `currentColor` (lucide) para heredar el color del contenedor;
 *          `role="status"` + `aria-label` lo hacen accesible.
 */
export function Spinner({ size = 'md', className = '' }: SpinnerProps) {
  return (
    <Loader2
      className={`animate-spin ${SIZE_CLASSES[size]} ${className}`}
      role="status"
      aria-label="Cargando"
    />
  )
}
