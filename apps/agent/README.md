# `apps/agent` — Native Agent (Tauri 2 + Rust)

Agente nativo multiplataforma para captura de pantalla e inyección de input.

## Stack
- **Framework**: Tauri 2
- **Lenguaje**: Rust con `#![deny(unsafe_code)]`
- **Captura de pantalla**: `scrap` o `xcap` (cross-platform)
- **Inyección de input**: `enigo` (mouse + teclado a nivel SO)
- **WebSocket**: `tokio-tungstenite` para comunicación local
- **Auto-update**: Tauri Updater con firma Ed25519

## Responsabilidad
- Capturar frames de pantalla del PC del usuario controlado
- Inyectar eventos de mouse y teclado recibidos del controlador
- Comunicarse con la web app vía WebSocket local (`127.0.0.1:PUERTO_EFÍMERO`)
- Autenticarse con token de un solo uso emitido por el backend
- Firmar cada acción con clave de sesión para verificación server-side
- Auto-actualizarse de forma segura

## Requisitos
- Binario objetivo: <10 MB
- Plataformas: Windows, macOS, Linux
- Zero trust: cada acción firmada y verificada
