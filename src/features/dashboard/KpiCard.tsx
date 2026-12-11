// QUÉ: tarjeta reutilizable para mostrar un KPI del dashboard.
// POR QUÉ: concentra el formato (COP/porcentaje) y los estados de UI (loading/error/empty/success)
//          en un solo componente, evitando duplicar markup en cada métrica (T4).
import type { KpiCardProps, KpiFormat } from './types'

// QUÉ: formateadores instanciados una sola vez (a nivel de módulo).
// POR QUÉ: crear `Intl.NumberFormat` es costoso; reutilizarlos mejora el render de las 4 tarjetas.
//          Además cumple la regla de presentar montos con `es-CO` + COP sin recalcular nada.
const currencyFormatter = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  maximumFractionDigits: 0,
})

const percentFormatter = new Intl.NumberFormat('es-CO', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

/**
 * QUÉ: convierte el valor numérico a texto presentable.
 * POR QUÉ: el backend ya calculó la cifra; el frontend solo formatea (nunca opera montos).
 *          Devuelve "—" cuando no hay dato (estado empty del diseño).
 */
function formatValue(value: number | null | undefined, format: KpiFormat): string {
  // QUÉ: valida que sea un número usable antes de formatear.
  // POR QUÉ: evita mostrar "NaN" o "COP NaN" si el backend omite un campo.
  if (typeof value !== 'number' || Number.isNaN(value)) {
    return '—'
  }
  if (format === 'currency') {
    return currencyFormatter.format(value)
  }
  return `${percentFormatter.format(value)} %`
}

/**
 * QUÉ: tarjeta KPI con icono, título, valor formateado y estados.
 * POR QUÉ: es la unidad visual del Bento Grid del dashboard.
 */
export function KpiCard({
  title,
  value,
  format,
  icon: Icon,
  isLoading = false,
  errorMessage = null,
  hint,
}: KpiCardProps) {
  // QUÉ: detecta ausencia de dato para aplicar el color atenuado del estado empty.
  // POR QUÉ: "—" debe verse como dato faltante, no como un cero real.
  const isEmpty = typeof value !== 'number' || Number.isNaN(value)

  return (
    <article
      // QUÉ: superficie Obsidian de la tarjeta con hover sutil (sin sombras).
      // POR QUÉ: sigue el diseño §Boceto 2 (obsidian-900/800, borde --border).
      className="rounded-xl border border-border bg-obsidian-900 p-4 transition-colors hover:bg-obsidian-800"
      // QUÉ: informa a lectores de pantalla que la tarjeta está cargando.
      aria-busy={isLoading}
    >
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm text-text-secondary">{title}</p>
        {/* QUÉ: icono decorativo del KPI.
            POR QUÉ: `aria-hidden` evita que el lector anuncie el icono (el título ya describe la métrica). */}
        <Icon className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
      </div>

      <div className="mt-3">
        {isLoading ? (
          // QUÉ: skeleton del valor mientras la query carga.
          // POR QUÉ: mantiene el layout estable y comunica progreso (diseño §Estados).
          <div className="space-y-2" role="status" aria-label={`Cargando ${title}`}>
            <div className="h-7 w-28 animate-pulse rounded bg-obsidian-700" />
            <div className="h-3 w-20 animate-pulse rounded bg-obsidian-700" />
          </div>
        ) : errorMessage ? (
          // QUÉ: estado de error de la tarjeta.
          // POR QUÉ: el mensaje detallado y el botón "Reintentar" viven en la página; aquí se resume.
          <p className="text-sm text-danger" role="alert">
            {errorMessage}
          </p>
        ) : (
          // QUÉ: valor formateado (o "—" si no hay dato).
          // POR QUÉ: `font-mono` + `.tabular-nums` alinean las cifras entre tarjetas (diseño §Paleta).
          <p
            className={`font-mono text-2xl tabular-nums ${
              isEmpty ? 'text-text-muted' : 'text-text-primary'
            }`}
          >
            {formatValue(value, format)}
          </p>
        )}
      </div>

      {/* QUÉ: aclaración semántica opcional (ej. "pagos históricos").
          POR QUÉ: evita etiquetas engañosas cuando el dato no significa lo que parece. */}
      {hint && !errorMessage && (
        <p className="mt-2 text-xs text-text-muted">{hint}</p>
      )}
    </article>
  )
}
