// QUÉ: define el contrato de error que devuelve el backend Spring Boot en respuestas 4xx/5xx.
// POR QUÉ: el frontend necesita un tipo único y espejo del DTO real para parsear los errores
//          de forma centralizada (ver docs/BUSINESS_RULES.md §2 y §12) sin recurrir a `any`.

/**
 * Cuerpo estándar de error del backend (`ErrorResponse`).
 * Los 4 campos base son obligatorios según docs/BUSINESS_RULES.md §2.
 */
export interface ErrorResponse {
  /** Momento del error en UTC, formato ISO 8601. */
  timestamp: string
  /** Código HTTP de la respuesta (400, 401, 403, 404, 409, 500...). */
  status: number
  /** Razón corta del error (campo `error` de Spring). Opcional por robustez de parseo. */
  error?: string
  /** Detalle legible para el usuario. En 400: `campo: mensaje; campo: mensaje`. */
  message: string
  /** Ruta que originó el error. */
  path: string
}
