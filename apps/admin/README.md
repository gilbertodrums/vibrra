# `apps/admin` — Panel de Administración

Dashboard de administración para monitoreo y moderación en tiempo real.

## Stack
- **Framework**: Next.js 15, App Router, React 19
- **Lenguaje**: TypeScript strict
- **Visualización**: D3.js (force-directed graph de salas activas)
- **Estado**: Zustand + TanStack Query + Socket.IO

## Responsabilidad
- Vista de malla en tiempo real de salas activas y conexiones
- Super-observador invisible en cualquier sala
- Expulsar / banear usuarios (por user_id + device fingerprint)
- Chat broadcast global y por sala con notificaciones toast
- Métricas en vivo: latencia P50/P95/P99, ancho de banda, usuarios concurrentes, errores/min

## Acceso
- Requiere rol `admin` verificado server-side
- Autenticación: passkey + TOTP obligatorio
- App separada de `apps/web` por aislamiento de seguridad
