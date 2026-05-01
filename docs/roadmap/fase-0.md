# Fase 0 — Monorepo + CI/CD + Auth + Landing

> Plan detallado con tareas atómicas.
> Prerequisito: aprobación de `/docs/architecture.md` y `/docs/threat-model.md`.

---

## Objetivo

Establecer la base técnica del proyecto: monorepo funcional, pipeline de CI/CD
seguro, sistema de autenticación con passkeys, y landing page pública.

## Criterios de "hecho"

- [ ] Monorepo con Turborepo: `build`, `dev`, `lint`, `test`, `typecheck` funcionan.
- [ ] CI en GitHub Actions: lint + test + audit + build en cada PR.
- [ ] `apps/web` con Next.js 15 + App Router corriendo en dev.
- [ ] `apps/signaling` con Fastify + health check corriendo en dev.
- [ ] Auth con WebAuthn/passkeys + 2FA TOTP funcional.
- [ ] Landing page pública con diseño acorde a la paleta definida.
- [ ] Docker Compose para PostgreSQL + Redis en desarrollo local.
- [ ] Cobertura de tests ≥85% en módulo de auth.

---

## Tareas atómicas

### Bloque 1: Infraestructura del monorepo (Estimación: 4h)

| # | Tarea | Archivos | Dependencia |
|---|---|---|---|
| 0.1 | Inicializar `apps/web` con Next.js 15 (App Router, TypeScript strict) | `apps/web/*` | — |
| 0.2 | Inicializar `apps/signaling` con Fastify + TypeScript | `apps/signaling/*` | — |
| 0.3 | Configurar `packages/config` con TSConfig base, ESLint flat config, Prettier | `packages/config/*` | — |
| 0.4 | Configurar `packages/types` con tipos compartidos iniciales | `packages/types/*` | 0.3 |
| 0.5 | Configurar `packages/ui` con Radix UI + Tailwind CSS v4 | `packages/ui/*` | 0.3 |
| 0.6 | Verificar que `turbo run build` y `turbo run dev` funcionan end-to-end | — | 0.1-0.5 |

### Bloque 2: CI/CD (Estimación: 3h)

| # | Tarea | Archivos | Dependencia |
|---|---|---|---|
| 0.7 | GitHub Actions: workflow de lint + typecheck en PR | `.github/workflows/ci.yml` | 0.6 |
| 0.8 | GitHub Actions: workflow de tests en PR | `.github/workflows/ci.yml` | 0.6 |
| 0.9 | GitHub Actions: `npm audit` + Socket.dev scan en PR | `.github/workflows/ci.yml` | 0.7 |
| 0.10 | GitHub Actions: build de producción en merge a `main` | `.github/workflows/ci.yml` | 0.7 |
| 0.11 | Configurar Dependabot con pin exacto de versiones | `.github/dependabot.yml` | — |
| 0.12 | Configurar gitleaks para escaneo de secretos | `.github/workflows/ci.yml` | 0.7 |

### Bloque 3: Base de datos y servicios locales (Estimación: 2h)

| # | Tarea | Archivos | Dependencia |
|---|---|---|---|
| 0.13 | Docker Compose con PostgreSQL 16 + Redis | `infra/docker/docker-compose.dev.yml` | — |
| 0.14 | Schema inicial de Prisma: User, Account, Session, ConsentRecord | `apps/signaling/prisma/schema.prisma` | 0.13 |
| 0.15 | Seed de base de datos con usuario admin de prueba | `apps/signaling/prisma/seed.ts` | 0.14 |
| 0.16 | Script npm para levantar servicios locales (`npm run services:up`) | `package.json` | 0.13 |

### Bloque 4: Autenticación (Estimación: 6h)

