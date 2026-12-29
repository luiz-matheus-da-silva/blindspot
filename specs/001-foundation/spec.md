# 001 · Fundação

> **Status:** rascunho, aguardando aprovação. Cartão: PC-02.

## Problema

Antes da primeira regra de negócio, o projeto precisa de um lugar onde ela possa ser escrita, testada e protegida de dependências erradas.

## Resultado esperado

Quem clona o repositório instala as dependências e roda todas as verificações com poucos comandos.

## Critérios de aceite

| # | Dado | Quando | Então |
|---|---|---|---|
| AC-1 | um clone novo com Node 24 | instalo as dependências | termina sem erro |
| AC-2 | o projeto instalado | rodo a verificação | tipos, lint e testes rodam com um único comando |
| AC-3 | um import de `infrastructure` dentro de `domain` | rodo a verificação | falha e indica o arquivo |
| AC-4 | o Docker ligado | subo a infraestrutura | o PostgreSQL fica saudável e só aceita conexão local |
| AC-5 | uma variável obrigatória ausente | a API inicia | para e diz qual variável falta |
| AC-6 | a API iniciada | chamo `GET /health` | responde 200 |
| AC-7 | um push no GitHub | a CI roda | executa a mesma verificação de AC-2 |

## Fora desta spec

Regras de xadrez, Stockfish, Lichess, Neo4j, IA, interface web e tabelas de negócio.

## Perguntas em aberto

1. Gerenciador de pacotes: `npm` (suposição atual) ou `pnpm`?
2. O repositório no GitHub será público desde já? AC-7 depende dele.
