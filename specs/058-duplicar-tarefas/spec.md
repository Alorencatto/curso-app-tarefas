# Feature Specification: Duplicar tarefas

**Feature Branch**: `spec/issue-58-duplicar-tarefas`  
**Created**: 2026-12-12  
**Status**: Draft  
**Input**: Issue #58 — Adicionar ação para duplicar tarefas

## User Scenarios & Testing

### User Story 1 — Reaproveitar uma tarefa (Priority: P1)

Como pessoa que organiza tarefas, quero duplicar qualquer tarefa da lista para reaproveitar título e descrição sem refazer o cadastro.

**Independent Test**: Duplicar tarefas ativas, concluídas e arquivadas com e sem descrição; comparar origem e outros itens, conferir cópia no topo como ativa com ID/data próprios e recarregar.

**Acceptance Scenarios**:
1. Dada uma tarefa em qualquer estado, ao acionar “Duplicar”, é criada cópia com mesmo título e descrição, ativa.
2. Dada tarefa sem descrição, a cópia também fica sem descrição e sem texto indevido nos detalhes.
3. A cópia aparece no topo com identificador e data novos; origem e demais tarefas não mudam.
4. Após recarga, cópia permanece na coleção como ativa.

## Requirements
- **FR-001**: Cada tarefa listada, inclusive concluída ou arquivada, MUST apresentar ação acessível “Duplicar”.
- **FR-002**: Cópia MUST preservar título e descrição (inclusive ausência) e receber identificador e data de criação novos.
- **FR-003**: Cópia MUST iniciar ativa e aparecer no topo, qualquer que seja o estado de origem.
- **FR-004**: Duplicar MUST NOT modificar origem nem qualquer outra tarefa.
- **FR-005**: Salvar a cópia na coleção existente usando modelo e persistência em `app/tasks.ts` e `localStorage`; sem nova chave, campo ou dependência.
- **FR-006**: Vitest/Testing Library MUST cobrir origens ativa/concluída/arquivada, preservação, campos, novos ID/data, ordem e persistência. E2E no preview se Playwright já estiver disponível, sem adicionar dependências.
- **FR-007**: PR de implementação MUST registrar typecheck, `npm test` e build no commit final.

## Edge Cases
- Descrição ausente permanece ausente, sem conteúdo fantasma.
- Duplicar concluída/arquivada cria cópia ativa e mantém origem no mesmo estado.
- ID e data seguem mecanismos existentes.

## Assumptions
- A ação cria imediatamente; edição prévia está fora de escopo.
- A coleção existente suporta salvar/renderizar tarefas ativas.
- Acessibilidade segue padrões das ações atuais.

## Success Criteria
- **SC-001**: Todas as tarefas visíveis têm ação acessível “Duplicar”.
- **SC-002**: Cópia preserva título/descrição, tem ID/data próprios, inicia ativa e fica no topo.
- **SC-003**: Origem e demais tarefas preservam campos e estados.
- **SC-004**: Cópia sobrevive à recarga e testes cobrem persistência e os três estados de origem.
