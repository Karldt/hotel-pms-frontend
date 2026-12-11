// QUÉ: tests de los flujos críticos del login (Fase 1 T7).
// POR QUÉ: el login es la puerta de entrada; cubre validación cliente, éxito, 401, 400 y red.
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { AuthProvider } from './AuthContext'
import { LoginForm } from './LoginForm'
import { login } from './api'

// QUÉ: reemplaza la llamada HTTP real por un mock controlable.
// POR QUÉ: los tests no deben depender del backend en :9090 ni de la red.
vi.mock('./api', () => ({ login: vi.fn() }))

// QUÉ: referencia tipada al mock de login para configurar respuestas por test.
const loginMock = vi.mocked(login)

// QUÉ: monta el formulario con el contexto de auth y rutas reales en memoria.
// POR QUÉ: LoginForm usa useAuth (token) y useNavigate (redirección a /dashboard).
function renderLoginForm() {
  return render(
    <AuthProvider>
      <MemoryRouter initialEntries={['/login']}>
        <Routes>
          <Route path="/login" element={<LoginForm />} />
          <Route path="/dashboard" element={<p>Dashboard destino</p>} />
        </Routes>
      </MemoryRouter>
    </AuthProvider>,
  )
}

// QUÉ: rellena credenciales (si aplica) y envía el formulario como un usuario real.
// POR QUÉ: reutiliza la interacción accesible (label + botón) sin acoplarse a detalles internos.
async function submitCredentials(username: string, password: string) {
  const user = userEvent.setup()
  if (username) {
    await user.type(screen.getByLabelText('Usuario'), username)
  }
  if (password) {
    await user.type(screen.getByLabelText('Contraseña'), password)
  }
  await user.click(screen.getByRole('button', { name: 'Iniciar sesión' }))
}

describe('LoginForm', () => {
  beforeEach(() => {
    // QUÉ: limpia llamadas y valor de retorno del mock previo.
    // POR QUÉ: cada test define su propio escenario (éxito/error) sin arrastrar el anterior.
    loginMock.mockReset()
  })

  it('muestra error si los campos están vacíos', async () => {
    renderLoginForm()
    const user = userEvent.setup()
    await user.click(screen.getByRole('button', { name: 'Iniciar sesión' }))

    // QUÉ: valida la validación cliente sin tocar el backend.
    expect(await screen.findByRole('alert')).toHaveTextContent(
      'El usuario y la contraseña son obligatorios',
    )
    expect(loginMock).not.toHaveBeenCalled()
  })

  it('en éxito guarda el token y navega a /dashboard', async () => {
    // QUÉ: simula respuesta exitosa del backend.
    loginMock.mockResolvedValue({ token: 'jwt-123' })
    renderLoginForm()
    await submitCredentials('admin', 'admin123')

    // QUÉ: verifica navegación, payload enviado y persistencia del token.
    expect(await screen.findByText('Dashboard destino')).toBeInTheDocument()
    expect(loginMock).toHaveBeenCalledWith({
      username: 'admin',
      password: 'admin123',
    })
    expect(sessionStorage.getItem('hotel_pms_token')).toBe('jwt-123')
  })

  it('muestra "Credenciales inválidas" ante 401', async () => {
    loginMock.mockRejectedValue({ status: 401, message: 'Unauthorized' })
    renderLoginForm()
    await submitCredentials('admin', 'mal')

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Credenciales inválidas',
    )
  })

  it('muestra el message del backend ante 400', async () => {
    loginMock.mockRejectedValue({
      status: 400,
      message: 'username: no debe estar vacío',
    })
    renderLoginForm()
    await submitCredentials('a', 'b')

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'username: no debe estar vacío',
    )
  })

  it('muestra error de conexión ante fallo de red (status 0)', async () => {
    loginMock.mockRejectedValue({ status: 0, message: 'Network' })
    renderLoginForm()
    await submitCredentials('admin', 'x')

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'No hay conexión con el servidor',
    )
  })
})
