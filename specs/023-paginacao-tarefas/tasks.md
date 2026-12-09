---
description: "Task list for paginação de tarefas em grupos de dois"
---

# Tasks: Paginação de tarefas em grupos de dois

**Input**: Design documents in this directory.
**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `quickstart.md`.
**Tests**: Vitest/Testing Library primeiro; E2E no preview se Playwright estiver disponível.

## Phase 1: User Story 1 — Percorrer a coleção em páginas (Priority: P1)

**Goal**: Exibir até duas tarefas por página com controles corretos e preservação da ordem.

### Tests

- [X] T001 [US1] Add failing Vitest/Testing Library tests in `__tests__/page.test.tsx` for first, next, previous, last partial page, and disabled navigation limits with five ordered tasks.
- [X] T002 [US1] Add failing tests for empty and one/two-task collections, with no invalid page controls.
- [X] T003 [US1] E2E not applicable: Playwright and an E2E script are absent from package.json; no dependency added.

### Implementation

- [X] T004 [US1] Read the applicable Next.js guide and implement a two-item derived page slice and accessible previous/next controls, preserving list order and correcting invalid page index when result count changes.

## Phase 2: User Story 2 — Preservar coleção e contagem global (Priority: P2)

**Goal**: Ensure page navigation is transient and does not affect task data or the global count.

### Tests

- [X] T005 [US2] Add failing tests that paging and reload preserve task data/order and that the header total remains the collection count; if existing search/filter controls are present, verify filtering precedes pagination and total stays global.

### Implementation

- [X] T006 [US2] Keep pagination state in the UI only; derive the header total from the full collection and compose after existing search/filter criteria without modifying them.

## Verification

- [X] T007 Run `npm run typecheck`, `npm test`, and `npm run build` on the final commit; report results in the code PR. Playwright is not installed, so E2E is not applicable.
- [ ] T008 Complete `quickstart.md` manual checks on the preview and record its status in the code PR (pending preview deployment).

## Execution order

T001–T003 establish failing coverage before T004. T005 establishes preservation coverage before T006. T007–T008 follow implementation. The implementation PR must wait for the human merge of this specification PR.
