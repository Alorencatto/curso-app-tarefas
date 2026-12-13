# Quickstart: Ocultar tarefas concluídas

1. Instale dependências existentes com `npm install` e inicie `npm run dev`.
2. Use tarefas de exemplo ativas, concluídas e arquivadas.
3. Confirme que o controle “Ocultar concluídas” começa desligado e a lista mostra todas as tarefas.
4. Ligue o controle: somente concluídas devem sumir; ativas e arquivadas permanecem.
5. Desligue o controle e confirme que as tarefas concluídas voltam com os mesmos dados e estados.
6. Com o controle ligado, conclua uma tarefa ativa e confirme que ela some; desligue e reabra-a.
7. Deixe apenas tarefas concluídas e ligue o controle: confirme o estado vazio de visualização filtrada. Confirme que coleção realmente vazia ainda mostra “Nenhuma tarefa cadastrada”.
8. Compare Total e progresso antes/depois, recarregue e confirme que os estados das tarefas permanecem e o controle volta desligado.
9. Rode `npm run typecheck`, `npm test` e `npm run build`. Use E2E no preview somente se Playwright já estiver disponível.
