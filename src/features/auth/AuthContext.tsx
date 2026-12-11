// QUÉ: contexto de autenticación mínimo para exponer sesión por token.
// POR QUÉ: centraliza el estado de sesión (A1) para que guards y componentes reaccionen sin leer sessionStorage disperso.
import { createContext, useContext, useState } from 'react'
import type { ReactNode } from 'react'
import { tokenStorage } from '../../lib/auth/tokenStorage'

// QUÉ: contrato público del contexto de auth.
// POR QUÉ: define la API mínima aprobada (token/isAuthenticated/login/logout) sin incluir roles (pospuestos).
export interface AuthContextValue {
  isAuthenticated: boolean
  token: string | null
  login: (token: string) => void
  logout: () => void
}

// QUÉ: contexto React con undefined por defecto.
// POR QUÉ: permite detectar uso fuera del provider y fallar explícitamente.
const AuthContext = createContext<AuthContextValue | undefined>(undefined)

type AuthProviderProps = {
  // QUÉ: árbol de UI que tendrá acceso al contexto.
  // POR QUÉ: el provider debe envolver la app para compartir estado de sesión.
  children: ReactNode
}

// QUÉ: proveedor de sesión basado en token.
// POR QUÉ: sincroniza sessionStorage (persistencia) con estado React (reactividad).
export function AuthProvider({ children }: AuthProviderProps) {
  // QUÉ: inicializa el token desde sessionStorage una sola vez (lazy init).
  // POR QUÉ: preserva la sesión al recargar la página sin desincronizar el estado inicial.
  const [token, setToken] = useState<string | null>(() => tokenStorage.get())
  // QUÉ: estado booleano derivado de la existencia de token.
  // POR QUÉ: simplifica a guards/componentes la comprobación de sesión autenticada.
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => !!tokenStorage.get())

  // QUÉ: registra el token tras un login exitoso.
  // POR QUÉ: persiste la sesión y actualiza el estado React para que el guard permita navegar.
  const login = (newToken: string) => {
    tokenStorage.set(newToken)
    setToken(newToken)
    setIsAuthenticated(true)
  }

  // QUÉ: cierra la sesión local.
  // POR QUÉ: el backend no tiene logout; el contrato define borrar token en cliente y volver a /login.
  const logout = () => {
    tokenStorage.clear()
    setToken(null)
    setIsAuthenticated(false)
    window.location.href = '/login'
  }

  return (
    <AuthContext.Provider value={{ isAuthenticated, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

// QUÉ: hook de acceso al contexto de auth.
// POR QUÉ: evita repetir useContext y garantiza error claro si falta el provider.
// eslint-disable-next-line react-refresh/only-export-components
export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext)
  // QUÉ: validación de uso dentro del provider.
  // POR QUÉ: previene bugs silenciosos cuando el guard/componentes se renderizan fuera de AuthProvider.
  if (context === undefined) {
    throw new Error('useAuth debe usarse dentro de AuthProvider')
  }
  return context
}
