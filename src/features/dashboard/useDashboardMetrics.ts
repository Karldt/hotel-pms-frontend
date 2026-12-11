// QUÉ: hook de TanStack Query para los KPIs del dashboard.
// POR QUÉ: encapsula query key, frescura y función de fetch para que la UI solo consuma estado.
import { useQuery } from '@tanstack/react-query'
import { getDashboardMetrics } from './api'

/**
 * QUÉ: claves de caché del módulo dashboard.
 * POR QUÉ: centralizar la key evita errores tipográficos y permite invalidar métricas
 *          desde otras features (ej. tras un pago o cierre de folio) en fases posteriores.
 */
export const dashboardKeys = {
  all: ['dashboard'] as const,
  metrics: () => [...dashboardKeys.all, 'metrics'] as const,
}

/**
 * QUÉ: consulta los KPIs reales del backend.
 * POR QUÉ: el dashboard debe reflejar pagos/folios recientes sin recalcular nada en el cliente.
 */
export function useDashboardMetrics() {
  return useQuery({
    // QUÉ: key namespaced `['dashboard','metrics']`.
    // POR QUÉ: aísla la caché del dashboard y facilita invalidaciones futuras por dominio.
    queryKey: dashboardKeys.metrics(),
    queryFn: getDashboardMetrics,
    // QUÉ: los datos se consideran frescos durante 1 minuto.
    // POR QUÉ: son cifras financieras/operativas; 1 min equilibra frescura y carga del backend.
    staleTime: 60_000,
    // QUÉ: no refrescar al volver a la ventana.
    // POR QUÉ: hereda el criterio global del QueryClient (evita refetch ruidoso en desarrollo).
    refetchOnWindowFocus: false,
    // QUÉ: el reintento selectivo (no 4xx) y el manejo global 401/403 ya viven en QueryClient.
    // POR QUÉ: no duplicar política de errores en cada hook.
  })
}
