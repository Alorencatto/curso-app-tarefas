# Quickstart: Estado para lista sem tarefas cadastradas

1. Definir no `localStorage` uma coleção vazia e abrir a lista; conferir “Nenhuma tarefa cadastrada”.
2. Recarregar com a coleção vazia; conferir a mesma mensagem e que nenhuma tarefa foi criada ou alterada.
3. Carregar uma ou mais tarefas; conferir que aparecem sem a mensagem de lista vazia.
4. Quando busca/filtros estiverem integrados, usar um critério sem correspondência e conferir o estado “nenhum resultado” distinto.
5. Rodar `npm run typecheck`, `npm test` e `npm run build`.
6. Se Playwright estiver disponível, executar o E2E crítico no preview e confirmar que o preview corresponde ao SHA do PR.
