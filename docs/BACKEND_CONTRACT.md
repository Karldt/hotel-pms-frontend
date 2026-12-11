# Contrato Backend-Frontend (verificado 10/12/2026)

## Autenticación

### POST /api/auth/login
- Body: { username: string, password: string }
- Respuesta 200: { token: string }
- Respuesta 400: { message: "username: ...; password: ..." } (validación)
- Respuesta 401: { message: "Credenciales inválidas" }
- Respuesta 500: error genérico (catch-all)

### Credenciales de prueba
- admin / admin123 (rol ADMIN)

### JWT
- Duración: 24 horas
- Claims: sub (username), iat, exp
- ⚠️ NO incluye roles

### Endpoints NO existentes
- /api/auth/refresh → 500
- /api/auth/logout → 500
- Logout = borrar token en cliente

### Seguridad
- Sin token → 403 (body vacío)
- Token inválido → 403 (body vacío)
- CSRF deshabilitado
- HS256 con secreto hardcodeado

## Limitaciones conocidas
- JWT sin roles → requiere endpoint /me o claim para guardas por rol
- Sin rate limiting → aceptar como deuda
- GET /api/users no existe (solo POST)

## Métricas

### GET /api/metrics/dashboard
- Auth: JWT Bearer (cualquier usuario autenticado; `SecurityConfig` no restringe por rol).
- Respuesta 200:
  ```json
  {
    "actualRevenue": 0,
    "projectedRevenue": 0,
    "pendingReceivables": 0,
    "occupancyPercentage": 0
  }
  ```
- Semántica (verificada en `AccountingMetricsService`, 10/12/2026):
  - `actualRevenue`: suma histórica de todos los pagos registrados (no es "ingresos del día").
  - `projectedRevenue`: suma de `totalPrice` de reservas `CONFIRMADA` + `EN_CURSO`.
  - `pendingReceivables`: `(totalAmount - totalPaid)` de folios `ABIERTO`.
  - `occupancyPercentage`: habitaciones `OCUPADA / total × 100` (2 decimales).
- Nota: `BigDecimal` se serializa como número JSON (no string).
- No existen ADR, RevPAR ni un KPI de "ingresos del día".
