# Quickstart: Limpar tarefas arquivadas com confirmação

## Verificação manual após implementação

1. Com zero arquivadas, confirme que “Limpar arquivadas” não aparece.
2. Com uma arquivada (dados de exemplo), confirme que o botão mostra “Limpar arquivadas (1)” e fica próximo ao título e total.
3. Ative o botão; confirme “Confirmar” e “Cancelar” aparecem na tela, sem diálogo do navegador.
4. Teste “Cancelar” e Esc separadamente; confirme que lista e `localStorage` não mudaram.
5. Reabra e confirme a limpeza; verifique que somente a arquivada sumiu e o total diminuiu.
6. Recarregue e confirme a persistência da remoção; confirme que tarefas ativas e concluídas continuam.
7. Limpe a última tarefa e confirme “Nenhuma tarefa cadastrada” e ausência do botão.
8. Use controles por teclado e confira nomes acessíveis. Se Playwright já estiver disponível, execute o E2E no preview e registre o resultado.
9. Rode `npm run typecheck`, `npm test` e `npm run build` no commit final.

A implementação começa somente após o merge humano do PR de spec.
