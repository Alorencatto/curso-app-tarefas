# Feature Specification: Paginação de tarefas em grupos de dois

**Feature Branch**: `spec/issue-23-paginacao-duas-tarefas`

**Created**: 2026-12-09

**Status**: Draft

**Input**: Issue #23 — Ajustar paginação para 2 tarefas por página

## User Scenarios & Testing

### User Story 1 — Percorrer a coleção em páginas (Priority: P1)

Como pessoa que usa a lista de tarefas, quero ver até duas tarefas por página e avançar ou voltar entre páginas, para navegar pela coleção sem alterar as tarefas.

**Why this priority**: A paginação em grupos de dois é o objetivo central da issue.

**Independent Test**: Com cinco tarefas em ordem conhecida, verificar duas na primeira página, duas na segunda, uma na terceira e controles desabilitados nos limites.

**Acceptance Scenarios**:

1. **Given** uma coleção com pelo menos três tarefas, **When** a lista é carregada, **Then** a primeira página é exibida e contém no máximo duas tarefas na ordem existente.
2. **Given** que exista uma página seguinte, **When** a pessoa avança, **Then** aparecem os próximos itens, até dois, e o controle anterior fica disponível.
3. **Given** que exista uma página anterior, **When** a pessoa volta, **Then** reaparece o grupo anterior na ordem original.
4. **Given** cinco tarefas, **When** a pessoa chega à última página, **Then** ela mostra a tarefa restante e o controle próxima fica desabilitado.
5. **Given** uma coleção vazia ou com até duas tarefas, **When** a lista é exibida, **Then** não há navegação para páginas inexistentes.

### User Story 2 — Preservar coleção e contagem global (Priority: P2)

Como pessoa que acompanha tarefas, quero que paginar mude somente os itens visíveis, mantendo intactos os dados e o total da coleção.

**Why this priority**: Paginação é apresentação; não deve alterar persistência nem confundir a contagem global.

**Independent Test**: Avançar e voltar, confirmar o total da coleção, recarregar a página e conferir os mesmos dados e ordem.

**Acceptance Scenarios**:

1. **Given** tarefas persistidas, **When** a página muda, **Then** nenhum dado, estado ou ordem persistida é alterado.
2. **Given** que o cabeçalho mostre o total de tarefas, **When** a pessoa navega entre páginas, **Then** o contador continua representando a coleção completa.
3. **Given** critérios de busca ou filtro disponíveis na branch de implementação, **When** a pessoa pagina seus resultados, **Then** cada página contém até dois resultados filtrados e a contagem global existente permanece coerente.

## Edge Cases

- Coleção vazia: não renderizar controles anterior/próxima inválidos.
- Uma ou duas tarefas: primeira página contém a coleção e não há páginas extras.
- Quantidade ímpar: última página contém um item.
- Se a quantidade de resultados diminuir e a página atual ficar além do novo fim, retornar a uma página válida sem exibir índice inválido.
- Busca e filtro (#21), se presentes na base atualizada, devem ser aplicados antes de dividir os resultados em páginas.

## Requirements

### Functional Requirements

- **FR-001**: O sistema MUST exibir inicialmente a primeira página com no máximo duas tarefas.
- **FR-002**: O sistema MUST preservar a ordem atual da coleção ao dividir os itens em páginas.
- **FR-003**: O sistema MUST oferecer navegação anterior e próxima e desabilitar cada controle quando não houver página correspondente.
- **FR-004**: A última página MUST exibir os itens restantes, inclusive um único item.
- **FR-005**: A paginação MUST alterar somente a apresentação; MUST NOT alterar ou persistir tarefas, seus estados, a ordem, ou um índice de página.
- **FR-006**: O contador existente MUST continuar mostrando o total da coleção, não somente os itens da página.
- **FR-007**: Uma lista vazia MUST não exibir tarefas nem controles de navegação inválidos e MUST preservar o estado vazio existente.
- **FR-008**: Quando busca/filtro estiverem disponíveis, aplicar esses critérios antes da paginação, sem mudar seus comportamentos.
- **FR-009**: Testes Vitest MUST cobrir tamanho das páginas, primeira/intermediária/última página, limites, coleção vazia, contador e preservação dos dados. Se Playwright já estiver disponível, incluir E2E no preview sem adicionar dependências.

## Key Entities

- **Coleção/resultados visíveis**: tarefas existentes, em ordem atual; quando aplicável, resultados depois dos critérios de busca e status já existentes.
- **Página visível**: fatia transitória de até duas tarefas da coleção/resultados; não é persistida.
- **Total da coleção**: contador global existente, independente da página visível.

## Success Criteria

- **SC-001**: Com cinco itens, páginas sucessivas exibem 2, 2 e 1 itens, mantendo a ordem.
- **SC-002**: Controles anterior/próxima respeitam os limites e não permitem navegar para uma página inexistente.
- **SC-003**: Lista vazia exibe o estado vazio existente sem navegação inválida.
- **SC-004**: Paginar e recarregar não altera os dados persistidos; o contador permanece global.
- **SC-005**: Testes Vitest cobrem critérios FR-001–FR-009; E2E no preview é incluído caso Playwright esteja disponível.

## Assumptions

- A coleção é carregada e persistida pelo mecanismo atual; a paginação é derivada e transitória.
- O padrão é sempre iniciar na primeira página após carregar ou recarregar.
- Busca e filtros não aparecem na página atual da `main` consultada; sua composição só se aplica se estiverem na base de implementação atualizada.
- Nenhuma dependência nova é necessária.
