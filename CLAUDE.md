# BlindSpot

Spec-driven development. Before any task, read `specs/constitution.md` and the active spec.

- Order: `spec.md` → `plan.md` → `tasks.md` → tests → code. Ask for approval between steps.
- Active spec: `specs/001-foundation/` (approved, waiting for your verification).
- If the code must differ from the spec, update the spec first and ask for approval.
- Everything in the repository is written in English.
- Front end: shadcn/ui only, with our tokens. See `docs/design-system.md`.
- Commits have no `Co-Authored-By` line.

## Commands

- `pnpm check` runs types, lint and tests. Run it before every commit.
