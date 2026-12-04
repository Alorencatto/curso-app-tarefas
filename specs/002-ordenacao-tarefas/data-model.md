# Data Model: Ordenação da lista de tarefas

## Task (existente; sem mudança)

- `title`: texto usado na ordenação A–Z ou Z–A.
- `createdAt`: data ISO existente usada em ordem cronológica crescente/decrescente.
- Todos os outros campos, incluindo identificador, descrição e status, são preservados integralmente.

## SortSelection (transitório; não persistido)

- Valores aceitos: `recent`, `oldest`, `title-asc`, `title-desc`.
- Padrão ao montar/recarregar: `recent`.
- Escopo: controla a projeção visual; não faz parte do objeto Task nem de `localStorage`.

## Regras

- Ordenar sem alterar o array de origem.
- Empates na chave primária preservam a ordem de entrada anterior à ordenação.
- Busca e filtro limitam os elementos antes da ordenação. Paginação, quando integrada, divide a sequência já ordenada.
