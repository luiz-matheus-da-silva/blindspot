# Roadmap

Cada cartão vira uma spec em `specs/NNN-nome/` antes de ter código.

## Kanban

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
