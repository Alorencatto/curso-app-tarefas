# Feature Specification: Filtrar tarefas por status

**Feature Branch**: `spec/issue-63-filtro-status`
**Created**: 2026-12-13
**Status**: Draft
**Input**: Issue #63 — Filtrar tarefas por status com botões

## User Scenarios & Testing

### User Story 1 — Ver tarefas por status (Priority: P1)

Como pessoa que organiza tarefas, quero escolher um status para filtrar a lista sem alterar as tarefas, para encontrar rapidamente as tarefas relevantes.

**Independent Test**: Abrir com tarefas ativas, concluídas e arquivadas, selecionar cada filtro, alternar “Ocultar concluídas”, mudar estados com um filtro ativo e recarregar; confirmar lista, mensagens vazias, dados persistidos e totais/progresso globais.

**Acceptance Scenarios**:
1. Ao abrir ou recarregar, “Todos” está selecionado e a lista mostra tarefas de todos os estados.
2. Selecionar “Ativas”, “Concluídas” ou “Arquivadas” mostra somente tarefas do status correspondente; “Todos” restaura os três.
3. “Ocultar concluídas” continua desligado por padrão e combina com o status: ligado remove as concluídas também quando “Todos” está ativo, e com “Concluídas” produz uma lista filtrada vazia.
4. Alterar status de uma tarefa enquanto um filtro está ativo atualiza a lista imediatamente de acordo com o novo status.
5. Se a coleção está realmente vazia, mostra “Nenhuma tarefa cadastrada”; se há tarefas mas nenhuma atende aos filtros, mostra mensagem diferente que orienta trocar o filtro ou desligar “Ocultar concluídas”.
6. Filtros não alteram dados, contadores ou localStorage e voltam ao estado inicial após recarga.

## Requirements
- **FR-001**: A lista MUST oferecer botões visíveis “Todos”, “Ativas”, “Concluídas” e “Arquivadas”.
- **FR-002**: “Todos” MUST iniciar selecionado e mostrar tarefas de qualquer status; o estado do filtro MUST ser somente de interface e não persistir.
- **FR-003**: O botão selecionado MUST ser identificável sem depender apenas da cor e os controles MUST ser utilizáveis por teclado (por exemplo, `aria-pressed`).
- **FR-004**: Cada filtro de status MUST mostrar somente tarefas daquele status, exceto “Todos”, que mostra todos.
- **FR-005**: O checkbox “Ocultar concluídas” MUST permanecer disponível, começar desligado e combinar com o filtro sem alterar tarefas.
- **FR-006**: Filtragem MUST afetar apenas a exibição. Total e progresso MUST refletir a coleção inteira, e nenhuma alteração de filtro/checkbox MUST gravar dados novos no `localStorage`.
- **FR-007**: Mudanças de status MUST refletir imediatamente no resultado visível do filtro.
- **FR-008**: A tela MUST distinguir coleção realmente vazia de resultado filtrado vazio; o segundo orienta como ajustar o filtro.
- **FR-009**: Recarga MUST restaurar “Todos” e checkbox desligado, preservando coleção/status pela persistência existente.
- **FR-010**: Vitest/Testing Library MUST cobrir estado inicial, cada status, retorno a Todos, combinação com checkbox, mudança de status, vazios, preservação dos dados e contadores. E2E só se Playwright já estiver disponível; não adicionar dependências.
- **FR-011**: PR de código MUST registrar typecheck, `npm test` e build no commit final.

## Edge Cases
- Filtro “Concluídas” junto ao checkbox ligado resulta em lista filtrada vazia, nunca mensagem de coleção vazia.
- Qualquer status pode não possuir tarefas; a mensagem deve identificar ausência no resultado do filtro.
- Uma tarefa que muda de status pode sair ou entrar no resultado sem recarga.
- A coleção vazia continua usando a mensagem existente “Nenhuma tarefa cadastrada”.

## Assumptions
- Os status ativos, concluídos e arquivados e a coleção existente são a fonte de dados.
- O checkbox introduzido na #54 mantém o comportamento e a semântica atuais.
- Nenhuma busca textual faz parte desta entrega; a busca histórica da #21 está fora do escopo desta issue.
- O filtro e o checkbox são estados transitórios da interface, não dados de tarefa.

## Success Criteria
- **SC-001**: “Todos” começa selecionado e apresenta todos os status; cada outro botão filtra corretamente.
- **SC-002**: O checkbox combina com o filtro e continua desligado inicialmente.
- **SC-003**: Alternar filtros não muda coleção, status, `localStorage`, total ou progresso global.
- **SC-004**: Mudanças de status atualizam a lista sob filtro ativo e mensagens de vazio distinguem coleção vazia de filtro sem resultados.
- **SC-005**: Recarga preserva tarefas e restaura filtro inicial e checkbox desligado.
