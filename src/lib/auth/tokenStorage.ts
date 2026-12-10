const TOKEN_KEY = 'hotel_pms_token'

/**
 * Gestiona el JWT en sessionStorage.
 * Se limpia automáticamente al cerrar la pestaña (seguridad).
 */
export const tokenStorage = {
  get: () => sessionStorage.getItem(TOKEN_KEY),
  set: (token: string) => sessionStorage.setItem(TOKEN_KEY, token),
  clear: () => sessionStorage.removeItem(TOKEN_KEY),
  isAuthenticated: () => !!sessionStorage.getItem(TOKEN_KEY),
}
