// QUÉ: tests mínimos del contexto de autenticación (Fase 1 T7).
// POR QUÉ: valida el estado inicial (sin token) y que login() actualiza estado + sessionStorage.
// NOTA: logout() no se testea porque usa window.location.href y jsdom no implementa navegación.
import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { AuthProvider, useAuth } from './AuthContext'

// QUÉ: componente sonda que expone el estado del contexto en el DOM.
// POR QUÉ: permite observar isAuthenticated/token sin acoplarse a una pantalla real.
function AuthProbe() {
  const { isAuthenticated, token, login } = useAuth()

  return (
    <div>
      <span data-testid="auth-state">
        {isAuthenticated ? 'authenticated' : 'anonymous'}
      </span>
      <span data-testid="token">{token ?? 'none'}</span>
      <button type="button" onClick={() => login('jwt-xyz')}>
        login
      </button>
    </div>
  )
}

describe('AuthContext', () => {
  it('inicia sin sesión cuando no hay token', () => {
    // QUÉ: garantiza storage vacío antes de montar el provider.
    sessionStorage.clear()
    render(
      <AuthProvider>
        <AuthProbe />
      </AuthProvider>,
    )

    // QUÉ: el estado inicial debe reflejar ausencia de sesión.
    expect(screen.getByTestId('auth-state')).toHaveTextContent('anonymous')
    expect(screen.getByTestId('token')).toHaveTextContent('none')
  })

  it('login actualiza el estado y sessionStorage', async () => {
    sessionStorage.clear()
    const user = userEvent.setup()
    render(
      <AuthProvider>
        <AuthProbe />
      </AuthProvider>,
    )

    // QUÉ: dispara login() a través de la sonda.
    await user.click(screen.getByRole('button', { name: 'login' }))

    // QUÉ: verifica reactividad (estado) y persistencia (sessionStorage) simultáneamente.
    expect(screen.getByTestId('auth-state')).toHaveTextContent('authenticated')
    expect(screen.getByTestId('token')).toHaveTextContent('jwt-xyz')
    expect(sessionStorage.getItem('hotel_pms_token')).toBe('jwt-xyz')
  })
})
