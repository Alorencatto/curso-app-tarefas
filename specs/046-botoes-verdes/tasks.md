# Tasks: Botões verdes por finalidade

**Input**: Design documents from `/specs/046-botoes-verdes/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md

## Phase 1: Preparação

- [X] T001 Confirmar dependências (issue #12 integrada), estado do preview/Playwright e ler guia Next.js relevante após instalar dependências.

## Phase 2: User Story 1 - Identificar ação principal (P1)

- [X] T002 [US1] Adicionar teste Vitest para classes verdes nos botões principais e confirmar falha antes da implementação.
- [X] T003 [US1] Atualizar classes de fundo e hover dos botões principais, preservando legibilidade, foco e desabilitação.

## Phase 3: User Story 2 - Preservar semântica das demais ações (P1)

- [X] T004 [US2] Cobrir em Vitest o botão textual de restauração sem fundo e verde, e a preservação das classes cinza e vermelha.
- [X] T005 [US2] Atualizar somente a cor textual verde do botão de restauração.
- [X] T006 [US2] Verificar foco/desabilitado via testes existentes ou adicionar cobertura necessária; preservar usos não relacionados de azul.

## Phase 4: Verificação e PR

- [X] T007 Verificar Playwright; se disponível, executar E2E no preview sem novas dependências.
- [ ] T008 Executar typecheck, Vitest, build, diff-check e inspeção responsiva em preview; registrar evidências e SHA no PR de código.
- [ ] T009 Abrir PR de código para main com Refs #46 e mudar Projects para In Review, sem merge.
