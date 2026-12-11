# 📊 Informe de Estado del Proyecto — Hotel PMS Frontend (Obsidian Hospitality OS)

> Documento ejecutivo vivo. Se actualiza al cerrar cada fase.
> Fecha de referencia: 2026-12-10.
> Fuentes: `package.json`, `vite.config.ts`, `docs/*`, código fuente React.

---

## 1. Resumen Ejecutivo

Frontend independiente del PMS + CRM para hotel boutique de 50 habitaciones (restaurante, bar, auditorio) con cumplimiento de normativa colombiana (DIAN, TRA, ESCNNA, Ley 1581/2012) y diseño "Obsidian Hospitality OS".

Estado actual: **Fase 0 (Gobernanza y Base Técnica) COMPLETADA (2026-12-09)** — documentación base, proxy `/api -> http://localhost:9090` **validado**, tokens Obsidian (T3), fuentes y `strict` (T4), cliente HTTP con `ApiError` (T5), Router + TanStack Query (T6), Prettier/ESLint alineados (T7) y 4 bocetos documentales (T9). El backend (`hotel-pms`) está completo (Fases 0–12, 81 tests verdes, migraciones V1–V23) y se consume vía `http://localhost:9090`. **Fase 1, Tarea 1 (Login) COMPLETADA (10/12/2026):** formulario, validación cliente, `POST /api/auth/login`, JWT en `sessionStorage` y rutas `/login` + `/dashboard`.

---

## 2. Stack Tecnológico

### Frontend

- **Framework**: React 19 (con TypeScript estricto).
- **Build**: Vite 8 (`tsc -b && vite build`).
- **Routing**: React Router v7.
- **State de servidor**: TanStack Query v5.
- **Estilos**: Tailwind CSS v4 (`@tailwindcss/vite`).
- **Iconos**: `lucide-react`.
- **Utilidades**: `clsx`, `tailwind-merge`.

### Backend (consumido)

- **Lenguaje**: Java 21 (LTS).
- **Framework**: Spring Boot (puerto `9090`).
- **API**: REST, base path `/api`.
- **Errores**: `ErrorResponse` centralizado (`{ timestamp, status, error, message, path }`).
- **Seguridad**: JWT + 7 roles.

### Infraestructura

- Git, OpenCode, VS Code, Windows 11.

---

## 3. Arquitectura (planificada)

Patrón: **feature-based**. La lógica de negocio vive en el backend; el frontend valida, presenta y orquesta.

### Carpetas `src/` (planificadas)

| Carpeta           | Estado                                                            |
| ----------------- | ----------------------------------------------------------------- |
| `src/app/`        | ✅ Implementado base (providers, router); layout pendiente Fase 1 |
| `src/components/` | 🟡 En curso (Button, Input — 10/12/2026)                          |
| `src/features/`   | 🟡 En curso (`auth/` — Login, 10/12/2026)                         |
| `src/hooks/`      | ⏳ Pendiente                                                      |
| `src/lib/`        | ✅ Implementado base (httpClient, ApiError, queryClient)          |
| `src/types/`      | ✅ Implementado base (DTOs base)                                  |

### Integración

- Proxy de Vite `/api -> http://localhost:9090` ✅ configurado y validado (2026-12-03; 403 Spring Security confirma paso por proxy).
- Cliente HTTP centralizado con parseo de `ErrorResponse` ✅ implementado (T5: `src/lib/api/httpClient.ts`, `src/lib/api/ApiError.ts`).

---

## 4. Módulos y estado

| Módulo                                    | Fase | Estado                     |
| ----------------------------------------- | ---- | -------------------------- |
| Gobernanza y Base Técnica                 | 0    | ✅ Completada (09/12/2026) |
| Auth, Layout Obsidian y Dashboard Bento   | 1    | 🟡 En curso (T1 Login ✅ 10/12/2026) |
| Habitaciones, Huéspedes/TRA y Reservas    | 2    | ⏳ Pendiente               |
| Folios, Cargos/Split, Pagos y Facturación | 3    | ⏳ Pendiente               |
| Caja y Restaurante/Bar                    | 4    | ⏳ Pendiente               |
| Auditorios y CRM Core/Marketing           | 5    | ⏳ Pendiente               |
| Night Audit, Reportes y Usuarios          | 6    | ⏳ Pendiente               |
| Integración E2E y cierre                  | 7    | ⏳ Pendiente               |

---

## 5. Endpoints integrados

Integrado y verificado: **`POST /api/auth/login`** (10/12/2026; 200 `{token}`, 400 validación, 401 credenciales). El backend expone además (referencia para fases posteriores):

