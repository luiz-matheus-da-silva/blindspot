# BlindSpot ♟️

An AI chess coach that finds **the mistakes you keep repeating** and turns each one into training.

> **Core rule:** Stockfish calculates, the AI only explains.

**Status:** foundation done (spec 001). Specifying the first chess rule (spec 002).

## Getting started

You need Node 24, pnpm (`corepack enable`) and Docker.

```bash
pnpm install
cp .env.example .env        # then choose a password
docker compose up -d --wait
pnpm check                  # types, lint and tests
pnpm start                  # http://127.0.0.1:3000/health
```

## Versions

1. Import games, analyze them with Stockfish and list the biggest mistakes.
2. Find blind spots and explain each mistake.
3. Web interface with puzzles and chat.

## Planned stack

TypeScript · Node 24 · Fastify · PostgreSQL · Neo4j · LangGraph.js · React · shadcn/ui

## Spec-driven development

No code without an approved spec.

```text
spec.md  →  plan.md  →  tasks.md  →  tests  →  code  →  verification
what        how         steps
```

Each step needs approval before the next one starts. The rules are in the [constitution](specs/constitution.md).

## Documents

| Document | Content |
|---|---|
| [Constitution](specs/constitution.md) | Principles every spec follows |
| [Product](specs/product.md) | Goal, scope, rules and scenarios |
| [Roadmap](specs/roadmap.md) | Kanban |
| [001 · Foundation](specs/001-foundation/spec.md) | First spec |
| [002 · Severity](specs/002-severity/spec.md) | Win chance and mistake severity |
| [Architecture](docs/architecture.md) | Layers, patterns, data and tests |
| [Design system](docs/design-system.md) | Colors, typography and components |
| [Decisions](docs/decisions/README.md) | What was chosen and why |

Built with Claude Code, with human specification, review and verification.
