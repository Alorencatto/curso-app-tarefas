# Feature Specification: Total de tarefas cadastradas

**Feature Branch**: `spec/issue-31-total-tarefas`

**Created**: 2026-12-04

**Status**: Draft

**Input**: Issue #31 — Exibir o total de tarefas cadastradas

## User Scenarios & Testing

### User Story 1 — Acompanhar o total da coleção (Priority: P1)

Como pessoa que usa a lista de tarefas, quero ver junto ao título “Tarefas” quantas tarefas estão cadastradas, para acompanhar o tamanho da coleção independentemente dos estados ou dos resultados que estejam visíveis.

**Why this priority**: O total global é o objetivo central da issue e deve ser verificável em qualquer estado da lista.

**Independent Test**: Carregar uma coleção vazia e outra com tarefas ativas, concluídas e arquivadas; verificar que o cabeçalho mostra a quantidade total em cada caso.

**Acceptance Scenarios**:

1. **Given** que a coleção carregada contém N tarefas, **When** o cabeçalho da lista é exibido, **Then** ele mostra `Total: N` junto ao título “Tarefas”.
2. **Given** que a coleção carregada está vazia, **When** a lista é exibida, **Then** o cabeçalho mostra `Total: 0` e continua visível “Nenhuma tarefa cadastrada”.
3. **Given** tarefas cadastradas em estados ativo, concluído e arquivado, **When** a pessoa conclui, reabre ou arquiva uma delas, **Then** o total permanece igual à quantidade de tarefas cadastradas.
4. **Given** uma coleção carregada, **When** uma tarefa é criada, **Then** o total aumenta em um.
5. **Given** tarefas persistidas, **When** a página é recarregada ou os dados de exemplo são restaurados, **Then** o total corresponde à coleção carregada após a operação.
6. **Given** que busca, filtro ou paginação esteja disponível, **When** os resultados visíveis mudam, **Then** o cabeçalho continua contando a coleção total, e não apenas os itens exibidos.

## Edge Cases

- Antes de a coleção terminar de carregar, a interface não apresenta uma contagem como se fosse definitiva.
- Uma coleção vazia mostra `Total: 0` e mantém a mensagem existente de lista vazia.
- Uma coleção não vazia cujos resultados visíveis sejam reduzidos a zero por busca ou filtro mantém o total global; a mensagem de “Nenhuma tarefa cadastrada” não deve ser usada para substituir o estado sem resultados existente.
- Restaurar uma coleção de exemplo substitui o número exibido pelo total dessa coleção restaurada.

## Requirements

### Functional Requirements

- **FR-001**: O sistema MUST exibir `Total: N` junto ao título “Tarefas” após carregar a coleção, com N igual ao número de tarefas cadastradas.
- **FR-002**: O sistema MUST contar tarefas ativas, concluídas e arquivadas; mudar o estado de uma tarefa não altera o total enquanto ela continuar cadastrada.
- **FR-003**: Criar uma tarefa MUST incrementar o total em um, e restaurar dados de exemplo MUST refletir a quantidade restaurada.
- **FR-004**: O total MUST permanecer coerente com a coleção persistida após recarregar a página.
- **FR-005**: Busca, filtros e paginação disponíveis MUST NOT restringir o contador aos resultados visíveis.
- **FR-006**: O contador MUST ser derivado da coleção existente; o sistema MUST NOT criar nem persistir um contador separado ou alterar o modelo/dados das tarefas para mantê-lo.
- **FR-007**: Para uma coleção vazia, o sistema MUST exibir `Total: 0` e preservar a mensagem “Nenhuma tarefa cadastrada”.

## Key Entities

- **Coleção de tarefas**: coleção existente carregada e persistida pela aplicação. Cada tarefa mantém seu estado atual; o contador deriva da quantidade de elementos dessa coleção.
- **Total exibido**: valor de apresentação derivado da coleção carregada, sem armazenamento próprio.

## Success Criteria

### Measurable Outcomes

- **SC-001**: Em coleções de tamanho N, em qualquer combinação dos estados cadastrados, o cabeçalho exibe `Total: N`.
- **SC-002**: Com armazenamento vazio, o cabeçalho exibe `Total: 0` e a mensagem de lista vazia permanece visível.
- **SC-003**: Inclusão, restauração e recarga refletem o tamanho atual da coleção; transições de estado e mudanças nos resultados visíveis não alteram a contagem global.
- **SC-004**: Testes automatizados cobrem coleção vazia, estados distintos, inclusão, persistência e independência de filtros; o fluxo de interface recebe teste E2E no preview caso Playwright esteja disponível.

## Assumptions

- A aplicação já fornece a coleção de tarefas carregada e a persistência em `localStorage`.
- Estados concluído e arquivado permanecem na coleção e contam como tarefas cadastradas.
- Busca e filtros podem estar em outra branch/PR; quando não integrados, a independência do contador em relação a eles não se aplica à demonstração atual, mas deve ser testada quando disponíveis.
- Nenhuma dependência nova será necessária.
