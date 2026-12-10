import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import { defineConfig, globalIgnores } from 'eslint/config'
// QUÉ: importa la config que apaga las reglas de ESLint que chocan con Prettier.
// POR QUÉ: Prettier será la única fuente de verdad del formato; evita conflictos.
import prettierConfig from 'eslint-config-prettier/flat'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
    },
  },
  // QUÉ: se coloca al FINAL para que sus reglas tengan prioridad.
  // POR QUÉ: solo desactiva reglas de formato en conflicto; no toca reglas de calidad.
  prettierConfig,
])
