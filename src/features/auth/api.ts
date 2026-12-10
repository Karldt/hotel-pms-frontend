import { post } from '../../lib/api/httpClient'
import type { LoginRequest, LoginResponse } from './types'

/**
 * Autentica al usuario contra POST /api/auth/login.
 * Retorna la respuesta con el token JWT.
 * Lanza ApiError en caso de fallo (400, 401, 500, red).
 */
export const login = (data: LoginRequest) =>
  post<LoginResponse>('/auth/login', data)
