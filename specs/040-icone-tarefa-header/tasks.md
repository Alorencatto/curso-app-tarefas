---
description: "Task list for Ícone de tarefa no header"
---

# Tasks: Ícone de tarefa no header

**Input**: Design documents in this directory.
**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `quickstart.md`.
**Tests**: Obrigatórios pela constituição; Vitest/Testing Library primeiro. Incluir E2E no preview se Playwright estiver disponível.

## Phase 1: Dependency and preparation

**Purpose**: Confirm the base header is available before implementation.

- [ ] T001 Confirmar que a issue #34 foi concluída e o PR de código correspondente foi integrado à `main`; manter a implementação bloqueada enquanto a dependência estiver pendente.
- [ ] T002 Confirmar os caminhos reais do header, estilos e testes na `main` atualizada; verificar se Playwright já existe sem adicionar dependências.

## Phase 2: User Story 1 — Reconhecer a marca do aplicativo (Priority: P1)

**Goal**: Exibir um ícone checklist decorativo ao lado da marca textual existente, preservando acessibilidade, link e fluxos.

### Tests

- [ ] T003 [US1] Escrever primeiro em `__tests__/page.test.tsx` um teste que verifica no header semântico o ícone junto à marca, o texto “App de Tarefas” como nome acessível e o ícone decorativo oculto de leitores de tela; confirmar que falha antes da implementação.
- [ ] T004 [US1] Escrever teste de regressão para a presença e uso do link “Nova tarefa” e os fluxos de criação/gestão existentes; se Playwright já estiver disponível, incluir E2E no preview para ícone e header em viewport estreito e amplo.

### Implementation

- [ ] T005 [US1] Adicionar ícone simples de lista/checklist junto à marca no header existente, mantendo “App de Tarefas” visível e como único nome acessível, sem ação ou navegação.
- [ ] T006 [US1] Ajustar minimamente os estilos do header para combinar ícone, marca e link em viewports estreitos e amplos, sem sobreposição ou quebra; não modificar footer nem demais fluxos.

## Phase 3: Verification and handoff

**Purpose**: Validate the scoped change and prepare an auditable code PR.

- [ ] T007 Executar `npm run typecheck`, `npm test` e `npm run build` no commit final; registrar cada resultado no PR de código.
- [ ] T008 Conferir preview em viewport estreito e amplo; rodar E2E no preview se Playwright existir e registrar o resultado ou a limitação de acesso.
- [ ] T009 Marcar somente tarefas concluídas, abrir PR de código com `Refs #40`, caminho da spec, tarefas e evidências por critério; atualizar Status para In Review se o campo estiver gravável.

## Execution Order

T001 bloqueia o início da implementação e T002 depende da conclusão da #34. Escrever T003–T004 antes de T005–T006 e confirmar a falha do teste antes do código. T007–T009 são posteriores à integração.

## Dependency Gate

A issue #40 depende explicitamente da conclusão da #34. Na abertura deste PR de spec, a #34 continua aberta e seu PR de código #36 não está mergeado. Portanto, este PR pode ser revisado e aprovado, mas nenhuma tarefa de implementação deve começar até que a dependência esteja concluída e o header esteja integrado à `main`.
