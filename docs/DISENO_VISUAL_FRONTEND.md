# 🎨 Diseño Visual Frontend — Obsidian Hospitality OS (Hotel PMS Frontend)

> Documento de referencia visual y de experiencia. Complementa `docs/PROJECT.md` (paleta/tipografía base) y `docs/BUSINESS_RULES.md` (contrato UI↔backend). No duplica la paleta: la fuente de verdad de tokens está en `docs/PROJECT.md` §"Diseño Obsidian Hospitality OS".
>
> Última actualización: 26/11/2026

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

| Breakpoint | Rango | Uso típico |
|---|---|---|
| `sm` | ≥ 640px | Formularios en 2 columnas, tarjetas compactas |
| `md` | ≥ 768px | Sidebar visible, Bento Grid 2 columnas |
| `lg` | ≥ 1024px | Bento Grid 3–4 columnas, paneles laterales |
| `xl` | ≥ 1280px | Dashboards densos, tablas anchas |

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
