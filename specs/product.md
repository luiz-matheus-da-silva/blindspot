# Produto

> **Status:** proposta, aguardando aprovação (PC-01).

## Decisões em aberto

| # | Pergunta | Suposição atual |
|---|---|---|
| D1 | Só Lichess na versão 1? | Sim. Chess.com entra na versão 3 |
| D2 | Precisa de login? | Não até a versão 3 (uso local, um usuário) |
| D3 | Quais ritmos analisar? | Blitz, rápida e clássica. Sem bullet |
| D4 | Idioma das explicações? | Português do Brasil |
| D5 | Qual modelo de IA? | Um modelo barato via OpenRouter, definido por variável de ambiente |

## Objetivo e métricas

**Objetivo:** o jogador reduzir os erros que mais repete.

| Métrica | Como medir | Alvo |
|---|---|---|
| Explicações com lance inválido ou inventado | Validador automático | 0 publicadas |
| Explicações corretas | Revisão manual de 50 casos | ≥ 90% |
| Precisão dos detectores de tema | Conjunto rotulado de posições | ≥ 85% por tema |
| Tempo para analisar 50 partidas | Medido no seu PC | Registrar a base antes de definir meta |
| Custo de IA por 50 partidas | Tokens registrados | Registrar a base antes de definir meta |

## Atores e glossário

**Atores:** jogador (usa o sistema), Lichess (fornece partidas), Stockfish (calcula), modelo de IA (explica).

| Termo | Significado | No código |
|---|---|---|
| Partida | Jogo importado, em formato PGN | `Game` |
| Posição | Estado do tabuleiro, em FEN | `Position` |
| Lance | Um movimento de um lado | `Move` |
| Avaliação | Resultado do motor para uma posição | `Evaluation` |
| Chance de vitória | Avaliação convertida para 0–100% | `WinChance` |
| Erro | Lance que perde chance de vitória | `Mistake` |
| Imprecisão / Erro grave / Capivara | Níveis de um erro | `Severity` |
| Tema | Motivo do erro (peça pendurada, garfo) | `Theme` |
| Ponto cego | Tema que se repete nas suas partidas | `BlindSpot` |
| Puzzle | Exercício criado de um erro seu | `Puzzle` |

## Escopo

**Dentro:** importar partidas, analisar, classificar erros, mostrar pontos cegos, explicar, treinar com puzzles.

**Fora:**

| Item | Volta quando |
|---|---|
| Jogar contra o computador | Nunca, já existe de sobra |
| Ajuda durante partida em andamento | Nunca, é trapaça |
| Aplicativo mobile nativo | A versão web estiver em uso real |
| Multiusuário com pagamento | Houver usuários pedindo |

## Regras de negócio

**RN-01 — Importação sem duplicar.** Cada partida é salva uma vez, identificada por origem + id.
✔ importar duas vezes mantém 50 partidas · ✘ criar 100 registros.

**RN-02 — Só partidas terminadas.** Partidas em andamento e variantes (ex.: Chess960) são ignoradas.
✔ blitz terminada entra · ✘ partida em andamento entra.

**RN-03 — Só os seus lances.** Erros do adversário não viram pontos cegos.
✔ você de brancas, erro no lance 12 das brancas conta · ✘ erro das pretas conta.

**RN-04 — Severidade.** Pela queda na chance de vitória, em pontos percentuais (limites iniciais, calibrar):

| Queda | Severidade |
|---|---|
| menos de 10 | não é erro |
| 10 a menos de 20 | imprecisão |
| 20 a menos de 30 | erro grave |
| 30 ou mais | capivara |

✔ 70% → 35% é capivara · ✘ 70% → 65% aparece como erro.

Fórmula inicial (baseada na usada pelo Lichess, conferir antes de implementar):
`chance = 50 + 50 * (2 / (1 + exp(-0.00368208 * centipawns)) - 1)`

**RN-05 — Posição analisada uma vez.** O resultado é guardado por FEN + versão do motor + profundidade.
✔ a mesma abertura em 20 partidas é calculada uma vez · ✘ calculada 20 vezes.

**RN-06 — Ponto cego.** Mesmo tema em 3 ou mais partidas diferentes entre as últimas 50.
✔ garfo ignorado em 4 partidas · ✘ 3 garfos na mesma partida.

**RN-07 — Explicação validada.** Todo lance citado pela IA deve ser legal na posição e existir na análise do motor. Se falhar, tenta uma vez mais; depois mostra só os dados do motor.
✔ cita a variante do Stockfish · ✘ cita um lance que ele não calculou.

**RN-08 — Puzzle com solução única.** Só vira puzzle se o melhor lance for claramente melhor que o segundo (diferença inicial: 20 pontos).
✔ um único lance ganha a dama · ✘ três lances igualmente bons.

**RN-09 — Repetição espaçada.** Acertou: volta em 1, 3, 7 e 21 dias. Errou: volta para 1 dia.

**RN-10 — Orçamento de IA.** Existe um limite diário de chamadas. Ao atingir, o sistema segue sem explicações novas.

## Cenários de aceite

```gherkin
Cenário: reimportar não duplica
  Dado que importei 50 partidas
  Quando importo o mesmo usuário de novo sem partidas novas
  Então continuo com 50 partidas

Cenário: IA inventa um lance
  Dado um erro já analisado pelo motor
  Quando a explicação cita um lance ilegal duas vezes
  Então vejo apenas os dados do motor, sem o texto da IA

Cenário: Lichess limita as requisições
  Dado uma importação em andamento
  Quando o Lichess responde 429
  Então a tarefa espera, tenta de novo e não perde partidas salvas

Cenário: processo cai durante a análise
  Dado 20 de 50 partidas analisadas
  Quando o processo reinicia
  Então a análise continua pelas 30 restantes
```

## Requisitos não funcionais

- **Resiliência:** tarefas retomáveis; tempo limite em toda chamada externa.
- **Lichess:** uma requisição por vez; esperar ao receber 429.
- **Segurança:** validar toda entrada; segredos só em variáveis de ambiente; texto de PGN (nomes, comentários) é dado não confiável e não vai para o prompt.
- **Grafo:** a IA não executa Cypher de escrita; consultas do chat usam usuário somente leitura.
- **Observabilidade:** logs estruturados com id da tarefa, tokens, custo e latência.
- **Acessibilidade:** teclado em todo o fluxo, contraste WCAG AA, erro nunca indicado só por cor.
- **Licenças:** Stockfish é GPLv3. Rodar como processo separado, sem versionar o binário, e revisar a licença antes de distribuir. Evitar `chessground` (GPL-3.0); usar `react-chessboard` (MIT). Conferir a licença do `chess.js` ao instalar.
