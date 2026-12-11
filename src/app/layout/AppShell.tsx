// QUÉ: layout base de la aplicación (shell) con sidebar + área principal.
// POR QUÉ: centraliza la estructura visual Obsidian para reutilizarla en pantallas autenticadas.
import type { ReactNode } from 'react'
import { Outlet } from 'react-router-dom'
import { Sidebar } from './Sidebar'
import { Topbar } from './Topbar'

type AppShellProps = {
  // QUÉ: contenido de la pantalla activa.
  // POR QUÉ: permite renderizar cualquier vista dentro del layout sin acoplar rutas aquí.
  children?: ReactNode
}

export function AppShell({ children }: AppShellProps) {
  return (
    // QUÉ: contenedor raíz a pantalla completa.
    // POR QUÉ: garantiza que sidebar y área principal ocupen toda la altura visible.
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--color-obsidian-950)' }}>
      {/* QUÉ: columna lateral de navegación.
          POR QUÉ: separa la navegación global del contenido principal usando el fondo secundario aprobado. */}
      <aside
        style={{
          width: '240px',
          background: 'var(--color-obsidian-900)',
          borderRight: '1px solid var(--color-border)',
          flexShrink: 0,
        }}
      >
        <Sidebar />
      </aside>

      {/* QUÉ: área principal (topbar + contenido).
          POR QUÉ: concentra el contenido de la pantalla manteniendo el sidebar fijo a la izquierda. */}
      <div style={{ flex: 1, minWidth: 0, background: 'var(--color-obsidian-950)' }}>
        {/* QUÉ: topbar en la parte superior del área principal.
            POR QUÉ: mantiene el título/contexto visible en todas las pantallas que usen el shell. */}
        <Topbar />

        {/* QUÉ: contenedor del contenido de la vista.
            POR QUÉ: reserva el espacio donde se renderizarán las pantallas internas del PMS. */}
        <main style={{ padding: '24px', color: 'var(--color-text-primary)' }}>
          {children ?? <Outlet />}
        </main>
      </div>
    </div>
  )
}
