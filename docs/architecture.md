# Arquitectura — S,tton

> Modelo C4: Contexto → Contenedores → Componentes

---

## Nivel 1 — Contexto del Sistema

```mermaid
C4Context
    title Diagrama de Contexto — S,tton

    Person(host, "Host", "Crea salas y controla PCs remotos")
    Person(participant, "Participante", "Se une a salas, cede control de su PC")
    Person(observer, "Observador", "Ve sesiones activas en modo read-only")
    Person(admin, "Administrador", "Monitorea, modera y gestiona la plataforma")

    System(stton, "S,tton Platform", "Plataforma de control remoto colaborativo en tiempo real")

    System_Ext(email, "Servicio de Email", "Envío de verificación y notificaciones")
    System_Ext(coturn, "coturn (TURN/STUN)", "Relay para NAT traversal en WebRTC")

    Rel(host, stton, "Crea salas, controla PCs", "HTTPS / WSS / WebRTC")
    Rel(participant, stton, "Se une a salas, cede control", "HTTPS / WSS / WebRTC")
    Rel(observer, stton, "Observa sesiones", "HTTPS / WSS / WebRTC")
    Rel(admin, stton, "Administra plataforma", "HTTPS / WSS")
    Rel(stton, email, "Envía emails", "SMTP / API")
    Rel(stton, coturn, "NAT traversal", "TURN/STUN")
```

### Actores

| Actor | Descripción | Nivel de confianza |
|---|---|---|
| Host | Crea salas, inicia sesiones de control remoto | Autenticado (passkey) |
| Participante | Se une vía link firmado, puede ceder control de su PC | Autenticado (passkey) |
| Observador | Solo recibe stream de video, sin interacción | Autenticado (passkey) |
| Administrador | Super-observador invisible, puede banear/expulsar | Autenticado (passkey + TOTP) |

---

## Nivel 2 — Contenedores

```mermaid
C4Container
    title Diagrama de Contenedores — S,tton

    Person(user, "Usuario", "Host / Participante / Observador")
    Person(admin, "Admin", "Administrador de plataforma")

    System_Boundary(stton, "S,tton Platform") {
        Container(web, "Web App", "Next.js 15 / React 19", "UI principal: auth, salas, lobby, streaming")
        Container(admin_app, "Admin Panel", "Next.js 15 / React 19", "Dashboard de administración con métricas en vivo")
        Container(signaling, "Signaling Server", "Fastify / Socket.IO / Node 22", "Señalización WebRTC, presencia, chat")
        Container(agent, "Native Agent", "Tauri 2 / Rust", "Captura de pantalla e inyección de input")
        ContainerDb(postgres, "PostgreSQL 16", "SQL", "Usuarios, salas, logs, consentimientos")
        ContainerDb(redis, "Redis", "Key-Value", "Presencia, caché, pub/sub, rate limiting")
    }

    System_Ext(coturn, "coturn", "TURN/STUN server")
    System_Ext(email, "Email Service", "SMTP")

    Rel(user, web, "Usa", "HTTPS")
    Rel(admin, admin_app, "Administra", "HTTPS")
    Rel(web, signaling, "Señalización + presencia", "WSS (Socket.IO)")
    Rel(admin_app, signaling, "Métricas + moderación", "WSS (Socket.IO)")
    Rel(web, agent, "Control de input", "WS local 127.0.0.1")
    Rel(signaling, postgres, "Lee/Escribe", "TCP 5432")
    Rel(signaling, redis, "Presencia + pub/sub", "TCP 6379")
    Rel(web, coturn, "NAT traversal", "UDP/TCP")
    Rel(signaling, email, "Verificación", "SMTP/API")
```

### Detalle por contenedor

#### `apps/web` — Web App
- **Tech**: Next.js 15, App Router, React 19, TypeScript strict
- **Styling**: Tailwind CSS v4 + Radix UI + Framer Motion
- **Estado**: Zustand (UI local), TanStack Query (servidor), Socket.IO (real-time)
- **Responsabilidad**: Toda la UI de usuario final — auth, salas, lobby, streaming, chat

