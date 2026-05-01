# `infra/docker` — Configuración Docker

Archivos Docker para entornos de desarrollo y producción.

## Contenido previsto
- `docker-compose.dev.yml` — PostgreSQL 16 + Redis para desarrollo local
- `docker-compose.prod.yml` — Stack completo para producción (futuro)
- `Dockerfile.signaling` — Imagen para el signaling server
- `Dockerfile.web` — Imagen para la web app (Next.js standalone)

## Uso en desarrollo
```bash
# Desde la raíz del monorepo
npm run services:up    # Levanta PostgreSQL + Redis
npm run services:down  # Detiene los servicios
```
