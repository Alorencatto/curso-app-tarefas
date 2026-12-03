---
description: "Task list for busca e filtros por status"
---

# Tasks: Busca e filtros por status

**Input**: Design documents from `specs/001-busca-filtros-status/`

**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `quickstart.md`

**Tests**: Required by constitution. Vitest/Testing Library tests must be written first and confirmed failing before implementation.

**Organization**: Tasks are grouped by user story. This feature has one independently testable story.

## Phase 1: Setup

**Purpose**: Project initialization and basic structure.

No setup task is needed; the existing project already provides the app and test structure.

## Phase 2: Foundational

**Purpose**: Shared prerequisites that block the user story.

No foundational task is needed; the existing task model, page, persistence and test setup are in place.

## Phase 3: User Story 1 - Encontrar tarefas (Priority: P1) 🎯 MVP

**Goal**: Search titles and descriptions and filter the visible tasks by status, without changing task data.

**Independent Test**: Use a list with distinct titles, descriptions and statuses to check text matches, status matches, combined criteria, no results and independent clearing.

### Tests for User Story 1

> Write the tests first and confirm they fail before implementation.

- [X] T001 [US1] Add failing search, status-filter, combined-criteria, empty-results and independent-clear cases in `__tests__/page.test.tsx`.

### Implementation for User Story 1

- [X] T002 [US1] Read the relevant guide in `node_modules/next/dist/docs/` and implement query and status filtering in `app/page.tsx`, using `data-model.md` definitions for `Task.title`, `Task.description` and `Task.status`.

**Checkpoint**: All acceptance scenarios in User Story 1 pass independently and task data remains unchanged by search and filtering.

## Dependencies & Execution Order

### Phase Dependencies

- Setup (Phase 1): no changes required; the project structure already exists.
- Foundational (Phase 2): no changes required; the current page, model and test setup already exist.
- User Story 1 (Phase 3): can start immediately; T002 depends on T001 and must follow the test-first check.

### User Story Dependencies

- User Story 1 (P1): no dependencies on another story.

### Within the User Story

- T001 creates the tests and confirms they fail before code changes.
- T002 implements the behavior covered by T001.
- After T002, run the verification commands in `quickstart.md` on the final code commit and record the results in the code PR.

## Implementation Strategy

### MVP First

1. Add and run the tests in T001; confirm the new cases fail.
2. Implement T002.
3. Run `quickstart.md` validation and verify the preview for the final code commit.

This single story is the complete MVP; no partial deployment is needed.
