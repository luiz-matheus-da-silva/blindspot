# 002 · Win chance and severity

> **Status:** draft, waiting for approval. Card: PC-03. Rule: BR-04.

## Problem

The engine answers in centipawns or "mate in N". To find mistakes, the system needs one scale and one rule that says how bad a move was.

## Expected result

Pure functions in `packages/domain`: an engine score becomes a win chance, and two win chances become a severity.

## Definitions

- Scores are always from the point of view of **the player who moved**.
- `winChance = 50 + 50 * (2 / (1 + exp(-0.00368208 * cp)) - 1)`, with `cp` limited to ±1000.
- A forced mate counts as +1000 if the player mates, and -1000 if the player is mated.
- `drop = win chance before the move - win chance after it`.

The constant and the ±1000 mate value match the Lichess source code ([scalachess `eval.scala`](https://github.com/lichess-org/scalachess/blob/master/core/src/main/scala/eval.scala), checked on 2026-12-29).

## Acceptance criteria

| # | Given | When | Then |
|---|---|---|---|
| AC-1 | scores of 0, +100 and -100 | converted | 50.00, 59.10 and 40.90 |
| AC-2 | a score of +2500 | converted | same as +1000: 97.54 |
| AC-3 | the player has a forced mate | converted | 97.54 |
| AC-4 | the player is being mated | converted | 2.46 |
| AC-5 | a score that is not a finite integer | converted | it is rejected |
| AC-6 | a drop just below the first limit | classified | not a mistake |
| AC-7 | a drop exactly on a limit | classified | the higher severity |
| AC-8 | the win chance goes up | classified | not a mistake |

## Out of this spec

Running Stockfish, reading PGN, themes, and special treatment of mate sequences (Lichess judges them with separate rules).

## Open question: which limits?

BR-04 uses drops of **10, 20 and 30** points. Lichess uses 0.1, 0.2 and 0.3 on a scale from -1 to +1 ([`Advice.scala`](https://github.com/lichess-org/lila/blob/master/modules/tree/src/main/Advice.scala)), which is **5, 10 and 15** points on our scale.

| Option | Effect |
|---|---|
| **5 / 10 / 15** (recommended) | close to Lichess, so you can check results against it (PC-07) |
| 10 / 20 / 30 | only bigger mistakes appear; many Lichess blunders would be shown as mistakes or less |
