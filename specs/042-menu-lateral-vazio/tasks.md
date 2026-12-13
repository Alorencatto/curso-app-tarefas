---
description: "Task list for estrutura vazia para menu lateral"
---

# Tasks: Estrutura vazia para menu lateral

**Input**: Design documents in `specs/042-menu-lateral-vazio/`.
**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `quickstart.md`.
**Tests**: Obrigatórios pela constituição e pela issue. Usar Vitest/Testing Library primeiro. E2E no preview se Playwright já estiver disponível; sem novas dependências.

## Phase 1: Setup

**Purpose**: Confirm the current implementation base after spec approval.

- [ ] T001 Confirmar que a issue #34 continua concluída e que a `main` atualizada contém a base de header/footer necessária antes de implementar.
- [ ] T002 Ler os guias relevantes em `node_modules/next/dist/docs/`, `app/layout.tsx`, `app/globals.css`, `app/page.tsx` e os testes em `__tests__/page.test.tsx`; identificar o breakpoint responsivo existente e confirmar Playwright em `package.json`/configuração.

## Phase 2: Foundational

**Purpose**: Prepare isolated code work and verify the baseline.

- [ ] T003 Criar ou retomar branch de código `feat/issue-42-menu-lateral-vazio` a partir da `main` após merge da spec; confirmar checkout limpo e executável.
- [ ] T004 Confirmar que os testes existentes de tarefas, header e footer passam antes da mudança e registrar a linha de base.

## Phase 3: User Story 1 — Área vazia em viewport amplo (Priority: P1)

**Goal**: Em telas amplas, reservar uma região lateral vazia ao lado do conteúdo principal.

**Independent Test**: Renderizar em viewport amplo; a região lateral aparece separada do conteúdo, sem conteúdo, controle ou interação, e o header/footer/tarefas continuam visíveis.

### Tests

- [ ] T005 [US1] Escrever primeiro em `__tests__/page.test.tsx` um teste de viewport amplo que verifica a região lateral estrutural e vazia, sua separação do conteúdo principal e ausência de títulos, links, botões, ícones e controles; executar e confirmar falha pelo motivo esperado.

### Implementation

- [ ] T006 [US1] Adicionar a região sem conteúdo ao layout existente em `app/layout.tsx` (ou ao componente de layout identificado em T002), preservando semântica e estrutura do header, do conteúdo e do footer.
- [ ] T007 [US1] Estilizar em `app/globals.css` a disposição lado a lado e a separação visual em viewport amplo, reutilizando os tokens e convenções atuais sem cobrir o conteúdo.

## Phase 4: User Story 2 — Conteúdo em viewport estreito (Priority: P1)

**Goal**: Ocultar a região lateral em telas estreitas e liberar a largura do conteúdo principal.

**Independent Test**: Renderizar em viewport estreito; região lateral oculta, conteúdo legível e utilizável, sem rolagem horizontal.

### Tests

- [ ] T008 [US2] Escrever primeiro em `__tests__/page.test.tsx` testes no breakpoint estreito que verificam região lateral oculta, largura disponível para conteúdo e ausência de overflow horizontal; executar e confirmar falha antes da implementação responsiva.

### Implementation

- [ ] T009 [US2] Ajustar em `app/globals.css` o breakpoint responsivo existente para ocultar a região lateral e permitir que o conteúdo principal ocupe a largura disponível, sem overflow horizontal.
- [ ] T010 [US2] Cobrir em `__tests__/page.test.tsx` ou no arquivo de teste de layout criado para esta mudança a transição entre larguras estreita/ampla, incluindo que a região segue vazia quando visível e não introduz rolagem horizontal.

## Phase 5: User Story 3 — Preservar header, footer e tarefas (Priority: P1)

**Goal**: Integrar a estrutura sem sobreposição nem alteração nos fluxos existentes.

**Independent Test**: A suíte completa confirma os controles e operações existentes; preview confirma leitura/uso amplo e estreito sem sobreposição.

### Tests and verification

- [ ] T011 [US3] Estender ou reutilizar testes em `__tests__/page.test.tsx` para comprovar que header, footer, lista, contador, criação e persistência seguem disponíveis e sem mudança de comportamento, em viewports estreito e amplo.
- [ ] T012 [US3] Executar E2E no preview para a estrutura vazia e viewports amplo/estreito se Playwright já estiver instalado/configurado; caso contrário registrar que E2E não se aplica sem novas dependências.
- [ ] T013 [US3] Executar `npm run typecheck`, `npm test` e `npm run build` no commit final, conferir `git diff --check` e registrar resultados, SHA e estado/acesso do preview no PR de código.
- [ ] T014 [US3] Marcar no PR de código os critérios de aceite da issue #42 com evidências automatizadas ou passos manuais do preview, sem mudar header/footer, persistência ou fluxos fora do escopo.

## Dependencies & Execution Order

- T001–T004 são pré-requisitos e só ocorrem depois do merge humano da spec; T001 também confirma a dependência #34 já concluída.
- T005 falha antes de T006–T007. T008 falha antes de T009–T010. T011–T014 fecham regressão e validação.
- A região e sua responsividade formam um único resultado visual; as histórias devem ser entregues juntas mesmo com critérios independentes.

## Parallel Opportunities

- T005 e T008 podem ser elaborados em paralelo conceitualmente, mas editam o mesmo arquivo de teste e devem ser integrados cuidadosamente antes da implementação.
- Após uma estrutura comum definida, T011 pode ser escrito no mesmo arquivo de teste sem paralelizar com outras alterações nesse arquivo.
- Não há alterações independentes de dados, serviços ou contratos.

## Implementation Strategy

### MVP

Concluir T001–T004, depois os testes e a implementação das User Stories 1 e 2 (T005–T010). Validar ambas as larguras antes de integrar regressões e checagens finais.

### Finalização

Concluir T011–T014, confirmar todas as evidências, abrir PR para `main` com `Refs #42`, os critérios mapeados e os resultados do commit final; mover para In Review somente se a integração permitir.

## Notes

- Nenhum teste E2E deve instalar dependências.
- O conteúdo lateral permanece rigorosamente vazio nesta issue.
- A aprovação e o merge da spec e do PR de código cabem à pessoa responsável.
