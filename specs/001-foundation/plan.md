# 001 · Plano

> **Status:** rascunho. Só vale depois da [spec](spec.md) aprovada.

## Estrutura

```text
apps/api/                 buildApp, composition root, /health, validação de env
packages/domain/          vazio, com um teste de exemplo
packages/application/     vazio
packages/infrastructure/  vazio
compose.yaml              PostgreSQL em 127.0.0.1
.github/workflows/ci.yml
```

`apps/worker` e `apps/web` só são criados quando uma spec precisar deles.

## Escolhas

| Tema | Escolha | Motivo |
|---|---|---|
| Monorepo | workspaces do npm | já vem com o Node |
| Testes | Vitest | rápido e com TypeScript |
| Fronteiras | regra de lint para imports entre camadas | AC-3 automático |
| Ambiente | schema validado na inicialização | AC-5 |

## Riscos

- Versões: conferir a documentação e a compatibilidade de cada biblioteca na instalação.
- AC-7 só pode ser verificado depois de existir um repositório remoto.
