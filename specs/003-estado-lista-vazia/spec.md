# Feature Specification: Estado para lista sem tarefas cadastradas

**Feature Branch**: `spec/issue-28-lista-vazia`
**Created**: 2026-12-04
**Status**: Ready for review; implementation gated on approval by merge
**Input**: Issue #28 — Exibir mensagem quando não houver tarefas cadastradas

## User Scenarios & Testing

### User Story 1 — Entender uma lista sem tarefas (Priority: P1)

Como pessoa que usa o App de Tarefas, quero ver uma mensagem clara quando ainda não cadastrei tarefas, para distinguir uma lista realmente vazia de uma lista com resultados filtrados.

**Independent Test**: Abrir a lista depois de carregar uma coleção vazia do `localStorage` mostra a mensagem pedida; carregar uma coleção com tarefas mostra as tarefas sem essa mensagem; recarregar a coleção vazia mantém o estado sem alterar os dados.

**Acceptance Scenarios**:
1. **Given** que as tarefas foram carregadas e a coleção está vazia, **When** a lista é exibida, **Then** mostrar exatamente “Nenhuma tarefa cadastrada”.
2. **Given** uma ou mais tarefas carregadas, **When** a lista é exibida, **Then** mostrar as tarefas e não mostrar a mensagem de lista vazia.
3. **Given** uma coleção vazia persistida, **When** a página é recarregada e as tarefas terminam de carregar, **Then** manter a mensagem e não criar nem alterar tarefas para exibi-la.
4. **Given** uma coleção com tarefas e busca/filtros integrados, **When** os critérios não encontram correspondências, **Then** preservar o estado próprio de “nenhum resultado”, distinto da mensagem para coleção originalmente vazia.

## Requirements

- **FR-001**: Após o carregamento das tarefas existentes, a aplicação MUST mostrar exatamente “Nenhuma tarefa cadastrada” quando a coleção real estiver vazia.
- **FR-002**: A aplicação MUST continuar mostrando tarefas quando a coleção contém itens e não MUST mostrar a mensagem FR-001 nesse caso.
- **FR-003**: Recarregar uma coleção vazia persistida MUST manter o estado vazio e MUST NOT criar ou alterar tarefas nem mudar o armazenamento.
- **FR-004**: Quando busca/filtros estiverem integrados, ausência real de tarefas MUST permanecer distinta do estado sem resultados causado pelos critérios de exibição.
- **FR-005**: A mudança MUST usar o estado e o formato de armazenamento existentes, sem dependências novas.

## Success Criteria

- **SC-001**: Coleção vazia carregada mostra o texto exato solicitado.
- **SC-002**: Coleção preenchida mostra suas tarefas e não mostra o texto de lista vazia.
- **SC-003**: Recarregar com coleção vazia persistida preserva o estado e os dados.
- **SC-004**: Com busca/filtros disponíveis, estado de lista originalmente vazia e estado sem resultados são diferentes.
