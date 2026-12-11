// QUÉ: configuración aislada de Vitest para las pruebas del frontend.
// POR QUÉ: `vite.config.ts` no se toca (regla AGENTS); aquí solo se declara el entorno de
//          pruebas (jsdom), el archivo de setup y el patrón de archivos de test.
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  // QUÉ: transforma JSX/TSX igual que la app real.
  // POR QUÉ: los tests importan componentes .tsx (LoginForm, RequireAuth, AuthContext).
  plugins: [react()],
  test: {
    // QUÉ: DOM simulado para React Testing Library.
    // POR QUÉ: LoginForm/RequireAuth manipulan el DOM y usan sessionStorage.
    environment: 'jsdom',
    // QUÉ: registra los matchers de jest-dom y la limpieza entre tests.
    // POR QUÉ: sin esto no existen expect(...).toBeInTheDocument() ni el cleanup del DOM.
    setupFiles: ['./src/test/setup.ts'],
    // QUÉ: solo se ejecutan archivos de test dentro de src.
    // POR QUÉ: evita que Vitest recoja archivos fuera del código fuente.
    include: ['src/**/*.test.{ts,tsx}'],
    // QUÉ: sin globals; describe/it/expect/vi se importan explícitamente desde 'vitest'.
    // POR QUÉ: `eslint.config.js` no declara globals de test; importarlos evita tocar ESLint.
    globals: false,
    // QUÉ: limpia el historial de llamadas de los mocks antes de cada test.
    // POR QUÉ: evita que las aserciones de "no llamado" se contaminen entre casos.
    clearMocks: true,
  },
})