| # | Tarea | Archivos | Dependencia |
|---|---|---|---|
| 0.17 | Configurar Auth.js v5 con adapter de Prisma | `apps/web/src/lib/auth.ts` | 0.14 |
| 0.18 | Implementar registro con WebAuthn/passkeys | `apps/web/src/app/(auth)/register/*` | 0.17 |
| 0.19 | Implementar login con passkeys | `apps/web/src/app/(auth)/login/*` | 0.17 |
| 0.20 | Implementar 2FA TOTP como backup | `apps/web/src/app/(auth)/2fa/*` | 0.19 |
| 0.21 | Implementar verificación de email | `apps/web/src/app/(auth)/verify/*` | 0.17 |
| 0.22 | Implementar modal de consentimientos legales (3 consentimientos) | `apps/web/src/app/(auth)/consent/*` | 0.18 |
| 0.23 | Middleware de protección de rutas | `apps/web/src/middleware.ts` | 0.17 |
| 0.24 | Tests de auth: registro, login, 2FA, consentimientos (≥85% cobertura) | `apps/web/src/__tests__/auth/*` | 0.18-0.23 |

### Bloque 5: Landing page (Estimación: 4h)

| # | Tarea | Archivos | Dependencia |
|---|---|---|---|
| 0.25 | Configurar tipografía: Newsreader (titulares) + Inter (UI) con fallbacks | `apps/web/src/app/layout.tsx` | 0.1 |
| 0.26 | Implementar sistema de diseño: paleta, tokens, variables CSS | `packages/ui/src/tokens/*` | 0.5 |
| 0.27 | Hero section con glassmorphism + animaciones Framer Motion | `apps/web/src/app/(public)/page.tsx` | 0.25, 0.26 |
| 0.28 | Sección de features con iconografía y microinteracciones | `apps/web/src/app/(public)/page.tsx` | 0.27 |
| 0.29 | Footer con links legales + toggle dark/light mode | `apps/web/src/components/layout/*` | 0.26 |
| 0.30 | Verificación de hardware (navigator.deviceMemory) con banner informativo | `apps/web/src/components/hardware-check.tsx` | 0.1 |
| 0.31 | SEO: meta tags, Open Graph, structured data | `apps/web/src/app/layout.tsx` | 0.27 |

### Bloque 6: Signaling Server base (Estimación: 3h)

| # | Tarea | Archivos | Dependencia |
|---|---|---|---|
| 0.32 | Configurar Fastify con plugins: CORS, helmet, rate-limit | `apps/signaling/src/server.ts` | 0.2 |
| 0.33 | Health check endpoint (`GET /health`) | `apps/signaling/src/routes/health.ts` | 0.32 |
| 0.34 | Integrar Socket.IO con Redis adapter | `apps/signaling/src/socket.ts` | 0.32 |
| 0.35 | Middleware de autenticación JWT para Socket.IO | `apps/signaling/src/middleware/auth.ts` | 0.34 |
| 0.36 | Tests del signaling server: health, auth middleware (≥85%) | `apps/signaling/src/__tests__/*` | 0.32-0.35 |

---

## Dependencias entre bloques

```mermaid
graph TD
    B1[Bloque 1: Monorepo] --> B2[Bloque 2: CI/CD]
    B1 --> B3[Bloque 3: Base de datos]
    B3 --> B4[Bloque 4: Auth]
    B1 --> B5[Bloque 5: Landing]
    B1 --> B6[Bloque 6: Signaling base]
    B3 --> B6
```

## Estimación total: ~22 horas de desarrollo

## Riesgos identificados

| Riesgo | Probabilidad | Mitigación |
|---|---|---|
| Auth.js v5 + WebAuthn inestable | Media | Spike técnico en tarea 0.17 antes de comprometerse. Alternativa: implementación manual con `@simplewebauthn/server`. |
| Tailwind CSS v4 breaking changes | Baja | Pin exacto de versión. Consultar changelog antes de actualizar. |
| Turborepo cache issues con Tauri (futuro) | Media | Excluir `apps/agent` del cache de Turborepo desde el inicio. |
| Docker no disponible en máquina de dev | Baja | Documentar alternativa: PostgreSQL y Redis instalados localmente. |
