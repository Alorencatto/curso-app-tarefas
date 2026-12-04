# Data Model: Estado para lista sem tarefas cadastradas

Nenhuma entidade ou formato persistido novo.

- **Coleção de tarefas carregada**: coleção atual já mantida pela aplicação após ler `localStorage`.
- **Estado de lista originalmente vazia**: coleção carregada sem tarefas; mostra “Nenhuma tarefa cadastrada”.
- **Estado sem resultados**: coleção contém tarefas, mas critérios ativos de busca/filtro não selecionam nenhuma; mantém a mensagem prevista pela feature de busca/filtros.

A interface não altera tarefas nem `localStorage` para renderizar qualquer desses estados.
