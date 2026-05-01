# Git Workflow & Branch Protection

> Configuración de referencia para el repositorio en GitHub.

---

## Convención de ramas

| Patrón                  | Uso                                                  | Ejemplo                           |
| ----------------------- | ---------------------------------------------------- | --------------------------------- |
| `main`                  | Rama principal protegida. Solo recibe merges vía PR. | —                                 |
| `fase-N/etapa-M-nombre` | Feature branch por etapa del roadmap                 | `fase-0/etapa-3-ci-cd`            |
| `fix/descripcion-corta` | Hotfixes                                             | `fix/jwt-rotation-race-condition` |
| `refactor/descripcion`  | Refactors aislados                                   | `refactor/extract-room-manager`   |

## Convención de commits

Conventional Commits estricto, enforceado por `commitlint` + Husky:

```
<type>(<scope>): <description>

[optional body]

[optional footer(s)]
```

**Tipos permitidos**: `feat`, `fix`, `chore`, `docs`, `ci`, `refactor`,
`test`, `perf`, `style`, `build`, `revert`.

**Header máximo**: 100 caracteres.

**Regla de oro**: un commit = un cambio lógico atómico.

---

## Branch Protection en `main`

> Configurar manualmente en GitHub → Settings → Branches → Branch
> protection rules → `main`.

### Settings exactos

| Setting                                   | Valor                                                                                                                                                                           | Razón                                 |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------- |
| **Require a pull request before merging** | ✅ Enabled                                                                                                                                                                      | No direct commits a main              |
| — Require approvals                       | 1 mínimo                                                                                                                                                                        | Code review obligatorio               |
| — Dismiss stale PR reviews on new push    | ✅                                                                                                                                                                              | Evita aprobar y luego cambiar código  |
| **Require status checks to pass**         | ✅ Enabled                                                                                                                                                                      | Gate de calidad                       |
| — Status checks requeridos                | `Lint (ubuntu-latest)`, `Lint (windows-latest)`, `Typecheck (ubuntu-latest)`, `Typecheck (windows-latest)`, `Build (ubuntu-latest)`, `Build (windows-latest)`, `Security Audit` | Todos deben pasar                     |
| — Require branches up to date             | ✅                                                                                                                                                                              | Merge siempre sobre main actualizado  |
| **Require conversation resolution**       | ✅                                                                                                                                                                              | No merge con review comments abiertos |
| **Do not allow bypassing**                | ✅                                                                                                                                                                              | Ni siquiera admins                    |
| **Restrict force pushes**                 | ✅ Block                                                                                                                                                                        | Historial inmutable                   |
| **Restrict deletions**                    | ✅ Block                                                                                                                                                                        | main no se borra                      |

### Status checks requeridos (lista exacta)

Estos nombres deben coincidir con los `name:` en `.github/workflows/ci.yml`:

1. `Lint (ubuntu-latest)`
2. `Lint (windows-latest)`
3. `Typecheck (ubuntu-latest)`
4. `Typecheck (windows-latest)`
5. `Build (ubuntu-latest)`
6. `Build (windows-latest)`
7. `Security Audit`

> **Nota**: `Test` y `Supply Chain (Socket.dev)` no son bloqueantes por
> ahora. Test es placeholder, y Socket.dev requiere configuración de API key.

---

## Flujo de trabajo por etapa

```mermaid
gitGraph
    commit id: "initial"
    branch fase-0/etapa-1-git-foundations
    commit id: "foundation files"
    commit id: "README + docs"
    commit id: "Turborepo config"
    commit id: "workspace structure"
    checkout main
    merge fase-0/etapa-1-git-foundations id: "PR #1 merge"
    branch fase-0/etapa-2-quality-tooling
    commit id: "engines field"
    commit id: "TSConfig presets"
    commit id: "ESLint + Prettier"
    commit id: "Husky + commitlint"
    checkout main
    merge fase-0/etapa-2-quality-tooling id: "PR #2 merge"
    branch fase-0/etapa-3-ci-cd
    commit id: "CI workflow"
    commit id: "Dependabot"
    commit id: "docs"
    checkout main
    merge fase-0/etapa-3-ci-cd id: "PR #3 merge"
```

---

## Checklist pre-merge

Antes de aprobar cualquier PR:

- [ ] Todos los status checks pasan en verde
- [ ] Sin `any`, `@ts-ignore`, ni `unwrap()` sin justificación
- [ ] Commits siguen Conventional Commits
- [ ] Cambios documentados (JSDoc/rustdoc en APIs públicas)
- [ ] Tests añadidos para código nuevo (cuando aplique)
- [ ] No se introducen dependencias sin revisión (si <100 ⭐ o <1 año)
- [ ] `npm audit` limpio (sin CVE high/critical)
- [ ] Review conversations resueltas

---

## Dependabot

Configurado en `.github/dependabot.yml`:

- **npm**: semanal (lunes 08:00 NZST)
  - devDependencies agrupadas en un solo PR
  - Deps críticas (`eslint`, `typescript`, `turbo`) como PRs individuales
  - Major versions excluidas de auto-update (revisión manual)
- **GitHub Actions**: semanal

## Supply Chain Security

- **Socket.dev**: verifica paquetes en cada PR
- **npm audit**: corre en CI con `--audit-level=high`
- **Pin exacto**: todas las dependencias con versión exacta (sin `^` ni `~`)
- **`npm ci`** en CI (respeta package-lock.json exactamente)
- **Revisión manual** de cualquier dependencia nueva con <100 estrellas o <1 año
