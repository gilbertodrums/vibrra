# Threat Model — S,tton (STRIDE)

> Análisis de amenazas siguiendo el framework STRIDE.
> Última revisión: 2026-05-01

---

## Alcance

Este modelo cubre todos los componentes del MVP (Fases 0-4):
- Web App, Admin Panel, Signaling Server, Native Agent
- Flujos de autenticación, control remoto, streaming y administración
- Datos en tránsito y en reposo

---

## Superficie de ataque

```mermaid
graph LR
    subgraph Internet
        A[Navegador del usuario]
        B[Navegador del admin]
    end

    subgraph DMZ
        C[CDN / Reverse Proxy]
    end

    subgraph Backend
        D[Signaling Server]
        E[PostgreSQL]
        F[Redis]
    end

    subgraph Máquina local
        G[Native Agent - Tauri]
    end

    A -->|HTTPS/WSS| C
    B -->|HTTPS/WSS| C
    C -->|Proxy| D
    D -->|TCP| E
    D -->|TCP| F
    A -->|WebRTC P2P| A
    A -->|WS local 127.0.0.1| G
```

---

## Matriz STRIDE

### S — Spoofing (Suplantación de identidad)

| ID | Amenaza | Componente | Probabilidad | Impacto | Mitigación |
|---|---|---|---|---|---|
| S1 | Suplantación de identidad de usuario | Auth | Media | Crítico | WebAuthn/passkeys obligatorio. Sin contraseñas. 2FA TOTP como backup. |
| S2 | Robo de token JWT de sala | Signaling | Media | Alto | JWT con expiración de 15 min, uso único, rotación a token de sesión. Bind a IP+User-Agent. |
| S3 | Suplantación del agente Tauri | Agent ↔ Web | Baja | Crítico | Token de un solo uso emitido por backend. WebSocket solo en 127.0.0.1. Verificación de firma Ed25519 del binario. |
| S4 | Man-in-the-middle en WebRTC | Streaming | Baja | Crítico | DTLS-SRTP nativo de WebRTC. Verificación de fingerprint de certificado DTLS vía signaling seguro. |
| S5 | Sesión de admin robada | Admin Panel | Baja | Crítico | Passkey + TOTP obligatorio para admin. Sesiones con TTL corto (15 min). Re-autenticación para acciones destructivas. |

### T — Tampering (Manipulación)

| ID | Amenaza | Componente | Probabilidad | Impacto | Mitigación |
|---|---|---|---|---|---|
| T1 | Inyección de comandos de input maliciosos | Agent | Media | Crítico | Cada evento de input firmado con clave de sesión. Whitelist de tipos de evento permitidos. Rate limit por evento. |
| T2 | Manipulación de mensajes de chat | Chat | Alta | Medio | DOMPurify server-side + escape en cliente. CSP + Trusted Types. Sanitización doble (server + client). |
| T3 | Modificación de logs de auditoría | Audit Logger | Baja | Crítico | Append-only en PostgreSQL (no UPDATE/DELETE). Hash chain: cada log incluye hash del anterior. Cifrado en reposo. |
| T4 | Tampering de assets estáticos | Web App | Media | Alto | SRI (Subresource Integrity) en todos los assets. CSP estricta. |
| T5 | Supply chain attack en dependencias | CI/CD | Media | Crítico | Pin exacto de versiones. `npm ci` + `cargo build --locked`. Socket.dev + Snyk en CI. Revisión manual de deps con <100 estrellas. |

### R — Repudiation (Repudio)

| ID | Amenaza | Componente | Probabilidad | Impacto | Mitigación |
|---|---|---|---|---|---|
| R1 | Usuario niega haber dado control remoto | Consent Module | Media | Alto | Consentimiento firmado digitalmente con timestamp + hash del documento. Almacenado inmutable en PostgreSQL. |
| R2 | Controlador niega acciones realizadas | Control Remoto | Media | Alto | Log inmutable (hash chain) de cada acción de input con: userId, timestamp, tipo de evento, firma de sesión. Retención 90 días. |
| R3 | Admin niega ban/expulsión | Admin Panel | Baja | Medio | Todas las acciones de admin logueadas con userId, timestamp, acción, target. Append-only. |

### I — Information Disclosure (Divulgación de información)

| ID | Amenaza | Componente | Probabilidad | Impacto | Mitigación |
|---|---|---|---|---|---|
| I1 | Fuga de contenido de pantalla capturada | Streaming | Media | Crítico | E2E encryption (DTLS-SRTP). Stream solo al controlador autorizado + observadores de la sala. No se almacena video. |
| I2 | Exposición de datos personales en logs | Audit Logger | Baja | Alto | Logs cifrados en reposo (AES-256). PII mínimo en logs: solo userId, nunca email/nombre real. |
| I3 | Filtración de tokens/secretos en código | Repositorio | Media | Crítico | Secretos en variables de entorno. `.env` en `.gitignore`. Escaneo de secretos en CI (gitleaks). |
| I4 | Metadata de sala accesible sin auth | Signaling | Media | Medio | Toda ruta protegida por JWT. No hay endpoints públicos excepto health check. |
| I5 | Observador escalando a información de input | Streaming | Baja | Alto | Observadores solo reciben video stream. Canal de input separado y exclusivo entre controlador y controlado. |

