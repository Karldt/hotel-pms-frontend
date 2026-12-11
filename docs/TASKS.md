# 📋 Plan de Trabajo — Hotel PMS Frontend (Obsidian Hospitality OS)

> Última actualización: 10/12/2026
> Estado: Fase 0 (Gobernanza y Base Técnica) **COMPLETADA** (09/12/2026). Fase 1 **COMPLETADA** (10/12/2026) con brecha de roles documentada. Backend (hotel-pms) completado Fases 0–12 (81 tests verdes, migraciones V1–V23).
> Documento maestro: `docs/BUSINESS_RULES.md` (leer antes de codificar).

---

## ✅ FASE 0: Gobernanza y Base Técnica — COMPLETADA (09/12/2026)

- [x] Tarea 1: Crear documentación base (AGENTS.md, PROJECT.md, BUSINESS_RULES.md, TASKS.md, BITACORA.md, INFORME_PROYECTO.md).
- [x] Tarea 2: Configurar proxy de Vite `/api -> http://localhost:9090` (validado 2026-12-03: `GET /api/rooms` vía proxy → 403 Spring Security, confirma origen backend).
- [x] Tarea 3: Definir tokens de diseño Obsidian en `src/index.css` (Tailwind v4 `@theme`) (completado 2026-12-03: 14 tokens `--color-*`, alias `:root`, `.tabular-nums`).
- [x] Tarea 4: Instalar fuentes (Plus Jakarta Sans, JetBrains Mono) y configurar `.tabular-nums` (completado 09/12/2026: Google Fonts CDN + tokens `--font-sans`/`--font-mono`; `strict: true` en tsconfig).
- [x] Tarea 5: Crear cliente HTTP centralizado con parseo de `ErrorResponse` (completado 09/12/2026: `src/lib/api/httpClient.ts` + `ApiError.ts`).
- [x] Tarea 6: Configurar TanStack Query (`QueryClient`) y React Router (rutas base) (completado 09/12/2026: `src/lib/queryClient.ts`, `src/app/providers.tsx`, `src/app/router.tsx`).
- [x] Tarea 7: Configurar ESLint/Prettier alineado con convenciones del proyecto (completado 09/12/2026: Prettier 3.10.2 + eslint-config-prettier 10.2.0; scripts `format`/`format:check`).
- [x] Tarea 8: Commit atómico de cierre de Fase 0 (09/12/2026).
- [x] Tarea 9: Definir guía visual y responsividad (`docs/DISENO_VISUAL_FRONTEND.md`) y prototipo visual de 4 pantallas (Login, Dashboard, Folio, Campaña CRM) — solo documentación/diseño, sin código (completado 09/12/2026: 4 bocetos en §Bocetos).

**Fase 0 cerrada:** 09/12/2026 — base técnica y 4 bocetos documentales completos. Commit atómico `chore(proyecto): cerrar Fase 0 — base técnica del frontend`.
**Criterios de aceptación Fase 0:**

- `npm run build` pasa sin errores.
- `npm run lint` pasa sin errores.
- Proxy redirige `/api/*` a `:9090` y una llamada de prueba (ej. `GET /api/rooms`) responde.
- Tokens de color/tipografía disponibles como clases/utilidades.
- Prototipo visual de 4 pantallas (Login, Dashboard, Folio, Campaña CRM) documentado y guía de responsividad disponible (`docs/DISENO_VISUAL_FRONTEND.md`).

---

## ⏳ FASE 1: Auth, Layout Obsidian y Dashboard Bento

- [x] Tarea 1: Página de Login (formulario, validación, llamada `POST /api/auth/login`, almacenamiento de JWT). ✅ Completada 10/12/2026. Login funcional contra :9090 con admin/admin123.
- [x] T2: Contexto auth + protección por token ✅ (10/12/2026). Protección por rol pendiente (backend no entrega rol).
- [x] T3: Layout Obsidian: AppShell, Sidebar, Topbar ✅ (10/12/2026). Navegación por rol pendiente.
- [x] Tarea 4: Dashboard Bento con KPIs reales de /api/metrics ✅ (10/12/2026). ADR/RevPAR pendientes de backend.
- [x] Tarea 5: Componentes UI base (Select, Modal, Badge, Table, Toast, Spinner + hook useToast) ✅ (10/12/2026). Toast global → T6.
- [x] Tarea 6: Manejo de `401` (redirigir a login) y `403` (mensaje de permiso) ✅ (10/12/2026). 404/500/red → deuda.
- [x] Tarea 7: Tests de componentes críticos ✅ (10/12/2026). 9 tests (LoginForm/RequireAuth/AuthContext). Guardas de rol → deuda (backend sin rol).
- [x] Tarea 8: Commit atómico de cierre de Fase 1 ✅ (10/12/2026). Cierre administrativo de Fase 1.

**Criterios de aceptación Fase 1:**

