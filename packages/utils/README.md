# `packages/utils` — Utilidades Compartidas

Funciones puras y utilidades reutilizadas por todas las apps del monorepo.

## Contenido previsto
- **Validación**: schemas Zod compartidos para input validation en bordes de confianza
- **Formateo**: formateo de fechas, duraciones, tamaños de archivo
- **Crypto helpers**: generación de tokens, hashing, verificación de firmas
- **Constants**: códigos de error, timeouts, límites

## Reglas
- Publicado como `@stton/utils` en el workspace.
- Solo funciones puras. Cero efectos secundarios.
- 100% de cobertura de tests (son funciones puras, no hay excusa).
- JSDoc en toda función exportada.
