# Quickstart: Ordenação da lista de tarefas

## Pré-requisitos

- Spec #25 aprovada por merge humano.
- Implementações #21 e, para validar paginação integrada, #23 disponíveis na branch principal.
- Dependências do projeto instaladas.

## Validação

1. Execute `npm test` e confira os casos para quatro opções, empate estável, filtros, paginação (se integrada) e preservação de dados.
2. Execute `npm run typecheck` e `npm run build`.
3. Abra a interface e confira que Mais recentes inicia selecionado; troque para Mais antigas, Título A–Z e Título Z–A.
4. Com busca/status ativos, altere a ordenação e confirme que critérios e conjunto filtrado permanecem.
5. Se paginação estiver integrada, use mais itens do que cabem numa página e confira que a sequência global é ordenada antes de mudar páginas.
6. Compare os dados de `localStorage` antes/depois e recarregue: os dados devem ser idênticos e a seleção retornar a Mais recentes.
