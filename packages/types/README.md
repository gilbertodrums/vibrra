# `packages/types` — Tipos TypeScript Compartidos

Tipos TypeScript compartidos entre `apps/web`, `apps/admin` y `apps/signaling`.

## Contenido previsto
- Tipos de usuario: `User`, `UserRole`, `UserStatus`, `AvailabilityState`
- Tipos de sala: `Room`, `RoomMember`, `SessionState`, `InviteToken`
- Tipos de eventos Socket.IO: `ServerToClientEvents`, `ClientToServerEvents`
- Tipos de WebRTC: `SignalingMessage`, `ICECandidate`, `SDPOffer`, `SDPAnswer`
- Tipos de consentimiento: `ConsentRecord`, `ConsentType`
- Tipos de admin: `BanRecord`, `MetricsSnapshot`, `AuditLogEntry`

## Reglas
- Cero `any`. Todos los tipos explícitos.
- Exportar solo tipos e interfaces, nunca lógica de runtime.
- Publicado como `@stton/types` en el workspace.