- Auth: `/api/auth`
- Habitaciones: `/api/rooms`
- Huéspedes: `/api/guests`
- Reservas: `/api/reservations`
- Folios: `/api/folios`
- Cargos: `/api/charges`
- Pagos: `/api/payments`
- Caja: `/api/cashier`
- Métricas: `/api/metrics`
- Facturas: `/api/invoices`
- Auditoría: `/api/audit-log`
- Usuarios: `/api/users`
- Auditorios: `/api/auditoriums`, `/api/auditorium-reservations`
- Restaurante: `/api/restaurant-products`, `/api/restaurant-tables`, `/api/restaurant-orders`
- CRM: `/api/corporate-accounts`, `/api/guest-profiles`, `/api/loyalty`, `/api/campaigns`, `/api/crm-reports` (CrmReportController en `/api` reports)
- Night Audit: `/api/night-audit`
- Reportes: `/api/reports`

---

## 6. Estado de builds y pruebas

- `npm run build`: ✅ Pasa (`tsc -b && vite build`, T4–T9).
- `npm run lint`: ✅ Pasa (0 errores; Prettier integrado vía `eslint-config-prettier`).
- `npx tsc -p tsconfig.app.json --noEmit`: ✅ Pasa con `strict: true`.
- Tests: ⏳ No hay tests aún (se agregarán por fase).
- `npm run format:check`: ⚠️ 12 archivos de plantilla/docs pendientes de reformateo controlado (no se ejecutó `npm run format`).
- Proxy `/api`: ✅ Configurado y validado (2026-12-03; `GET /api/rooms` vía `:5173` → 403 Spring Security).

---

## 7. Hitos por fase

| Hito                                              | Fecha      | Estado        |
| ------------------------------------------------- | ---------- | ------------- |
| Creación de estructura documental base            | 26/11/2026 | ✅ Completado |
| Fase 0: Gobernanza y Base Técnica                 | 09/12/2026 | ✅ Completado |
| Fase 1: Auth, Layout Obsidian y Dashboard Bento   | —          | ⏳ Pendiente  |
| Fase 2: Habitaciones, Huéspedes/TRA y Reservas    | —          | ⏳ Pendiente  |
| Fase 3: Folios, Cargos/Split, Pagos y Facturación | —          | ⏳ Pendiente  |
| Fase 4: Caja y Restaurante/Bar                    | —          | ⏳ Pendiente  |
| Fase 5: Auditorios y CRM Core/Marketing           | —          | ⏳ Pendiente  |
| Fase 6: Night Audit, Reportes y Usuarios          | —          | ⏳ Pendiente  |
| Fase 7: Integración E2E y cierre                  | —          | ⏳ Pendiente  |

---

## 8. Observaciones y riesgos

- El backend no tiene CORS: el consumo debe hacerse siempre vía proxy de Vite en desarrollo.
- Los cambios de Fase 0 (T3–T9) se aplicaron con aprobación explícita; cualquier cambio adicional requiere aprobación (Regla de Oro).
- El frontend asume que el backend está corriendo en `http://localhost:9090`; si no, las llamadas fallarán.
- Los cálculos de dinero/impuestos son autoridad del backend; el frontend solo muestra.
- Los flujos DIAN/email/campañas CRM son simulación y deben llevar badge `[SIMULADO]`.
- **JWT sin roles** (claims `sub/iat/exp`): las guardas por rol requieren endpoint `/me` o un claim adicional.
- **Sin `refresh`/`logout`**: el token dura 24 h; el logout consiste en borrar el token de `sessionStorage`.

---

## 9. Próximos pasos

1. ✅ Fase 0 completada (T1–T9): documentación, proxy, tokens, fuentes, cliente HTTP, Router/Query, Prettier y 4 bocetos (09/12/2026).
2. ✅ Fase 1, Tarea 1: estructura `src/features/` + `src/components/` y página de Login (completada 10/12/2026).
3. **Fase 1, Tarea 2:** manejo de sesión (contexto de auth) y guardas por rol.
4. Fase 1, Tarea 3: layout Obsidian (`AppShell`, `Sidebar`, `Topbar`).
5. Fase 1, Tarea 4: Dashboard Bento con KPIs reales de `/api/metrics`.

---

_Informe generado a partir del estado real del repositorio. Se actualiza al cerrar cada fase._

### Estado al 10/12/2026

**Fase 0:** Completada ✅

**Fase 1 — Avance:**
- T1 Login: ✅ Funcional (admin/admin123 contra :9090)
- T2-técnica (JWT interceptor en httpClient): ✅ Validación técnica OK
- T6-parcial (401/403 global en queryClient): ✅ Validación técnica OK
- T3 AppShell base: ✅ Componentes creados | Integración al router ⏳ pendiente
- T2 completa (auth context + guards): ⏳ pendiente
- T4 Dashboard Bento: ⏳ pendiente
- T5 Componentes UI: ⏳ pendiente

**Validaciones realizadas:**
- npx tsc -b ✅
- npx vite build ✅
- npm run lint ✅
- Login en navegador: ✅ funcional
- Tema Obsidian: ✅ aplicado correctamente

**Brechas pendientes:**
- T3 no integrada al router (validación visual pendiente)
- T2/T6 sin validación funcional en flujo real (pendiente ruta protegida con datos)
