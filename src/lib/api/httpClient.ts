// QUÉ: wrapper único sobre `fetch` para todas las llamadas a la API (/api).
// POR QUÉ: evita repetir headers, serialización, manejo de 401/403/etc. y parseo de
//          `ErrorResponse` en cada feature; garantiza que todo 4xx/5xx sea un ApiError.

import { ApiError } from './ApiError'
import type { ErrorResponse } from '../../types/api'
// QUÉ: acceso al JWT persistido en sessionStorage tras el login.
// POR QUÉ: permite inyectar el token automáticamente en cada request sin repetirlo en cada caller.
import { tokenStorage } from '../auth/tokenStorage'

/** Base relativa: en dev Vite la proxya a http://localhost:9090 (ver vite.config.ts). */
const BASE_URL = '/api'

/** Métodos HTTP soportados por el cliente. */
type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'

/** Opciones aceptadas por `request`. `path` debe comenzar con `/` (ej. `/rooms`). */
type RequestOptions = {
  body?: unknown
  headers?: Record<string, string>
  token?: string
  signal?: AbortSignal
}

/** Opciones para verbos sin cuerpo (GET/DELETE). */
type BodylessOptions = Omit<RequestOptions, 'body'>

/**
 * Ejecuta una petición HTTP y normaliza la respuesta.
 * @returns El body parseado como T, o `null` si la respuesta no trae JSON (ej. 204).
 * @throws ApiError ante 4xx/5xx o fallo de red.
 */
export async function request<T>(
  method: HttpMethod,
  path: string,
  options: RequestOptions = {},
): Promise<T> {
  // QUÉ: arma headers base y permite sobrescribirlos por llamada.
  // POR QUÉ: JSON es el formato del backend; Accept explícito evita respuestas inesperadas.
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
    ...options.headers,
  }

  // QUÉ: lee el token guardado en sesión para usarlo como respaldo.
  // POR QUÉ: tras login (Fase 1 T1) el JWT se persiste en sessionStorage; así las peticiones
  //          autenticadas lo envían automáticamente sin que cada caller lo pase.
  const storedToken = tokenStorage.get()
  // QUÉ: prioriza el token explícito del caller sobre el almacenado.
  // POR QUÉ: permite casos especiales (ej. probar otro token) sin romper el comportamiento por defecto.
  const tokenToUse = options.token ?? storedToken
  // QUÉ: inyecta el header Authorization solo cuando existe un token usable.
  // POR QUÉ: evita enviar "Bearer null" y mantiene compatibilidad con endpoints públicos.
  if (tokenToUse) {
    headers.Authorization = `Bearer ${tokenToUse}`
  }

  let response: Response
  try {
    response = await fetch(`${BASE_URL}${path}`, {
      method,
      headers,
      // QUÉ: serializa solo si hay body; GET/DELETE no deben enviar cuerpo.
      body: options.body === undefined ? undefined : JSON.stringify(options.body),
      // QUÉ: propaga la señal para permitir cancelaciones (AbortController/TanStack Query).
      signal: options.signal,
    })
  } catch (error) {
    // QUÉ: distingue fallo de red (backend caído, sin conexión) de una cancelación.
    // POR QUÉ: un AbortError debe propagarse tal cual para que el caller lo ignore.
    if (error instanceof TypeError) {
      throw new ApiError({
        status: 0,
        code: 'NETWORK_ERROR',
        message: 'No se pudo conectar con el servidor.',
      })
    }
    throw error
  }

  // QUÉ: caso 2xx correcto.
  if (response.ok) {
    // QUÉ: 204 no tiene cuerpo; intentar parsearlo lanzaría una excepción.
    if (response.status === 204) {
      return null as unknown as T
    }
    try {
      return (await response.json()) as T
    } catch {
      // QUÉ: 200/201 con cuerpo vacío o no-JSON se trata como "sin datos".
      // POR QUÉ: no todos los endpoints devuelven JSON aunque respondan 2xx.
      return null as unknown as T
    }
  }

  // QUÉ: caso 4xx/5xx — parseo TOLERANTE del ErrorResponse.
  // POR QUÉ: Spring Security puede responder 403 sin body; nunca debemos crashear por eso.
  let payload: Partial<ErrorResponse> | null = null
  try {
    payload = (await response.json()) as Partial<ErrorResponse>
  } catch {
    // QUÉ: body vacío o no-JSON (ej. 403 de Spring Security): `payload` permanece null.
    // POR QUÉ: así se usa `ApiError.fromResponse(status, path)` con el mensaje por defecto.
  }

  // QUÉ: si hubo JSON de objeto válido, se usa su detalle; si no, mensaje por código.
  if (payload !== null && typeof payload === 'object') {
    throw new ApiError({
      ...payload,
      // QUÉ: el código HTTP real manda sobre el del body (puede faltar o ser erróneo).
      status: response.status,
      // QUÉ: conserva la ruta del backend si existe; si no, la ruta solicitada.
      path: payload.path ?? path,
    })
  }

  // QUÉ: marca 403 sin body JSON como no autenticado según contrato real del backend.
  // POR QUÉ: backend devuelve 403 body vacío para token ausente/inválido; debe tratarse como AUTH_REQUIRED.
  if (response.status === 403) {
    throw new ApiError({
      status: response.status,
      path,
      code: 'AUTH_REQUIRED',
      message: 'No autorizado. Inicie sesión.',
    })
  }

  throw ApiError.fromResponse(response.status, path)
}

/** GET sin cuerpo. */
export function get<T>(path: string, options: BodylessOptions = {}): Promise<T> {
  return request<T>('GET', path, options)
}

/** POST con cuerpo opcional. */
export function post<T>(path: string, body?: unknown, options: BodylessOptions = {}): Promise<T> {
  return request<T>('POST', path, { ...options, body })
}

/** PUT con cuerpo opcional. */
export function put<T>(path: string, body?: unknown, options: BodylessOptions = {}): Promise<T> {
  return request<T>('PUT', path, { ...options, body })
}

/** PATCH con cuerpo opcional. */
export function patch<T>(path: string, body?: unknown, options: BodylessOptions = {}): Promise<T> {
  return request<T>('PATCH', path, { ...options, body })
}

/**
 * DELETE sin cuerpo.
 * QUÉ: se declara como `remove` y se exporta con el alias `delete`.
 * POR QUÉ: `delete` es palabra reservada y no puede ser nombre de función;
 *          el alias permite `import { delete as del }` conservando la API pedida.
 */
export function remove<T>(path: string, options: BodylessOptions = {}): Promise<T> {
  return request<T>('DELETE', path, options)
}

export { remove as delete }
