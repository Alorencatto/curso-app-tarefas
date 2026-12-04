# Research: Total de tarefas cadastradas

## Decisões e evidências

- A issue #31 define a coleção existente como origem e exige contar tarefas ativas, concluídas e arquivadas, sem persistir um segundo valor.
- `main` está no commit `236612987ae6adcdbee8fb2455529f7b04e608e9` após a integração do PR #30. O PR de busca/filtros #24 não apareceu como aberto no inventário consultado; a integração atual deve ser conferida novamente antes da implementação.
- A dependência Playwright não aparece entre as dependências observadas nos PRs recentes; verificar `package.json` e configuração quando a implementação começar.
- O repositório usa Next.js 16, React 19, TypeScript, npm, Vitest e Testing Library, conforme a constituição e configuração existentes.

## Alternativas

- **Manter contador independente sincronizado**: rejeitada porque duplicaria estado, criaria risco de divergência e contrariaria a issue.
- **Contar somente itens visíveis**: rejeitada porque a especificação pede o total global, independente de busca, filtros ou paginação.
