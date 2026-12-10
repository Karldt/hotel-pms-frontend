# 🎨 Diseño Visual Frontend — Obsidian Hospitality OS (Hotel PMS Frontend)

> Documento de referencia visual y de experiencia. Complementa `docs/PROJECT.md` (paleta/tipografía base) y `docs/BUSINESS_RULES.md` (contrato UI↔backend). No duplica la paleta: la fuente de verdad de tokens está en `docs/PROJECT.md` §"Diseño Obsidian Hospitality OS".
>
> Última actualización: 09/12/2026

---

## 1. Principios Obsidian (referencia a PROJECT.md)

- Superficies oscuras, alta densidad informativa, tipografía técnica, montos alineados en columnas.
- La paleta de tokens (`--obsidian-950 … --danger`), la tipografía (`Plus Jakarta Sans` UI, `JetBrains Mono` datos/montos/códigos) y los principios visuales se definen en `docs/PROJECT.md` §"🎨 Diseño Obsidian Hospitality OS". **No duplicar valores aquí**: si cambia un token, se cambia primero en `PROJECT.md` y se propaga.
- Los montos y columnas numéricas DEBEN usar la clase `.tabular-nums` (cifras de ancho fijo) para alineación vertical.
- Toda acción simulada (DIAN/email/campañas CRM) lleva badge visible `[SIMULADO]`.

---

## 2. Tokens y utilidades

### 2.1 Tipografía y montos

- UI/texto: `Plus Jakarta Sans` (400/500/600/700).
- Datos/montos/códigos: `JetBrains Mono` (400/500/600) + `.tabular-nums`.
- Clase utilitaria `.tabular-nums` aplicada a toda columna numérica (totales, saldos, arqueos, KPIs).

### 2.2 Breakpoints (responsividad)

Alineados con Tailwind v4 por defecto; documentar el uso, no redefinir:

| Breakpoint | Rango    | Uso típico                                    |
| ---------- | -------- | --------------------------------------------- |
| `sm`       | ≥ 640px  | Formularios en 2 columnas, tarjetas compactas |
| `md`       | ≥ 768px  | Sidebar visible, Bento Grid 2 columnas        |
| `lg`       | ≥ 1024px | Bento Grid 3–4 columnas, paneles laterales    |
| `xl`       | ≥ 1280px | Dashboards densos, tablas anchas              |

- Mobile-first: estilos base para móvil, escalar con `sm:`/`md:`/`lg:`.
- No ocultar información crítica en móvil; reorganizar en acordeones/tabs.

### 2.3 Elevación y bordes

- Sin sombras pesadas; bordes sutiles (`--border`).
- Hover con cambio de superficie (`--obsidian-700`), no con sombras.

---

## 3. Componentes base y estados

Componentes UI reutilizables (`src/components/`): `Button`, `Input`, `Select`, `Modal`, `Badge`, `Table`, `Toast`, `Spinner`.

Estados obligatorios en cada componente interactivo:

- `default`, `hover`, `focus-visible` (outline con `--accent`), `disabled`, `loading`, `error`.

Badges semánticos:

- Estado OK: `--success`; alerta: `--warning`; error/bloqueo: `--danger`; info: `--info`.
- Badge `[SIMULADO]` (color `--warning` o acento suave) visible junto a acciones/resultados de facturación DIAN, envío de email y campañas CRM.

Alertas:

- Alerta roja para bloqueos (menor de edad sin documentación, folio cerrado, arqueo > $50.000).
- Toast para feedback de operaciones (éxito/error) con `message` de `ErrorResponse`.

Empty states y loading:

- Spinner en cargas; mensaje de "sin resultados" en listas vacías.

---

## 4. Responsividad (mobile/tablet/desktop)

- **Sidebar**: colapsable en móvil (drawer/overlay); fija en `md+`.
- **Topbar**: compacta en móvil (menú hamburguesa), completa en desktop.
- **Bento Grid**: 1 columna en móvil, 2 en tablet, 3–4 en desktop (`grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4`).
- **Tablas**: scroll horizontal en móvil o vista de tarjetas apiladas; columnas numéricas con `.tabular-nums`.
- **Formularios**: 1 columna en móvil, 2 en tablet/desktop.
- **Modales**: pantalla completa en móvil, centrado con ancho máximo en desktop.

---

## 5. Reglas visuales CRM

