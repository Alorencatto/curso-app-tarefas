# Research: Estado para lista sem tarefas cadastradas

## Decisões resolvidas

- A issue define o texto literal: “Nenhuma tarefa cadastrada”. Não há ambiguidade de conteúdo.
- A condição é coleção vazia após carregamento. Estado inicial ainda não carregado não deve ser apresentado como vazio.
- A mensagem não pode ser reaproveitada para resultados filtrados vazios; a distinção deve existir quando busca/filtros estiverem integrados.
- O repositório usa React/Next.js e `localStorage`; não é necessária mudança de esquema ou dependência.
- `package.json` em `main` contém Vitest/Testing Library, sem Playwright e sem script E2E. Confirmar novamente na branch atualizada antes de implementar.

## Dependências de integração observadas

- A issue #21 está fechada, mas seu PR #24 continua aberto e não está integrado na `main` consultada. A distinção para busca sem resultados é condicional na issue #28 (“quando ... estiverem integrados”).
- A issue #23 está fechada; a integração efetiva de paginação deve ser confirmada antes da implementação, sem expandir o escopo da #28.
- Nenhuma dependência nova está prevista.