- Login funcional contra `:9090` con usuario admin por defecto.
- Rutas protegidas redirigen a login si no hay token.
- Sidebar muestra solo opciones permitidas por rol.
- Dashboard muestra KPIs reales del backend (`/api/metrics`).
- `npm run build` y `npm run lint` en verde.

---
**NOTA DE TRAZABILIDAD (10/12/2026):**
- Intervención "T2-técnica" (httpClient.ts - JWT automático) ≠ T2 de Fase 1 (auth context + guards).
- Intervención "T6-parcial" (queryClient.ts - 401/403 global) es prerequisito de T6 de Fase 1.
- Estas intervenciones son prerequisitos técnicos, no reemplazan las tareas de Fase 1.
---

## ⏳ FASE 2: Habitaciones, Huéspedes/TRA y Reservas

- [ ] Tarea 1: Módulo Habitaciones (CRUD, filtros por estado/tipo, cambio de estado).
- [ ] Tarea 2: Módulo Huéspedes (CRUD con validación de documentos y menor de edad ESCNNA).
- [ ] Tarea 3: Formulario de huésped: documentos de identidad (7 tipos), autorización notariada PDF para `CON_UN_PADRE`/`CON_TERCERO`.
- [ ] Tarea 4: Registro TRA (Ley 2068/2020) en UI (campos obligatorios).
- [ ] Tarea 5: Módulo Reservas (crear, listar, filtrar, cancelar) con validación de fechas y solapamiento.
- [ ] Tarea 6: Check-in (validar huésped, aplicar anticipos, poner habitación `OCUPADA`).
- [ ] Tarea 7: Check-out (calcular early departure, generar factura, poner habitación `LIMPIEZA`).
- [ ] Tarea 8: Calendario de reservas (vista por fecha/habitación).
- [ ] Tarea 9: Tests de validaciones (menor de edad, email obligatorio).
- [ ] Tarea 10: Commit atómico de cierre de Fase 2.

**Criterios de aceptación Fase 2:**

- CRUD de habitaciones funcional con estados correctos.
- Formulario de huésped bloquea check-in si falta documentación de menor o email.
- Reservas evitan overbooking (feedback del backend).
- Check-in/check-out actualizan estado de habitación y folio.
- `npm run build` y `npm run lint` en verde.

---

## ⏳ FASE 3: Folios, Cargos/Split, Pagos y Facturación

- [ ] Tarea 1: Vista de Folio por huésped (cargos, pagos, saldo).
- [ ] Tarea 2: Posteo de cargos (habitación, restaurante, bar, minibar, lavandería, spa, auditorio) con bloqueo si folio `CERRADO`.
- [ ] Tarea 3: Split bills (dividir cuenta entre huéspedes).
- [ ] Tarea 4: Pagos simples y mixtos (múltiples métodos) con validación de montos.
- [ ] Tarea 5: Anticipos (mostrar como pasivo, aplicar al folio en check-in).
- [ ] Tarea 6: Facturación DIAN (vista de factura con impuestos IVA 19% / ICA 9.68‰ / Turismo 4%, badge `[SIMULADO]`).
- [ ] Tarea 7: Auto check-out integrado con facturación.
- [ ] Tarea 8: Exportación de factura (PDF simulado) y envío por email (simulado).
- [ ] Tarea 9: Tests de cálculo de saldo y bloqueo de folio cerrado.
- [ ] Tarea 10: Commit atómico de cierre de Fase 3.

**Criterios de aceptación Fase 3:**

- Folio muestra total/pagado/saldo pendiente.
- No se puede postear cargo a folio cerrado (UI deshabilitada + mensaje).
- Split bills calcula correctamente por huésped.
- Factura muestra desglose de impuestos y badge `[SIMULADO]`.
- `npm run build` y `npm run lint` en verde.

---

## ⏳ FASE 4: Caja y Restaurante/Bar

- [ ] Tarea 1: Módulo Caja (apertura con fondo inicial, cierre con arqueo).
- [ ] Tarea 2: Arqueo diario (saldo teórico vs físico, alerta si diferencia > $50.000).
- [ ] Tarea 3: Balances por rango de fechas (fecha inicio/fin, totales por método de pago, CxC, anticipos, devoluciones, comparativo vs período anterior, gráficas).
- [ ] Tarea 4: Dashboard de métricas gerenciales (ADR, RevPAR, Ocupación %, GOPPAR, CxC, ticket promedio).
- [ ] Tarea 5: Módulo Restaurante/Bar (productos, mesas, órdenes).
- [ ] Tarea 6: Charge to room (postear cargo al folio con validación de check-in activo).
- [ ] Tarea 7: Split bills en restaurante.
- [ ] Tarea 8: Tests de arqueo y charge to room.
- [ ] Tarea 9: Commit atómico de cierre de Fase 4.

**Criterios de aceptación Fase 4:**

- Apertura/cierre de caja funcional con arqueo.
- Alerta visible si diferencia > $50.000.
- Métricas se calculan y muestran correctamente.
- Charge to room valida check-in activo.
- `npm run build` y `npm run lint` en verde.

