# Quickstart: Total de tarefas cadastradas

## Verificação manual após implementação

1. Limpe `localStorage` e recarregue: confirme `Total: 0` e “Nenhuma tarefa cadastrada”.
2. Carregue ou crie tarefas ativas, concluídas e arquivadas; confirme que o número é a quantidade total.
3. Crie uma tarefa e confirme incremento de um; conclua, reabra e arquive tarefas e confirme total inalterado.
4. Recarregue e confirme que a contagem corresponde à coleção persistida; restaure dados de exemplo e confira o total restaurado.
5. Se busca/filtros/paginação estiverem integrados, limite os resultados visíveis e confirme que a contagem global não muda.
6. Rode `npm run typecheck`, `npm test` e `npm run build`; execute o E2E de preview se Playwright estiver disponível.

A implementação começa somente após o merge humano do PR de spec.