- Campañas por canal (email/WhatsApp/SMS) muestran canal, estado (`DRAFT`/`SENT`) y badge `[SIMULADO]`.
- Destinatarios con estados `PENDING`/`SENT`/`FAILED` visibles (chips/badges de color).
- Reportes CRM: total de huéspedes, top spenders, VIP count, revenue by segment (KPIs en Bento Grid).
- Fidelización: puntos y tiers visibles por perfil de huésped; transacciones de puntos listadas.
- Cuentas corporativas: tabla con filtros y detalle de perfil.
- Comunicaciones: log por huésped con canal, fecha y estado.

---

## 6. Accesibilidad y performance

- Accesibilidad: labels en inputs, `aria-*` donde aplique, contraste suficiente sobre superficies oscuras, foco visible (`focus-visible`), navegación por teclado en modales/tablas.
- Performance: lazy loading de rutas (React Router v7 `lazy`), code splitting por feature, imágenes optimizadas, listas virtualizadas si > 100 filas.
- No bloquear el hilo principal con cálculos pesados; los totales los calcula el backend.

---

## 7. Checklist verificable — no alterar Backend ni contratos REST

Antes de cualquier cambio que toque integración, verificar:

- [ ] No se modificó ningún archivo del backend (`hotel-pms/backend`, migraciones Flyway, BD).
- [ ] Los endpoints consumidos son exactamente los documentados en `docs/TASKS.md` §"Backend (consumido)" y `docs/INFORME_PROYECTO.md` §5.
- [ ] Los payloads de request/response coinciden con los DTOs del backend (tipados espejo en `src/types/`).
- [ ] Los códigos HTTP manejados son `200/201`, `204`, `400`, `401`, `403`, `404`, `409`, `500`.
- [ ] Los errores se parsean a `ErrorResponse` (`{ timestamp, status, error, message, path }`) y se muestra `message`.
- [ ] Los roles respetados son los 7 innegociables; el backend es autoridad final.
- [ ] El dinero se representa como `string` (o centavos) y se formatea con `Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP' })`; no se recalculan totales/impuestos en frontend.
- [ ] Las fechas de estadía/evento viajan como `LocalDate` (`YYYY-MM-DD`) y los timestamps en UTC; presentación en `America/Bogota`.
- [ ] Todo flujo DIAN/email/campañas CRM lleva badge `[SIMULADO]`.
- [ ] `npm run build` y `npm run lint` pasan sin errores tras el cambio.

---

## Boceto 1: Login

### Propósito

Autenticar al usuario contra `POST /api/auth/login`, obtener el JWT y habilitar el resto de la aplicación. Es la única pantalla accesible sin sesión.

### Layout

- Pantalla completa centrada vertical y horizontalmente, fondo `--obsidian-950`.
- Tarjeta de formulario (`--obsidian-800`, borde `--border`) con ancho máximo ~400px; en móvil ocupa el ancho disponible con padding.
- Estructura vertical: marca/título → formulario (usuario, contraseña) → botón primario → área de error.
- Sin sidebar ni topbar (no hay sesión aún).

### Componentes principales

- **Input usuario**: label visible, `autocomplete="username"`, validación de obligatorio.
- **Input contraseña**: `type="password"`, `autocomplete="current-password"`, opción de mostrar/ocultar.
- **Button "Iniciar sesión"**: variante primaria (`--accent`), deshabilitado durante el envío.
- **Spinner**: dentro del botón durante el estado `loading`.
- **Toast/Alerta de error**: muestra `ApiError.message`; rojo (`--danger`) para credenciales inválidas.
- **Indicador de versión/entorno**: texto atenuado (`--text-muted`) al pie.

### Estados

- **default**: formulario vacío, botón habilitado.
- **loading**: inputs y botón deshabilitados, spinner visible, sin doble submit.
- **error de validación (400)**: mensajes inline por campo mapeados desde `message`.
- **error de credenciales (401)**: alerta "Credenciales inválidas" con `message` del backend; permanece en Login.
- **error de red/500**: toast con `message`; opción de reintentar manualmente.
- **success**: guarda el JWT y redirige a `/dashboard` (o a la ruta solicitada originalmente).

### Permisos por rol

- **Todos los roles** (`ADMIN`, `MANAGER`, `SUPERVISOR`, `RECEPCIONISTA`, `CAJERO`, `HOUSEKEEPING`, `MESERO`) usan el mismo formulario.
- El rol **no se elige en la UI**: viene en el JWT emitido por el backend.
- Si ya existe una sesión válida, se redirige a `/dashboard` sin mostrar el formulario.

### Paleta y tipografía

