// QUÉ: setup global que se ejecuta antes de cada archivo de test.
// POR QUÉ: registra los matchers DOM de jest-dom y garantiza aislamiento entre tests
//          (DOM y sessionStorage), incluso sin globals de Vitest.
import '@testing-library/jest-dom/vitest'
import { afterEach } from 'vitest'
import { cleanup } from '@testing-library/react'

afterEach(() => {
  // QUÉ: desmonta los componentes renderizados por React Testing Library.
  // POR QUÉ: con `globals: false` RTL no hace auto-cleanup; sin esto el DOM se acumula
  //          y `screen` devuelve nodos de tests anteriores.
  cleanup()
  // QUÉ: vacía la sesión simulada.
  // POR QUÉ: el token vive en sessionStorage; debe reiniciarse para no filtrar estado entre casos.
  sessionStorage.clear()
})
