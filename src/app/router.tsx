// QUÉ: define las rutas base de la aplicación con el router de datos de React Router v7.
// POR QUÉ: createBrowserRouter habilita rutas anidadas, loaders y manejo de errores por ruta;
//          aquí se separan rutas públicas y protegidas (guard + layout).
import { Link, Navigate, createBrowserRouter } from 'react-router-dom'
import { LoginPage } from '../features/auth/LoginPage'
// QUÉ: guard de sesión por token.
// POR QUÉ: bloquea rutas privadas cuando no hay autenticación (A1).
import { RequireAuth } from '../app/guards/RequireAuth'
// QUÉ: layout visual principal (sidebar + topbar).
// POR QUÉ: envuelve las pantallas protegidas con la estructura Obsidian (C1).
import { AppShell } from '../app/layout/AppShell'

// QUÉ: el JSX de cada pantalla se declara inline en `element`.
// POR QUÉ: este módulo exporta `router` (no un componente); declarar componentes locales
//          rompe Fast Refresh (react-refresh/only-export-components). Inline evita crear
//          archivos extra y mantiene los placeholders simples.

export const router = createBrowserRouter([
  // PÚBLICA
  {
    path: '/login',
    element: <LoginPage />,
  },

  // PROTEGIDA (guard + layout)
  {
    // QUÉ: layout route de protección.
    // POR QUÉ: aplica RequireAuth a todas las rutas hijas privadas.
    element: <RequireAuth />,
    children: [
      {
        // QUÉ: layout route visual.
        // POR QUÉ: renderiza AppShell y delega el contenido de cada pantalla al <Outlet />.
        element: <AppShell />,
        children: [
          {
            // QUÉ: redirección de la raíz protegida.
            // POR QUÉ: "/" debe llevar al dashboard dentro del layout (Condición 2).
            index: true,
            element: <Navigate to="/dashboard" replace />,
          },
          {
            // QUÉ: ruta principal del dashboard (T4).
            // POR QUÉ: `lazy` de React Router v7 carga el chunk del dashboard bajo demanda.
            //          Se usa el lazy de rutas (no React.lazy) para no declarar componentes
            //          en este archivo y mantener Fast Refresh + lint en verde.
            path: '/dashboard',
            lazy: async () => {
              const { DashboardPage } = await import(
                '../features/dashboard/DashboardPage'
              )
              return { Component: DashboardPage }
            },
          },
        ],
      },
    ],
  },

  // PÚBLICA
  {
    path: '*',
    element: (
      <main className="min-h-screen flex items-center justify-center font-sans">
        <h1>404 — Página no encontrada</h1>
        <Link to="/">Volver al inicio</Link>
      </main>
    ),
  },
])
