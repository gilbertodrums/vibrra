# `apps/web` — Web App

Aplicación principal de usuario final.

## Stack
- **Framework**: Next.js 15, App Router, React 19
- **Lenguaje**: TypeScript (strict + noUncheckedIndexedAccess + exactOptionalPropertyTypes)
- **Styling**: Tailwind CSS v4 + Radix UI + Framer Motion
- **Estado**: Zustand (UI local), TanStack Query (servidor), Socket.IO (real-time)
- **Auth**: Auth.js v5 con WebAuthn/passkeys + 2FA TOTP

## Responsabilidad
- Autenticación y registro con passkeys
- Lobby de sala con grid de avatares y estados de disponibilidad
- Streaming de pantalla vía WebRTC
- Chat en sala
- Consentimientos legales
- Verificación de hardware del cliente
- Landing page pública

## Paleta de colores
- Base: `#FAF9F5` (claro) / `#1F1E1D` (oscuro)
- Acentos: coral `#FF6B6B`, cyan `#4ECDC4`, amarillo `#FFE66D`, lavanda `#A78BFA`
- Estados: rojo `#EF4444`, amarillo `#F59E0B`, verde `#10B981`