### D — Denial of Service (Denegación de servicio)

| ID | Amenaza | Componente | Probabilidad | Impacto | Mitigación |
|---|---|---|---|---|---|
| D1 | Flood de conexiones WebSocket | Signaling | Alta | Alto | Rate limiting por IP (Redis token bucket). Máximo de conexiones por IP. Cloudflare/WAF en frontal. |
| D2 | Flood de solicitudes de control remoto | Signaling | Media | Medio | Rate limit: máx 3 solicitudes/min por usuario. Cooldown tras rechazo (60s). |
| D3 | Creación masiva de salas | Room Manager | Media | Medio | Límite de salas activas por usuario (3). Limpieza automática de salas vacías (TTL 5 min). |
| D4 | WebRTC amplification attack | TURN/STUN | Media | Alto | coturn con autenticación (no relay anónimo). Límite de ancho de banda por sesión. Monitoreo de tráfico anómalo. |
| D5 | Resource exhaustion en el agent | Native Agent | Baja | Medio | Límite de FPS de captura (30fps máx). Timeout de sesión (4h máx). Límite de memoria del proceso. |

### E — Elevation of Privilege (Escalada de privilegios)

| ID | Amenaza | Componente | Probabilidad | Impacto | Mitigación |
|---|---|---|---|---|---|
| E1 | Observador escalando a controlador | Streaming / Signaling | Media | Crítico | Roles inmutables durante sesión. Verificación server-side de rol en cada acción de input. Canal de input separado del de video. |
| E2 | Usuario regular accediendo a panel admin | Admin Panel | Baja | Crítico | App separada (`apps/admin`). Verificación de rol admin en middleware. Requiere passkey + TOTP. |
| E3 | Escape del sandbox de Tauri | Native Agent | Baja | Crítico | Tauri 2 con permisos mínimos declarados. Rust con `#![deny(unsafe_code)]`. Solo acceso a APIs declaradas en `tauri.conf.json`. |
| E4 | SQL injection en queries de Prisma | PostgreSQL | Baja | Crítico | Prisma usa queries parametrizadas. No raw SQL sin sanitización. Validación de input con Zod en todo borde. |
| E5 | CSRF en acciones críticas | Web App | Media | Alto | SameSite=Strict en cookies. CSRF tokens. Verificación de Origin header. |

---

## Cumplimiento regulatorio

### GDPR / CCPA

| Requisito | Implementación |
|---|---|
| Consentimiento explícito | Modal de consentimientos al registro, firmado digitalmente, almacenado con hash |
| Derecho al olvido | Endpoint de eliminación de cuenta que purga datos personales (no logs anonimizados) |
| Minimización de datos | Solo se recolecta lo necesario. Pantalla se transmite en real-time, no se almacena |
| Portabilidad | Exportación de datos de usuario en formato JSON |
| Notificación de breach | Procedimiento documentado, notificación en <72h |
| Telemetría | Solo anonimizada, con consentimiento explícito, opt-out disponible |

### Captura de pantalla y control remoto

| Aspecto | Política |
|---|---|
| Consentimiento | Triple consentimiento: captura, control recíproco, telemetría |
| Grabación | NO se graba ni almacena video. Solo streaming en vivo |
| Logs de acciones | Se registran acciones de input (tipo + timestamp), no contenido de pantalla |
| Retención | Logs de control remoto: 90 días. Cifrados en reposo |
| Acceso a logs | Solo el usuario afectado y administradores con justificación |

---

## Matriz de riesgo consolidada

```
Impacto ↑
Crítico │ S1  T1  T5  │ S3  S4  I1  E1  E3
         │  E4  E5     │
Alto     │ D1  D4  T4  │ S2  I2  I5  R1  R2
         │              │
Medio    │ T2  D2  D3  │ I4  R3  D5
         │              │
Bajo     │              │
         └──────────────┴──────────────────→
           Media          Baja      Probabilidad
```

---

## Plan de respuesta a incidentes (resumen)

1. **Detección**: Alertas automáticas por anomalías en latencia, tráfico y errores.
2. **Contención**: Capacidad de revocar todas las sesiones de un usuario o sala en <1 min.
3. **Erradicación**: Baneo por `user_id` + device fingerprint. Rotación de claves de sesión.
4. **Recuperación**: Restauración desde backups cifrados. Verificación de integridad con hash chain.
5. **Post-mortem**: Documentación obligatoria en <48h. Actualización del threat model.
