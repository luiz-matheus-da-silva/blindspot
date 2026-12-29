# 001 · Plan

> **Status:** approved on 2026-12-29.

## Structure

```text
apps/api/                 buildApp, composition root, /health, env validation
packages/domain/          empty, with one example test
packages/application/     empty
packages/infrastructure/  empty
compose.yaml              PostgreSQL on 127.0.0.1
.github/workflows/ci.yml
```

`apps/worker` and `apps/web` are created only when a spec needs them.

## Choices

| Topic | Choice | Reason |
|---|---|---|
| Monorepo | pnpm workspaces | strict dependencies between packages |
| Tests | Vitest | fast and works with TypeScript |
| Boundaries | lint rule for imports between layers | automates AC-3 |
| Environment | schema validated at startup | AC-5 |

## Risks

- Versions: check the documentation and compatibility of each library when installing.
- TypeScript stays on 6.0: `typescript-eslint` does not support TypeScript 7 yet.
- AC-7 can only be verified after a remote repository exists.
