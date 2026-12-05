---
description: "Task list for header e footer informativo"
---

# Tasks: Header e footer informativo

**Input**: Design documents in this directory.
**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `quickstart.md`.
**Tests**: Obrigatórios pela constituição; Vitest/Testing Library primeiro. Incluir E2E no preview se Playwright estiver disponível.

## Phase 1: User Story 1 — Acessar rapidamente a criação de tarefa (Priority: P1)

**Goal**: Apresentar marca e navegação acessível para o formulário existente.

### Tests

- [ ] T001 [US1] Escrever testes de interface em `__tests__/page.test.tsx` para header semântico, marca, link acessível “Nova tarefa” e navegação até o formulário, verificando chegada visível e foco/uso por teclado.
- [ ] T002 [US1] Escrever teste E2E para o fluxo do link ao formulário no preview, incluindo header e footer, se Playwright estiver disponível; confirmar sua disponibilidade primeiro e não adicionar dependências.

### Implementation

- [ ] T003 [US1] Adicionar header semântico e link no layout em `app/layout.tsx`, ligando o link a uma âncora acessível no formulário existente em `app/page.tsx`.
- [ ] T004 [US1] Estilizar o header persistente e a navegação em `app/globals.css` para viewports estreitas e amplas, sem encobrir o conteúdo.

## Phase 2: User Story 2 — Entender onde os dados são salvos (Priority: P2)

**Goal**: Acrescentar orientação de armazenamento ao footer atual sem duplicar metadados.

### Tests

- [ ] T005 [US2] Escrever testes em `__tests__/page.test.tsx` para a mensagem exata de armazenamento no único footer e preservação de versão, commit e data/hora, sem identificação repetida da versão.

### Implementation

- [ ] T006 [US2] Complementar o footer existente em `app/version.tsx` com “Seus dados ficam salvos neste navegador”, mantendo os metadados atuais uma única vez.
- [ ] T007 [US2] Ajustar `app/globals.css` para fluxo e quebra responsiva do footer, sem posição fixa ou sobreposição da lista/formulário.

## Phase 3: User Story 3 — Preservar o uso atual da lista (Priority: P1)

**Goal**: Integrar a moldura visual sem alterar lista, contador, operações ou armazenamento.

### Tests and verification

- [ ] T008 [US3] Confirmar por testes existentes e novos que título, contador, criação e persistência das tarefas continuam funcionais; executar `npm run typecheck`, `npm test` e `npm run build` no commit final e registrar os resultados no PR de código.
- [ ] T009 [US3] Conferir no preview o link “Nova tarefa”, a presença do header/footer e o uso em viewport estreito e amplo; executar o E2E do preview se Playwright estiver disponível e registrar resultado/limitações.

## Execution Order

T001–T002 devem ser escritos antes de T003–T004; T005 deve preceder T006–T007. T008 e T009 ocorrem após a integração. O E2E é condicional à disponibilidade já existente do Playwright. Todas as tarefas permanecem pendentes até a implementação após o merge humano desta spec.
