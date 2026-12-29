# Design system

Used from version 3 on.

**Direction:** a tournament player's analysis notebook. Calm, dense and readable.
**Signature element:** the **game tape**, a strip with one mark per move, where mistakes stand out and link to the position.

## Component rule

The front end uses **shadcn/ui only**, themed with our palette ([decision 0001](decisions/0001-shadcn-ui.md)).

- Use a shadcn component when one exists.
- Build product components by composing shadcn components, Tailwind and our tokens.
- No other UI kit and no hardcoded colors.
- One exception: the chessboard itself uses `react-chessboard`, because shadcn has none. It takes its colors from our tokens.

## Theme tokens

Defined under `:root` and `.dark`, using shadcn's variable names.

| Token | Light | Dark |
|---|---|---|
| `--background` | `#F6F3EA` | `#171A18` |
| `--foreground` | `#1F241F` | `#ECE8DC` |
| `--card`, `--popover` | `#FFFDF7` | `#20241F` |
| `--card-foreground`, `--popover-foreground` | `#1F241F` | `#ECE8DC` |
| `--primary`, `--ring` | `#2F6B4F` | `#6FBF97` |
| `--primary-foreground` | `#FFFDF7` | `#10211A` |
| `--secondary`, `--muted`, `--accent` | `#EDE9DD` | `#2A2F29` |
| `--secondary-foreground`, `--accent-foreground` | `#1F241F` | `#ECE8DC` |
| `--muted-foreground` | `#575F57` | `#A5ADA3` |
| `--destructive` | `#A32B2B` | `#F07470` |
| `--border` | `#DDD7C6` | `#353B34` |
| `--input` | `#80867A` | `#6F776B` |
| `--radius` | `0.5rem` | — |

### Our extra tokens

Exposed to Tailwind with `@theme inline` (`--color-blunder: var(--blunder);`).

| Token | Light | Dark | Use |
|---|---|---|---|
| `--inaccuracy` | `#825B00` | `#E0B04A` | inaccuracy |
| `--mistake` | `#A04710` | `#EC8A4F` | mistake |
| `--blunder` | `#A32B2B` | `#F07470` | blunder |
| `--square-light` | `#E9E2CF` | `#B9B29E` | light square |
| `--square-dark` | `#8A9A7B` | `#5F6E55` | dark square |

Contrast was calculated for the main text pairs (at least 4.5:1) and for `--input` borders (at least 3:1). Board squares, and pieces on them, still need a visual check.

Each severity also has a symbol: `?!` inaccuracy, `?` mistake, `??` blunder.

## Typography and spacing

- **Text:** Source Sans 3. **Moves and FEN:** JetBrains Mono.
- **Scale:** 12, 14, 16, 20, 25, 31 px.
- **Spacing:** 4 px base (4, 8, 12, 16, 24, 32).
- **Depth:** thin borders only; remove default shadows.
- **Motion:** up to 200 ms; respect `prefers-reduced-motion`.

## Components

| Our component | Built from |
|---|---|
| `Board` | `react-chessboard` inside `Card` |
| `GameTape` | `Button`, `Tooltip` |
| `MoveList` | `ScrollArea`, `Table` |
| `SeverityBadge` | `Badge` |
| `BlindSpotCard` | `Card`, `Badge`, `Button` |
| `ExplanationPanel` | `Card`, `Alert` |
| `PuzzlePlayer` | `Card`, `Button` |
| `JobProgress` | `Progress` |
| `EmptyState` | `Empty` |

All need these states: loading, empty, error and keyboard focus.

## Screens

1. **Home:** the main blind spot and the "Train" button.
2. **Game:** board, tape, moves and explanation.
3. **Training:** one puzzle at a time.
4. **Games:** list and import.
