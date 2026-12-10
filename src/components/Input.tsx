import { useId } from 'react'

interface InputProps {
  label: string
  value: string
  onChange: (value: string) => void
  type?: 'text' | 'password' | 'email'
  placeholder?: string
  autoComplete?: string
  error?: string
  disabled?: boolean
}

/**
 * Input con label asociado y mensaje de error.
 * Fondo oscuro (--obsidian-900), borde sutil, foco con acento dorado.
 */
export function Input({
  label,
  value,
  onChange,
  type = 'text',
  placeholder,
  autoComplete,
  error,
  disabled = false,
}: InputProps) {
  const id = useId()

  return (
    <div className="space-y-1.5">
      <label
        htmlFor={id}
        className="block text-sm font-medium text-text-secondary"
      >
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoComplete={autoComplete}
        disabled={disabled}
        className={`
          w-full rounded-lg border bg-obsidian-900 px-3 py-2.5 text-sm text-text-primary
          placeholder:text-text-muted
          focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent
          disabled:opacity-50 disabled:cursor-not-allowed
          ${error ? 'border-danger' : 'border-obsidian-700'}
        `}
      />
      {error && (
        <p className="text-xs text-danger" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}