#### `apps/admin` — Admin Panel
- **Tech**: Next.js 15, React 19, TypeScript strict
- **Visualización**: D3.js (force-directed graph de salas)
- **Responsabilidad**: Monitoreo en tiempo real, moderación, métricas

#### `apps/signaling` — Signaling Server
- **Tech**: Node.js 22, Fastify, Socket.IO con adaptador Redis
- **Responsabilidad**: Señalización WebRTC (offer/answer/ICE), gestión de salas, presencia, rate limiting, JWT

#### `apps/agent` — Native Agent
- **Tech**: Tauri 2, Rust
- **Captura**: `scrap` o `xcap` (cross-platform)
- **Input**: `enigo` (mouse/teclado a nivel SO)
- **Comunicación**: WebSocket local `127.0.0.1:PUERTO_EFÍMERO`, token de un solo uso
- **Binario objetivo**: <10 MB

---

## Nivel 3 — Componentes

### Web App — Componentes

```mermaid
C4Component
    title Componentes — Web App (apps/web)

    Container_Boundary(web, "Web App") {
        Component(auth, "Auth Module", "Auth.js v5", "WebAuthn/passkeys + TOTP 2FA")
        Component(room, "Room Module", "React + Zustand", "Creación de salas, links firmados, lobby")
        Component(stream, "Streaming Module", "WebRTC API", "Conexión peer, renderizado de stream")
        Component(presence, "Presence Module", "Socket.IO Client", "Estado de usuarios, timers, disponibilidad")
        Component(chat, "Chat Module", "Socket.IO + DOMPurify", "Mensajería en sala con sanitización")
        Component(hw_check, "Hardware Check", "navigator.deviceMemory", "Verificación de requisitos mínimos")
        Component(consent, "Consent Module", "React Forms", "Consentimientos legales firmados digitalmente")
        Component(ui, "UI Layer", "Radix + Tailwind + Framer", "Componentes visuales, glassmorphism, animaciones")
    }

    Rel(auth, room, "Usuario autenticado")
    Rel(room, presence, "Estado de sala")
    Rel(room, stream, "Inicia sesión de streaming")
    Rel(stream, presence, "Actualiza sub-estado")
    Rel(chat, presence, "Lee estado de usuarios")
    Rel(ui, auth, "Renderiza")
    Rel(ui, room, "Renderiza")
    Rel(ui, stream, "Renderiza")
```

### Signaling Server — Componentes

```mermaid
C4Component
    title Componentes — Signaling Server (apps/signaling)

    Container_Boundary(sig, "Signaling Server") {
        Component(auth_mw, "Auth Middleware", "JWT + Fastify hooks", "Verificación de tokens, rotación cada 5 min")
        Component(room_mgr, "Room Manager", "Fastify + Redis", "Ciclo de vida de salas, links firmados")
        Component(presence_svc, "Presence Tracker", "Socket.IO + Redis adapter", "Estado en tiempo real de usuarios")
        Component(webrtc_sig, "WebRTC Signaling", "Socket.IO", "Intercambio de offer/answer/ICE candidates")
        Component(rate_limiter, "Rate Limiter", "Redis token bucket", "Límites por IP y por user_id")
        Component(chat_svc, "Chat Service", "Socket.IO + sanitización", "Mensajes con DOMPurify server-side")
        Component(audit_log, "Audit Logger", "PostgreSQL append-only", "Logs inmutables con hash chain")
    }

    Rel(auth_mw, room_mgr, "Autoriza acceso")
    Rel(room_mgr, presence_svc, "Registra usuarios")
    Rel(room_mgr, webrtc_sig, "Coordina señalización")
    Rel(rate_limiter, auth_mw, "Pre-filtro")
    Rel(chat_svc, room_mgr, "Mensajes por sala")
    Rel(audit_log, room_mgr, "Registra acciones")
```

### Native Agent — Componentes

