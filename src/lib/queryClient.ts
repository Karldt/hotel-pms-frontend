// QUÉ: crea la instancia única de QueryClient (caché de estado de servidor).
// POR QUÉ: centraliza la política de reintentos y frescura para todas las consultas;
//          se exporta como singleton para no duplicar caché entre renders.

import { MutationCache, QueryCache, QueryClient } from '@tanstack/react-query'
// QUÉ: acceso al token de sesión para poder limpiarlo ante 401.
// POR QUÉ: si el backend rechaza el JWT, debemos forzar un estado de sesión consistente.
import { tokenStorage } from './auth/tokenStorage'
// QUÉ: store global de notificaciones.
// POR QUÉ: permite mostrar un toast visible ante 403 de permisos desde código no-React.
import { pushToast } from './toastStore'

/**
 * QUÉ: manejo global de errores de API para queries/mutations.
 * POR QUÉ: centraliza 401/403 sin duplicar lógica en cada hook/pantalla.
 *          - 401: sesión inválida/expirada -> limpiar token y redirigir a /login.
 *          - 403 AUTH_REQUIRED (body vacío): no autenticado según contrato real -> redirigir a /login.
 *          - 403 con permiso denegado real -> advertencia no bloqueante.
 */
function handleGlobalApiError(error: unknown): void {
  // QUÉ: lectura defensiva del status porque el error puede ser unknown (red/abort/etc.).
  // POR QUÉ: evita crashes en el handler global y solo actúa ante ApiError/objetos con status numérico.
  const status =
    error && typeof error === 'object' && 'status' in error && typeof error.status === 'number'
      ? error.status
      : undefined
  // QUÉ: lee código interno opcional para diferenciar 403 sin token de 403 por permisos.
  // POR QUÉ: el backend puede devolver 403 body vacío cuando falta/expira token (B1).
  const code =
    error && typeof error === 'object' && 'code' in error && typeof error.code === 'string'
      ? error.code
      : undefined

  // QUÉ: evita loops de redirección cuando ya estamos en /login.
  // POR QUÉ: el manejo global no debe recargar la pantalla de login repetidamente.
  const isOnLoginPage = window.location.pathname === '/login'

  // QUÉ: ante 401 limpiamos sesión local y redirigimos al login.
  // POR QUÉ: el token ya no es válido; continuar en pantallas protegidas causaría errores en cascada.
  if (status === 401) {
    if (!isOnLoginPage) {
      tokenStorage.clear()
      window.location.href = '/login'
    }
    return
  }

  // QUÉ: trata 403 AUTH_REQUIRED como no autenticado (contrato real backend).
  // POR QUÉ: sin token/token inválido el backend responde 403 con body vacío.
  if (status === 403 && code === 'AUTH_REQUIRED') {
    if (!isOnLoginPage) {
      tokenStorage.clear()
      window.location.href = '/login'
    }
    return
  }

  // QUÉ: ante 403 sin marca AUTH_REQUIRED solo informamos por consola.
  // POR QUÉ: el usuario está autenticado pero no autorizado; no debemos borrar su sesión.
  if (status === 403) {
    console.warn('No tiene permisos para esta acción')
    // QUÉ: obtiene el mensaje del backend si existe.
    // POR QUÉ: BUSINESS_RULES §12 manda mostrar ErrorResponse.message; si falta, se usa el texto oficial.
    const backendMessage =
      error &&
      typeof error === 'object' &&
      'message' in error &&
      typeof error.message === 'string'
        ? error.message.trim()
        : ''
    // QUÉ: toast visible de error (no bloquea la sesión).
    // POR QUÉ: hoy solo había console.warn; T6 exige feedback de permiso al usuario.
    pushToast(backendMessage || 'No tienes permiso para esta acción.', 'error')
  }
}

export const queryClient = new QueryClient({
  // QUÉ: caches globales con onError (mecanismo v5 para errores globales de queries/mutations).
  // POR QUÉ: en TanStack Query v5 no existe defaultOptions.queries.onError; QueryCache/MutationCache
  //          es el punto central soportado para manejar 401/403 sin tocar cada hook.
  queryCache: new QueryCache({
    onError: (error) => handleGlobalApiError(error),
  }),
  mutationCache: new MutationCache({
    onError: (error) => handleGlobalApiError(error),
  }),
  defaultOptions: {
    queries: {
      // QUÉ: decide si se reintenta una consulta fallida.
      // POR QUÉ: los 4xx son errores del cliente (permisos, validación, 404);
      //          reintentarlos es inútil y ruidoso. Solo se reintentan red (status 0) y 5xx.
      retry: (failureCount, error) => {
        if (
          error &&
          'status' in error &&
          typeof error.status === 'number' &&
          error.status >= 400 &&
          error.status < 500
        ) {
          return false
        }
        return failureCount < 3
      },
      // QUÉ: los datos se consideran frescos durante 5 minutos.
      // POR QUÉ: reduce peticiones repetidas sin mostrar información obsoleta por mucho tiempo.
      staleTime: 5 * 60 * 1000,
      // QUÉ: no refrescar al volver a la ventana.
      // POR QUÉ: evita refetch molesto durante el desarrollo con DevTools abiertas.
      refetchOnWindowFocus: false,
      // QUÉ: refrescar cuando se recupera la conexión.
      // POR QUÉ: mantiene los datos al día tras cortes de red sin intervención del usuario.
      refetchOnReconnect: true,
    },
  },
})
