---
description: "Task list for total de tarefas cadastradas"
---

# Tasks: Total de tarefas cadastradas

**Input**: Design documents in this directory.
**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `quickstart.md`.
**Tests**: Required by constitution; Vitest/Testing Library tests first. Add preview E2E if Playwright is available.

## Phase 1: User Story 1 — Acompanhar o total da coleção (Priority: P1)

**Goal**: Mostrar a quantidade global da coleção junto ao título, preservando vazio, estados e persistência.

### Tests

- [X] T001 [US1] Add failing tests in `__tests__/page.test.tsx` for empty collection (`Total: 0` plus existing empty message), a populated collection with active/completed/archived tasks, and total updates on task creation.
- [X] T002 [US1] Add failing tests in `__tests__/page.test.tsx` for persistence after reload, restored example data, and unchanged total when task status or visible search/filter results change (where these features are present). Search/filter controls are not present in the updated `main`.
- [X] T003 [US1] Add a preview E2E test for the total behavior if Playwright is available in the repository. Not applicable: Playwright is absent from dependencies and scripts in the updated `main`.

### Implementation

- [X] T004 [US1] Read the applicable Next.js guide and display the total derived from the existing loaded task collection beside “Tarefas”; do not add stored count state or change task data.

## Verification

- [X] T005 [US1] Run `npm run typecheck`, `npm test`, and `npm run build` on the final commit; run preview E2E if Playwright is available and report all results in the code PR. E2E is not applicable because Playwright is absent.

## Execution order

T001–T003 establish failing UI/E2E coverage before T004. T005 follows the final implementation commit. T003 is conditional on Playwright availability; all other listed tasks are required.
