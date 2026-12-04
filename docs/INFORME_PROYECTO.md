# 📊 Informe de Estado del Proyecto — Hotel PMS Frontend (Obsidian Hospitality OS)

> Documento ejecutivo vivo. Se actualiza al cerrar cada fase.
> Fecha de referencia: 2026-12-03.
> Fuentes: `package.json`, `vite.config.ts`, `docs/*`, código fuente React.

---

## 1. Resumen Ejecutivo

Frontend independiente del PMS + CRM para hotel boutique de 50 habitaciones (restaurante, bar, auditorio) con cumplimiento de normativa colombiana (DIAN, TRA, ESCNNA, Ley 1581/2012) y diseño "Obsidian Hospitality OS".

Estado actual: **Fase 0 (Gobernanza y Base Técnica) en curso** — documentación base creada (AGENTS.md + 5 docs), proxy `/api -> http://localhost:9090` **validado** y tokens Obsidian/T3 en `src/index.css` completados (2026-12-03). El código fuente (`src/`) mantiene plantilla Vite base con tokens Obsidian aplicados. El backend (`hotel-pms`) está completo (Fases 0–12, 81 tests verdes, migraciones V1–V23) y se consume vía `http://localhost:9090`.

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

| Carpeta | Estado |
|---|---|
| `src/app/` | ⏳ Pendiente (router, providers, layout) |
| `src/components/` | ⏳ Pendiente (UI reutilizable) |
| `src/features/` | ⏳ Pendiente (módulos por dominio) |
| `src/hooks/` | ⏳ Pendiente |
| `src/lib/` | ⏳ Pendiente (api client, query client, formatters) |
| `src/types/` | ⏳ Pendiente (DTOs espejo del backend) |

### Integración

- Proxy de Vite `/api -> http://localhost:9090` ✅ configurado y validado (2026-12-03; 403 Spring Security confirma paso por proxy).
- Cliente HTTP centralizado con parseo de `ErrorResponse` (por implementar, Fase 0 Tarea 5).

---

## 4. Módulos y estado

| Módulo | Fase | Estado |
|---|---|---|
| Gobernanza y Base Técnica | 0 | 🔄 En curso (docs, proxy validado, tokens T3) |
| Auth, Layout Obsidian y Dashboard Bento | 1 | ⏳ Pendiente |
| Habitaciones, Huéspedes/TRA y Reservas | 2 | ⏳ Pendiente |
| Folios, Cargos/Split, Pagos y Facturación | 3 | ⏳ Pendiente |
| Caja y Restaurante/Bar | 4 | ⏳ Pendiente |
| Auditorios y CRM Core/Marketing | 5 | ⏳ Pendiente |
| Night Audit, Reportes y Usuarios | 6 | ⏳ Pendiente |
| Integración E2E y cierre | 7 | ⏳ Pendiente |

---

## 5. Endpoints integrados

Aún no se ha integrado ningún endpoint. El backend expone (referencia para fases posteriores):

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

- `npm run build`: ✅ Pasa (plantilla Vite por defecto, sin cambios en `src/`).
- `npm run lint`: ✅ Pasa (plantilla Vite por defecto).
- Tests: ⏳ No hay tests aún (se agregarán por fase).
- Proxy `/api`: ✅ Configurado y validado (2026-12-03; `GET /api/rooms` vía `:5173` → 403 Spring Security).

---

## 7. Hitos por fase

| Hito | Fecha | Estado |
|---|---|---|
| Creación de estructura documental base | 26/11/2026 | ✅ Completado |
| Fase 0: Gobernanza y Base Técnica | — | 🔄 En curso |
| Fase 1: Auth, Layout Obsidian y Dashboard Bento | — | ⏳ Pendiente |
| Fase 2: Habitaciones, Huéspedes/TRA y Reservas | — | ⏳ Pendiente |
| Fase 3: Folios, Cargos/Split, Pagos y Facturación | — | ⏳ Pendiente |
| Fase 4: Caja y Restaurante/Bar | — | ⏳ Pendiente |
| Fase 5: Auditorios y CRM Core/Marketing | — | ⏳ Pendiente |
| Fase 6: Night Audit, Reportes y Usuarios | — | ⏳ Pendiente |
| Fase 7: Integración E2E y cierre | — | ⏳ Pendiente |

---

## 8. Observaciones y riesgos

- El backend no tiene CORS: el consumo debe hacerse siempre vía proxy de Vite en desarrollo.
- `src/index.css` fue modificado en T3 (tokens Obsidian) con aprobación explícita; `package.json` y `vite.config.ts` sin cambios no aprobados. Cualquier cambio adicional requiere aprobación (Regla de Oro).
- El frontend asume que el backend está corriendo en `http://localhost:9090`; si no, las llamadas fallarán.
- Los cálculos de dinero/impuestos son autoridad del backend; el frontend solo muestra.
- Los flujos DIAN/email/campañas CRM son simulación y deben llevar badge `[SIMULADO]`.

---

## 9. Próximos pasos

1. ✅ Configurar y validar proxy de Vite `/api -> http://localhost:9090` (Fase 0 Tarea 2, completado 2026-12-03).
2. ✅ Definir tokens de diseño Obsidian en `src/index.css` (Fase 0 Tarea 3, completado 2026-12-03).
3. Instalar fuentes Plus Jakarta Sans y JetBrains Mono y configurar uso de `.tabular-nums` (Fase 0 Tarea 4).
4. Crear cliente HTTP centralizado con parseo de `ErrorResponse` (Fase 0 Tarea 5).
5. Configurar TanStack Query y React Router (Fase 0 Tarea 6).

---

*Informe generado a partir del estado real del repositorio. Se actualiza al cerrar cada fase.*