- Fondo: `--obsidian-950`.
- Superficie de tarjeta: `--obsidian-800`; inputs en `--obsidian-900` con borde `--obsidian-700`.
- Texto: `--text-primary` (principal), `--text-secondary` (labels), `--text-muted` (ayuda).
- Acentos: botón `--accent`; error `--danger`; foco `focus-visible` con `--accent`.
- Tipografía: `font-sans` (Plus Jakarta Sans) para toda la UI; no hay montos, por lo que no se usa `font-mono`.

### Validaciones críticas

- Usuario y contraseña **obligatorios**; recortar espacios y no enviar si están vacíos.
- No revelar si el fallo fue "usuario inexistente" o "contraseña incorrecta": mostrar el `message` del backend.
- Mapear `400` (Bean Validation) a los campos del formulario cuando sea posible.
- `401` en Login **no** dispara redirección (ya estamos en Login); solo muestra el mensaje.
- Nunca registrar credenciales en consola, ni en desarrollo.

### Notas técnicas

- El cliente HTTP centralizado parsea `ErrorResponse` a `ApiError { status, message, path, timestamp }`; la UI solo muestra `message`.
- Usar `useMutation` de TanStack Query; `onSuccess` persiste el token (la estrategia de almacenamiento se define en Fase 1, Tarea 2).
- El manejador global de `401` (limpiar sesión + redirigir) aplica a pantallas autenticadas, no a esta.
- Badge `[SIMULADO]` **no aplica** aquí (no hay flujo DIAN/email/CRM).

---

## Boceto 2: Dashboard

### Propósito

Panel principal tras el login: resume el estado operativo y financiero del hotel mediante KPIs en Bento Grid y ofrece accesos rápidos filtrados por rol.

### Layout

- **AppShell**: `Sidebar` (izquierda) + `Topbar` (superior) + área de contenido.
- **Sidebar**: colapsable en móvil (drawer/overlay); fija en `md+`; navegación por rol.
- **Topbar**: nombre del usuario, badge de rol, acción de logout y breadcrumb.
- **Contenido**: Bento Grid `grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4`.
- Cada KPI es una tarjeta con título, valor numérico e icono `lucide-react`.

### Componentes principales

- **Sidebar**: enlaces permitidos por rol; ítem activo con fondo `--accent-soft`.
- **Topbar**: identidad del usuario, logout, (opcional) selector de fecha.
- **KpiCard ×4**: habitaciones ocupadas, ingresos del día, reservas pendientes, campañas CRM activas.
- **Accesos rápidos por rol**: p. ej. check-in/out, caja, cambio de estado de habitación.
- **Spinner/Skeleton** por tarjeta y **EmptyState** cuando no hay datos del día.

### Estados

- **loading**: skeletons por KPI (carga independiente por consulta).
- **error**: tarjeta con `ApiError.message` y botón "Reintentar"; los 4xx no se reintentan automáticamente.
- **parcial**: algunos KPIs cargados y otros en error, sin bloquear la pantalla completa.
- **empty**: sin movimientos del día → mostrar `—` en lugar de `0` cuando el backend no provee dato.

### Permisos por rol

- **ADMIN**: todos los KPIs, accesos a configuración y log de auditoría completo.
- **MANAGER**: KPIs financieros (ingresos, ADR, RevPAR), reportes gerenciales y autorización de ajustes de caja > $50.000.
- **SUPERVISOR**: KPIs operativos, autorización de devoluciones y log de auditoría.
- **RECEPCIONISTA**: ocupación, reservas pendientes y accesos de check-in/check-out y cobro.
- **CAJERO**: ingresos del día y acceso al módulo de caja (apertura/cierre/arqueo).
- **HOUSEKEEPING**: habitaciones por estado y acceso al cambio de estado; **sin KPIs financieros**.
- **MESERO**: accesos de restaurante/bar y charge to room; **sin KPIs financieros**.
- Regla transversal: la UI oculta/deshabilita según rol, pero el backend es la autoridad final (puede devolver `403`).

### Paleta y tipografía

- Fondo de página: `--obsidian-950`.
- Tarjetas KPI: `--obsidian-900`/`--obsidian-800`, borde `--border`, hover `--obsidian-700` (sin sombras).
- Texto: `--text-primary` (valor), `--text-secondary` (título), `--text-muted` (ayuda).
- Acentos: `--accent` en iconos/highlights; `--success`/`--warning`/`--danger` para deltas y alertas.
- Tipografía: `font-sans` para UI; **valores KPI en `font-mono` + `.tabular-nums`** para alineación.

