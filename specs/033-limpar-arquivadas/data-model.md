# Data Model: Limpar tarefas arquivadas com confirmação

Nenhuma entidade persistida, campo, status ou chave de armazenamento nova.

- **Tarefa**: modelo existente, com status. A operação seleciona somente tarefas de status `archived`.
- **Coleção**: lista existente de tarefas em estado e `localStorage`; atualizar a coleção com os registros não arquivados.
- **Confirmação**: estado efêmero da interface, não armazenado; cancelar/Esc não muda a coleção.
- **Total**: permanece derivado da coleção atual, sem contador independente.
