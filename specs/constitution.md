# Constituição

Princípios que valem para toda spec, plano e código. Mudar um deles exige um registro em `docs/decisions/`.

1. **Spec antes do código.** Sem `spec.md` aprovada não há implementação.
2. **O motor calcula, a IA explica.** Nenhum lance ou avaliação vem do modelo de linguagem.
3. **Testes primeiro.** Todo critério de aceite tem um teste ou uma verificação manual descrita.
4. **Dependências apontam para dentro.** `domain` não importa nada; `application` importa só `domain`.
5. **Simples primeiro.** Padrão, biblioteca ou serviço novo só com um requisito que o justifique.
6. **Entrada externa não é confiável.** PGN, respostas de API e saída do modelo são validados.
7. **Segredos fora do Git.** Só `.env.example` é versionado, sem valores reais.
8. **Sem custo escondido.** Testes automáticos não chamam modelos pagos; toda chamada de IA tem orçamento.
9. **Honestidade.** Métricas publicadas são medidas; o que não foi verificado é dito.

## Convenções

- Identificadores, código e mensagens de commit em inglês; documentos em português.
- Um commit por tarefa, sem linha `Co-Authored-By`.
- Uma branch por spec a partir da 001: `spec/NNN-nome`.
