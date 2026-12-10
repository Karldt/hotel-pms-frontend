# 📜 Reglas de Negocio del Hotel Boutique — Reflejadas en el Frontend (Obsidian Hospitality OS)

> Este documento es el contrato entre la UI y el backend. Ninguna pantalla puede contradecir lo aquí escrito.
> Fuente de verdad del backend: `hotel-pms/docs/BUSINESS_RULES.md` (Fases 0–12, migraciones V1–V23).
> Última actualización: 26/11/2026

## 1. Propósito y alcance

El frontend es un **consumidor** de la API REST del backend. Todas las reglas de negocio se ejecutan en el backend; la UI las refleja, valida previamente (para UX) y presenta resultados. El frontend NUNCA recalcula totales/impuestos de forma autoritativa ni omite validaciones del backend.

## 2. Integración y contrato REST

- Base URL (dev): `/api` (proxy Vite) → `http://localhost:9090`.
- Autenticación: `POST /api/auth/login` → JWT; enviar `Authorization: Bearer <token>`.
- Errores: toda respuesta 4xx/5xx se parsea a `ErrorResponse`:
  - `timestamp` (UTC), `status` (HTTP), `error` (razón corta), `message` (detalle), `path`.
  - Validación Bean Validation (`400`): `message` contiene `campo: mensaje; campo: mensaje`.
- Códigos HTTP esperados: `200/201` OK, `204` sin contenido, `400` validación/regla de negocio, `401` no autenticado, `403` sin permiso, `404` no encontrado, `409` conflicto, `500` error interno.
- La UI debe mostrar `message` al usuario y registrar el error en consola solo en desarrollo.

## 3. Roles y permisos (7 roles)

`ADMIN`, `MANAGER`, `SUPERVISOR`, `RECEPCIONISTA`, `CAJERO`, `HOUSEKEEPING`, `MESERO`.

Restricciones reflejadas en la UI:

- Solo `ADMIN`, `MANAGER`, `SUPERVISOR` ven el log de auditoría completo.
- Solo `ADMIN` modifica configuraciones de impuestos y resolución DIAN.
- Solo `MANAGER` (o superior) autoriza ajustes de caja > $50.000.
- Solo `SUPERVISOR` (o superior) autoriza devoluciones.
- `RECEPCIONISTA`: check-in/out, crear reservas, cobrar.
- `CAJERO`: operaciones de caja (apertura, cierre, arqueo).
- `HOUSEKEEPING`: cambiar estado de habitaciones.
- `MESERO`: crear pedidos de restaurante/bar, charge to room.
- La UI oculta/deshabilita acciones según rol; el backend es la autoridad final (puede devolver `403`).

## 4. Horarios estándar

- Check-in: 15:00 (3:00 PM).
- Check-out: 12:00 (12:00 PM).
- Early check-in (antes de 15:00): sujeto a disponibilidad, puede tener cargo.
- Late check-out (después de 12:00): se cobra por hora o medio día.

## 5. Estados

### 5.1 Habitación (`RoomStatus`)

`DISPONIBLE`, `OCUPADA`, `LIMPIEZA`, `MANTENIMIENTO`.

### 5.2 Tipo de habitación (`RoomType`)

`INDIVIDUAL` (1), `DOBLE` (2), `SUITE` (2–4), `FAMILIAR` (4+).

### 5.3 Reserva (`Reservation.status`)

`CONFIRMADA`, `EN_CURSO`, `COMPLETADA`, `CANCELADA`, `NO_SHOW`.

Reglas:

- Crear una reserva NO bloquea la habitación (queda `DISPONIBLE`).
- Check-in pone la habitación en `OCUPADA`.
- Check-out pone la habitación en `LIMPIEZA`.
- No-Show: procesado por Night Audit (cobra 1 noche + IVA y libera la habitación).

### 5.4 Folio (`Folio.status`)

`ABIERTO`, `CERRADO`.

