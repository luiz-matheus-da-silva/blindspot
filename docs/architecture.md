# Arquitetura

Arquitetura alvo. Cada parte só é construída quando uma spec pedir.

## Arquitetura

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

## Design patterns e SOLID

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

## Dados e API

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

## Testes e avaliação

| Nível | Cobre |
|---|---|
| Unitário | severidade, detectores, validador, repetição espaçada |
| Contrato | motor falso e Stockfish real |
| Integração | PostgreSQL e Neo4j com Testcontainers |
| HTTP | schemas e erros com `app.inject()` |
| E2E | importar, ver erro, resolver puzzle (Playwright) |
| Avaliação de IA | 50 casos revisados, rodados a cada mudança de prompt |

Testes automáticos usam um modelo de IA falso, sem custo.
