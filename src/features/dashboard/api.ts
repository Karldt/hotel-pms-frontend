// QUÉ: llamada HTTP al endpoint de métricas del backend.
// POR QUÉ: aísla la ruta y el tipo de respuesta del hook/UI (mismo patrón que `features/auth/api.ts`).
import { get } from '../../lib/api/httpClient'
import type { MetricsResponse } from './types'

/**
 * QUÉ: obtiene los KPIs del dashboard.
 * POR QUÉ: `GET /api/metrics/dashboard` es el único endpoint de métricas disponible
 *          (devuelve ocupación, ingresos acumulados, ingresos proyectados y CxC).
 * @throws ApiError en 4xx/5xx o fallo de red (lo maneja el cliente HTTP central).
 */
export const getDashboardMetrics = () =>
  get<MetricsResponse>('/metrics/dashboard')
