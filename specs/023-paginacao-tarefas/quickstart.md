# Quickstart: Paginação de tarefas em grupos de dois

## Preparação

1. Aguarde o merge humano do PR desta especificação.
2. Atualize uma cópia Git isolada para a `main` e crie/retome `feat/issue-23-paginacao-duas-tarefas`.
3. Confira a constituição, `AGENTS.md`, dependências e estado atual de busca/filtros/paginação.
4. Antes de editar código Next.js, leia o guia relacionado em `node_modules/next/dist/docs/`.

## Verificação manual após implementação

1. Crie pelo menos cinco tarefas em ordem conhecida.
2. Confirme que a primeira página mostra as duas primeiras e a página seguinte mostra as próximas duas.
3. Confirme que a última página mostra o item restante e desabilita Próxima; primeira página desabilita Anterior.
4. Verifique coleção vazia e coleção com até duas tarefas.
5. Navegue entre páginas e recarregue; confirme que dados e ordem permanecem e que a página inicial volta à primeira.
6. Confirme que o contador representa todas as tarefas, não somente as visíveis.
7. Se busca/filtro existir na branch atualizada, combine critérios e navegação.

## Checagens finais

- `npm run typecheck`
- `npm test`
- `npm run build`
- E2E no preview se Playwright já estiver disponível, sem adicionar dependência.
