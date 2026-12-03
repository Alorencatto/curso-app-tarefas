# Feature Specification: Busca e filtros por status

**Feature Branch**: `spec/issue-21-busca-filtros`

**Created**: 2026-12-03

**Status**: Ready for review; implementation gated on approval by merge

**Input**: User description: "Quero que a aplicação tenha Busca e filtros por status"

## Clarifications

### Session 2026-12-03

- Q: Qual opção prefere para a busca e o filtro? → A: A busca inclui título e descrição; o filtro oferece Todos, Ativas, Concluídas e Arquivadas.

## User Scenarios & Testing

### User Story 1 - Encontrar tarefas (Priority: P1)

Como pessoa que usa o App de Tarefas, quero buscar tarefas pelo título ou pela descrição e filtrar os resultados por status para localizar os itens relevantes na lista.

**Why this priority**: A busca e o filtro são o objetivo central da solicitação e permitem localizar tarefas por texto ou situação.

**Independent Test**: Com tarefas ativas, concluídas e arquivadas, buscar um termo presente em um título ou descrição e escolher cada status permite conferir, sem alterar tarefas, quais itens aparecem na lista.

**Acceptance Scenarios**:

1. **Given** uma lista de tarefas com títulos e descrições diferentes, **When** a pessoa informa parte de um título ou descrição na busca, **Then** a lista mostra somente tarefas cujo título ou descrição contém o termo, sem diferenciar maiúsculas de minúsculas.
2. **Given** tarefas ativas, concluídas e arquivadas, **When** a pessoa escolhe Ativas, Concluídas ou Arquivadas, **Then** a lista mostra somente tarefas com o status escolhido.
3. **Given** um termo de busca e um status selecionado, **When** ambos estão ativos, **Then** a lista mostra somente tarefas que correspondem ao termo e ao status.
4. **Given** uma busca ou um status sem tarefas correspondentes, **When** os resultados são atualizados, **Then** a pessoa vê uma mensagem de lista sem resultados e nenhuma tarefa é alterada ou removida.
5. **Given** um termo informado e um status diferente de Todos, **When** a pessoa limpa o termo ou seleciona Todos, **Then** os resultados refletem apenas o critério que continua ativo.

### Edge Cases

- Uma busca em branco ou composta somente por espaços não restringe a lista.
- Uma busca sem correspondências mostra o estado sem resultados, sem confundi-lo com uma lista de tarefas vazia.
- A combinação de busca e status aplica os dois critérios ao mesmo tempo.
- Filtrar ou buscar não altera, conclui, reabre nem arquiva tarefas.

## Requirements

### Functional Requirements

- **FR-001**: A aplicação MUST oferecer um campo de busca que encontre tarefas por correspondência parcial no título ou na descrição, sem diferenciar maiúsculas de minúsculas.
- **FR-002**: A aplicação MUST oferecer as opções de status Todos, Ativas, Concluídas e Arquivadas, com Todos selecionado inicialmente.
- **FR-003**: A aplicação MUST combinar busca e filtro de status de forma que um resultado corresponda aos dois critérios ativos.
- **FR-004**: A aplicação MUST mostrar um estado sem resultados quando os critérios não encontrarem tarefas, distinguindo-o de uma lista originalmente vazia.
- **FR-005**: A aplicação MUST preservar tarefas e status ao buscar, filtrar, limpar a busca ou voltar para Todos.
- **FR-006**: A aplicação MUST permitir remover cada critério independentemente: limpar o termo de busca sem mudar o status selecionado e selecionar Todos sem apagar o termo.

### Key Entities

- **Tarefa**: Item existente na lista, com título, descrição opcional e um status ativo, concluído ou arquivado.
- **Critérios de exibição**: Termo da busca e status escolhidos pela pessoa; determinam quais tarefas aparecem sem alterar os dados das tarefas.

## Success Criteria

### Measurable Outcomes

- **SC-001**: Em uma lista de exemplo com termos distintos, cada tarefa cujo título ou descrição contém o termo informado aparece, e as que não contêm o termo não aparecem.
- **SC-002**: Para cada uma das opções Ativas, Concluídas e Arquivadas, todos os itens exibidos têm o status escolhido e nenhum item de outro status aparece.
- **SC-003**: Com busca e status ativos ao mesmo tempo, cada item exibido corresponde aos dois critérios.
- **SC-004**: Após usar ou limpar os critérios, os dados e status das tarefas permanecem iguais aos anteriores.

## Assumptions

- A lista continua incluindo tarefas ativas, concluídas e arquivadas; Todos mostra os três status.
- A busca ignora diferenças entre letras maiúsculas e minúsculas e considera correspondências parciais.
- Os critérios afetam somente a exibição da lista e podem ser removidos independentemente.
