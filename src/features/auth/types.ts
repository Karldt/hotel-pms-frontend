/** Body de POST /api/auth/login */
export interface LoginRequest {
  username: string
  password: string
}

/** Respuesta de POST /api/auth/login */
export interface LoginResponse {
  token: string
}
