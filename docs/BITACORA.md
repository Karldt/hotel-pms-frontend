# 📖 BITÁCORA — Proyecto Hotel PMS Frontend (Obsidian Hospitality OS)

> **Propósito:** Este documento registra el estado exacto del proyecto frontend en cada sesión de trabajo. Al iniciar una nueva sesión, el usuario pega este archivo a la IA para que se ubique de inmediato y continúe sin perder contexto.

---

## 🗓️ Última actualización

### Sesión 27/11/2026

- **Fecha:** 27 de noviembre de 2026
- **Sesión:** Complemento documental — diseño visual frontend, protocolo de 8 fases y verificación de build
- **Duración:** Sesión de gobernanza documental (sin cambios en `src/`)

### Sesión 03/12/2026

- **Fecha:** 03 de diciembre de 2026
- **Sesión:** Validación Fase 0 Tarea 2 — proxy Vite `/api -> http://localhost:9090`
- **Duración:** Sesión de validación técnica + actualización documental (sin cambios en `src/`)

### Sesión 03/12/2026 (Tarea 3)

- **Fecha:** 03 de diciembre de 2026
- **Sesión:** Fase 0 Tarea 3 — tokens de diseño Obsidian en `src/index.css`
- **Duración:** Implementación quirúrgica + verificación build/lint
- **Hitos:**
  - Tarea 3 (tokens Obsidian) implementada en `src/index.css`: 14 tokens de color en `@theme` Tailwind v4 (namespace `--color-*`) + alias planos en `:root` + clase `.tabular-nums` (`font-variant-numeric: tabular-nums`).
  - Verificaciones: `npx tsc -b` ✅, `npx vite build` ✅ (20 módulos, 10.26 kB CSS), `npm run lint` ✅.
  - Próxima acción: Tarea 4 (fuentes Plus Jakarta Sans + JetBrains Mono).

### Sesión 09/12/2026 — Cierre de Fase 0

- **Fecha:** 09 de diciembre de 2026
- **Sesión:** Cierre de Fase 0 — T4 (fuentes), T5 (cliente HTTP), T6 (Router + TanStack Query), T7 (Prettier), T9 (4 bocetos), T8 (cierre documental + commit).
- **Hitos:**
  - T4: fuentes Plus Jakarta Sans + JetBrains Mono vía Google Fonts (CDN) en `index.html`; tokens `--font-sans`/`--font-mono` y `--default-font-family` en `src/index.css`; `strict: true` en `tsconfig.app.json` y `tsconfig.node.json`.
  - T5: cliente HTTP centralizado (`src/lib/api/httpClient.ts`) con `ApiError` (`src/lib/api/ApiError.ts`) y parseo tolerante de `ErrorResponse`.
  - T6: `QueryClient` singleton con retry selectivo (`src/lib/queryClient.ts`); providers y router (`src/app/providers.tsx`, `src/app/router.tsx`) con `/` y `*`; `src/main.tsx` reemplaza la demo por `Providers`.
  - T7: Prettier 3.10.2 + eslint-config-prettier 10.2.0; `.prettierrc.json` (Variante B, `semi: false`), `.prettierignore`; integración al final de `eslint.config.js`; scripts `format`/`format:check`.
  - T9: 4 bocetos documentales (Login, Dashboard, Folio, Campaña CRM) en `docs/DISENO_VISUAL_FRONTEND.md` §Bocetos.
- **Decisiones clave:** Variante B (`semi: false`) alineada al código real; retry selectivo en `QueryClient` (no reintenta 4xx); JSX inline en `router.tsx` para cumplir `react-refresh/only-export-components`; `endOfLine: "lf"` (CRLF queda para `.gitattributes` futuro).
- **Verificaciones finales:** `npm run build` ✅, `npm run lint` ✅, `npx tsc -p tsconfig.app.json --noEmit` ✅; `npm run format:check` documenta 12 archivos pendientes de reformateo controlado (no se ejecutó `npm run format`).
- **Punto de retoma:** Fase 1, Tarea 1 (estructura `src/features/` + `src/components/` y Login).

---

## 👤 Usuario

