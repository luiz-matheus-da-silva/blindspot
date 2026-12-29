# Design system

Used from version 3 on.

**Direction:** a tournament player's analysis notebook. Calm, dense and readable.
**Signature element:** the **game tape**, a strip with one mark per move, where mistakes stand out and link to the position.

## Colors

| Token | Light | Dark | Use |
|---|---|---|---|
| `--paper` | `#F6F3EA` | `#171A18` | background |
| `--sheet` | `#FFFDF7` | `#20241F` | cards |
| `--ink` | `#1F241F` | `#ECE8DC` | text |
| `--pencil` | `#5C645C` | `#A5ADA3` | secondary text |
| `--felt` | `#2F6B4F` | `#6FBF97` | main action |
| `--inaccuracy` | `#8A6100` | `#E0B04A` | inaccuracy |
| `--mistake` | `#A84B12` | `#EC8A4F` | mistake |
| `--blunder` | `#A32B2B` | `#F07470` | blunder |
| `--square-light` | `#E9E2CF` | `#B9B29E` | light square |
| `--square-dark` | `#8A9A7B` | `#5F6E55` | dark square |

Check the contrast of each pair before using it.

Each severity also has a symbol: `?!` inaccuracy, `?` mistake, `??` blunder.

## Typography and spacing

- **Text:** Source Sans 3. **Moves and FEN:** JetBrains Mono.
- **Scale:** 12, 14, 16, 20, 25, 31 px.
- **Spacing:** 4 px base (4, 8, 12, 16, 24, 32).
- **Radius:** 4 px controls, 8 px cards.
- **Depth:** thin borders only, no shadows.
- **Motion:** up to 200 ms; respect `prefers-reduced-motion`.

## Components

`Board`, `GameTape`, `MoveList`, `SeverityBadge`, `BlindSpotCard`, `ExplanationPanel`, `PuzzlePlayer`, `JobProgress`, `EmptyState`.

All need these states: loading, empty, error and keyboard focus.

## Screens

1. **Home:** the main blind spot and the "Train" button.
2. **Game:** board, tape, moves and explanation.
3. **Training:** one puzzle at a time.
4. **Games:** list and import.
