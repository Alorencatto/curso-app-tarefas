# Feature Specification: Progresso de conclusão das tarefas

**Feature Branch**: `spec/issue-51-progresso-conclusao`

**Created**: 2026-12-10

**Status**: Draft

**Input**: Issue #51 — Exibir o progresso das tarefas no topo da tela

## User Scenarios & Testing

### User Story 1 — Acompanhar conclusão da coleção (Priority: P1)

Como pessoa que usa a lista de tarefas, quero ver acima da lista quantas tarefas do fluxo atual estão concluídas e a proporção correspondente, para acompanhar o progresso da coleção.

**Why this priority**: O indicador global é o objetivo principal e deve permanecer útil independentemente dos itens atualmente visíveis.

**Independent Test**: Carregar coleções vazia e mista, alternar estados das tarefas e mudar busca, filtros e página; conferir o texto, a proporção e o valor acessível do indicador.

**Acceptance Scenarios**:

1. **Given** uma coleção carregada com tarefas ativas, concluídas e arquivadas, **When** a área principal é exibida, **Then** uma barra antes da lista mostra “Concluídas: X de Y (Z%)”, onde X conta concluídas, Y conta ativas e concluídas, e Z é X/Y em percentual.
2. **Given** tarefas concluídas e ativas, **When** uma tarefa é concluída, reaberta, arquivada ou restaurada, **Then** o indicador é atualizado com os estados atuais e permanece correto após recarregar.
3. **Given** uma coleção carregada, **When** busca, filtros ou paginação alteram os itens visíveis, **Then** os valores globais do indicador permanecem os mesmos.
4. **Given** que não existam tarefas ativas nem concluídas, **When** o indicador é exibido, **Then** mostra “Concluídas: 0 de 0 (0%)” e uma barra vazia.
5. **Given** um leitor de tela ou pessoa que não distingue as cores da barra, **When** o indicador é anunciado ou lido, **Then** ele fornece nome e valor acessíveis e o percentual aparece em texto.

### Edge Cases

- Tarefas arquivadas não entram nem no numerador nem no denominador; restaurar uma tarefa arquivada passa a contá-la conforme seu estado ativo ou concluído.
- Antes da coleção estar carregada, não apresentar uma proporção como se fosse final.
- Em zero tarefas ativas e concluídas, evitar divisão por zero e comunicar 0 de 0 (0%).
- A restauração de dados de exemplo recalcula o indicador usando a coleção restaurada.

## Requirements

### Functional Requirements

- **FR-001**: A área principal MUST exibir uma barra de progresso antes da lista com o texto “Concluídas: X de Y (Z%)”.
- **FR-002**: X MUST ser a quantidade de tarefas concluídas; Y MUST ser a quantidade de tarefas ativas mais concluídas; tarefas arquivadas MUST ser excluídas de ambos.
- **FR-003**: Z MUST representar X/Y como percentual inteiro arredondado ao inteiro mais próximo, limitado entre 0% e 100%; para Y igual a zero MUST ser 0%.
- **FR-004**: O progresso MUST derivar da coleção inteira atual e atualizar após concluir, reabrir, arquivar, restaurar tarefas e restaurar os dados de exemplo, inclusive após recarga.
- **FR-005**: Busca, filtros e paginação MUST NOT alterar os valores globais do indicador.
- **FR-006**: A barra MUST expor nome e valor acessíveis, e o percentual MUST também estar disponível em texto sem depender apenas da cor.
- **FR-007**: O indicador MUST NOT alterar o contador “Total” existente, o modelo ou a persistência de tarefas.

## Success Criteria

### Measurable Outcomes

- **SC-001**: Para qualquer coleção carregada, X, Y e Z correspondem às regras de contagem e o preenchimento corresponde a Z%.
- **SC-002**: Transições de estado, restauração de dados e recarga refletem a coleção atual no indicador.
- **SC-003**: Alterar busca, filtro ou página não altera X, Y ou Z.
- **SC-004**: Coleção vazia mostra 0 de 0 (0%) com barra vazia e valor acessível; testes automatizados cobrem os casos e E2E de preview é incluído se Playwright já estiver disponível.

## Assumptions

- A aplicação já mantém e persiste a coleção de tarefas com estados ativo, concluído e arquivado.
- O percentual exibido é arredondado ao inteiro mais próximo; a implementação usa o estado de domínio existente para identificar tarefas arquivadas.
- Busca, filtros e paginação existentes são apenas visuais e não definem a coleção global usada para o cálculo.
- Nenhuma dependência nova é necessária; a implementação depende do merge humano deste PR de spec.
