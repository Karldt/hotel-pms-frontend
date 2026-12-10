# AGENTS.md — Hotel PMS Frontend (Obsidian Hospitality OS)

> Repositorio independiente del frontend. El backend vive en `hotel-pms` y se consume vía HTTP en `http://localhost:9090`. Este archivo es la ley del proyecto frontend.

## Contexto

- **Frontend**: React 19, TypeScript, Vite 8, Tailwind CSS v4, TanStack Query v5, React Router v7.
- **Backend externo**: Java 21 + Spring Boot en `http://localhost:9090` (API REST, base path `/api`). Sin CORS configurado en el backend; el consumo se hace a través del proxy de Vite `/api -> http://localhost:9090`.
- **Diseño**: "Obsidian Hospitality OS" (superficies oscuras, alta densidad, montos en `.tabular-nums`).
- **Arquitectura frontend**: feature-based (`src/features/*`), componentes UI reutilizables, hooks, servicios HTTP y estado de servidor con TanStack Query. La lógica de negocio vive SIEMPRE en el backend; el frontend valida, presenta y orquesta.
- **Docs y commits en español; identificadores de código (variables, funciones, componentes, tipos) en inglés.**
- **Roles del sistema (7, innegociables)**: `ADMIN`, `MANAGER`, `SUPERVISOR`, `RECEPCIONISTA`, `CAJERO`, `HOUSEKEEPING`, `MESERO`.

## ⚠️ REGLA DE ORO — CIRUGÍA, NO DEMOLICIÓN + APROBACIÓN OBLIGATORIA

Toda intervención debe ser QUIRÚRGICA Y MÍNIMA. Lo que funciona NO se toca. Antes de editar cualquier archivo:

1. **LEE** el archivo completo y su contexto (quién lo importa, qué props/contratos consume, qué estados/flujos impacta).
2. **ANÁLISIS DE IMPACTO Y CONSECUENCIAS obligatorio**: lista archivos afectados, contratos REST/DTOs consumidos (endpoints, payloads, códigos HTTP), estados y flujos impactados (navegación, caché de TanStack Query, permisos por rol) y posibles efectos secundarios.
3. **PLANIFICA**: describe el cambio exacto y ESPERA aprobación explícita antes de escribir o modificar una sola línea de código o configuración existente.
4. **CÓDIGO COMENTADO OBLIGATORIO**: cada línea o bloque relevante de código nuevo/modificado debe incluir comentarios claros explicando QUÉ hace y POR QUÉ se aplica.
5. **DIFF MÍNIMO y UNA TAREA = UN OBJETIVO**. Prohibido reformatear archivos completos, renombrar en masa, "mejorar" código no solicitado o mezclar tareas en un mismo cambio.

## Prohibiciones absolutas

- **No tocar el proyecto backend** (`hotel-pms/backend`, base de datos, migraciones Flyway) ni asumir cambios en él. El frontend es consumidor.
- Borrar o reescribir código funcional sin aprobación explícita.
- Borrar, desactivar o saltar validaciones/lint/tests para que el build pase.
- Editar o borrar archivos de `src/`, `package.json` o `vite.config.ts` sin aprobación explícita y análisis de impacto.
- Cambios destructivos en caché/estado global sin aprobación.
- Secretos en el repo: usar variables de entorno (`.env.local`, gitignored).
- `git push --force`, `reset --hard`, o commits que mezclen tareas distintas.
- **NUNCA hacer `git commit` sin aprobación explícita previa tras verificar pruebas y compilación.**

## Convenciones innegociables

- **Dinero**: el backend usa `BigDecimal` / `DECIMAL(12,2)`. En el frontend NUNCA usar `number` de JavaScript para sumar/restar/multiplicar montos (errores de precisión flotante). Representar montos como `string` (o enteros en centavos cuando se requiera cálculo) y formatear con `Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP' })`. Los cálculos de totales/impuestos los realiza el backend; el frontend solo muestra.
- **Fechas**: fechas de estadía/evento como `LocalDate` (`YYYY-MM-DD`) en strings ISO; timestamps en UTC. Presentar en hora local Colombia (`America/Bogota`).
- **Validación de formularios alineada con Bean Validation del backend**: campos obligatorios, formatos (email, documentos), rangos y mensajes consistentes con `ErrorResponse.message`.
- **Manejo centralizado de `ErrorResponse`**: toda respuesta de error HTTP 4xx/5xx del backend se parsea al contrato `{ timestamp, status, error, message, path }` y se muestra al usuario; manejar 400 (validación), 401 (no autenticado), 403 (sin permiso), 404 (no encontrado), 409 (conflicto), 500 (error interno).
- **Distintivo `[SIMULADO]`** en flujos DIAN (facturación electrónica), envío de email y campañas CRM (UI badge visible).
- **Respeto estricto de los 7 roles**: ocultar/deshabilitar acciones según rol; el backend es la autoridad final y puede devolver 403.
- **Commits**: `tipo(alcance): descripción en español` (ej. `feat(guests): crear formulario de huésped con validación ESCNNA`).
- **Responsividad**: toda pantalla debe cumplir mobile/tablet/desktop según `docs/DISENO_VISUAL_FRONTEND.md` §4 (sidebar colapsable, Bento Grid adaptable, tablas con scroll horizontal).
- **CRM**: campañas/canales y destinatarios (`PENDING`/`SENT`/`FAILED`) visibles con badge `[SIMULADO]`; KPIs CRM (top spenders, VIP count, revenue by segment) en Bento Grid.
- **No alterar Backend ni contratos REST**: no modificar endpoints, payloads ni códigos HTTP; consumir tal cual; cualquier cambio requiere análisis de impacto y aprobación explícita (ver checklist en `docs/DISENO_VISUAL_FRONTEND.md` §7).

