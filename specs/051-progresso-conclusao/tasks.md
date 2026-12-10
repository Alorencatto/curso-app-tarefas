---
description: "Task list for progresso de conclusão das tarefas"
---

# Tasks: Progresso de conclusão das tarefas

**Input**: Design documents in this directory.
**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `quickstart.md`.
**Tests**: Required by constitution; Vitest/Testing Library tests first. Add preview E2E if Playwright is available.

## Phase 1: User Story 1 — Acompanhar conclusão da coleção (Priority: P1)

**Goal**: Mostrar o progresso global antes da lista, com valor acessível e independente dos resultados visíveis.

**Independent Test**: Coleções vazia e mista, transições de estado, recarga e mudanças de busca/filtro/página mantêm texto e proporção corretos.

### Tests

- [ ] T001 [US1] Adicionar testes Vitest/Testing Library em `__tests__/page.test.tsx` para coleção vazia, estados ativo/concluído/arquivado, contagens e percentual da barra.
- [ ] T002 [US1] Adicionar testes de atualização após concluir, reabrir, arquivar, restaurar tarefa e restaurar exemplo, incluindo recarga/persistência existente.
- [ ] T003 [US1] Cobrir independência de busca, filtros e paginação; confirmar que X/Y/Z derivam da coleção global, não dos itens visíveis.
- [ ] T004 [US1] Cobrir nome/valor acessíveis e percentual textual que não dependa de cor; confirmar comportamento responsivo conforme a estrutura de teste existente.
- [ ] T005 [US1] Adicionar teste E2E do fluxo crítico no preview se Playwright já estiver disponível; não adicionar dependência.

### Implementation

- [ ] T006 [US1] Ler o guia Next.js aplicável e identificar coleção global e estados arquivados sem alterar persistência/modelo.
- [ ] T007 [US1] Exibir acima da lista a barra derivada da coleção: concluídas ÷ (ativas + concluídas), arredondamento inteiro e zero de zero para coleção sem ativas/concluídas.
- [ ] T008 [US1] Expor nome e valor acessíveis, incluir o percentual em texto e preservar contador Total, busca, filtros e paginação.

## Verification

- [ ] T009 [US1] No commit final, rodar `npm run typecheck`, `npm test` e `npm run build`; rodar E2E de preview se Playwright estiver disponível e registrar resultados no PR de código.

## Execution order

T001–T005 estabelecem a cobertura antes de T006–T008. T009 segue a implementação final. T005 é condicional à disponibilidade já existente de Playwright.
