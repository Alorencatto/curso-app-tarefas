# Tasks: Ocultar tarefas concluídas

**Input**: Design documents in this directory.
**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `quickstart.md`.
**Tests**: Obrigatórios pela constituição; Vitest/Testing Library primeiro. E2E no preview se Playwright já estiver disponível.

## Phase 1: User Story 1 — Reduzir a lista visível (Priority: P1)

**Goal**: Ocultar somente tarefas concluídas sem mudar a coleção nem os indicadores globais.

**Independent Test**: Coleção mista, alternância, conclusão e reabertura, lista toda oculta, comparação dos dados/contadores e recarga.

### Tests

- [X] T001 [US1] Criar testes Vitest/Testing Library em `__tests__/page.test.tsx` para controle acessível desligado inicialmente e visibilidade inicial de todas as tarefas.
- [X] T002 [US1] Testar ligar/desligar: ocultar somente concluídas, manter ativas e arquivadas e restaurar tarefas com dados/estados intactos.
- [X] T003 [US1] Testar conclusão de tarefa ativa com opção ligada e capacidade de reabri-la após desligar.
- [X] T004 [US1] Testar estado vazio filtrado quando tarefas existem e estado “Nenhuma tarefa cadastrada” para coleção realmente vazia.
- [X] T005 [US1] Testar que alternância não altera coleção persistida, contador Total ou progresso global e que reload reinicia controle desligado.
- [X] T006 [US1] Verificar Playwright na base atual; adicionar e rodar E2E no preview se estiver disponível sem adicionar dependências. Playwright não está disponível no `package.json`.

### Implementation

- [X] T007 [US1] Ler guia Next.js aplicável em `node_modules/next/dist/docs/` e identificar status, lista e contadores existentes.
- [X] T008 [US1] Implementar controle transitório acessível “Ocultar concluídas” e projeção que remove somente tarefas concluídas sem mutar/persistir preferência.
- [X] T009 [US1] Implementar estado vazio que explica a visualização filtrada e preservar estado de coleção realmente vazia.
- [X] T010 [US1] Confirmar que Total e progresso seguem derivados da coleção completa.

## Verification

- [ ] T011 [US1] No commit final, rodar `npm run typecheck`, `npm test` e `npm run build`; registrar resultados, preview e limitações no PR.

## Execution order

T001–T006 documentam primeiro a cobertura requerida. T007 confirma o guia e o modelo antes da implementação T008–T010. T011 é executada no commit final. A implementação depende do merge humano deste PR de spec.