---

## ⏳ FASE 5: Auditorios y CRM Core/Marketing

- [ ] Tarea 1: Módulo Auditorios (CRUD, estados, reservas con validación de solapamiento).
- [ ] Tarea 2: Reservas de auditorio (crear, iniciar, completar, cancelar) con cálculo de precio por tiempo.
- [ ] Tarea 3: CRM Core (cuentas corporativas, perfiles de huésped, fidelización: puntos, tiers, canje).
- [ ] Tarea 4: CRM Marketing (campañas por canal email/WhatsApp/SMS con badge `[SIMULADO]`).
- [ ] Tarea 5: Reportes CRM (total de huéspedes, top spenders, VIP count, revenue by segment) (UI según `docs/DISENO_VISUAL_FRONTEND.md` §5).
- [ ] Tarea 6: Comunicaciones (log de comunicación por huésped).
- [ ] Tarea 7: Tests de reservas de auditorio y loyalty.
- [ ] Tarea 8: Commit atómico de cierre de Fase 5.

**Criterios de aceptación Fase 5:**

- Reservas de auditorio evitan solapamiento.
- CRM muestra puntos y tiers correctamente.
- Campañas muestran badge `[SIMULADO]` y estados de destinatarios.
- `npm run build` y `npm run lint` en verde.

---

## ⏳ FASE 6: Night Audit, Reportes y Usuarios

- [ ] Tarea 1: Pantalla de Night Audit (ejecutar cierre, ver reporte, idempotencia).
- [ ] Tarea 2: Módulo Reportes (reportes por rango de fechas, exportación CSV/Excel/PDF).
- [ ] Tarea 3: Módulo Usuarios (CRUD de usuarios del sistema, asignación de roles).
- [ ] Tarea 4: Log de Auditoría (vista de solo lectura, filtros por usuario/acción/fecha, exportación).
- [ ] Tarea 5: Permisos por rol en toda la UI (ocultar/deshabilitar).
- [ ] Tarea 6: Tests de permisos y night audit.
- [ ] Tarea 7: Commit atómico de cierre de Fase 6.

**Criterios de aceptación Fase 6:**

- Night Audit se ejecuta y muestra reporte; re-ejecución no duplica.
- Log de auditoría visible solo para `ADMIN`/`MANAGER`/`SUPERVISOR`.
- Reportes exportables.
- `npm run build` y `npm run lint` en verde.

---

## ⏳ FASE 7: Integración E2E contra :9090 y Cierre

- [ ] Tarea 1: Pruebas de integración end-to-end (flujos completos: reserva → check-in → cargos → pago → factura → check-out).
- [ ] Tarea 2: Pruebas de normatividad colombiana (TRA, menores ESCNNA, facturación DIAN).
- [ ] Tarea 3: Pruebas de seguridad (roles, permisos, log de auditoría).
- [ ] Tarea 4: Revisión de accesibilidad y responsive (mobile/tablet) (según `docs/DISENO_VISUAL_FRONTEND.md` §4 y §6).
- [ ] Tarea 5: Documentación de usuario (guía de uso).
- [ ] Tarea 6: Revisión final de performance (lazy loading, code splitting).
- [ ] Tarea 7: Commit final de cierre del frontend.

**Criterios de aceptación Fase 7:**

- Flujos E2E completos pasan contra backend en `:9090`.
- Normatividad colombiana validada.
- Seguridad por rol validada.
- `npm run build` y `npm run lint` en verde.
- Documentación de usuario entregada.

---

## 📌 Notas Importantes

### Backend (consumido)

- Estado: Fases 0–12 completadas; 81 tests verdes; migraciones Flyway V1–V23.
- Endpoints base: `/api/*` (rooms, guests, reservations, folios, charges, payments, cashier, invoices, audit-log, users, auditoriums, auditorium-reservations, restaurant-*, corporate-accounts, guest-profiles, loyalty, campaigns, crm-reports, night-audit, metrics, reports, auth).
- Puerto: `9090`. Sin CORS (usar proxy Vite).

### Normatividad Colombiana Obligatoria (UI)

- **DIAN**: facturación electrónica UBL 2.1 (simulada), impuestos (IVA 19%, ICA, turismo).
- **TRA**: Tarjeta de Registro de Alojamiento (Ley 2068/2020).
- **ESCNNA**: protección a menores (Ley 679/2001, Ley 1336/2009).
- **Policía de Turismo**: reporte de huéspedes.
- **Ley 1581/2012**: protección de datos personales.

### Convenciones de Código

- Commits: `tipo(alcance): descripción en español`.
- Identificadores: inglés (camelCase variables, PascalCase clases/componentes).
- Dinero: `string` (o centavos) en frontend; cálculos en backend.
- Fechas: ISO `YYYY-MM-DD` en transporte; presentación local.
- Regla de Oro: intervenciones quirúrgicas y mínimas, análisis de impacto previo, no romper lo que funciona.