```mermaid
C4Component
    title Componentes — Native Agent (apps/agent)

    Container_Boundary(agent, "Native Agent (Tauri 2 + Rust)") {
        Component(capture, "Screen Capture", "scrap/xcap", "Captura de frames cross-platform")
        Component(input, "Input Injector", "enigo", "Mouse y teclado a nivel SO")
        Component(ws_client, "WS Client", "tokio-tungstenite", "WebSocket local autenticado")
        Component(session, "Session Manager", "Rust", "Firma de acciones, clave de sesión")
        Component(updater, "Auto Updater", "Tauri Updater", "Actualizaciones firmadas con Ed25519")
    }

    Rel(ws_client, session, "Verifica token")
    Rel(session, capture, "Autoriza captura")
    Rel(session, input, "Autoriza inyección")
    Rel(updater, ws_client, "Notifica versión")
```

---

## Flujos críticos

### Flujo 1: Solicitud de control remoto

```mermaid
sequenceDiagram
    participant H as Host (Controlador)
    participant S as Signaling Server
    participant P as Participante (Controlado)
    participant A as Agent (Tauri en PC del Participante)

    H->>S: requestControl(targetUserId)
    S->>S: Verificar JWT + rate limit + permisos
    S->>P: controlRequest(fromUser, timeout: 30s)
    P->>P: Modal "¿Aceptas?" (30s timeout)
    alt Acepta
        P->>S: acceptControl(sessionToken)
        S->>S: Generar claves de sesión únicas
        S->>H: controlAccepted(sessionKey, ICE config)
        S->>P: startCapture(sessionKey)
        P->>A: activateCapture(sessionKey) [WS local]
        A->>A: Verificar firma de sessionKey
        A-->>P: captureReady
        P->>S: peerReady(SDP offer)
        S->>H: relayOffer(SDP)
        H->>S: relayAnswer(SDP)
        S->>P: relayAnswer(SDP)
        Note over H,P: WebRTC P2P establecido (DTLS-SRTP)
        H->>A: inputEvents (via signaling relay → WS local)
        A->>A: Verificar firma por evento, ejecutar input
    else Rechaza o timeout
        P->>S: rejectControl / timeout
        S->>H: controlRejected(reason)
    end
```

### Flujo 2: Unirse como observador

```mermaid
sequenceDiagram
    participant O as Observador
    participant S as Signaling Server
    participant SFU as mediasoup SFU

    O->>S: joinAsObserver(roomId, sessionId)
    S->>S: Verificar JWT + sesión activa
    alt Sala con ≤3 participantes
        S->>O: connectPeer(SDP offer del emisor)
        Note over O: WebRTC P2P directo (solo video, sin input)
    else Sala con >3 participantes
        S->>SFU: createConsumer(observerId)
        SFU->>O: mediaStream (SFU relay)
    end
    O->>O: Renderiza stream read-only + botón "Salir"
```

---

## Decisiones de diseño clave

| Decisión | Alternativa descartada | Razón |
|---|---|---|
| WebRTC P2P para 1:1 | Siempre SFU | Menor latencia y complejidad para el caso común |
| mediasoup para >3 participantes | Janus, LiveKit | Mejor documentación, control total, sin vendor lock-in |
| coturn auto-hospedado | Twilio TURN | Control total, sin dependencia externa, cumplimiento de datos |
| Auth.js + WebAuthn | Clerk, Auth0 | Sin vendor lock-in, passkeys como estándar |
| Tauri 2 | Electron | Binario <10MB vs >100MB, mejor seguridad por sandbox de Rust |
| Zustand + TanStack Query | Redux, SWR | Zustand es mínimo para UI, TQ es superior para server state |
| Socket.IO con Redis adapter | Raw WebSockets | Reconexión automática, rooms nativas, escalado horizontal |
| PostgreSQL + Prisma | MongoDB, Drizzle | SQL para datos relacionales + logs auditables, Prisma por DX |

---

## Paquetes compartidos

| Paquete | Propósito |
|---|---|
| `@stton/types` | Tipos TypeScript compartidos entre web, admin y signaling |
| `@stton/config` | Configuraciones compartidas: ESLint, TSConfig, Prettier |
| `@stton/ui` | Componentes UI compartidos entre web y admin |
| `@stton/utils` | Utilidades puras: validación, formateo, crypto helpers |
