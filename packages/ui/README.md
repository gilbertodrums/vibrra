# `packages/ui` — Componentes UI Compartidos

Librería de componentes React compartidos entre `apps/web` y `apps/admin`.

## Stack
- Radix UI (primitivas accesibles)
- Tailwind CSS v4 (styling)
- Framer Motion (animaciones)

## Contenido previsto
- **Primitivas**: Button, Input, Modal, Toast, Avatar, Badge, Tooltip
- **Layout**: Card (glassmorphism), Grid, Stack, Separator
- **Feedback**: Spinner, Progress, Skeleton
- **Navegación**: Tabs, Dropdown, Command Menu
- **Design tokens**: paleta de colores, tipografía, radios de borde, sombras

## Paleta
- Base: `#FAF9F5` / `#1F1E1D`
- Acentos: `#FF6B6B`, `#4ECDC4`, `#FFE66D`, `#A78BFA`
- Estados: `#EF4444`, `#F59E0B`, `#10B981`

## Reglas
- Publicado como `@stton/ui` en el workspace.
- Todos los componentes con JSDoc en API pública.
- Accesibilidad: WAI-ARIA compliance vía Radix.
