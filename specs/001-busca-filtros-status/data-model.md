# Modelo de dados: Busca e filtros por status

## Tarefa existente

O modelo persistido de tarefa não muda nesta feature.

| Campo | Uso nesta feature |
|---|---|
| `Task.title` | Texto pesquisável; já obrigatório no tipo atual. |
| `Task.description` | Texto pesquisável quando presente; já opcional no tipo atual. |
| `Task.status` | Critério de filtro, com os valores existentes `active`, `completed` e `archived`. |

## Critérios de exibição

O termo da busca e o status selecionado são critérios temporários da interface. Não são campos da tarefa, não são gravados no `localStorage` e não alteram tarefas. A lista mostra tarefas que correspondem simultaneamente a todos os critérios ativos.
