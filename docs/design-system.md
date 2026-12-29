# Design system

Usado a partir da versão 3.

## Design system

**Direção:** caderno de análise de um jogador de torneio. Calmo, denso e legível.
**Elemento próprio:** a **fita da partida**, uma faixa com um traço por lance, em que os erros aparecem marcados e levam à posição.

### Cores

| Token | Claro | Escuro | Uso |
|---|---|---|---|
| `--paper` | `#F6F3EA` | `#171A18` | fundo |
| `--sheet` | `#FFFDF7` | `#20241F` | cartões |
| `--ink` | `#1F241F` | `#ECE8DC` | texto |
| `--pencil` | `#5C645C` | `#A5ADA3` | texto secundário |
| `--felt` | `#2F6B4F` | `#6FBF97` | ação principal |
| `--inaccuracy` | `#8A6100` | `#E0B04A` | imprecisão |
| `--mistake` | `#A84B12` | `#EC8A4F` | erro grave |
| `--blunder` | `#A32B2B` | `#F07470` | capivara |
| `--square-light` | `#E9E2CF` | `#B9B29E` | casa clara |
| `--square-dark` | `#8A9A7B` | `#5F6E55` | casa escura |

Conferir o contraste de cada par antes de usar.

Cada severidade tem também um símbolo: `?!` imprecisão, `?` erro grave, `??` capivara.

### Tipografia e espaço

- **Texto:** Source Sans 3. **Lances e FEN:** JetBrains Mono.
- **Escala:** 12, 14, 16, 20, 25, 31 px.
- **Espaço:** base de 4 px (4, 8, 12, 16, 24, 32).
- **Raio:** 4 px controles, 8 px cartões.
- **Profundidade:** somente bordas finas, sem sombras.
- **Movimento:** até 200 ms; respeitar `prefers-reduced-motion`.

### Componentes

`Board`, `GameTape`, `MoveList`, `SeverityBadge`, `BlindSpotCard`, `ExplanationPanel`, `PuzzlePlayer`, `JobProgress`, `EmptyState`.

Todos precisam de estados: carregando, vazio, erro e foco de teclado.

### Telas

1. **Início:** o ponto cego principal e o botão "Treinar".
2. **Partida:** tabuleiro, fita, lances e explicação.
3. **Treino:** um puzzle por vez.
4. **Partidas:** lista e importação.
