# `apps/signaling` — Signaling Server

Servidor de señalización para WebRTC, presencia en tiempo real y gestión de salas.

## Stack
- **Runtime**: Node.js 22
- **Framework**: Fastify
- **Real-time**: Socket.IO con adaptador Redis
- **ORM**: Prisma (PostgreSQL 16)
- **Lenguaje**: TypeScript strict

## Responsabilidad
- Señalización WebRTC: intercambio de SDP offer/answer/ICE candidates
- Gestión de salas: creación, links firmados (JWT, 15 min), ciclo de vida
- Presencia en tiempo real: estados de usuario, disponibilidad, timers
- Autenticación: verificación de JWT con rotación cada 5 min
- Rate limiting: Redis token bucket por IP y por user_id
- Chat: mensajería en sala con sanitización server-side (DOMPurify)
- Audit logging: logs inmutables con hash chain, retención 90 días
- Mediación con mediasoup SFU cuando sala tiene >3 participantes (Fase 3)
