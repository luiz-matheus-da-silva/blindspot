# Product

> **Status:** proposal, waiting for approval (PC-01).

## Open decisions

| # | Question | Current assumption |
|---|---|---|
| D1 | Only Lichess in version 1? | Yes. Chess.com comes in version 3 |
| D2 | Is login needed? | Not until version 3 (local use, one user) |
| D3 | Which time controls? | Blitz, rapid and classical. No bullet |
| D4 | Language of the explanations? | English |
| D5 | Which AI model? | A cheap model through OpenRouter, set by environment variable |

## Goal and metrics

**Goal:** the player makes their most repeated mistakes less often.

| Metric | How to measure | Target |
|---|---|---|
| Explanations with an illegal or invented move | Automatic validator | 0 published |
| Correct explanations | Manual review of 50 cases | ≥ 90% |
| Precision of theme detectors | Labeled set of positions | ≥ 85% per theme |
| Time to analyze 50 games | Measured on your PC | Record a baseline before setting a target |
| AI cost per 50 games | Recorded tokens | Record a baseline before setting a target |

## Actors and glossary

**Actors:** player (uses the system), Lichess (provides games), Stockfish (calculates), AI model (explains).

| Term | Meaning | In code |
|---|---|---|
| Game | Imported game in PGN format | `Game` |
| Position | Board state in FEN | `Position` |
| Move | One move by one side | `Move` |
| Evaluation | Engine result for a position | `Evaluation` |
| Win chance | Evaluation converted to 0–100% | `WinChance` |
| Mistake | A move that loses win chance | `Mistake` |
| Severity | Inaccuracy, mistake or blunder | `Severity` |
| Theme | Reason for the mistake (hanging piece, fork) | `Theme` |
| Blind spot | A theme that repeats in your games | `BlindSpot` |
| Puzzle | Exercise created from your own mistake | `Puzzle` |

## Scope

**In:** import games, analyze, classify mistakes, show blind spots, explain, train with puzzles.

**Out:**

| Item | Comes back when |
|---|---|
| Playing against the computer | Never, there are plenty already |
| Help during a game in progress | Never, it is cheating |
| Native mobile app | The web version is in real use |
| Paid multi-user plans | Users ask for them |

## Business rules

**BR-01 — Import without duplicates.** Each game is saved once, identified by source + id.
✔ importing twice keeps 50 games · ✘ creating 100 records.

**BR-02 — Finished games only.** Games in progress and variants (such as Chess960) are ignored.
✔ a finished blitz game is imported · ✘ a game in progress is imported.

**BR-03 — Your moves only.** Opponent mistakes do not become blind spots.
✔ you play white, a mistake on white's move 12 counts · ✘ a black mistake counts.

**BR-04 — Severity.** Based on the drop in win chance, in percentage points (initial limits, to be calibrated):

| Drop | Severity |
|---|---|
| less than 10 | not a mistake |
| 10 to less than 20 | inaccuracy |
| 20 to less than 30 | mistake |
| 30 or more | blunder |

✔ 70% → 35% is a blunder · ✘ 70% → 65% appears as a mistake.

Initial formula (based on the one Lichess uses, check before implementing):
`winChance = 50 + 50 * (2 / (1 + exp(-0.00368208 * centipawns)) - 1)`

**BR-05 — Each position is analyzed once.** The result is stored by FEN + engine version + depth.
✔ the same opening in 20 games is calculated once · ✘ calculated 20 times.

**BR-06 — Blind spot.** The same theme in 3 or more different games among the last 50.
✔ missed fork in 4 games · ✘ 3 forks in the same game.

**BR-07 — Validated explanation.** Every move the AI mentions must be legal in the position and present in the engine analysis. If it fails, retry once; then show only the engine data.
✔ quotes the Stockfish line · ✘ quotes a move the engine did not calculate.

**BR-08 — Puzzle with a single solution.** A position becomes a puzzle only if the best move is clearly better than the second (initial gap: 20 points).
✔ only one move wins the queen · ✘ three equally good moves.

**BR-09 — Spaced repetition.** Right answer: returns in 1, 3, 7 and 21 days. Wrong answer: back to 1 day.

**BR-10 — AI budget.** There is a daily limit of calls. When reached, the system continues without new explanations.

## Acceptance scenarios

```gherkin
Scenario: importing again does not duplicate
  Given I imported 50 games
  When I import the same user again with no new games
  Then I still have 50 games

Scenario: the AI invents a move
  Given a mistake already analyzed by the engine
  When the explanation mentions an illegal move twice
  Then I see only the engine data, without the AI text

Scenario: Lichess limits the requests
  Given an import in progress
  When Lichess answers 429
  Then the job waits, retries and loses no saved game

Scenario: the process stops during analysis
  Given 20 of 50 games analyzed
  When the process restarts
  Then analysis continues with the remaining 30
```

## Non-functional requirements

- **Resilience:** jobs can resume; every external call has a timeout.
- **Lichess:** one request at a time; wait after a 429.
- **Security:** validate all input; secrets only in environment variables; PGN text (names, comments) is untrusted and does not go into the prompt.
- **Graph:** the AI never runs write Cypher; chat queries use a read-only user.
- **Observability:** structured logs with job id, tokens, cost and latency.
- **Accessibility:** keyboard support in the whole flow, WCAG AA contrast, errors never shown by color alone.
- **Licenses:** Stockfish is GPLv3. Run it as a separate process, do not commit the binary, and review the license before distributing. Avoid `chessground` (GPL-3.0); use `react-chessboard` (MIT). Check the `chess.js` license when installing.
