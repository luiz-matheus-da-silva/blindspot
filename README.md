# BlindSpot ♟️

Treinador de xadrez com IA que encontra **os erros que você repete** e transforma cada um em treino.

> **Regra central:** o Stockfish calcula, a IA apenas explica.

**Status:** fundação em especificação. Ainda não há código.

## Versões

1. Importar partidas, analisar com o Stockfish e listar os maiores erros.
2. Encontrar pontos cegos e explicar cada erro.
3. Interface web com puzzles e chat.

## Stack planejada

TypeScript · Node 24 · Fastify · PostgreSQL · Neo4j · LangGraph.js · React

## Desenvolvimento orientado a especificações

Nenhum código sem uma spec aprovada.

```text
spec.md  →  plan.md  →  tasks.md  →  testes  →  código  →  verificação
o quê       como        passos
```

Cada passagem para a próxima etapa precisa de aprovação. As regras estão na [constituição](specs/constitution.md).

## Documentos

| Documento | Conteúdo |
|---|---|
| [Constituição](specs/constitution.md) | Princípios que toda spec respeita |
| [Produto](specs/product.md) | Objetivo, escopo, regras e cenários |
| [Roadmap](specs/roadmap.md) | Kanban |
| [001 · Fundação](specs/001-foundation/spec.md) | Primeira spec |
| [Arquitetura](docs/architecture.md) | Camadas, padrões, dados e testes |
| [Design system](docs/design-system.md) | Cores, tipografia e componentes |
| [Decisões](docs/decisions/README.md) | O que foi escolhido e por quê |

Desenvolvido com Claude Code, com especificação, revisão e verificação humanas.