- **Nombre:** Carlos Javier
- **Nivel:** Principiante en programación
- **Rol:** Estudiante / Desarrollador junior
- **Rol de la IA:** Maestra experta que guía paso a paso con explicaciones sencillas (nivel niño de 12 años)

---

## 🎯 Contexto del Proyecto

**Qué es:** Frontend web del PMS + CRM para un hotel boutique de 50 habitaciones, con restaurante, bar y auditorio para eventos, bajo el diseño "Obsidian Hospitality OS".

**Stack confirmado:**

- Frontend: React 19 + TypeScript + Vite 8 + Tailwind CSS v4 + TanStack Query v5 + React Router v7.
- Backend (externo, ya completado): Java 21 + Spring Boot en `http://localhost:9090` (Fases 0–12, 81 tests verdes, migraciones V1–V23).
- Build: `npm run build` (`tsc -b && vite build`), `npm run lint`.
- OS: Windows 11.
- IDE: VSCode con OpenCode configurado.

**Repositorio:** independiente (`hotel-pms-frontend`), separado del backend (`hotel-pms`).

---

## ⚠️ REGLA DE ORO (innegociable)

Toda intervención debe ser **QUIRÚRGICA Y MÍNIMA**. Lo que funciona NO se toca.

1. LEE el archivo completo antes de editar.
2. ANÁLISIS DE IMPACTO obligatorio antes de ejecutar.
3. PLANIFICA y ESPERA aprobación explícita.
4. DIFF MÍNIMO. Prohibido reformatear o "mejorar" sin pedido.
5. UNA TAREA = UN OBJETIVO. Reporta problemas, no los arregles sin permiso.
6. **NUNCA hacer `git commit` sin aprobación explícita previa tras verificar pruebas y compilación.**

---

## 📊 Estado de Fases

| Fase  | Descripción                               | Estado                     |
| ----- | ----------------------------------------- | -------------------------- |
| **0** | Gobernanza y Base Técnica                 | ✅ COMPLETADA (09/12/2026) |
| **1** | Auth, Layout Obsidian y Dashboard Bento   | ⬜ PENDIENTE               |
| **2** | Habitaciones, Huéspedes/TRA y Reservas    | ⬜ PENDIENTE               |
| **3** | Folios, Cargos/Split, Pagos y Facturación | ⬜ PENDIENTE               |
| **4** | Caja y Restaurante/Bar                    | ⬜ PENDIENTE               |
| **5** | Auditorios y CRM Core/Marketing           | ⬜ PENDIENTE               |
| **6** | Night Audit, Reportes y Usuarios          | ⬜ PENDIENTE               |
| **7** | Integración E2E contra :9090 y cierre     | ⬜ PENDIENTE               |

### Hito 27/11/2026 — Complemento documental (sin código)

- Creado `docs/DISENO_VISUAL_FRONTEND.md` (7 secciones: principios Obsidian referenciando `PROJECT.md`, tokens/utilidades con `.tabular-nums` y breakpoints, componentes base/estados con `[SIMULADO]`, responsividad mobile/tablet/desktop/Bento Grid, reglas visuales CRM, accesibilidad/performance, checklist de no alterar Backend ni contratos REST).
- Complementado `AGENTS.md` conservando las Reglas de Oro iniciales: protocolo de 8 fases (compuertas EVALUAR y AUTORIZAR), reglas de responsividad/CRM/no-alterar-contratos y enlace en Documentos de Referencia.
- Enlazado `docs/DISENO_VISUAL_FRONTEND.md` en `docs/PROJECT.md` (sin duplicar paleta) y añadida Tarea 9 en `docs/TASKS.md` (guía visual/responsividad + prototipo visual de 4 pantallas) con referencias en Fases 5 y 7.
- Verificación: `npm run lint` OK; `npx tsc -b` OK; `npx vite build` OK (20 módulos, `dist/` generado). Nota técnica: bajo PowerShell el script `npm run build` falla por el operador `&&`, por lo que se valida ejecutando `npx tsc -b` y `npx vite build` por separado.
- Repositorio: rama `master`, sin remoto configurado; archivos iniciales de plantilla Vite sin seguimiento intactos; no se modificó `src/`, `package.json` ni `vite.config.ts`.

