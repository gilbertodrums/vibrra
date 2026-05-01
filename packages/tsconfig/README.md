# `packages/tsconfig` — Configuraciones TypeScript Compartidas

Archivos `tsconfig.json` base reutilizados por todas las apps y paquetes.

## Archivos previstos
- `base.json` — Config base: `strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`
- `nextjs.json` — Extiende base para apps Next.js
- `node.json` — Extiende base para apps Node.js (signaling)
- `library.json` — Extiende base para paquetes compartidos

## Reglas
- Publicado como `@stton/tsconfig` en el workspace.
- Toda app y paquete extiende desde aquí. No configs locales ad-hoc.
