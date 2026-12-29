# Use only shadcn/ui on the front end

2026-12-29 · Accepted

## Context

The web interface needs accessible components and one consistent look.

## Decision

Use shadcn/ui exclusively, themed with our palette. The chessboard (`react-chessboard`) is the only exception.

## Consequences

- Tailwind CSS becomes part of the stack.
- Component code lives in our repository, so we maintain it.
- Product components are compositions of shadcn components.
