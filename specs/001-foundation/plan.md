# 001 · Plan

> **Status:** draft. Valid only after the [spec](spec.md) is approved.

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
| Monorepo | npm workspaces | comes with Node |
| Tests | Vitest | fast and works with TypeScript |
| Boundaries | lint rule for imports between layers | automates AC-3 |
| Environment | schema validated at startup | AC-5 |

## Risks

- Versions: check the documentation and compatibility of each library when installing.
- AC-7 can only be verified after a remote repository exists.
