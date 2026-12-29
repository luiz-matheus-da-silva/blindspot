# 001 · Foundation

> **Status:** draft, waiting for approval. Card: PC-02.

## Problem

Before the first business rule, the project needs a place where it can be written, tested and protected from wrong dependencies.

## Expected result

Anyone who clones the repository installs the dependencies and runs all checks with a few commands.

## Acceptance criteria

| # | Given | When | Then |
|---|---|---|---|
| AC-1 | a fresh clone with Node 24 | I install the dependencies | it finishes without errors |
| AC-2 | the installed project | I run the check | types, lint and tests run with a single command |
| AC-3 | an import of `infrastructure` inside `domain` | I run the check | it fails and names the file |
| AC-4 | Docker running | I start the infrastructure | PostgreSQL is healthy and accepts only local connections |
| AC-5 | a required variable is missing | the API starts | it stops and names the variable |
| AC-6 | the API is running | I call `GET /health` | it answers 200 |
| AC-7 | a push to GitHub | CI runs | it runs the same check as AC-2 |

## Out of this spec

Chess rules, Stockfish, Lichess, Neo4j, AI, web interface and business tables.

## Open questions

1. Package manager: `npm` (current assumption) or `pnpm`?
2. Will the GitHub repository be public from the start? AC-7 depends on it.
