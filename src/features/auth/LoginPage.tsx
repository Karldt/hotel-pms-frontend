import { LoginForm } from './LoginForm'

/**
 * Página de Login.
 * Layout centrado con tarjeta oscura y botón dorado.
 * Sin sidebar ni topbar (pantalla pública).
 */
export function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-obsidian-950 p-4">
      <div className="w-full max-w-[400px] bg-obsidian-800 border border-border rounded-xl p-6 space-y-6">
        {/* Marca / Título */}
        <div className="text-center space-y-1">
          <h1 className="text-2xl font-semibold text-accent">Hotel PMS</h1>
          <p className="text-sm text-text-secondary">
            Inicia sesión para continuar
          </p>
        </div>

        {/* Formulario */}
        <LoginForm />

        {/* Pie */}
        <p className="text-xs text-text-muted text-center pt-2">
          v1.0 · Desarrollo
        </p>
      </div>
    </div>
  )
}
