// QUÉ: tabla genérica y reutilizable con estados de carga/error/vacío.
// POR QUÉ: folios, auditoría, usuarios y CRM necesitarán tablas consistentes (T5 en adelante).
import type { ReactNode } from 'react'
import { Spinner } from './Spinner'

/** Definición de una columna. */
export interface Column<T> {
  header: string
  /** Campo de la fila o función de render personalizada. */
  accessor: keyof T | ((row: T) => ReactNode)
  align?: 'left' | 'right' | 'center'
  /** Aplica `font-mono` + `.tabular-nums` (montos/columnas numéricas). */
  tabularNums?: boolean
}

export interface TableProps<T> {
  columns: Column<T>[]
  rows: T[]
  getRowKey: (row: T) => string | number
  loading?: boolean
  error?: string | null
  emptyMessage?: string
}

// QUÉ: clases de alineación por columna.
// POR QUÉ: encabezado y celda deben compartir la misma alineación.
const ALIGN_CLASSES = {
  left: 'text-left',
  right: 'text-right',
  center: 'text-center',
} as const

/**
 * QUÉ: tabla con scroll horizontal y estados integrados.
 * POR QUÉ: evita duplicar markup/estado en cada módulo y respeta el diseño §3 y §4.
 */
export function Table<T>({
  columns,
  rows,
  getRowKey,
  loading = false,
  error = null,
  emptyMessage = 'Sin resultados',
}: TableProps<T>) {
  // QUÉ: resuelve el contenido de la celda según el tipo de accessor.
  // POR QUÉ: permite celdas simples (`keyof T`) y personalizadas (funciones).
  const renderCell = (column: Column<T>, row: T) =>
    typeof column.accessor === 'function'
      ? column.accessor(row)
      : (row[column.accessor] as ReactNode)

  // QUÉ: número de columnas para el `colSpan` de los estados.
  const columnCount = columns.length

  return (
    <div className="overflow-x-auto rounded-xl border border-border" aria-busy={loading}>
      <table className="min-w-full text-sm">
        <thead className="bg-obsidian-900">
          <tr>
            {columns.map((column, index) => (
              <th
                key={`${column.header}-${index}`}
                scope="col"
                className={`whitespace-nowrap px-4 py-3 font-medium text-text-secondary ${ALIGN_CLASSES[column.align ?? 'left']}`}
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>

        <tbody className="divide-y divide-border">
          {loading ? (
            // QUÉ: estado loading centrado con Spinner.
            // POR QUÉ: feedback explícito mientras llegan los datos.
            <tr>
              <td colSpan={columnCount} className="px-4 py-8">
                <div className="flex items-center justify-center gap-2 text-text-secondary">
                  <Spinner size="sm" />
                  <span>Cargando…</span>
                </div>
              </td>
            </tr>
          ) : error ? (
            // QUÉ: estado de error con mensaje de ApiError.
            // POR QUÉ: el caller pasa `message`; la tabla no conoce detalles del backend.
            <tr>
              <td colSpan={columnCount} className="px-4 py-8 text-center text-danger" role="alert">
                {error}
              </td>
            </tr>
          ) : rows.length === 0 ? (
            // QUÉ: estado vacío.
            // POR QUÉ: evita una tabla "en blanco" sin explicación.
            <tr>
              <td colSpan={columnCount} className="px-4 py-8 text-center text-text-muted">
                {emptyMessage}
              </td>
            </tr>
          ) : (
            rows.map((row) => (
              <tr key={getRowKey(row)} className="hover:bg-obsidian-800">
                {columns.map((column, index) => (
                  <td
                    key={`${column.header}-${index}`}
                    className={`whitespace-nowrap px-4 py-3 text-text-primary ${ALIGN_CLASSES[column.align ?? 'left']} ${column.tabularNums ? 'font-mono tabular-nums' : ''}`}
                  >
                    {renderCell(column, row)}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}
