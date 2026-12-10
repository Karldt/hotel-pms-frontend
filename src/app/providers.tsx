// QUÉ: compone los providers globales de la aplicación.
// POR QUÉ: un único punto de entrada envuelve el árbol con TanStack Query y React Router,
//          evitando providers dispersos o instancias duplicadas.

import { QueryClientProvider } from '@tanstack/react-query'
import { RouterProvider } from 'react-router-dom'
import { queryClient } from '../lib/queryClient'
import { router } from './router'

/**
 * Providers raíz de la app.
 * QUÉ: el export es NOMBRADO para coincidir con `import { Providers }` en main.tsx
 *      (evita el choque default/named detectado en el análisis).
 */
export function Providers() {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  )
}
