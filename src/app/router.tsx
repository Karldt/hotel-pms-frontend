// QUÉ: define las rutas base de la aplicación con el router de datos de React Router v7.
// POR QUÉ: createBrowserRouter habilita rutas anidadas, loaders y manejo de errores por ruta;
//          por ahora solo hay un placeholder y un 404 (el layout llega en Fase 1).

import { Link, createBrowserRouter } from 'react-router-dom'

// QUÉ: el JSX de cada pantalla se declara inline en `element`.
// POR QUÉ: este módulo exporta `router` (no un componente); declarar componentes locales
//          rompe Fast Refresh (react-refresh/only-export-components). Inline evita crear
//          archivos extra y mantiene los placeholders simples.

export const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <main className="min-h-screen flex items-center justify-center font-sans">
        <h1>Hotel PMS — Dashboard (placeholder)</h1>
      </main>
    ),
  },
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
