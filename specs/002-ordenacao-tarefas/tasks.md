# Tasks: Ordenação da lista de tarefas

**Input**: Design documents in `specs/002-ordenacao-tarefas/`

**Prerequisites**: `plan.md`, `spec.md`

## Phase 1: Preparação

- [ ] T001 Confirmar que a spec foi mergeada e que as dependências #21/#23 relevantes estão na `main`; registrar o SHA-base antes de criar a branch de código.
- [ ] T002 Ler o guia pertinente de Next.js em `node_modules/next/dist/docs/` e verificar se Playwright está disponível no repositório.

## Phase 2: User Story 1 - Ordenar a lista (P1)

**Independent Test**: Testes Vitest demonstram o padrão, as quatro ordenações e desempate estável.

- [ ] T003 [US1] Escrever testes que falham para as opções e a estabilidade em `__tests__/page.test.tsx`.
- [ ] T004 [US1] Implementar seletor temporário e ordenação derivada em `app/page.tsx` sem mutar tarefas.

## Phase 3: User Story 2 - Preservar critérios e paginação (P2)

**Independent Test**: Busca/status mantêm valor e restringem resultados após a troca de ordem; páginas seguem a ordem global se paginação estiver integrada.

- [ ] T005 [US2] Escrever testes para preservar busca/status e ordenar antes da paginação integrada, em `__tests__/page.test.tsx`.
- [ ] T006 [US2] Ajustar composição do pipeline em `app/page.tsx` para buscar/filtrar, ordenar e então paginar, sem implementar tarefas exclusivas da #21/#23.

## Phase 4: User Story 3 - Preservar dados e estado padrão (P2)

**Independent Test**: Dados persistidos permanecem iguais e o reload volta ao padrão recente.

- [ ] T007 [US3] Escrever testes de imutabilidade e reset após recarga em `__tests__/page.test.tsx`.
- [ ] T008 [US3] Confirmar que preferência não é persistida e dados não são alterados em `app/page.tsx`.

## Phase 5: Verificação final

- [ ] T009 Executar `npm run typecheck`, `npm test`, `npm run build` e `git diff --check`; registrar resultados e estado do preview no PR de código.
- [ ] T010 Adicionar teste E2E no preview se Playwright estiver configurado; documentar ausência se não estiver.

## Dependencies & Execution Order

- T001–T002 precedem desenvolvimento por dependências e instruções Next.
- User Story 1 precede as integrações de histórias seguintes.
- US2 depende de #21 e, para cobertura de paginação, #23 integradas.
- US3 pode ser validada após o controle de ordenação estar implementado.
- T009–T010 encerram o PR de código após as três histórias.

## Parallel Opportunities

- T003 e a análise de disponibilidade Playwright em T002 podem ser realizadas sem editar o mesmo arquivo.
- T005 e T007 podem ser elaborados em paralelo, porém execução deve ser sequencial no arquivo comum de testes.

## Implementation Strategy

MVP = US1, seguida por composição com filtros/paginação e verificação de persistência. A implementação só começa após merge humano desta spec e resolução das dependências indicadas.
