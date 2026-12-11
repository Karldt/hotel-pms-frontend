// QUÉ: barra lateral de navegación del layout principal.
// POR QUÉ: reserva el espacio de navegación por rol (se poblará en tareas posteriores).
export function Sidebar() {
  return (
    // QUÉ: contenedor interno del sidebar con padding y tipografía base.
    // POR QUÉ: aplica tokens Obsidian y mantiene legibilidad mientras el menú es placeholder.
    <div
      style={{
        padding: '16px',
        fontSize: '14px',
        color: 'var(--color-text-primary)',
      }}
    >
      {/* QUÉ: placeholder temporal del menú.
          POR QUÉ: evidencia la estructura del sidebar sin implementar navegación/roles aún. */}
      <span>Menú (Placeholder)</span>
    </div>
  )
}
