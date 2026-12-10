# 🏨 Hotel PMS Frontend — Obsidian Hospitality OS

> Frontend independiente del PMS + CRM. Consume la API REST del backend en `http://localhost:9090`.
> Última actualización: 26/11/2026

## 🎯 Objetivo del Proyecto

Construir la interfaz web del sistema PMS + CRM para un hotel boutique de 50 habitaciones (restaurante, bar, auditorio), con cumplimiento de normativa colombiana (DIAN, TRA, ESCNNA, Ley 1581/2012), bajo el diseño "Obsidian Hospitality OS": superficies oscuras, alta densidad informativa, tipografía técnica y montos alineados en columnas.

El frontend NO contiene lógica de negocio: valida, presenta y orquesta las operaciones expuestas por el backend.

## 🏗️ Stack Tecnológico

### Frontend

- **Framework**: React 19 (con TypeScript estricto).
- **Build Tool**: Vite 8.
- **Routing**: React Router v7.
- **State de servidor**: TanStack Query v5.
- **Estilos**: Tailwind CSS v4 (plugin `@tailwindcss/vite`).
- **Iconos**: `lucide-react`.
- **Utilidades**: `clsx`, `tailwind-merge`.

### Backend (consumido, externo)

- **Lenguaje**: Java 21 LTS.
- **Framework**: Spring Boot (puerto `9090`).
- **API**: REST, base path `/api`, respuestas de error en formato `ErrorResponse`.
- **Seguridad**: JWT (login en `/api/auth`); roles en token.

### Infraestructura

- **Control de versiones**: Git.
- **Agente de codificación**: OpenCode.
- **OS**: Windows 11.
- **Node**: (según entorno local).

## 🎨 Diseño "Obsidian Hospitality OS"

### Paleta de colores (tokens base)

| Token              | Valor                    | Uso                                       |
| ------------------ | ------------------------ | ----------------------------------------- |
| `--obsidian-950`   | `#0A0E14`                | Fondo raíz                                |
| `--obsidian-900`   | `#11161F`                | Superficie principal                      |
| `--obsidian-800`   | `#181F2A`                | Tarjetas / paneles                        |
| `--obsidian-700`   | `#222B38`                | Elevación / hover                         |
| `--border`         | `#2A3445`                | Bordes sutiles                            |
| `--text-primary`   | `#E8ECF2`                | Texto principal                           |
| `--text-secondary` | `#9AA4B2`                | Texto secundario                          |
| `--text-muted`     | `#6B7280`                | Texto atenuado                            |
| `--accent`         | `#D4A574`                | Acento "champagne gold" (CTA, highlights) |
| `--accent-soft`    | `rgba(212,165,116,0.15)` | Fondo de acento                           |
| `--success`        | `#22C55E`                | Estados OK                                |
| `--warning`        | `#F59E0B`                | Alertas (arqueo > $50.000)                |
| `--danger`         | `#EF4444`                | Errores / bloqueos                        |
| `--info`           | `#3B82F6`                | Información                               |

### Tipografía

- **UI / texto**: `Plus Jakarta Sans` (400, 500, 600, 700).
- **Datos / montos / códigos**: `JetBrains Mono` (400, 500, 600).
- Los montos y columnas numéricas DEBEN usar la clase `.tabular-nums` (cifras de ancho fijo) para alineación vertical.

### Principios visuales

- Densidad alta (dashboards tipo "Bento Grid").
- Superficies oscuras con bordes sutiles; sin sombras pesadas.
- Badges de estado con color semántico.
- Distintivo `[SIMULADO]` visible en flujos DIAN/email/campañas CRM.

## 🔌 Integración con el Backend

- Base URL en desarrollo: `/api` (proxy de Vite) → `http://localhost:9090`.
- El backend NO tiene CORS configurado; por eso el consumo se hace SIEMPRE a través del proxy de Vite. No llamar directamente a `http://localhost:9090` desde el navegador en desarrollo.
- Configuración recomendada de `vite.config.ts` (documental, no aplicada hasta aprobación):

```ts
server: {
  proxy: {
    '/api': {
      target: 'http://localhost:9090',
      changeOrigin: true,
    },
  },
}
```

- Autenticación: `POST /api/auth/login` retorna JWT; se envía en `Authorization: Bearer <token>`.
- Errores: parsear `ErrorResponse` (`{ timestamp, status, error, message, path }`).

## 📂 Organización de carpetas `src/`

```
src/
├── main.tsx                 # Entry point
├── App.tsx                  # Router + providers
├── index.css                # Tailwind v4 + tokens Obsidian
├── app/                     # Providers, router, layout raíz
│   ├── router.tsx
│   ├── providers.tsx
│   └── layout/              # AppShell, Sidebar, Topbar, BentoGrid
├── components/              # UI reutilizable (Button, Input, Modal, Badge, Table, ...)
├── features/                # Módulos por dominio (uno por carpeta)
│   ├── auth/
│   ├── dashboard/
│   ├── rooms/
│   ├── guests/
│   ├── reservations/
│   ├── folios/
│   ├── charges/
│   ├── payments/
│   ├── cashier/
│   ├── invoices/
│   ├── restaurant/
│   ├── auditoriums/
│   ├── crm/
│   ├── night-audit/
│   ├── reports/
│   ├── audit-log/
│   └── users/
├── hooks/                   # Hooks compartidos
├── lib/                     # api client, query client, formatters, money/date helpers
├── types/                   # DTOs tipados espejo del backend
└── assets/                  # Imágenes, íconos
```

Cada feature sigue: `api/`, `components/`, `hooks/`, `pages/`, `types.ts`.

## 📏 Convenciones de Código

- **Commits**: `tipo(alcance): descripción en español`.
- **Identificadores**: componentes `PascalCase`, hooks/funciones/variables `camelCase`, constantes `UPPER_SNAKE_CASE`, tipos `PascalCase`.
- **Archivos**: `PascalCase.tsx` para componentes, `camelCase.ts` para utilidades/hooks.
- **Dinero**: `string` (o centavos) en frontend; formateo con `Intl`.
- **Fechas**: ISO `YYYY-MM-DD` en transporte; presentación local.
- **Regla de Oro**: intervenciones quirúrgicas y mínimas, análisis de impacto previo, no romper lo que funciona, commits atómicos.

## 🔗 Documentos de Referencia

- **Reglas de negocio (contrato UI ↔ backend)**: `docs/BUSINESS_RULES.md`.
- **Roadmap del frontend**: `docs/TASKS.md`.
- **Bitácora de sesiones**: `docs/BITACORA.md`.
- **Informe ejecutivo vivo**: `docs/INFORME_PROYECTO.md`.
- **Reglas para agentes IA**: `AGENTS.md`.
- **Diseño visual frontend**: `docs/DISENO_VISUAL_FRONTEND.md` (componentes, responsividad, CRM, accesibilidad; no duplica la paleta de esta sección).

## 👥 Equipo del Proyecto

- **Desarrollador**: Carlos Javier.
- **Asistente IA**: Qwen (arquitecta y supervisora).
- **Agente de codificación**: OpenCode (extensión VS Code).

## ⚠️ Notas Importantes

1. Este es un proyecto de **simulación educativa** pero debe comportarse como un sistema real en producción.
2. La facturación electrónica, envío de email y campañas CRM son **simulación** (badge `[SIMULADO]`), pero deben cumplir todos los requisitos técnicos de la UI.
3. La **seguridad** es crítica: el frontend oculta/deshabilita por rol, pero el backend es la autoridad final.
4. El **log de auditoría** es de solo lectura y solo visible para `ADMIN`, `MANAGER`, `SUPERVISOR`.
