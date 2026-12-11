// QUÉ: tests del guard de sesión por token (Fase 1 T7).
// POR QUÉ: protege las rutas privadas; debe redirigir sin token y permitir el acceso con token.
import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { AuthProvider } from '../../features/auth/AuthContext'
import { RequireAuth } from './RequireAuth'

// QUÉ: monta una ruta privada bajo el guard, más una ruta de login de destino.
// POR QUÉ: permite verificar la redirección declarativa (<Navigate />) y el <Outlet />.
function renderGuarded(initialToken: string | null) {
  // QUÉ: siembra el token ANTES de renderizar.
  // POR QUÉ: AuthProvider inicializa su estado leyendo sessionStorage en el primer render.
  sessionStorage.clear()
  if (initialToken) {
    sessionStorage.setItem('hotel_pms_token', initialToken)
  }

  return render(
    <AuthProvider>
      <MemoryRouter initialEntries={['/privado']}>
        <Routes>
          <Route path="/login" element={<p>Pantalla de login</p>} />
          <Route element={<RequireAuth />}>
            <Route path="/privado" element={<p>Contenido protegido</p>} />
          </Route>
        </Routes>
      </MemoryRouter>
    </AuthProvider>,
  )
}

describe('RequireAuth', () => {
  it('redirige a /login cuando no hay token', async () => {
    renderGuarded(null)

    // QUÉ: sin token se debe mostrar la pantalla pública y no el contenido privado.
    expect(await screen.findByText('Pantalla de login')).toBeInTheDocument()
    expect(screen.queryByText('Contenido protegido')).not.toBeInTheDocument()
  })

  it('renderiza el contenido protegido cuando hay token', async () => {
    renderGuarded('jwt-abc')

    // QUÉ: con token el guard debe renderizar el <Outlet /> de la ruta hija.
    expect(await screen.findByText('Contenido protegido')).toBeInTheDocument()
  })
})
