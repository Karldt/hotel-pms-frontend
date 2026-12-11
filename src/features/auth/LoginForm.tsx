import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../../components/Button'
import { Input } from '../../components/Input'
import { login } from './api'
// QUÉ: acceso al contexto de autenticación.
// POR QUÉ: tras login exitoso debemos actualizar el estado React de sesión (Condición 3), no solo storage.
import { useAuth } from './AuthContext'

/**
 * Formulario de Login.
 * Maneja validación cliente, llamada al backend y almacenamiento del JWT.
 * Errores: 400 (validación), 401 (credenciales), 500 (servidor), 0 (red).
 */
export function LoginForm() {
  const navigate = useNavigate()
  // QUÉ: hook de sesión para registrar el token en contexto + storage.
  // POR QUÉ: sincroniza AuthContext y evita que la ruta protegida no detecte la sesión.
  const { login: setAuthToken } = useAuth()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    // Validación cliente: ambos campos obligatorios
    if (!username.trim() || !password.trim()) {
      setError('El usuario y la contraseña son obligatorios')
      return
    }

    setLoading(true)
    try {
      const { token } = await login({ username, password })
      // QUÉ: registra el token en AuthContext (y storage interno del contexto).
      // POR QUÉ: actualiza el estado React de sesión para que RequireAuth permita el acceso.
      setAuthToken(token)
      navigate('/dashboard')
    } catch (err: unknown) {
      // Manejo de errores según status real del backend
      if (err && typeof err === 'object' && 'status' in err) {
        const apiErr = err as { status: number; message: string }
        if (apiErr.status === 400) {
          setError(apiErr.message || 'Datos inválidos')
        } else if (apiErr.status === 401) {
          setError('Credenciales inválidas')
        } else if (apiErr.status === 0) {
          setError('No hay conexión con el servidor')
        } else {
          setError('Error del servidor. Intenta de nuevo.')
        }
      } else {
        setError('Error inesperado. Intenta de nuevo.')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="Usuario"
        value={username}
        onChange={setUsername}
        autoComplete="username"
        placeholder="Ingresa tu usuario"
        disabled={loading}
      />
      <Input
        label="Contraseña"
        value={password}
        onChange={setPassword}
        type="password"
        autoComplete="current-password"
        placeholder="Ingresa tu contraseña"
        disabled={loading}
      />

      {error && (
        <div
          className="rounded-lg bg-danger/10 border border-danger/30 p-3"
          role="alert"
        >
          <p className="text-sm text-danger">{error}</p>
        </div>
      )}

      <Button type="submit" loading={loading} className="w-full">
        {loading ? 'Iniciando sesión...' : 'Iniciar sesión'}
      </Button>
    </form>
  )
}
