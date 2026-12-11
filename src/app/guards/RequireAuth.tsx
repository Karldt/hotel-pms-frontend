// QUÉ: guard de rutas que exige sesión autenticada (token).
// POR QUÉ: protege rutas privadas en el router (A1) sin validar rol (pospuesto).
import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../../features/auth/AuthContext'

// QUÉ: componente guard para rutas anidadas.
// POR QUÉ: centraliza la redirección a /login cuando no hay token.
export function RequireAuth() {
  const { isAuthenticated } = useAuth()

  // QUÉ: redirección declarativa cuando no hay sesión.
  // POR QUÉ: evita renderizar pantallas protegidas sin token.
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  // QUÉ: renderiza las rutas hijas protegidas.
  // POR QUÉ: permite usar este guard como layout route en React Router v7.
  return <Outlet />
}
