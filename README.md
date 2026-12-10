# Hotel PMS — Frontend

Sistema de gestión hotelera (PMS + CRM) para un hotel boutique de 50 habitaciones con restaurante, bar y alquiler de auditorio. Interfaz "Obsidian Hospitality OS".

## Stack

- React 19 + TypeScript (estricto)
- Vite 8 + Tailwind CSS v4
- TanStack Query v5 + React Router v7
- Prettier + ESLint (flat config)

## Backend

Spring Boot en `http://localhost:9090` (API REST base `/api`). Sin CORS: el consumo se hace vía proxy de Vite (`vite.config.ts`).

## Scripts

- `npm run dev` — servidor de desarrollo.
- `npm run build` — typecheck + build (`tsc -b && vite build`).
- `npm run lint` — ESLint.
- `npm run format` / `npm run format:check` — Prettier (escribe / verifica).
- `npm run preview` — previsualiza el build.

## Estado

- **Fase 0 — COMPLETADA (09/12/2026):** base técnica (tokens, fuentes, cliente HTTP, Router + TanStack Query, Prettier/ESLint).
- **Fase 1 — en desarrollo:** Login/sesión, layout Obsidian y Dashboard Bento.

## Documentación

- `docs/PROJECT.md` — proyecto, stack y paleta.
- `docs/BUSINESS_RULES.md` — contrato UI ↔ backend.
- `docs/TASKS.md` — roadmap por fases.
- `docs/DISENO_VISUAL_FRONTEND.md` — diseño, responsividad y 4 bocetos.
- `docs/INFORME_PROYECTO.md` — informe ejecutivo.
- `docs/BITACORA.md` — bitácora de sesiones.
- `AGENTS.md` — reglas y convenciones.

## Convenciones

- Dinero como `string` (o centavos); formateo con `Intl.NumberFormat('es-CO')`; cálculos en el backend.
- Fechas ISO `YYYY-MM-DD`; presentación en `America/Bogota`.
- Badge `[SIMULADO]` en flujos DIAN/email/campañas CRM.
- Commits: `tipo(alcance): descripción en español`.
