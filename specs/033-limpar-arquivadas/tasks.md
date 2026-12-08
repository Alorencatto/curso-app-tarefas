---
description: "Task list for Limpar tarefas arquivadas com confirmação"
---

# Tasks: Limpar tarefas arquivadas com confirmação

**Input**: Design documents in this directory.
**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `quickstart.md`.
**Tests**: Obrigatórios pela constituição; Vitest/Testing Library primeiro. Incluir E2E no preview se Playwright estiver disponível.

## Phase 1: User Story 1 — Remover tarefas arquivadas com segurança (Priority: P1)

**Goal**: Informar a quantidade arquivada, confirmar a ação na interface e preservar tarefas não arquivadas.

### Tests

- [ ] T001 [US1] Escrever primeiro testes em `__tests__/page.test.tsx` para ausência do botão com zero arquivadas, rótulo/contagem com N arquivadas, abertura da confirmação e remoção apenas de arquivadas após confirmar; provar a falha antes da implementação.
- [ ] T002 [US1] Confirmar se Playwright e script E2E já existem; se disponíveis, escrever teste E2E do fluxo abrir-confirmar-recarregar para preview sem adicionar dependências.

### Implementation

- [ ] T003 [US1] Adicionar botão de limpeza condicional e confirmação acessível na própria tela em `app/page.tsx`, sem `window.confirm`.
- [ ] T004 [US1] Implementar a confirmação para remover apenas status `archived` por meio do estado/persistência existentes em `app/page.tsx` e `app/tasks.ts`, preservando tarefas ativas/concluídas e contador derivado.
- [ ] T005 [US1] Garantir nomes acessíveis, foco/uso por teclado e fechamento com Esc; manter controles legíveis nos viewports suportados.

## Phase 2: User Story 2 — Cancelar a limpeza sem alterar dados (Priority: P1)

**Goal**: Fechar a confirmação de modo seguro sem mutar tarefas.

### Tests

- [ ] T006 [US2] Escrever testes em `__tests__/page.test.tsx` que abrem a confirmação, cancelam e pressionam Esc em casos separados, verificando coleção e `localStorage` inalterados.

### Implementation

- [ ] T007 [US2] Implementar cancelar e Esc para apenas fechar o estado de confirmação, sem chamar atualização/persistência de tarefas.

## Phase 3: User Story 3 — Atualizar lista, total e persistência (Priority: P1)

**Goal**: Refletir a coleção restante após confirmar, inclusive após recarga e ao remover a última tarefa.

### Tests and verification

- [ ] T008 [US3] Testar persistência após recarregar, total atualizado, estado vazio com a mensagem existente e desaparecimento do botão quando não há arquivadas; executar `npm run typecheck`, `npm test` e `npm run build` no commit final e registrar resultados no PR de código.
- [ ] T009 [US3] Conferir manualmente no preview os fluxos de confirmar, cancelar, Esc, persistência e lista vazia; executar E2E no preview se Playwright existir e registrar estado/limitações.

## Execution Order

T001 e T006 devem ser escritos antes da implementação correspondente; T002 confirma a disponibilidade E2E antes de definir a cobertura condicional. Implementação T003–T005 usa os testes T001 e T007 depende de T006. T008–T009 ocorrem após integração. Todas as tarefas permanecem pendentes até o merge humano desta spec.
