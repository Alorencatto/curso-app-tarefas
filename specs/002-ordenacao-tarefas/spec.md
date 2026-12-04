# Feature Specification: Ordenação da lista de tarefas

**Feature Branch**: `spec/002-ordenacao-tarefas`

**Created**: 2026-12-04

**Status**: Draft

**Input**: Issue #25 — Adicionar ordenação à lista de tarefas

## User Scenarios & Testing

### User Story 1 - Ordenar a lista (Priority: P1)

Como pessoa que acompanha tarefas, quero escolher uma ordem por data de criação ou título para localizar itens com mais facilidade.

**Why this priority**: É o valor principal solicitado e deve manter a ordem recente que já aparece hoje.

**Independent Test**: Com tarefas de títulos e datas diferentes, conferir a ordem inicial e trocar cada opção, verificando títulos exibidos.

**Acceptance Scenarios**:

1. **Given** tarefas em estado carregado, **When** a lista aparece inicialmente, **Then** as mais recentes aparecem primeiro.
2. **Given** tarefas com títulos e datas diferentes, **When** seleciono Mais antigas, Título A–Z ou Título Z–A, **Then** a lista reflete a opção.
3. **Given** tarefas empatadas pela chave selecionada, **When** ordeno, **Then** elas preservam sua ordem de entrada entre si.

### User Story 2 - Ordenar resultados mantendo critérios de exibição (Priority: P2)

Como pessoa que já pesquisou ou filtrou tarefas, quero mudar a ordenação sem perder esses critérios.

**Why this priority**: A ordenação deve compor com busca e status da #21, sem mudar o conjunto selecionado.

**Independent Test**: Com busca e status ativos, trocar entre ordenações e conferir que os controles e resultados correspondentes permanecem.

**Acceptance Scenarios**:

1. **Given** busca e filtro de status ativos, **When** mudo a ordenação, **Then** busca e status permanecem e somente tarefas que atendem a ambos são mostradas, na ordem escolhida.
2. **Given** lista paginada integrada da #23, **When** escolho uma ordenação, **Then** os resultados filtrados são ordenados globalmente antes de serem divididos em páginas.

### User Story 3 - Preservar os dados (Priority: P2)

Como pessoa que gerencia tarefas, quero ordenar e recarregar sem alterar os dados ou salvar a preferência.

**Why this priority**: Ordenar é uma visão temporária e não pode modificar tarefas nem a preferência padrão.

**Independent Test**: Comparar o valor persistido antes/depois de mudar ordenação e recarregar para verificar que Mais recentes volta a ser o padrão.

**Acceptance Scenarios**:

1. **Given** tarefas persistidas, **When** mudo a ordenação ou recarrego, **Then** os dados persistidos não mudam.
2. **Given** ordenação diferente do padrão, **When** recarrego, **Then** a opção volta a Mais recentes.

### Edge Cases

- Títulos idênticos e datas iguais mantêm a ordem estável de entrada.
- Lista vazia não apresenta itens ordenados.
- Datas válidas são comparadas pelo instante representado por `createdAt`.
- A troca de ordenação não limpa busca/status nem produz uma gravação de dados.

## Requirements

### Functional Requirements

- **FR-001**: A interface MUST oferecer Mais recentes, Mais antigas, Título A–Z e Título Z–A.
- **FR-002**: Mais recentes MUST ser a opção padrão inicial.
- **FR-003**: A ordenação MUST usar `createdAt` para data e `title` para título.
- **FR-004**: Empates MUST preservar a ordem relativa anterior (ordenação estável).
- **FR-005**: Ordenação MUST preservar a busca e o status ativos; com paginação da #23 integrada, deve ocorrer antes da divisão de página.
- **FR-006**: Ordenação MUST afetar somente a exibição, sem mutar nem persistir tarefas ou preferência.
- **FR-007**: Recarregar MUST restaurar Mais recentes.
- **FR-008**: Testes MUST cobrir as quatro opções, estabilidade, combinação com filtros, paginação quando integrada, persistência e reset após recarga.

### Key Entities

- **Tarefa**: item existente com `title`, `createdAt` e os demais dados/status imutáveis durante ordenação.
- **Opção de ordenação**: seleção somente de interface que controla o critério e sentido da apresentação.

## Success Criteria

### Measurable Outcomes

- **SC-001**: Cada uma das quatro opções apresenta tarefas na ordem especificada e mantém a estabilidade nos empates.
- **SC-002**: Busca e status permanecem selecionados e continuam restringindo os resultados após a troca de ordenação.
- **SC-003**: Os dados persistidos permanecem byte a byte iguais após ordenar; recarregar retorna ao padrão Mais recentes.
- **SC-004**: Quando paginação estiver integrada, percorrer páginas apresenta a ordenação global escolhida sem reordenamento local de cada página.

## Assumptions

- O modelo existente fornece `createdAt` em formato de data ISO válido e título textual.
- A integração com #21 e #23 será verificada pelo estado da branch principal quando a implementação puder começar.
- A interface de busca/status e paginação será composta sobre os resultados existentes; esta feature adiciona somente o controle e a ordenação.
- Nenhuma dependência nova é necessária.