## Definición de HECHO (cada tarea)

1. Compila: `npm run build` (`tsc -b && vite build`).
2. Pasa lint/tests: `npm run lint` (y `npm test` cuando existan tests).
3. Reporte final detallado: archivos tocados, por qué, riesgos y cómo probarlo.
4. Aprobación explícita antes del commit atómico en rama propia.

## Si hay duda

DETENTE y pregunta. Es más barato preguntar que reconstruir.

---

## Protocolo de 8 fases (complemento a la Regla de Oro, NO la reemplaza)

Toda tarea de diseño/visualización/código sigue estas fases. Las compuertas **EVALUAR** y **AUTORIZAR** son obligatorias y bloquean el avance.

1. **INSPECCIONAR**: leer archivos completos, contexto, imports, contratos REST/DTOs, estados y flujos impactados.
2. **PROPONER**: describir el cambio exacto, archivos afectados, riesgos y alternativas.
3. **VISUALIZAR**: cuando aplique UI, presentar boceto/estructura (layout, componentes, estados) antes de codificar.
4. **EVALUAR** (compuerta): revisar impacto, contratos, permisos por rol, responsividad, accesibilidad; detectar efectos secundarios.
5. **AUTORIZAR** (compuerta): esperar aprobación explícita del usuario. Sin autorización, NO se escribe/modifica código ni configuración.
6. **CONSTRUIR**: implementación quirúrgica y mínima, con comentarios QUÉ y POR QUÉ.
7. **VERIFICAR**: `npm run build` y `npm run lint` (y tests si existen) en verde; probar flujos afectados.
8. **DOCUMENTAR**: actualizar docs (TASKS/BITACORA/INFORME) y commit atómico solo tras aprobación.

## 🇨🇴 Reglas Específicas de Validación Colombiana en UI (CRÍTICAS)

> Estas reglas son OBLIGATORIAS. Ninguna pantalla puede violarlas.

### 1. Validación de Documentos de Identidad (Guest)

Tipos aceptados (ENUM del backend): `CEDULA_CIUDADANIA`, `TARJETA_IDENTIDAD`, `REGISTRO_CIVIL`, `CEDULA_EXTRANJERIA`, `PASAPORTE`, `PEP`, `PPT`.

Validación de menor de edad en UI:

- Si `fechaNacimiento` indica < 18 años:
  - EXIGIR `acompanianteAdulto` (nombre y documento).
  - EXIGIR `tipoAutorizacion` (`CON_AMBOS_PADRES`, `CON_UN_PADRE`, `CON_TERCERO`).
  - Si es `CON_UN_PADRE` o `CON_TERCERO`: EXIGIR `autorizacionNotariadaUrl` (archivo PDF).
  - Si NO se cumplen: BLOQUEAR check-in y mostrar alerta roja.

### 2. Email obligatorio para Factura DIAN

- `email` en `Guest` es OBLIGATORIO (NOT NULL en backend).
- Validar formato (`@` + dominio válido).
- Sin email válido → NO permitir check-in ni facturación.

### 3. Facturación Electrónica (simulación DIAN)

Mostrar desglose de impuestos en la vista de factura:

- IVA: 19% sobre base gravable.
- ICA: 9.68‰ (Bogotá) — configurable por municipio.
- Impuesto de Turismo: 4% (solo ciudades turísticas) — configurable.

Flujo marcado con badge `[SIMULADO]`: generación de XML UBL 2.1, firma digital, envío a DIAN, generación de PDF, envío al email del huésped.

### 4. Caja y Tesorería

- Alerta roja si la diferencia de arqueo es > $50.000 (requiere autorización de gerente).
- Anticipos se muestran como pasivo ("Anticipo de clientes"), no como ingreso.
- Factura muestra: total a pagar, total pagado (anticipos + parciales), saldo pendiente.