- Cada huésped tiene un folio que acumula TODOS sus cargos.
- **Bloqueo de cargos con folio cerrado**: no se puede postear un cargo si el folio está `CERRADO` (backend devuelve error; UI deshabilita la acción y muestra mensaje).
- No se puede postear cargo después del check-out del huésped.

### 5.5 Orden de restaurante/bar (`OrderStatus`)

`ABIERTA`, `CERRADA`, `CANCELADA`.

### 5.6 Mesa de restaurante (`TableStatus`)

`LIBRE`, `OCUPADA`, `RESERVADA`.

### 5.7 Auditorio (`AuditoriumStatus`)

`DISPONIBLE`, `RESERVADO`, `EN_USO`, `MANTENIMIENTO`.

### 5.8 Reserva de auditorio (`AuditoriumReservation.status`)

`RESERVADA`, `EN_USO`, `CANCELADA`, `COMPLETADA`. Solo reservas `RESERVADA` pueden pasar a `EN_USO`; solo `EN_USO` pueden completarse.

### 5.9 Campaña CRM (`Campaign.status`)

`DRAFT`, `SENT`. Destinatarios: `PENDING`, `SENT`, `FAILED`.

### 5.10 Fidelización (Loyalty)

Puntos acumulados al cerrar folio (1 punto por cada 10 unidades monetarias, vía evento `FolioClosedEvent`). Tiers según configuración del backend.

## 6. Flujos críticos

### 6.1 Check-in

- Requiere huésped con email válido y documentación completa (incluyendo menor de edad).
- Aplica anticipos al folio (se convierten en ingreso devengado).
- Pone la habitación en `OCUPADA`.
- Genera registro de auditoría.

### 6.2 Check-out

- Calcula Early Departure Fee si sale antes de la fecha programada (1 noche + IVA, salvo aviso con 24h según tarifa).
- Genera factura (por valor total, mostrando total/pagado/saldo pendiente).
- Pone la habitación en `LIMPIEZA`.
- Auto check-out integrado con facturación.

### 6.3 Folio y cargos

- Cada cargo debe tener: habitación, huésped, número de cuenta/bill, ítems, monto e impuestos, fecha/hora, outlet (`ROOM`, `RESTAURANT`, `BAR`, `MINIBAR`, `LAUNDRY`, `SPA`, `AUDITORIUM`), referencia del empleado.
- Split bills: dividir cuenta entre varios huéspedes (`calculateSplit`).
- Charge to room: postear cargo de restaurante/bar al folio del huésped en tiempo real (verificar check-in activo).

### 6.4 Pagos

- Medios: `CASH`, `CARD`, `PSE`, `NEQUI`, `DAVIPLATA`, `BRE_B`, `PIX`.
- Pagos simples y mixtos (múltiples métodos en un folio).
- Pagos parciales reducen el saldo pendiente; la factura se emite por el VALOR TOTAL.
- Anticipos NO son ingresos (pasivo "Anticipo de clientes") hasta el check-in.

### 6.5 Facturación (simulación DIAN)

- Campos obligatorios emisor: NIT con DV, razón social, régimen fiscal, dirección, teléfono, CIIU 5511, resolución DIAN vigente.
- Campos obligatorios adquirente: NIT/cédula, nombre/razón social, dirección, teléfono, email.
- Impuestos: IVA 19%, ICA 9.68‰ (Bogotá), Turismo 4% (ciudades turísticas).
- Badge `[SIMULADO]` en toda la UI de facturación.

### 6.6 Night Audit (idempotencia)

- Se ejecuta entre 00:00 y 06:00 (cron `0 0 2 * * *`).
- Postea cargo de habitación a todos los in-house.
- Procesa no-shows y late cancellations.
- Avanza la fecha del sistema; resetea habitaciones (`LIMPIEZA` → `DISPONIBLE`).
- Idempotente: re-ejecutar el mismo día no duplica cargos.
- UI debe mostrar reporte y deshabilitar re-ejecución si ya se corrió (o confirmar).

