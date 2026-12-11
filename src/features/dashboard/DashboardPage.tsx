// QUÉ: pantalla principal del dashboard autenticado.
// POR QUÉ: resume el estado operativo/financiero con KPIs reales del backend en un Bento Grid
//          y ofrece accesos rápidos (deshabilitados hasta que existan sus rutas) — T4.
import {
  Banknote,
  BedDouble,
  CalendarDays,
  Home,
  Receipt,
  TrendingUp,
  Users,
  Wallet,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Button } from '../../components/Button'
import { KpiCard } from './KpiCard'
import { useDashboardMetrics } from './useDashboardMetrics'

/**
 * QUÉ: definición de un acceso rápido del dashboard.
 * POR QUÉ: tipar label/icono/fase permite renderizar tarjetas deshabilitadas con su tooltip.
 */
type QuickAction = {
  label: string
  icon: LucideIcon
  /** Fase del roadmap en la que la ruta existirá. */
  phase: number
}

// QUÉ: solo 4 accesos rápidos aprobados para T4.
// POR QUÉ: sus rutas aún no existen; se muestran deshabilitados con "Disponible en Fase X".
// NOTA: `lucide-react` instalado no incluye `CashRegister`; se usa `Wallet` como icono de Caja.
const QUICK_ACTIONS: QuickAction[] = [
  { label: 'Habitaciones', icon: Home, phase: 2 },
  { label: 'Huéspedes', icon: Users, phase: 2 },
  { label: 'Reservas', icon: CalendarDays, phase: 2 },
  { label: 'Caja', icon: Wallet, phase: 4 },
]

/**
 * QUÉ: vista del dashboard dentro de AppShell.
 * POR QUÉ: consume el único endpoint de métricas disponible y presenta los 4 KPIs reales.
 */
export function DashboardPage() {
  // QUÉ: estado de la consulta de métricas.
  // POR QUÉ: una sola query alimenta las 4 tarjetas (loading/error/parcial controlados aquí).
  const { data, isLoading, isError, error, refetch } = useDashboardMetrics()

  // QUÉ: mensaje legible del error (ApiError extiende Error).
  // POR QUÉ: el backend entrega `message`; si no, se usa un texto genérico.
  const errorMessage = isError
    ? error instanceof Error
      ? error.message
      : 'No se pudieron cargar las métricas.'
    : null

  return (
    <div className="space-y-6">
      {/* QUÉ: encabezado de la pantalla.
          POR QUÉ: ubica al usuario y aclara que los datos provienen del backend. */}
      <header className="space-y-1">
        <h2 className="text-2xl font-semibold text-text-primary">Dashboard</h2>
        <p className="text-sm text-text-secondary">
          Resumen operativo y financiero · datos del backend
        </p>
      </header>

      {/* QUÉ: banner de error global con botón Reintentar.
          POR QUÉ: si la query falla, el usuario puede reintentar sin recargar la página.
          El 401/403 ya se maneja en el QueryClient (redirección/aviso). */}
      {errorMessage && (
        <div
          className="flex flex-col gap-3 rounded-xl border border-danger/30 bg-danger/10 p-4 sm:flex-row sm:items-center sm:justify-between"
          role="alert"
        >
          <p className="text-sm text-danger">{errorMessage}</p>
          <Button variant="secondary" onClick={() => refetch()}>
            Reintentar
          </Button>
        </div>
      )}

      {/* QUÉ: Bento Grid adaptable de KPIs.
          POR QUÉ: 1 columna en móvil, 2 en tablet, 3–4 en desktop (diseño §4 y §Boceto 2). */}
      <section
        aria-label="Indicadores del hotel"
        className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      >
        {/* QUÉ: ocupación (porcentaje calculado por el backend).
            POR QUÉ: es el único KPI operativo disponible en /api/metrics/dashboard. */}
        <KpiCard
          title="Ocupación"
          value={data?.occupancyPercentage}
          format="percent"
          icon={BedDouble}
          isLoading={isLoading}
          errorMessage={isError ? 'No disponible' : null}
          hint="Habitaciones ocupadas / total"
        />

        {/* QUÉ: ingresos acumulados (suma histórica de pagos).
            POR QUÉ: el backend no expone "ingresos del día"; la etiqueta debe ser honesta. */}
        <KpiCard
          title="Ingresos acumulados"
          value={data?.actualRevenue}
          format="currency"
          icon={Banknote}
          isLoading={isLoading}
          errorMessage={isError ? 'No disponible' : null}
          hint="Pagos registrados (histórico)"
        />

        {/* QUÉ: ingresos proyectados (reservas confirmadas/en curso).
            POR QUÉ: refleja el valor comprometido, no dinero cobrado. */}
        <KpiCard
          title="Ingresos proyectados"
          value={data?.projectedRevenue}
          format="currency"
          icon={TrendingUp}
          isLoading={isLoading}
          errorMessage={isError ? 'No disponible' : null}
          hint="Reservas confirmadas y en curso"
        />

        {/* QUÉ: cuentas por cobrar (saldo de folios abiertos).
            POR QUÉ: KPI financiero de cartera pendiente calculado por el backend. */}
        <KpiCard
          title="Cuentas por cobrar"
          value={data?.pendingReceivables}
          format="currency"
          icon={Receipt}
          isLoading={isLoading}
          errorMessage={isError ? 'No disponible' : null}
          hint="Saldo de folios abiertos"
        />
      </section>

      {/* QUÉ: nota de transparencia sobre KPIs no disponibles.
          POR QUÉ: ADR y RevPAR no existen en el backend; no se inventan (decisión P1/P2). */}
      <p className="text-xs text-text-muted">
        ADR y RevPAR: pendientes de endpoint en el backend.
      </p>

      {/* QUÉ: sección de accesos rápidos.
          POR QUÉ: prepara la navegación futura sin enlazar a rutas inexistentes. */}
      <section aria-label="Accesos rápidos" className="space-y-3">
        <h3 className="text-sm font-medium text-text-secondary">Accesos rápidos</h3>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {QUICK_ACTIONS.map(({ label, icon: Icon, phase }) => (
            // QUÉ: tarjeta deshabilitada con tooltip de fase.
            // POR QUÉ: la ruta aún no existe; `disabled` + `title` comunica disponibilidad futura.
            <button
              key={label}
              type="button"
              disabled
              aria-disabled="true"
              title={`Disponible en Fase ${phase}`}
              className="flex items-center gap-3 rounded-xl border border-border bg-obsidian-900 p-4 text-left opacity-50 cursor-not-allowed"
            >
              <Icon className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
              <span className="min-w-0">
                <span className="block truncate text-sm text-text-primary">
                  {label}
                </span>
                <span className="block text-xs text-text-muted">
                  Fase {phase}
                </span>
              </span>
            </button>
          ))}
        </div>
      </section>
    </div>
  )
}
