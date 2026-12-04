---
description: "Task list for estado para lista sem tarefas cadastradas"
---

# Tasks: Estado para lista sem tarefas cadastradas

**Input**: Design documents in this directory.
**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `quickstart.md`.
**Tests**: Required by constitution; Vitest/Testing Library tests first.

## Phase 1: User Story 1 — Entender uma lista sem tarefas (Priority: P1)

**Goal**: Distinguir coleção realmente vazia da lista preenchida e, se disponível, de critérios sem resultados.

### Tests

- [ ] T001 [US1] Add failing UI tests in `__tests__/page.test.tsx` for loaded empty collection, populated collection, reload preservation, and distinct no-results state when search/filter is integrated.

### Implementation

- [ ] T002 [US1] Read the relevant Next.js guide and render “Nenhuma tarefa cadastrada” from the loaded empty collection in the task list, preserving existing persistence and no-results behavior.

## Verification

- [ ] T003 [US1] Run `npm run typecheck`, `npm test`, and `npm run build`; record results in the code PR, and run preview E2E if Playwright is available.

## Execution order

T001 must fail for the missing behavior before T002. T003 follows the final implementation commit.