### 6.7 Auditorio

- Recurso independiente de habitaciones con horarios, tarifas y estados propios.
- Cargos de auditorio van al folio del cliente contratante.
- Validación de solapamiento temporal en reservas (strict `<`/`>`).

### 6.8 CRM Core / Marketing

- Cuentas corporativas, perfiles de huésped, tiers de fidelización, transacciones de puntos.
- Campañas por canal (email/WhatsApp/SMS) con servicios simulados (`MockEmailService`, etc.) → badge `[SIMULADO]`.
- Enrutamiento por canal mediante `Map<String, CommunicationService>`.
- Reportes CRM: total de huéspedes, top spenders, VIP count, revenue by segment.

## 7. Validación Colombiana (UI)

### 7.1 Documentos de identidad (Guest)

Tipos: `CEDULA_CIUDADANIA`, `TARJETA_IDENTIDAD`, `REGISTRO_CIVIL`, `CEDULA_EXTRANJERIA`, `PASAPORTE`, `PEP`, `PPT`.

Menor de edad (< 18): exigir `acompanianteAdulto` (nombre + documento), `tipoAutorizacion` (`CON_AMBOS_PADRES`, `CON_UN_PADRE`, `CON_TERCERO`) y, si es `CON_UN_PADRE` o `CON_TERCERO`, `autorizacionNotariadaUrl` (PDF). Bloquear check-in si falta.

### 7.2 Email obligatorio

`email` NOT NULL; validar formato; sin email válido no permitir check-in ni facturación.

### 7.3 Impuestos en UI

Mostrar desglose: IVA 19%, ICA 9.68‰ (Bogotá, configurable), Turismo 4% (ciudades turísticas, configurable).

### 7.4 Arqueo de caja

Alerta si diferencia > $50.000 (requiere autorización de gerente).

## 8. Manejo de dinero y fechas

- Dinero: strings (o centavos) en frontend; cálculos autoritativos en backend; formateo con `Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP' })`.
- Fechas: ISO `YYYY-MM-DD` en transporte; presentación en `America/Bogota`.
- Timestamps: UTC en backend; convertir a local en UI.

## 9. Flujos marcados como `[SIMULADO]`

- Facturación electrónica DIAN (XML UBL 2.1, firma, envío, PDF, email).
- Envío de email (comunicaciones, facturas).
- Campañas CRM (email/WhatsApp/SMS).
- La UI debe mostrar badge `[SIMULADO]` junto a estas acciones/resultados.

## 10. Log de auditoría

- Solo lectura; retención 5 años.
- Visible solo para `ADMIN`, `MANAGER`, `SUPERVISOR`.
- Registra: check-in/out, creación/modificación/cancelación de reservas, cambios de estado de habitaciones, cargos/descargos en folios, generación/anulación de facturas, pagos/devoluciones, inicios/cierres de sesión, cambios en configuraciones críticas.
- Exportación a CSV/Excel/PDF (UI para roles autorizados).

## 11. Reportes y métricas

Dashboard con KPIs: ADR, RevPAR, Ocupación %, GOPPAR, tasa de CxC, tiempo promedio de cobro, ticket promedio, tasa de cancelación. Balances por rango de fechas (fecha inicio/fin ingresada por admin).

## 12. Manejo de ErrorResponse en la UI

- Centralizar en un cliente HTTP (interceptor) que parsea el body y lanza un error tipado `ApiError { status, message, path, timestamp }`.
- Mostrar `message` en toast/alerta; para `400` de validación, mapear campos al formulario cuando sea posible.
- `401`: redirigir a login y limpiar sesión.
- `403`: mostrar "No tienes permiso para esta acción".
- `404`: mostrar "Recurso no encontrado".
- `500`: mostrar "Error interno del servidor. Intenta de nuevo."

## 13. Convención de commits

`tipo(alcance): descripción en español` (ej. `feat(guests): crear formulario de huésped con validación ESCNNA`).
