# Quickstart: Paginação de tarefas em grupos de dois

## Preparação

1. Especificação mesclada em `main` pelo PR #49; implementação na branch `feat/issue-23-paginacao-duas-tarefas` criada da main atualizada.
2. Constituição, `AGENTS.md`, dependências e estado atual foram conferidos; a base não contém busca, filtros, paginação prévia ou Playwright.
3. Antes de editar código Next.js, foi lido `node_modules/next/dist/docs/01-app/01-getting-started/05-server-and-client-components.md`.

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