### 5. Permisos por rol (UI)

| Rol             | Alcance en UI                                                       |
| --------------- | ------------------------------------------------------------------- |
| `ADMIN`         | Acceso total; configuraciones críticas e impuestos/resolución DIAN. |
| `MANAGER`       | Autorizar ajustes de caja > $50.000; reportes gerenciales.          |
| `SUPERVISOR`    | Autorizar devoluciones; ver log de auditoría.                       |
| `RECEPCIONISTA` | Check-in/out, crear reservas, cobrar.                               |
| `CAJERO`        | Operaciones de caja (apertura, cierre, arqueo).                     |
| `HOUSEKEEPING`  | Cambiar estado de habitaciones.                                     |
| `MESERO`        | Crear pedidos de restaurante/bar, charge to room.                   |

Solo `ADMIN`, `MANAGER`, `SUPERVISOR` pueden ver el log de auditoría completo. Solo `ADMIN` modifica configuraciones de impuestos y resolución DIAN.

## Reglas de Comportamiento para OpenCode

> Estas reglas son para el agente de codificación (OpenCode). Deben seguirse SIEMPRE.

### 1. Antes de Codificar

- LEER `docs/BUSINESS_RULES.md` completo.
- LEER `docs/TASKS.md` para saber en qué fase estamos.
- Identificar la tarea específica a realizar.
- Hacer análisis de impacto: ¿qué archivos se van a tocar? ¿qué se puede romper? ¿qué DTOs/estados se consumen?

### 2. Durante la Codificación

- Crear SOLO los archivos necesarios para la tarea actual.
- NO modificar archivos no relacionados con la tarea.
- Usar tipos correctos (strings para dinero, ISO para fechas, DTOs tipados).
- Agregar comentarios claros (QUÉ y POR QUÉ) en código nuevo/modificado.

### 3. Después de Codificar

- Verificar que compila: `npm run build`.
- Verificar lint: `npm run lint`.
- NO ejecutar `npm run dev` sin aprobación explícita.
- Reportar el resultado: ¿qué se creó? ¿qué se modificó? ¿hay errores?

### 4. Si Hay Errores

- NO intentar "arreglar" modificando archivos no relacionados.
- Identificar la causa raíz.
- Proponer una solución quirúrgica (mínima intervención).
- Esperar aprobación antes de implementar la solución.

### 5. Commits

- Commits atómicos: un cambio lógico = un commit.
- Formato: `tipo(alcance): descripción en español`.
- NO hacer commits con mensajes genéricos como "actualización" o "cambios".
- **NUNCA hacer `git commit` sin aprobación explícita previa tras verificar pruebas y compilación.**

---

## Documentos de Referencia

- **Diseño visual frontend**: `docs/DISENO_VISUAL_FRONTEND.md`.
- **Proyecto (stack/paleta)**: `docs/PROJECT.md`.
- **Reglas de negocio (contrato UI ↔ backend)**: `docs/BUSINESS_RULES.md`.
- **Roadmap del frontend**: `docs/TASKS.md`.
- **Bitácora de sesiones**: `docs/BITACORA.md`.
- **Informe ejecutivo vivo**: `docs/INFORME_PROYECTO.md`.

---

## Protocolo Imperativo de Control de Versiones y Respaldo en GitHub

> Este protocolo es OBLIGATORIO para el agente. Debe cumplirse sin excepción en toda intervención que modifique el repositorio.

1. **Repositorio oficial**: `https://github.com/Karldt/hotel-pms-frontend.git` (rama principal: `master`).
2. **Regla de Oro (Gate de Calidad)**: NUNCA ejecutes `git commit` ni `git push` sobre código sin probar o con errores. Únicamente después de ejecutar las pruebas correspondientes (verificación de tipos TypeScript y construcción `npm run build`, linter `npm run lint` y validación visual/funcional en navegador de los cambios realizados) y confirmar que todo funciona perfectamente sin errores, procederás a preservar los cambios.
3. **Auditoría previa**: Antes de confirmar cambios, ejecuta `git status` para verificar que no se incluyan variables privadas (`.env`), ni carpetas excluidas (`node_modules/`, `dist/`).
4. **Preservación automática tras validación**: Una vez superadas todas las pruebas al 100%, ejecuta `git add .`, crea un commit atómico usando Conventional Commits en español (`feat:`, `fix:`, `docs:`, `refactor:`, `chore:`) y ejecuta `git push` hacia `origin master` para respaldar el trabajo funcional en GitHub.
5. **Prohibición de comandos destructivos**: Nunca uses `git push --force` ni `git reset --hard` sin autorización explícita.
