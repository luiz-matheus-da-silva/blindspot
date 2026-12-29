# Architecture

Target architecture. Each part is built only when a spec asks for it.

## Overview

**Modular monolith with Clean Architecture** (ports and adapters). One API process and one worker.

```mermaid
flowchart LR
  Web[React] --> API[Fastify API]
  API --> PG[(PostgreSQL)]
  Worker --> PG
  Worker --> Lichess
  Worker --> SF[Stockfish]
  Worker --> LLM[AI model]
  Worker --> Neo[(Neo4j)]
  API --> Neo
```

```text
apps/
  api/        routes, schemas, composition root
  worker/     consumes the queue
  web/        React
packages/
  domain/          entities and rules, no libraries
  application/     one use case per file, ports
  infrastructure/  database, Stockfish, Lichess, AI
```

| Layer | May import |
|---|---|
| domain | nothing |
| application | domain |
| infrastructure | application, domain |
| api / worker | application, domain; infrastructure only in the composition root |

**Stack:** TypeScript, Node 24, Fastify 5, PostgreSQL, Neo4j (version 2), LangGraph.js (version 2), React + Vite, Tailwind CSS, shadcn/ui, Vitest, Testcontainers, Docker Compose. Check current versions when installing.

**Why two databases:** PostgreSQL holds the truth (games, jobs, puzzles). Neo4j is a projection used to find patterns and can be rebuilt. It only arrives in version 2.

## Design patterns and SOLID

| Pattern | Where | Purpose |
|---|---|---|
| Ports and Adapters | `ChessEngine`, `GameSource`, `Explainer` | Swap engine, source or model without changing rules |
| Strategy | One `ThemeDetector` per theme | Add a theme without changing the others |
| Repository | Games, evaluations, puzzles | Keep rules apart from SQL |
| Value Object | `Fen`, `WinChance`, `Severity` | Invalid values cannot exist |
| Pipeline | import → evaluate → classify → explain | Each step is testable and resumable |
| Database queue (`SKIP LOCKED`) | Jobs | Avoid extra infrastructure |
| Decorator | Cache and budget around `Explainer` | Keep them out of the explanation logic |

| SOLID | Application |
|---|---|
| S | One use case per file |
| O | New theme = new detector |
| L | Fake and real engine pass the same tests |
| I | Small ports named by need |
| D | Use cases do not know Fastify or the database |

**Not for now:** microservices, CQRS, event sourcing, DI container.

## Data and API

**PostgreSQL:** `games` (unique: source + external id), `moves`, `evaluations` (unique: fen + engine + depth), `mistakes`, `explanations`, `puzzles`, `puzzle_attempts`, `jobs`.

**Neo4j:** `(:Game)-[:HAS]->(:Mistake)-[:AT]->(:Position)`, `(:Mistake)-[:ABOUT]->(:Theme)`, `(:Game)-[:PLAYED]->(:Opening)`.

| Method | Route | Result |
|---|---|---|
| POST | `/imports` | 202 with the created job |
| GET | `/jobs/:id` | progress |
| GET | `/games` | paginated list |
| GET | `/games/:id` | moves, evaluations and mistakes |
| GET | `/blind-spots` | repeated themes with examples |
| GET | `/puzzles/next` | next puzzle |
| POST | `/puzzles/:id/attempts` | result and next date |
| POST | `/chat` | question about your data (version 3) |

Errors use `application/problem+json`.

## Tests and evaluation

| Level | Covers |
|---|---|
| Unit | severity, detectors, validator, spaced repetition |
| Contract | fake engine and real Stockfish |
| Integration | PostgreSQL and Neo4j with Testcontainers |
| HTTP | schemas and errors with `app.inject()` |
| E2E | import, see a mistake, solve a puzzle (Playwright) |
| AI evaluation | 50 reviewed cases, run on every prompt change |

Automated tests use a fake AI model, at no cost.
