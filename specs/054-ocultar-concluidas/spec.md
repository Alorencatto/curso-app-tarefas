# Feature Specification: Ocultar tarefas concluídas

**Feature Branch**: `spec/issue-54-ocultar-concluidas`

**Created**: 2026-12-12

**Status**: Draft

**Input**: Issue #54 — Adicionar opção para ocultar tarefas concluídas

## User Scenarios & Testing

### User Story 1 — Reduzir a lista visível (Priority: P1)

Como pessoa que usa a lista, quero ocultar temporariamente tarefas concluídas para focar nas demais sem mudar ou perder os dados.

**Why this priority**: O interruptor de apresentação é o objetivo central e deve manter intacta a coleção existente.

**Independent Test**: Carregar tarefas ativas, concluídas e arquivadas, ligar e desligar o interruptor e conferir visibilidade, estados e coleção persistida.

**Acceptance Scenarios**:

1. **Given** uma coleção carregada, **When** a lista aparece pela primeira vez ou após recarga, **Then** o controle acessível “Ocultar concluídas” começa desligado e todas as tarefas são visíveis.
2. **Given** tarefas ativas, concluídas e arquivadas, **When** “Ocultar concluídas” é ligado, **Then** somente tarefas concluídas deixam de aparecer.
3. **Given** que o controle esteja ligado, **When** ele é desligado, **Then** tarefas concluídas retornam com os mesmos dados e estados.
4. **Given** uma tarefa ativa visível e o controle ligado, **When** a tarefa é concluída, **Then** ela desaparece da lista; **When** a opção é desligada, **Then** continua possível reabri-la.
5. **Given** que todas as tarefas cadastradas estejam concluídas e ocultas, **When** a lista é exibida, **Then** aparece uma mensagem de visualização filtrada, distinta de “Nenhuma tarefa cadastrada”.
6. **Given** qualquer coleção cadastrada, **When** o interruptor é alternado ou a página recarregada, **Then** coleção, contador Total e progresso global permanecem coerentes e a opção volta desligada após recarga.

## Edge Cases

- Coleção vazia mantém o estado “Nenhuma tarefa cadastrada”; a mensagem filtrada só se aplica quando existem tarefas e nenhuma está visível por causa da opção.
- Tarefas arquivadas não são concluídas apenas por serem arquivadas e permanecem visíveis com o controle ligado.
- Uma tarefa ativa concluída enquanto está visível some da visualização sem sair da coleção.
- Estado do controle não é armazenado; recarregar a página o desliga sem modificar dados persistidos.

## Requirements

### Functional Requirements

- **FR-001**: A lista MUST apresentar junto a ela um controle com nome acessível “Ocultar concluídas”, desligado inicialmente.
- **FR-002**: Com o controle ligado, a lista MUST ocultar exclusivamente tarefas com status concluído, mantendo ativas e arquivadas visíveis.
- **FR-003**: Desligar o controle MUST restaurar a exibição das tarefas concluídas sem alteração de campos, dados ou estados.
- **FR-004**: O controle MUST afetar apenas a apresentação; MUST NOT mudar a coleção, status, contador “Total”, progresso global, persistência, nem criar campo ou chave de armazenamento.
- **FR-005**: Após recarregar a página, o controle MUST iniciar desligado e a coleção MUST manter seus estados persistidos.
- **FR-006**: Quando houver tarefas cadastradas e nenhuma estiver visível por causa do controle, a interface MUST explicar que a visualização está filtrada e MUST NOT exibir “Nenhuma tarefa cadastrada”.
- **FR-007**: Testes Vitest/Testing Library MUST cobrir estado inicial, ligar/desligar, filtro somente de concluídas, estado vazio filtrado e preservação de dados e contadores. O fluxo E2E no preview MUST ser incluído se Playwright já estiver disponível.

## Key Entities

- **Coleção de tarefas**: dados existentes das tarefas e seus estados; não muda por causa do controle.
- **Opção de apresentação**: estado temporário da interface para ocultar tarefas concluídas, reiniciado ao abrir/recarregar e sem persistência.
- **Tarefas visíveis**: projeção da coleção atual; com a opção ligada exclui apenas as concluídas.

## Success Criteria

### Measurable Outcomes

- **SC-001**: Ao iniciar, o controle está desligado e todas as tarefas cadastradas estão visíveis.
- **SC-002**: Ligado o controle, nenhuma tarefa concluída aparece e toda tarefa ativa ou arquivada permanece visível.
- **SC-003**: Alternar o controle não altera tarefa, total ou indicador global; após recarregar, dados persistem e o controle reinicia desligado.
- **SC-004**: Quando tarefas existem e todas estão ocultas, a mensagem de estado filtrado é exibida; para coleção realmente vazia, a mensagem atual de coleção vazia permanece.
- **SC-005**: Testes automatizados cobrem todos os cenários de alternância, estado vazio e preservação; E2E é executado se Playwright já existir.

## Assumptions

- Status concluído é representado pela regra de domínio existente; arquivadas são um estado distinto e seguem visíveis.
- O total e o progresso já são calculados da coleção global e não dependem dos elementos renderizados.
- O controle é local à página e não exige nova dependência nem mudança de esquema.
