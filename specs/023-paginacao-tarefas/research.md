# Research: Paginação de tarefas em grupos de dois

## Decisões e evidências

- A issue #23 reaberta define tamanho fixo de duas tarefas por página, navegação anterior/próxima, última página parcial, coleção imutável, total global e teste Vitest.
- `main` consultada em 2026-12-09 está no SHA `0597069f29c74f811d3ba910f37c75828cee6b4f`; `app/page.tsx` mapeia diretamente `tasks`, e `package.json` não inclui Playwright nem script E2E.
- O código atual não mostra busca/filtro, ainda que a issue #21 esteja fechada. Planejar a composição condicional para a branch atualizada, sem presumir controles ausentes.
- Os artefatos de spec da feature #23 não existem em `main`; o PR de ordenação #26 citava que a paginação ainda aguardava integração.
- A stack documentada pela constituição é Next.js 16, React 19, TypeScript, npm, Vitest e Testing Library.

## Alternativas

- **Persistir a página atual**: rejeitada, pois navegar e recarregar deve começar pela primeira página e a paginação não altera persistência.
- **Paginar antes de filtrar**: rejeitada, pois pode deixar páginas vazias e contrariar a composição de busca/filtro quando presente.
- **Adicionar tamanho configurável**: rejeitada por estar fora do escopo; tamanho é fixo em dois.
- **Adicionar biblioteca**: rejeitada por não ser necessária e não haver justificativa para dependência nova.
