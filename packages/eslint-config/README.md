# `packages/eslint-config` — Configuración ESLint Compartida

ESLint v9 flat config reutilizado por todas las apps y paquetes.

## Archivos previstos
- `base.js` — Reglas base para todo el monorepo
- `nextjs.js` — Extiende base con reglas de Next.js y React
- `node.js` — Extiende base con reglas para Node.js

## Reglas
- Publicado como `@stton/eslint-config` en el workspace.
- ESLint v9 con flat config (sin `.eslintrc`).
- Toda app y paquete importa desde aquí.
