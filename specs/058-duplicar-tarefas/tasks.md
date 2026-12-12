# Tasks: Duplicar tarefas

**Input**: Design documents in this directory. **Prerequisites**: `plan.md`, `spec.md`.

## Phase 1: User Story 1 — Reaproveitar uma tarefa (Priority: P1)
**Goal**: Duplicar tarefas de qualquer estado sem alterar origem e persistir cópia ativa no topo.

### Tests
- [ ] T001 [US1] Adicionar testes Vitest/Testing Library para duplicação de tarefas ativas, concluídas e arquivadas.
- [ ] T002 [US1] Testar título/descrição (inclusive ausência), estado ativo, novo ID/data e posição inicial.
- [ ] T003 [US1] Testar preservação da origem e demais tarefas e persistência após recarga.
- [ ] T004 [US1] Verificar Playwright; E2E no preview somente se já disponível.

### Implementation
- [ ] T005 [US1] Ler guia Next.js e inspecionar modelo, coleção, ações e persistência.
- [ ] T006 [US1] Implementar ação acessível “Duplicar” por tarefa usando modelo e persistência existentes.
- [ ] T007 [US1] Garantir cópia ativa no início com campos/ID/data corretos e sem alterar demais registros.

### Verification
- [ ] T008 [US1] Executar typecheck, testes, build e diff check no commit final; registrar resultados e preview no PR.

A implementação aguarda o merge humano deste PR de spec.
