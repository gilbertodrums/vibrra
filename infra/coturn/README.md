# `infra/coturn` — Configuración TURN/STUN

Configuración del servidor coturn auto-hospedado para NAT traversal en WebRTC.

## Propósito
- Proveer TURN/STUN sin depender de servicios externos (Twilio, etc.)
- Control total sobre el relay de medios para cumplimiento de datos
- Autenticación obligatoria: no hay relay anónimo

## Contenido previsto
- `turnserver.conf` — Configuración de coturn
- `Dockerfile.coturn` — Imagen Docker para coturn
- Documentación de despliegue y monitoreo
