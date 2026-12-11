// QUÉ: selector nativo accesible y estilizado con Obsidian.
// POR QUÉ: <select> nativo garantiza teclado, lectores de pantalla y móvil sin dependencias.
import { useId } from 'react'
import { ChevronDown } from 'lucide-react'

/** Opción del selector. */
export interface SelectOption {
  value: string
  label: string
}

export interface SelectProps {
  label: string
  options: SelectOption[]
  value: string
  onChange: (value: string) => void
  placeholder?: string
  error?: string
  disabled?: boolean
  name?: string
  /** id externo opcional; si falta se genera con useId(). */
  id?: string
}

/**
 * QUÉ: select controlado con label, placeholder y estado de error.
 * POR QUÉ: replica el contrato visual/accesible de `Input` (label + htmlFor + role="alert").
 */
export function Select({
  label,
  options,
  value,
  onChange,
  placeholder,
  error,
  disabled = false,
  name,
  id,
}: SelectProps) {
  // QUÉ: genera un id estable para asociar label, select y mensaje de error.
  // POR QUÉ: mismo patrón que Input (useId) para accesibilidad consistente.
  const generatedId = useId()
  const selectId = id ?? generatedId
  const errorId = `${selectId}-error`

  return (
    <div className="space-y-1.5">
      <label htmlFor={selectId} className="block text-sm font-medium text-text-secondary">
        {label}
      </label>

      <div className="relative">
        <select
          id={selectId}
          name={name}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          disabled={disabled}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={`
            w-full appearance-none rounded-lg border bg-obsidian-900 px-3 py-2.5 pr-10 text-sm text-text-primary
            focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent
            disabled:opacity-50 disabled:cursor-not-allowed
            ${error ? 'border-danger' : 'border-obsidian-700'}
          `}
        >
          {/* QUÉ: opción inicial no seleccionable.
              POR QUÉ: comunica "elige una opción" sin enviar un value vacío. */}
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>

        {/* QUÉ: flecha decorativa (el select nativo oculta su propia flecha con appearance-none).
            POR QUÉ: mantiene la estética Obsidian; `pointer-events-none` no bloquea el clic. */}
        <ChevronDown
          className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted"
          aria-hidden="true"
        />
      </div>

      {error && (
        <p id={errorId} className="text-xs text-danger" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}