### Validaciones críticas

- Los KPIs provienen del backend (`/api/metrics`); el frontend **no recalcula** totales ni tasas.
- Montos como `string` formateados con `Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP' })`.
- Fechas presentadas en `America/Bogota`.
- No mostrar KPIs financieros a roles no autorizados (ocultar, no solo deshabilitar).
- Manejar `403` con "No tienes permiso para esta acción" y `500` con mensaje genérico.

### Notas técnicas

- `QueryClient` ya configurado con `staleTime` de 5 min, `retry` selectivo (no 4xx) y `refetchOnReconnect`.
- Claves de query por KPI y por rol para evitar fugas de datos entre sesiones.
- Rutas del Dashboard con `lazy` (code splitting) según §6.
- Accesos rápidos navegan a features de fases posteriores; hasta entonces pueden mostrarse deshabilitados con tooltip "Disponible en Fase X".

---

## Boceto 3: Folio

### Propósito

Presentar la cuenta del huésped: cargos acumulados, pagos aplicados y saldo pendiente, y permitir postear cargos, aplicar pagos y cerrar el folio respetando las reglas del backend.

### Layout

- Tres zonas verticales:
  1. **Superior**: cabecera con datos del huésped y estado del folio.
  2. **Central**: tabla de cargos con scroll (tarjetas apiladas en móvil).
  3. **Inferior**: panel de totales fijo (`sticky`) con total, pagos aplicados, saldo y acciones.
- En desktop, el panel de totales puede ubicarse a la derecha como columna lateral.

### Componentes principales

- **GuestHeader**: nombre, tipo + número de documento, habitación, fechas de estadía y `Badge` de estado del folio.
- **ChargesTable**: columnas fecha, outlet (`ROOM`/`RESTAURANT`/`BAR`/`MINIBAR`/`LAUNDRY`/`SPA`/`AUDITORIUM`), descripción y monto.
- **TotalsPanel**: total de cargos, pagos aplicados y saldo pendiente (montos en `font-mono`).
- **Button "Agregar cargo"**, **Button "Aplicar pago"**, **Button "Cerrar folio"** (según rol y estado).
- **Modal** de cargo (ítems, monto, outlet) y **Modal** de pago (método `CASH`/`CARD`/`PSE`/`NEQUI`/`DAVIPLATA`/`BRE_B`/`PIX`, monto).
- **Diálogo de confirmación** para el cierre de folio (acción irreversible).
- **EmptyState** cuando no hay cargos.

### Estados

- **ABIERTO**: badge `--success` ("Abierto"); acciones habilitadas según rol.
- **CERRADO**: badge gris (`--text-muted`); "Agregar cargo" deshabilitado y aviso de bloqueo.
- **Con saldo pendiente (> 0)**: badge naranja (`--warning`) "Saldo pendiente".
- **Saldo 0**: badge `--success` "Pagado".
- **loading / error / empty**: spinner, mensaje de `ApiError.message` con reintento, y estado sin cargos.

### Permisos por rol

- **ADMIN / MANAGER**: acceso total, cierre de folio y ajustes.
- **SUPERVISOR**: autoriza devoluciones y cierre cuando aplique.
- **RECEPCIONISTA**: ver folio, agregar cargos, aplicar pagos y ejecutar el cierre en check-out.
- **CAJERO**: aplicar pagos y operar arqueo/caja; no cierra folio por sí solo.
- **MESERO**: postear cargos de restaurante/bar (**charge to room**) solo con check-in activo.
- **HOUSEKEEPING**: sin acceso al folio.

### Paleta y tipografía

- Fondo: `--obsidian-950`; paneles `--obsidian-900`; cabecera `--obsidian-800`; borde `--border`.
- Texto: `--text-primary` (montos/descripciones), `--text-secondary` (labels), `--text-muted` (notas).
- Acentos: `--accent` en acciones primarias; `--success` (abierto/pagado); `--warning` (saldo pendiente); `--danger` (bloqueos/errores).
- Tipografía: `font-sans` para UI; **montos y fechas en `font-mono` + `.tabular-nums`**.

### Validaciones críticas

- Dinero como `string` (o centavos); **prohibido sumar/restar con `number` flotante**.
- Formateo con `Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP' })`.
- **Bloqueo de cargos si el folio está `CERRADO`** o si ya hubo check-out: UI deshabilitada + alerta roja.
- Monto de cargo/pago > 0; método de pago dentro del enum del backend.
- Totales y saldo los calcula el backend; la UI solo los muestra.
- Manejar `400`/`409` mostrando `message` (p. ej. conflicto al postear sobre folio cerrado).

