# Tasks: Filtrar tarefas por status

**Input**: Design documents in this directory. **Prerequisites**: `plan.md`, `spec.md`.

## Phase 1: User Story 1 — Ver tarefas por status (Priority: P1)
**Goal**: Filtrar a lista por status sem modificar a coleção persistida ou os totais globais.

### Tests
- [X] T001 [US1] Cobrir estado inicial, seleção dos três status, retorno a Todos e acessibilidade do estado selecionado.
- [X] T002 [US1] Cobrir combinação com “Ocultar concluídas”, inclusive resultado vazio filtrado.
- [X] T003 [US1] Cobrir mudança de status com filtro ativo e atualização imediata da lista.
- [X] T004 [US1] Cobrir coleção vazia versus resultado filtrado vazio e orientação para ajustar filtros.
- [X] T005 [US1] Confirmar que filtro/checkbox não alteram tarefas, `localStorage`, total e progresso, e que recarga restaura os valores iniciais.
- [X] T006 [US1] Verificar disponibilidade de Playwright; adicionar E2E ao preview somente se já existir no repositório, sem nova dependência.

### Implementation
- [X] T007 [US1] Ler guia Next.js aplicável e inspecionar estado/renderização, persistência, checkbox e contadores atuais.
- [X] T008 [US1] Implementar botões acessíveis e estado transitório inicial “Todos”.
- [X] T009 [US1] Compor o filtro de status com “Ocultar concluídas”, mantendo contadores globais e persistência inalterados.
- [X] T010 [US1] Implementar mensagem distinta quando há tarefas mas nenhum resultado corresponde aos filtros.

### Verification
- [X] T011 [US1] Executar typecheck, testes, build e diff check no commit final; registrar resultados e estado do preview no PR.

A implementação começa após o merge humano desta especificação.
