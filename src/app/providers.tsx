// QUÉ: compone los providers globales de la aplicación.
// POR QUÉ: un único punto de entrada envuelve el árbol con TanStack Query y React Router,
//          evitando providers dispersos o instancias duplicadas.

import { QueryClientProvider } from '@tanstack/react-query'
import { RouterProvider } from 'react-router-dom'
import { queryClient } from '../lib/queryClient'
import { router } from './router'
// QUÉ: proveedor de contexto de autenticación (sesión por token).
// POR QUÉ: hace disponible el estado de sesión a guards y componentes dentro de la app.
import { AuthProvider } from '../features/auth/AuthContext'
// QUÉ: host global de notificaciones.
// POR QUÉ: debe montarse una sola vez, fuera de las rutas, para captar errores de cualquier pantalla.
import { ToastHost } from '../components/ToastHost'

/**
 * Providers raíz de la app.
 * QUÉ: el export es NOMBRADO para coincidir con `import { Providers }` en main.tsx
 *      (evita el choque default/named detectado en el análisis).
 */
export function Providers() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <RouterProvider router={router} />
        {/* QUÉ: toast global (errores 403 y futuros avisos).
            POR QUÉ: hermano de RouterProvider => visible en cualquier ruta. */}
        <ToastHost />
      </AuthProvider>
    </QueryClientProvider>
  )
}