### Notas técnicas

- Consumir endpoints de folios, cargos y pagos; `ApiError` centralizado.
- Tras cada mutación, invalidar queries de folio y métricas (TanStack Query) para refrescar saldo y KPIs.
- El cierre de folio dispara los flujos de facturación (`[SIMULADO]` en DIAN) descritos en §9 de BUSINESS_RULES.
- Los anticipos se muestran como pasivo ("Anticipo de clientes"), no como ingreso.

---

## Boceto 4: Campaña CRM

### Propósito

Gestionar campañas de marketing por canal (email/WhatsApp/SMS) y sus destinatarios, con envíos **simulados** y trazabilidad de estados.

### Layout

- Cabecera con título, filtros por estado/canal y botón "Crear campaña".
- **Lista/tabla de campañas** (scroll horizontal en móvil o tarjetas apiladas).
- **Panel/drawer de detalle** con la lista de destinatarios y sus estados.
- Formulario de creación/edición en **Modal** (pantalla completa en móvil).

### Componentes principales

- **CampaignTable**: nombre, canal, estado de campaña (`DRAFT`/`SENT`), fecha, número de destinatarios y badge `[SIMULADO]`.
- **RecipientsList**: chips por destinatario con estado `PENDING`/`SENT`/`FAILED`.
- **Buttons**: crear, editar, enviar y cancelar (visibilidad por rol y estado).
- **Badge `[SIMULADO]`**: obligatorio junto a "Enviar" y a los resultados de envío.
- **Filters**: por estado de campaña y canal.
- **EmptyState** cuando no hay campañas.

### Estados

- **Campaña `DRAFT`**: badge gris; editable y enviable.
- **Campaña `SENT`**: badge `--success`; solo lectura (no editar ni reenviar).
- **Destinatario `PENDING`**: chip gris.
- **Destinatario `SENT`**: chip `--success`.
- **Destinatario `FAILED`**: chip `--danger`.
- **loading / error / empty**: spinner, mensaje `ApiError.message` con reintento y sin campañas.

> Nota: BUSINESS_RULES §5.9 define **estado de campaña `DRAFT`/`SENT`** y, por separado, **estado de destinatario `PENDING`/`SENT`/`FAILED`**. No se deben mezclar en una sola columna.

### Permisos por rol

- **ADMIN / MANAGER**: crear, editar, enviar y cancelar campañas; ver reportes CRM.
- **SUPERVISOR**: solo lectura de campañas y destinatarios.
- **RECEPCIONISTA / CAJERO / HOUSEKEEPING / MESERO**: sin acceso al módulo CRM (o solo lectura si el backend lo permite).
- La UI oculta acciones no permitidas; el backend sigue siendo la autoridad final (`403`).

### Paleta y tipografía

- Fondo: `--obsidian-950`; tarjetas/filas `--obsidian-900`; borde `--border`; hover `--obsidian-700`.
- Texto: `--text-primary` (nombre), `--text-secondary` (metadatos), `--text-muted` (fechas/ayuda).
- Acentos: `--accent` en CTA; `--success` (`SENT`), `--warning` (badge `[SIMULADO]`), `--danger` (`FAILED`), gris (`PENDING`/`DRAFT`).
- Tipografía: `font-sans` para UI; fechas y conteos en `font-mono` + `.tabular-nums`.

### Validaciones críticas

- **Email obligatorio y con formato válido** para destinatarios (requisito DIAN de huésped, BUSINESS_RULES §7.2).
- Respetar transiciones de estado del backend: solo `DRAFT` puede enviarse/cancelarse; `SENT` es de solo lectura.
- Badge `[SIMULADO]` visible en toda acción de envío/resultado (BUSINESS_RULES §9).
- Conteos de destinatarios provienen del backend; no se calculan localmente.
- Manejar `400`/`409` mostrando `message` (p. ej. envío de campaña ya enviada).

### Notas técnicas

- El envío usa servicios simulados del backend (`MockEmailService`, etc.); **no hay tráfico real** de email/SMS.
- Usar `useMutation` + invalidación de queries de campañas tras enviar/editar.
- Badge `[SIMULADO]` reutiliza el componente `Badge` (§3) con color `--warning`.
- Los reportes CRM (top spenders, VIP count, revenue by segment) se documentan en §5 y no forman parte de este boceto.
