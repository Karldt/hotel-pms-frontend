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
})
