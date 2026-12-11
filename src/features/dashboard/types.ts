// QUÉ: tipos del módulo Dashboard (contrato de KPIs + props de la tarjeta).
// POR QUÉ: mantener un espejo tipado del endpoint `/api/metrics/dashboard` evita usar `any`
//          y documenta la semántica real de cada métrica (T4).

// QUÉ: tipo del icono que acepta `lucide-react`.
// POR QUÉ: permite pasar cualquier icono de la librería a `KpiCard` sin perder tipado.
import type { LucideIcon } from 'lucide-react'

/**
 * QUÉ: respuesta de `GET /api/metrics/dashboard`.
 * POR QUÉ: espejo exacto del `Map` que devuelve `AccountingMetricsController`.
 *
 * NOTA IMPORTANTE: el backend serializa `BigDecimal` como número JSON (no como string).
 * Por eso los montos se tipan como `number`: SOLO para recibirlos y formatearlos.
 * El frontend NUNCA suma/resta/multiplica montos (regla de AGENTS.md); los cálculos
 * autoritativos viven en el backend.
 */
export interface MetricsResponse {
  /** Porcentaje de habitaciones ocupadas (0–100, 2 decimales). */
  occupancyPercentage: number
  /** Suma histórica de todos los pagos registrados (COP). No es "ingresos del día". */
  actualRevenue: number
  /** Suma de `totalPrice` de reservas `CONFIRMADA` + `EN_CURSO` (COP). */
  projectedRevenue: number
  /** Saldo pendiente (`totalAmount - totalPaid`) de folios `ABIERTO` (COP). */
  pendingReceivables: number
}

/** QUÉ: formato de presentación de un KPI. POR QUÉ: distingue moneda COP de porcentaje. */
export type KpiFormat = 'currency' | 'percent'

/**
 * QUÉ: props de la tarjeta KPI reutilizable.
 * POR QUÉ: la tarjeta debe soportar los cuatro estados de UI (loading, error, empty, success)
 *          sin acoplarse a la forma exacta de la respuesta del backend.
 */
export interface KpiCardProps {
  /** Título visible de la métrica (ej. "Ocupación"). */
  title: string
  /** Valor numérico; `null`/`undefined`/`NaN` se muestran como "—" (estado empty). */
  value?: number | null
  /** Cómo se formatea el valor (moneda COP o porcentaje). */
  format: KpiFormat
  /** Icono de `lucide-react` mostrado en la tarjeta. */
  icon: LucideIcon
  /** Estado de carga: renderiza skeletons en lugar del valor. */
  isLoading?: boolean
  /** Mensaje de error de la consulta; si existe, reemplaza el valor. */
  errorMessage?: string | null
  /** Texto auxiliar opcional bajo el valor (ej. aclaración semántica). */
  hint?: string
}
