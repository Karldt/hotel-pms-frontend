// QUÉ: notificación flotante presentacional.
// POR QUÉ: feedback de operaciones (éxito/error/info/warning). El estado lo maneja useToast (T5);
//          el cableado global a errores de API queda para T6.
import { AlertCircle, AlertTriangle, CheckCircle2, Info, X } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export type ToastVariant = 'success' | 'error' | 'info' | 'warning'

export interface ToastProps {
  variant?: ToastVariant
  message: string
  onClose?: () => void
  className?: string
}

// QUÉ: metadatos visuales por variante.
// POR QUÉ: texto siempre en `text-text-primary` sobre `obsidian-800` (contraste legible);
//          el color semántico se aplica al borde y al icono.
const VARIANT_STYLES: Record<
  ToastVariant,
  { icon: LucideIcon; iconClass: string; borderClass: string }
> = {
  success: { icon: CheckCircle2, iconClass: 'text-success', borderClass: 'border-success/40' },
  error: { icon: AlertCircle, iconClass: 'text-danger', borderClass: 'border-danger/40' },
  warning: { icon: AlertTriangle, iconClass: 'text-warning', borderClass: 'border-warning/40' },
  info: { icon: Info, iconClass: 'text-info', borderClass: 'border-info/40' },
}

/**
 * QUÉ: tarjeta de notificación con icono, mensaje y cierre opcional.
 * POR QUÉ: `role="status"` + `aria-live="polite"` anuncian el mensaje a lectores de pantalla.
 */
export function Toast({ variant = 'info', message, onClose, className = '' }: ToastProps) {
  const { icon: Icon, iconClass, borderClass } = VARIANT_STYLES[variant]

  return (
    <div
      role="status"
      aria-live="polite"
      className={`
        fixed bottom-4 right-4 z-50 flex w-[calc(100%-2rem)] max-w-sm items-start gap-3
        rounded-xl border bg-obsidian-800 p-4 text-sm text-text-primary
        ${borderClass} ${className}
      `}
    >
      <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${iconClass}`} aria-hidden="true" />
      <p className="flex-1">{message}</p>
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar notificación"
          className="rounded p-0.5 text-text-secondary hover:bg-obsidian-700 hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
    </div>
  )
}
