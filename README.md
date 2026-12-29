# BlindSpot ♟️

Treinador de xadrez com IA que encontra **os erros que você repete** e transforma cada um em treino.

> **Regra central:** o Stockfish calcula, a IA apenas explica.

**Status:** planejamento. As regras abaixo são propostas e precisam da sua aprovação.

---

## Sumário

1. [Decisões em aberto](#1-decisões-em-aberto)
2. [Objetivo e métricas](#2-objetivo-e-métricas)
3. [Atores e glossário](#3-atores-e-glossário)
4. [Escopo](#4-escopo)
5. [Regras de negócio](#5-regras-de-negócio)
6. [Cenários de aceite](#6-cenários-de-aceite)
7. [Requisitos não funcionais](#7-requisitos-não-funcionais)
8. [Arquitetura](#8-arquitetura)
9. [Design patterns](#9-design-patterns-e-solid)
10. [Dados e API](#10-dados-e-api)
11. [Design system](#11-design-system)
12. [Testes e avaliação](#12-testes-e-avaliação)
13. [Kanban](#13-kanban)
14. [Como trabalhar com o Claude Code](#14-como-trabalhar-com-o-claude-code)

---

## 1. Decisões em aberto

| # | Pergunta | Suposição atual |
|---|---|---|
| D1 | Só Lichess na versão 1? | Sim. Chess.com entra na versão 3 |
| D2 | Precisa de login? | Não até a versão 3 (uso local, um usuário) |
| D3 | Quais ritmos analisar? | Blitz, rápida e clássica. Sem bullet |
| D4 | Idioma das explicações? | Português do Brasil |
| D5 | Qual modelo de IA? | Um modelo barato via OpenRouter, definido por variável de ambiente |

## 2. Objetivo e métricas

**Objetivo:** o jogador reduzir os erros que mais repete.

| Métrica | Como medir | Alvo |
|---|---|---|
| Explicações com lance inválido ou inventado | Validador automático | 0 publicadas |
| Explicações corretas | Revisão manual de 50 casos | ≥ 90% |
| Precisão dos detectores de tema | Conjunto rotulado de posições | ≥ 85% por tema |
| Tempo para analisar 50 partidas | Medido no seu PC | Registrar a base antes de definir meta |
| Custo de IA por 50 partidas | Tokens registrados | Registrar a base antes de definir meta |

## 3. Atores e glossário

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

## 4. Escopo

**Dentro:** importar partidas, analisar, classificar erros, mostrar pontos cegos, explicar, treinar com puzzles.

**Fora:**

| Item | Volta quando |
|---|---|
| Jogar contra o computador | Nunca, já existe de sobra |
| Ajuda durante partida em andamento | Nunca, é trapaça |
| Aplicativo mobile nativo | A versão web estiver em uso real |
| Multiusuário com pagamento | Houver usuários pedindo |

## 5. Regras de negócio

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

## 6. Cenários de aceite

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

## 7. Requisitos não funcionais

- **Resiliência:** tarefas retomáveis; tempo limite em toda chamada externa.
- **Lichess:** uma requisição por vez; esperar ao receber 429.
- **Segurança:** validar toda entrada; segredos só em variáveis de ambiente; texto de PGN (nomes, comentários) é dado não confiável e não vai para o prompt.
- **Grafo:** a IA não executa Cypher de escrita; consultas do chat usam usuário somente leitura.
- **Observabilidade:** logs estruturados com id da tarefa, tokens, custo e latência.
- **Acessibilidade:** teclado em todo o fluxo, contraste WCAG AA, erro nunca indicado só por cor.
- **Licenças:** Stockfish é GPLv3. Rodar como processo separado, sem versionar o binário, e revisar a licença antes de distribuir. Evitar `chessground` (GPL-3.0); usar `react-chessboard` (MIT). Conferir a licença do `chess.js` ao instalar.

## 8. Arquitetura

**Monólito modular com Clean Architecture** (ports and adapters). Um processo de API e um worker.

```mermaid
flowchart LR
  Web[React] --> API[API Fastify]
  API --> PG[(PostgreSQL)]
  Worker --> PG
  Worker --> Lichess
  Worker --> SF[Stockfish]
  Worker --> LLM[Modelo de IA]
  Worker --> Neo[(Neo4j)]
  API --> Neo
```

```text
apps/
  api/        rotas, schemas, composition root
  worker/     consome a fila
  web/        React
packages/
  domain/          entidades e regras, sem bibliotecas
  application/     um caso de uso por arquivo, ports
  infrastructure/  banco, Stockfish, Lichess, IA
```

| Camada | Pode importar |
|---|---|
| domain | nada |
| application | domain |
| infrastructure | application, domain |
| api / worker | application, domain; infrastructure só no composition root |

**Stack:** TypeScript, Node 24, Fastify 5, PostgreSQL, Neo4j (versão 2), LangGraph.js (versão 2), React + Vite, Vitest, Testcontainers, Docker Compose. Conferir as versões atuais ao instalar.

**Por que dois bancos:** o PostgreSQL guarda a verdade (partidas, tarefas, puzzles). O Neo4j é uma projeção para achar padrões e pode ser reconstruído. Ele só entra na versão 2.

## 9. Design patterns e SOLID

| Padrão | Onde | Para quê |
|---|---|---|
| Ports and Adapters | `ChessEngine`, `GameSource`, `Explainer` | Trocar motor, origem ou modelo sem mudar regras |
| Strategy | Um `ThemeDetector` por tema | Adicionar tema sem alterar os outros |
| Repository | Partidas, avaliações, puzzles | Separar regra de SQL |
| Value Object | `Fen`, `WinChance`, `Severity` | Não existir valor inválido |
| Pipeline | importar → avaliar → classificar → explicar | Cada etapa testável e retomável |
| Fila no banco (`SKIP LOCKED`) | Tarefas | Evitar infraestrutura extra |
| Decorator | Cache e orçamento em volta do `Explainer` | Não misturar com a lógica de explicar |

| SOLID | Aplicação |
|---|---|
| S | Um caso de uso por arquivo |
| O | Novo tema = novo detector |
| L | Motor falso e real passam nos mesmos testes |
| I | Ports pequenos, nomeados pela necessidade |
| D | Casos de uso não conhecem Fastify nem banco |

**Não usar agora:** microsserviços, CQRS, event sourcing, container de DI.

## 10. Dados e API

**PostgreSQL:** `games` (único: origem + id externo), `moves`, `evaluations` (único: fen + motor + profundidade), `mistakes`, `explanations`, `puzzles`, `puzzle_attempts`, `jobs`.

**Neo4j:** `(:Game)-[:HAS]->(:Mistake)-[:AT]->(:Position)`, `(:Mistake)-[:ABOUT]->(:Theme)`, `(:Game)-[:PLAYED]->(:Opening)`.

| Método | Rota | Resultado |
|---|---|---|
| POST | `/imports` | 202 com a tarefa criada |
| GET | `/jobs/:id` | progresso |
| GET | `/games` | lista paginada |
| GET | `/games/:id` | lances, avaliações e erros |
| GET | `/blind-spots` | temas repetidos com exemplos |
| GET | `/puzzles/next` | próximo puzzle |
| POST | `/puzzles/:id/attempts` | resultado e próxima data |
| POST | `/chat` | pergunta sobre seus dados (versão 3) |

Erros em formato `application/problem+json`.

## 11. Design system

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

## 12. Testes e avaliação

| Nível | Cobre |
|---|---|
| Unitário | severidade, detectores, validador, repetição espaçada |
| Contrato | motor falso e Stockfish real |
| Integração | PostgreSQL e Neo4j com Testcontainers |
| HTTP | schemas e erros com `app.inject()` |
| E2E | importar, ver erro, resolver puzzle (Playwright) |
| Avaliação de IA | 50 casos revisados, rodados a cada mudança de prompt |

Testes automáticos usam um modelo de IA falso, sem custo.

## 13. Kanban

Mova um cartão por vez. Só é **feito** quando você conferir o item em "Você verifica".

### 🔵 Fazendo

_(vazio — limite: 1 cartão)_

### ⚪ A fazer

**Versão 1 — análise pela linha de comando**

- [ ] **PC-01** Aprovar regras e decisões D1–D5. *Você verifica:* nada em aberto.
- [ ] **PC-02** Criar o monorepo, lint, testes e Docker. *Você verifica:* um import proibido entre camadas falha.
- [ ] **PC-03** Domínio: `WinChance` e `Severity`. *Você verifica:* testes dos limites 10, 20 e 30.
- [ ] **PC-04** Importar do Lichess. *Você verifica:* rodar duas vezes não duplica.
- [ ] **PC-05** Adapter do Stockfish com cache. *Você verifica:* a segunda execução não recalcula.
- [ ] **PC-06** Fila e worker. *Você verifica:* matar o processo e ver retomar.
- [ ] **PC-07** Listar maiores erros. *Você verifica:* comparar uma partida sua com o Lichess (pequenas diferenças são esperadas).

**Versão 2 — pontos cegos e explicações**

- [ ] **PC-08** Detector de peça pendurada. *Você verifica:* 20 posições rotuladas.
- [ ] **PC-09** Detectores de garfo e mate perdido. *Você verifica:* precisão por tema.
- [ ] **PC-10** Detectores de tempo e abertura. *Você verifica:* 5 exemplos de cada.
- [ ] **PC-11** Projeção no Neo4j e pontos cegos. *Você verifica:* apagar e reconstruir dá o mesmo resultado.
- [ ] **PC-12** Validador de explicações. *Você verifica:* um lance inventado é rejeitado.
- [ ] **PC-13** Explicador com LangGraph, cache e orçamento. *Você verifica:* limite atingido para as chamadas.
- [ ] **PC-14** Avaliação de 50 casos. *Você verifica:* ler e rotular você mesmo.

**Versão 3 — web**

- [ ] **PC-15** Tokens e componentes em uma página de styleguide. *Você verifica:* tema claro, escuro, teclado.
- [ ] **PC-16** API HTTP. *Você verifica:* entrada inválida retorna erro claro.
- [ ] **PC-17** Telas de partida e início. *Você verifica:* usar no celular.
- [ ] **PC-18** Puzzles com repetição espaçada. *Você verifica:* datas após acerto e erro.
- [ ] **PC-19** Chat sobre seus dados. *Você verifica:* "apague tudo" não altera nada.
- [ ] **PC-20** Login, Chess.com, deploy e demo. *Você verifica:* um usuário não vê dados de outro.

### 🟢 Feito

_(vazio)_

## 14. Como trabalhar com o Claude Code

Para cada cartão: peça o plano → questione → aprove → testes primeiro → implementação → você verifica → registre a decisão em `docs/decisions/`.

### Skills úteis

Já instaladas na sua máquina: `business-analyst`, `solution-architect`, `fastify-clean-architecture`, `fastify-api-design`, `db-schema-review`, `langgraph-js`, `prompt-injection-defense`, `typescript-testing`, `interface-design`, `styleguide-react`, `logging-review`.

Encontrada no skills.sh, **ainda não instalada**:

- [neo4j-cypher-skill](https://skills.sh/neo4j-contrib/neo4j-skills/neo4j-cypher-skill), do repositório de skills do Neo4j. Leia o conteúdo antes de instalar. O repositório pode ter mudado de organização.

Não encontrei na busca uma skill de xadrez listada no skills.sh.

### Antes de publicar

- [ ] README com GIF, diagrama e link da demo
- [ ] Números medidos (seção 2)
- [ ] Seção de limitações
- [ ] Licença do projeto escolhida
- [ ] Nome "BlindSpot" conferido no GitHub e em domínios
