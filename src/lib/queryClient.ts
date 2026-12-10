// QUÉ: crea la instancia única de QueryClient (caché de estado de servidor).
// POR QUÉ: centraliza la política de reintentos y frescura para todas las consultas;
//          se exporta como singleton para no duplicar caché entre renders.

import { QueryClient } from '@tanstack/react-query'

export const queryClient = new QueryClient({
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