### Hito 03/12/2026 — Validación proxy (Fase 0, Tarea 2)

- Tarea 2 (proxy) implementada en `vite.config.ts` y **VALIDADA** con prueba real: `GET http://localhost:5173/api/rooms` atravesó el proxy y llegó al backend `:9090`, que respondió **403 Forbidden** (Spring Security sin token). Cabeceras Spring Security (`x-content-type-options`, `cache-control no-store`, `x-frame-options: DENY`, etc.) confirman que la respuesta vino del backend, no de Vite.
- Dev server Vite `:5173` OK; proxy apunta a `:9090` con `changeOrigin: true`, sin `rewrite` (backend expone `/api`).
- Observación menor: el 403 de seguridad no serializa body `ErrorResponse` (rechazo en filtro previo al `@ControllerAdvice`). No es blocker; se confirmará formato `ErrorResponse` en Fase 1 con endpoint autenticado.
- Próxima acción: Tarea 3 (tokens Obsidian `@theme` en `src/index.css` + fuentes + `.tabular-nums`).

### Detalle Fase 0:

- [x] Tarea 1: Crear documentación base (AGENTS.md, PROJECT.md, BUSINESS_RULES.md, TASKS.md, BITACORA.md, INFORME_PROYECTO.md).
- [x] Tarea 2: Configurar proxy de Vite `/api -> http://localhost:9090` (validado 2026-12-03).
- [x] Tarea 3: Definir tokens de diseño Obsidian en `src/index.css` (completado 2026-12-03: 14 tokens `--color-*`, alias `:root`, `.tabular-nums`).
- [x] Tarea 4: Fuentes Plus Jakarta Sans + JetBrains Mono (CDN) y `.tabular-nums` (09/12/2026).
- [x] Tarea 5: Cliente HTTP centralizado con parseo de `ErrorResponse` (`src/lib/api/`) (09/12/2026).
- [x] Tarea 6: TanStack Query + React Router (`src/app/`, `src/lib/queryClient.ts`) (09/12/2026).
- [x] Tarea 7: ESLint/Prettier (`semi: false`, `format`/`format:check`) (09/12/2026).
- [x] Tarea 8: Commit atómico de cierre de Fase 0 (09/12/2026).
- [x] Tarea 9: Guía visual + 4 bocetos (Login, Dashboard, Folio, Campaña CRM) en `docs/DISENO_VISUAL_FRONTEND.md` (09/12/2026).

---

## 🏗️ Estructura actual del repositorio

