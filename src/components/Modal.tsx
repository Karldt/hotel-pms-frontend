// QUÉ: diálogo modal accesible con portal, cierre por Escape/backdrop y focus trap.
// POR QUÉ: no hay librería de UI; se implementa lo mínimo según diseño §4 y §6.
import { useEffect, useId, useRef } from 'react'
import type { ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'

export interface ModalProps {
  open: boolean
  onClose: () => void
  title?: string
  children: ReactNode
  className?: string
}

// QUÉ: selector de elementos enfocables para el focus trap.
// POR QUÉ: permite ciclar Tab/Shift+Tab dentro del diálogo sin escapar al fondo.
const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'

/**
 * QUÉ: modal centrado en desktop y fullscreen en móvil.
 * POR QUÉ: cumple diseño §4 (modales) y §6 (teclado, foco, aria).
 */
export function Modal({ open, onClose, title, children, className = '' }: ModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const titleId = useId()

  // QUÉ: bloquea el scroll del body, enfoca el primer elemento y restaura el foco al cerrar.
  // POR QUÉ: evita que el fondo se desplace y que el teclado pierda el contexto.
  useEffect(() => {
    if (!open) return

    const previouslyFocused = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const dialog = dialogRef.current
    const firstFocusable = dialog?.querySelector<HTMLElement>(FOCUSABLE_SELECTOR)
    ;(firstFocusable ?? dialog)?.focus()

    return () => {
      document.body.style.overflow = previousOverflow
      previouslyFocused?.focus()
    }
  }, [open])

  // QUÉ: cierra con Escape y mantiene el foco dentro del diálogo.
  // POR QUÉ: requisito de accesibilidad para modales (navegación por teclado).
  useEffect(() => {
    if (!open) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }
      if (event.key !== 'Tab') return

      const dialog = dialogRef.current
      if (!dialog) return

      const focusable = Array.from(dialog.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR))
      if (focusable.length === 0) {
        event.preventDefault()
        dialog.focus()
        return
      }

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      const active = document.activeElement

      if (event.shiftKey && active === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && active === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [open, onClose])

  // QUÉ: no renderiza nada si está cerrado o si no hay DOM (robustez).
  // POR QUÉ: createPortal requiere `document`.
  if (!open || typeof document === 'undefined') return null

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-0 sm:p-4"
      // QUÉ: cierra al hacer clic fuera del panel.
      // POR QUÉ: interacción estándar de modales; solo si el objetivo es el backdrop.
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        // QUÉ: permite enfocar el contenedor cuando no haya elementos interactivos.
        tabIndex={-1}
        className={`
          h-full w-full overflow-y-auto border border-border bg-obsidian-800 p-4
          sm:h-auto sm:max-w-lg sm:rounded-xl sm:p-6
          ${className}
        `}
      >
        <div className="mb-4 flex items-start justify-between gap-4">
          {title ? (
            <h2 id={titleId} className="text-lg font-semibold text-text-primary">
              {title}
            </h2>
          ) : (
            <span />
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="rounded-md p-1 text-text-secondary hover:bg-obsidian-700 hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {children}
      </div>
    </div>,
    document.body,
  )
}
