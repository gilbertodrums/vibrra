# S,tton

> Plataforma de control remoto colaborativo en tiempo real.

<!-- Badges -->
![CI](https://img.shields.io/badge/CI-pending-lightgrey)
![License](https://img.shields.io/badge/license-TBD-lightgrey)
![Version](https://img.shields.io/badge/version-0.0.0--dev-lightgrey)

---

## Descripción

S,tton es una plataforma que permite a equipos colaborar en tiempo real
mediante control remoto seguro de escritorio, con soporte para observadores,
chat en sala, y un panel de administración con métricas en vivo.

**Stack principal**: Next.js 15 · Tauri 2 + Rust · Fastify · Socket.IO · WebRTC · PostgreSQL · Redis

## Requisitos previos

| Herramienta | Versión mínima | Verificar con |
|---|---|---|
| Node.js | 24.12.0 (ver `.nvmrc`) | `node --version` |
| npm | 10.0.0+ | `npm --version` |
| Git | 2.40+ | `git --version` |
| Docker | 24.0+ | `docker --version` |
| Docker Compose | 2.20+ | `docker compose version` |

## Setup en 3 comandos

```bash
# 1. Clonar e instalar dependencias
git clone <repo-url> && cd stton
npm install

# 2. Levantar servicios locales (PostgreSQL + Redis)
npm run services:up

# 3. Iniciar todos los servicios en modo desarrollo
npm run dev
```

## Estructura del monorepo

```
S,tton/
├── apps/
│   ├── web/            # UI principal (Next.js 15, React 19)
│   ├── admin/          # Panel de administración (Next.js 15)
│   ├── agent/          # Agente nativo (Tauri 2 + Rust)
│   └── signaling/      # Servidor de señalización (Fastify + Socket.IO)
├── packages/
│   ├── tsconfig/       # Configuraciones TypeScript compartidas
│   ├── eslint-config/  # Configuración ESLint compartida
│   ├── ui/             # Componentes UI compartidos (Radix + Tailwind)
│   ├── types/          # Tipos TypeScript compartidos
│   └── utils/          # Utilidades puras compartidas
├── infra/
│   ├── docker/         # Docker Compose y Dockerfiles
│   └── coturn/         # Configuración TURN/STUN
├── tools/
│   └── scripts/        # Scripts de CI/CD y desarrollo
└── docs/               # Documentación técnica
```

## Scripts disponibles

| Comando | Descripción |
|---|---|
| `npm run dev` | Inicia todos los servicios en desarrollo |
| `npm run build` | Build de producción de todas las apps |
| `npm run lint` | Ejecuta ESLint en todo el monorepo |
| `npm run typecheck` | Verificación de tipos TypeScript |
| `npm run test` | Ejecuta todos los tests |
| `npm run format` | Formatea código con Prettier |
| `npm run services:up` | Levanta PostgreSQL + Redis (Docker) |
| `npm run services:down` | Detiene servicios Docker |

## Documentación

- [Arquitectura (C4)](./docs/architecture.md)
- [Threat Model (STRIDE)](./docs/threat-model.md)
- [Roadmap — Fase 0](./docs/roadmap/fase-0.md)

## Licencia

[Por definir](./LICENSE)