**Rama actual:** `master` (remoto `origin` → https://github.com/Karldt/hotel-pms-frontend.git)
**Working tree:** commit de cierre de Fase 0 aplicado ✅

```
hotel-pms-frontend/
├── AGENTS.md
├── docs/
│   ├── PROJECT.md
│   ├── BUSINESS_RULES.md
│   ├── TASKS.md
│   ├── BITACORA.md
│   ├── INFORME_PROYECTO.md
│   └── DISENO_VISUAL_FRONTEND.md
├── src/
│   ├── App.css
│   ├── App.tsx
│   ├── index.css
│   ├── main.tsx
│   └── assets/
├── public/
├── package.json
├── vite.config.ts
├── tsconfig*.json
├── eslint.config.js
├── index.html
└── node_modules/
```

---

## 🧠 Decisiones técnicas clave tomadas

| Decisión                                                                 | Razón                                                                                     |
| ------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------- |
| **Repositorio frontend independiente**                                   | Desacoplar del backend; el backend ya está completo y estable (Fases 0–12).               |
| **Proxy de Vite `/api -> :9090`**                                        | El backend no tiene CORS; el proxy evita problemas de origen cruzado en desarrollo.       |
| **Tailwind CSS v4**                                                      | Ya instalado (`@tailwindcss/vite`); tokens vía `@theme` en CSS.                           |
| **Dinero como `string`**                                                 | Evitar errores de precisión flotante de JavaScript; cálculos autoritativos en backend.    |
| **Fuentes Plus Jakarta Sans + JetBrains Mono**                           | Identidad visual "Obsidian Hospitality OS"; JetBrains Mono para montos (`.tabular-nums`). |
| **No modificar `src/`, `package.json`, `vite.config.ts` sin aprobación** | Regla de Oro: cambios quirúrgicos con análisis de impacto.                                |

---

## 🚀 Punto exacto donde quedamos

**La última acción completada:**

- Fase 0 cerrada (09/12/2026): T4–T9 completadas — fuentes, cliente HTTP, Router+QueryClient, Prettier y 4 bocetos documentales.
- Verificación técnica: `npm run build` ✅, `npm run lint` ✅, `npx tsc -p tsconfig.app.json --noEmit` ✅.
- Working tree: commit atómico de cierre de Fase 0 (`chore(proyecto): cerrar Fase 0 — base técnica del frontend`).

**La siguiente acción a ejecutar (Fase 1, Tarea 1):**

1. Crear estructura `src/features/` + `src/components/` y la página de Login (Fase 1).
2. Requiere análisis de impacto y aprobación explícita antes de modificar archivos.

**⚠️ Nota:** `src/`, `package.json` y `vite.config.ts` no se modifican sin aprobación explícita. Los documentos de `/docs` se actualizan al cerrar cada fase.

---

## 📌 Convenciones establecidas

### Commits:

- Formato: `tipo(alcance): descripción` en español.
- Tipos usados: `docs`, `feat`, `fix`, `chore`, `refactor`, `test`.
- Alcances usados: `proyecto`, `auth`, `rooms`, `guests`, `reservations`, `folios`, `payments`, `cashier`, `invoices`, `restaurant`, `auditoriums`, `crm`, `nightaudit`, `reports`, `users`.

### Archivos:

- Documentación y commits en **español**.
- Identificadores de código (variables, componentes, tipos) en **inglés**.
- Paquetes/módulos frontend: `src/features/<dominio>/`.

### Reglas de negocio:

- Dinero: `string` (o centavos) en frontend; `BigDecimal`/`DECIMAL(12,2)` en backend.
- Fechas: ISO `YYYY-MM-DD` en transporte; presentación local (`America/Bogota`).
- DTOs tipados espejo del backend; entidades nunca se exponen.
- Errores con `ErrorResponse` centralizado.
- Todo flujo DIAN/email/campañas CRM marcado con badge `[SIMULADO]`.

---

## 🎓 Cómo retomar la próxima sesión

**Paso 1:** Abrir VSCode en la carpeta `hotel-pms-frontend`.

**Paso 2:** Pegar este mensaje a la IA:

> "Hola, retomamos el proyecto hotel-pms-frontend. Aquí está la bitácora: [pegar contenido de docs/BITACORA.md]. Continuamos con la Fase 0, Tarea 2: configurar el proxy de Vite."

**Paso 3:** La IA leerá la bitácora, se ubicará, y propondrá el cambio en `vite.config.ts` esperando aprobación.

---

## 📝 Notas para la próxima sesión

- Verificar que el backend esté corriendo en `http://localhost:9090` (proyecto `hotel-pms`).
- No modificar `src/`, `package.json` ni `vite.config.ts` sin aprobación explícita.
- Actualizar `docs/TASKS.md` y `docs/INFORME_PROYECTO.md` al cerrar cada fase.
- Al finalizar Fase 0, hacer commit atómico `chore(proyecto): base técnica del frontend` tras aprobación.

---

## 🏁 Resumen de logros de esta sesión

✅ Repositorio frontend independiente con documentación completa (AGENTS.md + 5 docs en `docs/`).
✅ Regla de Oro y convenciones innegociables definidas para el frontend.
✅ Roadmap del frontend en 7 fases con criterios de aceptación.
✅ Contrato de reglas de negocio del backend reflejado para la UI.
✅ Bitácora e informe ejecutivo inicial creados.
✅ Sin modificaciones en `src/`, `package.json` ni `vite.config.ts`.

---

### Sesión 10/12/2026 — Fase 0.1 (limpieza) + Parches backend (A y B) + Fase 1 Tarea 1 (Login)

- **Fecha:** 10 de diciembre de 2026
- **Sesión:** Fase 0.1 (limpieza) + Parches backend (A y B) + Fase 1 Tarea 1 (Login)
- **Logros:**
  - Eliminados 5 archivos huérfanos (`App.tsx`, `App.css`, `react.svg`, `vite.svg`, `hero.png`).
  - Backend **Parche A**: `BadCredentialsException` mapeada a **401** (antes 500).
  - Backend **Parche B**: `@Valid` + `@NotBlank` en `LoginRequest` para **400**.
  - Frontend: Login completo con 7 archivos nuevos.
  - Contrato de autenticación verificado en vivo (5/5 pruebas HTTP).
- **Archivos creados en frontend:**
  - `src/features/auth/types.ts`
  - `src/features/auth/api.ts`
  - `src/lib/auth/tokenStorage.ts`
  - `src/components/Button.tsx`
  - `src/components/Input.tsx`
  - `src/features/auth/LoginForm.tsx`
  - `src/features/auth/LoginPage.tsx`
- **Archivos modificados:**
  - `src/app/router.tsx` (rutas `/login` y `/dashboard`).
  - `src/components/Button.tsx` (corrección token `obsidian-600` → `800`).
- **Verificaciones:** `tsc -b`, `vite build` y `lint` en verde.
- **Próximo punto de retoma:** Fase 1, Tarea 2 (manejo de sesión y guardas por rol).
- **Notas técnicas:**
  - `npm run build` falla en PowerShell por `&&` (usar `tsc -b` + `vite build` por separado).
  - JWT sin roles (el backend no los incluye; requiere endpoint `/me` o claim).
  - Sin endpoints `refresh`/`logout` (token 24 h, logout = borrar `sessionStorage`).

---

_Documento generado por la IA maestra experta para Carlos Javier. Actualizar al final de cada sesión de trabajo._

### Sesión 10/12/2026 — Intervención T2-técnica (JWT automático)

- **Fecha:** 10/12/2026
- **Intervención:** T2-técnica (JWT automático en cliente HTTP)
- **Archivo:** `src/lib/api/httpClient.ts`
- **Cambio:** interceptor que inyecta automáticamente el JWT desde `sessionStorage` (`tokenStorage`) en cada request cuando no se pasa token explícito.
- **Verificación:** `npx tsc -b` ✅, `npm run lint` ✅
- **Nota:** no confundir con T2 de `TASKS.md` (manejo de sesión: contexto de auth + guards por rol).

### Sesión 10/12/2026 — Intervención T6-parcial (manejo global 401/403)

- **Fecha:** 10/12/2026
- **Intervención:** T6-parcial (manejo global 401/403 en QueryClient)
- **Archivo:** `src/lib/queryClient.ts`
- **Cambio:** handler global para errores de API: `401` → limpia token y redirige a `/login`; `403` → `console.warn('No tiene permisos para esta acción')`.
- **Verificación:** `npx tsc -b` ✅, `npm run lint` ✅
- **Nota:** UX de mensaje 403 (toast/alerta visible) pendiente en T5/T6 completo.

### Sesión 10/12/2026 — Intervención T3 (AppShell base)

- **Fecha:** 10/12/2026
- **Intervención:** T3 - Creación de componentes de layout base
- **Archivos creados:**
  - src/app/layout/AppShell.tsx
  - src/app/layout/Sidebar.tsx
  - src/app/layout/Topbar.tsx
- **Cambio:** Layout base con sidebar fijo (240px) y topbar (64px) usando tokens Obsidian
- **Tokens usados:** --color-obsidian-950, --color-obsidian-900, --color-text-primary, --color-border
- **Verificación técnica:** npx tsc -b ✅, npm run lint ✅, npx vite build ✅
- **Validación visual:** PENDIENTE (componentes no integrados al router aún)
- **Nota:** T3 en TASKS.md incluye "navegación por rol" que requiere integración con router.tsx y guards. Esa parte queda pendiente para siguiente intervención.

### Sesión 10/12/2026 — Validación visual completa de T2 y T3

- **Fecha:** 10/12/2026 (noche)
- **Validación visual en navegador (http://localhost:5173):**
  - /login: tema Obsidian aplicado correctamente ✅
  - Login admin/admin123: redirige a /dashboard ✅
  - /dashboard: AppShell visible (Sidebar "Menú (Placeholder)" + Topbar "Hotel PMS") ✅
  - RequireAuth: protege rutas (sin token → redirige a /login) ✅
  - AuthContext: sincroniza sesión tras login ✅
  - Manejo 401/403: ajustado al contrato real del backend ✅
- **Commits realizados:** C1 (3d77183), C2 (53a5496), C3 (8737e1b), docs (2a54ae9)
- **Push a GitHub:** ✅ completado
- **Decisión:** T2 y T3 marcadas como completadas. Siguiente tarea: consultar TASKS.md.

### Sesión 10/12/2026 — T4 Dashboard Bento completada

- **Fecha:** 10/12/2026 (noche)
- **Intervención:** T4 - Dashboard Bento con KPIs reales
- **Archivos creados:** src/features/dashboard/{types.ts, api.ts, useDashboardMetrics.ts, KpiCard.tsx, DashboardPage.tsx}
- **Archivos modificados:** src/app/router.tsx (lazy), docs/BACKEND_CONTRACT.md
- **Endpoint usado:** GET /api/metrics/dashboard (único disponible)
- **Validación visual:** ✅ Dashboard renderiza 4 KPIs + 4 accesos rápidos + nota ADR/RevPAR
- **Deuda técnica registrada:**
  - ADR y RevPAR pendientes de endpoint backend
  - "Ingresos del día" no existe; se muestra "Ingresos acumulados" (histórico)
  - Filtrado de KPIs financieros por rol pendiente (JWT sin rol)
  - BigDecimal serializado como number (no string) — se formatea solo, nunca se opera

### Sesión 10/12/2026 — T5 Componentes UI base completada

- **Fecha:** 10/12/2026 (noche)
- **Intervención:** T5 - Componentes UI base (6 nuevos + hook)
- **Archivos creados (7):**
  - src/components/{Spinner.tsx, Badge.tsx, Select.tsx, Modal.tsx, Table.tsx, Toast.tsx}
  - src/hooks/useToast.ts
- **Button/Input:** NO se tocaron (Login y Dashboard sin regresión) ✅
- **Validación visual completa en navegador (ruta temporal /ui-test, ya eliminada):**
  - Spinner: sm/md/lg + color heredado (currentColor) ✅
  - Badge: 6 variantes (success/warning/danger/info/neutral/[SIMULADO]) ✅
  - Select: normal + estado error + placeholder ✅
  - Modal: Tab/Shift+Tab (focus trap), Escape, clic en backdrop, scroll lock, fullscreen móvil ✅
  - Table: 4 estados (datos, loading, error, empty) + scroll horizontal + tabular-nums ✅
  - Toast: 4 variantes (success/error/info/warning) + autocierre 5 s + cierre manual ✅
- **Verificación técnica:** npx tsc -b ✅, npm run lint ✅, npx vite build ✅
- **Commits realizados:** código T5 (c6927e0), docs (pendiente)
- **Deuda técnica registrada:**
  - Cableado global de Toast (provider + errores de API) → T6
  - Focus trap del Modal es manual (sin librería); revisar con elementos dinámicos
  - Select nativo: las `<option>` dependen del navegador (solo se estiliza el control)

### Sesión 10/12/2026 — T6 Manejo 401/403 completada

- **Fecha:** 10/12/2026 (noche)
- **Intervención:** T6 - Manejo de `401` (redirigir a login) y `403` (mensaje de permiso)
- **Archivos creados (2):**
  - src/lib/toastStore.ts (store módulo + useSyncExternalStore, dedupe 3 s, autocierre 5 s)
  - src/components/ToastHost.tsx (puente store → UI, montado en providers)
- **Archivos modificados (2):**
  - src/lib/queryClient.ts (rama 403 dispara `pushToast`; conserva `console.warn`; 401 intacto)
  - src/app/providers.tsx (`<ToastHost />` como hermano de `RouterProvider`)
- **Validación visual en navegador (ruta temporal /dev-403, ya eliminada):**
  - Toast de error aparece abajo-derecha con el mensaje ✅
  - Autocierre a los 5 s ✅
  - Reemplazo de mensaje (captura: "Acción restringida: requiere rol ADMIN.") ✅
  - Sin regresión en Login ni Dashboard ✅
- **401:** ya funcionaba desde T2-técnica/C3; T6 añade el **403 visible** (antes solo `console.warn`)
- **Verificación técnica:** npx tsc -b ✅, npm run lint ✅, npx vite build ✅ (sin chunk Dev403Page)
- **Commits realizados:** código T6 (a87973d), docs (pendiente)
- **Deuda técnica registrada:**
  - 404/500/red sin toast global (fuera de alcance de T6)
  - Focus trap del Modal es manual (sin librería)
  - Select nativo: las `<option>` dependen del navegador

### Sesión 10/12/2026 — T7 Tests de componentes críticos completada

- **Fecha:** 10/12/2026 (noche)
- **Intervención:** T7 - Tests de componentes críticos (Login, guard de token, AuthContext)
- **Dependencias instaladas:** vitest@5.1.2, @testing-library/react@16.3.3, @testing-library/jest-dom@8.0.0, @testing-library/user-event@14.6.15, jsdom@31.2.0
- **Archivos creados (5):**
  - vitest.config.ts (configuración aislada, no toca vite.config.ts)
  - src/test/setup.ts (matchers jest-dom + cleanup + sessionStorage.clear)
  - src/features/auth/LoginForm.test.tsx (5 tests: vacíos, éxito, 401, 400, red)
  - src/app/guards/RequireAuth.test.tsx (2 tests: sin token → /login, con token → contenido)
  - src/features/auth/AuthContext.test.tsx (2 tests: estado inicial, login actualiza)
- **Archivos modificados (2):** package.json (scripts test/test:watch + devDependencies), package-lock.json
- **Validación:** npm run test ✅ (9/9), tsc ✅, lint ✅, build ✅
- **Deuda técnica registrada:**
  - "Guardas de rol" no testeadas (bloqueadas por backend: JWT sin rol)
  - Logout no testeado (jsdom no implementa window.location.href)
  - Cobertura/CI no configuradas (fuera de alcance T7)
  - Vulnerabilidades npm audit (2 dev tooling, no runtime)

### Sesión 10/12/2026 — Cierre de Fase 1 (Auth, Layout Obsidian y Dashboard Bento)

- **Fecha:** 10/12/2026 (noche)
- **Intervención:** T8 - Cierre de Fase 1
- **Alcance cerrado (T1–T7):** Login, AuthContext + RequireAuth (token), AppShell/Sidebar/Topbar,
  Dashboard Bento con KPIs reales de /api/metrics, 6 componentes UI base, toast global 401/403,
  9 tests (LoginForm/RequireAuth/AuthContext).
- **Verificación global:** npm run test ✅ (9/9), npx tsc -b ✅, npm run lint ✅, npx vite build ✅.
- **Repositorio:** working tree limpio, master sincronizado con origin/master.
- **Criterios de aceptación Fase 1:**
  - Login contra :9090 ✅
  - Rutas protegidas por token ✅
  - Dashboard con KPIs reales ✅
  - build/lint en verde ✅
  - Sidebar por rol ❌ NO cumplido (JWT sin rol; menú placeholder) → brecha documentada
- **Estado:** Fase 1 cerrada como **MVP con brecha de roles documentada** (bloqueada por backend).
- **Deuda técnica acumulada (resumen):**
  - Roles: protección/navegación/filtrado por rol y guardas de rol (JWT sin rol) — backend.
  - Endpoints ausentes: /me, refresh, logout.
  - ADR/RevPAR pendientes; "Ingresos del día" no existe (se muestra acumulado).
  - BigDecimal serializado como number (formatear, no operar).
  - 404/500/red sin toast global; focus trap Modal manual; Select nativo.
  - Logout no testeado; cobertura/CI no configuradas.
  - npm audit: 2 vulns dev-tooling (no runtime); jsdom EBADENGINE en Node 22.16.
- **Próximo:** Fase 2 (Habitaciones, Huéspedes/TRA y Reservas).
