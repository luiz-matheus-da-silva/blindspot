# Constitution

Principles for every spec, plan and line of code. Changing one requires a record in `docs/decisions/`.

1. **Spec before code.** No implementation without an approved `spec.md`.
2. **The engine calculates, the AI explains.** No move or evaluation comes from the language model.
3. **Tests first.** Every acceptance criterion has a test or a described manual check.
4. **Dependencies point inward.** `domain` imports nothing; `application` imports only `domain`.
5. **Simple first.** A new pattern, library or service needs a requirement that justifies it.
6. **External input is not trusted.** PGN, API responses and model output are validated.
7. **No secrets in Git.** Only `.env.example` is versioned, without real values.
8. **No hidden cost.** Automated tests never call paid models; every AI call has a budget.
9. **Honesty.** Published metrics are measured; what was not verified is stated.

## Conventions

- Code, documents and commit messages are in English.
- One commit per task, without a `Co-Authored-By` line.
- One branch per spec, starting with 001: `spec/NNN-name`.
