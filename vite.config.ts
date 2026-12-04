import react from '@vitejs/plugin-react'
// QUÉ: importa el plugin oficial de Tailwind CSS v4 para Vite.
// POR QUÉ: sin este plugin, `@import "tailwindcss"` en index.css no se procesa
//          y las utilidades no se generan.
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  // QUÉ: se añade tailwindcss() junto a react().
  // POR QUÉ: react() se mantiene intacto; tailwindcss() habilita Tailwind v4.
  plugins: [react(), tailwindcss()],
  // QUÉ: enruta las peticiones /api del dev server hacia el backend Spring Boot.
  // POR QUÉ: el backend NO tiene CORS; al llamar a http://localhost:5173/api/...
  //          el navegador queda en el mismo origen y Vite reenvía a :9090 sin CORS.
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:9090', // Backend Spring Boot (context path '/').
        changeOrigin: true, // Ajusta el header Host al del destino.
        secure: false, // Permite certs no válidos si el target fuera https (inocuo en http).
        // NO se usa `rewrite`: el backend expone el base path `/api`; se conserva la ruta.
        // NO se usa `ws`: el backend no usa WebSockets (sin referencias en la documentación).
      },
    },
  },
})
