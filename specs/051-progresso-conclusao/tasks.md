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

- [X] T001 [US1] Adicionar testes Vitest/Testing Library em `__tests__/page.test.tsx` para coleção vazia, estados ativo/concluído/arquivado, contagens e percentual da barra.
- [ ] T002 [US1] Adicionar testes de atualização após concluir, reabrir, arquivar, restaurar tarefa e restaurar exemplo, incluindo recarga/persistência existente. (Restauração individual de tarefa arquivada não existe na aplicação e criá-la alteraria o escopo/modelo.)
- [ ] T003 [US1] Cobrir independência de busca, filtros e paginação; confirmar que X/Y/Z derivam da coleção global, não dos itens visíveis.
- [ ] T004 [US1] Cobrir nome/valor acessíveis e percentual textual que não dependa de cor; confirmar comportamento responsivo conforme a estrutura de teste existente. (Acessibilidade coberta em T001; teste responsivo automatizado não disponível na estrutura atual.)
- [X] T005 [US1] Verificar disponibilidade de Playwright; não disponível no `package.json` nem nos scripts atuais, então não se aplica teste E2E.

### Implementation

- [X] T006 [US1] Ler o guia Next.js aplicável e identificar coleção global e estados arquivados sem alterar persistência/modelo.
- [X] T007 [US1] Exibir acima da lista a barra derivada da coleção: concluídas ÷ (ativas + concluídas), arredondamento inteiro e zero de zero para coleção sem ativas/concluídas.
- [X] T008 [US1] Expor nome e valor acessíveis, incluir o percentual em texto e preservar contador Total, busca, filtros e paginação.

## Verification

- [X] T009 [US1] No commit final, rodar `npm run typecheck`, `npm test` e `npm run build`; registrar resultados no PR de código.

## Execution order

T001–T005 estabelecem a cobertura antes de T006–T008. T009 segue a implementação final. T005 é condicional à disponibilidade já existente de Playwright.
