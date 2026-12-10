// QUÉ: error tipado que representa cualquier fallo del cliente HTTP (4xx/5xx o red).
// POR QUÉ: centraliza status/message/path/timestamp en un solo tipo, permitiendo que la UI
//          decida qué mostrar (toast, redirect 401, mensaje 403) sin inspeccionar `Response`.

import type { ErrorResponse } from '../../types/api'

/** Mensajes por defecto cuando el backend no envía cuerpo JSON (ej. 403 de Spring Security). */
const DEFAULT_MESSAGES: Readonly<Record<number, string>> = {
  400: 'Solicitud incorrecta',
  401: 'No autorizado. Inicie sesión.',
  403: 'No tienes permiso para esta acción.',
  404: 'Recurso no encontrado.',
  409: 'Conflicto. El recurso ya existe o cambió.',
  500: 'Error interno del servidor. Intenta de nuevo.',
}

/** Datos aceptados por el constructor: `ErrorResponse` parcial + `code` para errores de red. */
type ApiErrorInit = Partial<ErrorResponse> & { code?: string }

export class ApiError extends Error {
  /** Código HTTP; 0 cuando el fallo es de red (backend caído, DNS, sin conexión). */
  readonly status: number
  /** Ruta solicitada que produjo el error. */
  readonly path: string
  /** Momento del error en ISO 8601 (se genera uno si el backend no lo envía). */
  readonly timestamp: string
  /** Marca adicional para distinguir errores de red (`NETWORK_ERROR`). */
  readonly code?: string

  constructor(init: ApiErrorInit = {}) {
    // QUÉ: inicializa `Error` con el mensaje del backend o uno genérico.
    // POR QUÉ: `message` es lo que la UI mostrará al usuario (BUSINESS_RULES §12).
    super(init.message ?? 'Error desconocido.')
    // QUÉ: identifica la clase en stacks/logs (el caller decide si loguear).
    this.name = 'ApiError'
    // QUÉ: normaliza valores ausentes para que la UI siempre tenga datos seguros.
    // POR QUÉ: el body puede faltar (403 sin cuerpo) o llegar incompleto.
    this.status = init.status ?? 0
    this.path = init.path ?? ''
    this.timestamp = init.timestamp ?? new Date().toISOString()
    this.code = init.code
  }

  /**
   * Construye un ApiError cuando la respuesta no trae body JSON parseable.
   * @param status Código HTTP real de la respuesta.
   * @param path Ruta solicitada.
   */
  static fromResponse(status: number, path: string): ApiError {
    // QUÉ/POR QUÉ: aplica el mensaje por defecto del código HTTP; evita fallar por body vacío.
    return new ApiError({
      status,
      path,
      message: DEFAULT_MESSAGES[status] ?? 'Error desconocido.',
    })
  }
}
