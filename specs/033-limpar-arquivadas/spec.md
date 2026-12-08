# Feature Specification: Limpar tarefas arquivadas com confirmação

**Feature Branch**: `spec/issue-37-limpar-arquivadas`

**Created**: 2026-12-08

**Status**: Draft

**Input**: Issue #37 — Limpar tarefas arquivadas com confirmação

## User Scenarios & Testing

### User Story 1 — Remover tarefas arquivadas com segurança (Priority: P1)

Como pessoa que usa o App de Tarefas, quero limpar todas as tarefas arquivadas de uma vez e confirmar a ação, para remover esses registros sem afetar tarefas ativas ou concluídas.

**Why this priority**: A remoção em lote solicitada é o valor central da funcionalidade e precisa proteger as demais tarefas.

**Independent Test**: Com tarefas arquivadas, ativas e concluídas, abrir a confirmação, confirmar e verificar que apenas as arquivadas foram removidas da lista e dos dados persistidos.

**Acceptance Scenarios**:

1. **Given** nenhuma tarefa arquivada, **When** a tela é exibida, **Then** o botão de limpeza não aparece.
2. **Given** N tarefas arquivadas, com N ≥ 1, **When** a tela é exibida, **Then** o botão acessível “Limpar arquivadas (N)” aparece próximo ao título e contador.
3. **Given** o botão de limpeza visível, **When** é ativado, **Then** uma confirmação na tela apresenta “Confirmar” e “Cancelar”, sem diálogo do navegador.
4. **Given** a confirmação aberta, **When** “Confirmar” é ativado, **Then** todas e apenas as tarefas arquivadas são removidas; tarefas ativas e concluídas permanecem.

### User Story 2 — Cancelar a limpeza sem alterar dados (Priority: P1)

Como pessoa que usa o App de Tarefas, quero poder cancelar a limpeza ou fechá-la com Esc, para preservar a lista se eu mudar de ideia.

**Why this priority**: A confirmação deve permitir uma saída segura e acessível antes de uma remoção em lote.

**Independent Test**: Abrir a confirmação, cancelar e repetir com Esc; em ambos os casos, confirmar que a coleção e a persistência permanecem iguais.

**Acceptance Scenarios**:

1. **Given** a confirmação aberta, **When** “Cancelar” é ativado, **Then** ela fecha sem alterar tarefas.
2. **Given** a confirmação aberta, **When** Esc é pressionado, **Then** ela fecha sem alterar tarefas.

### User Story 3 — Atualizar lista, total e persistência (Priority: P1)

Como pessoa que usa o App de Tarefas, quero que a lista e o total reflitam a limpeza e que o resultado continue após recarregar, para confiar que as tarefas arquivadas foram removidas.

**Why this priority**: O resultado precisa ser coerente com o armazenamento existente e com o estado vazio da aplicação.

**Independent Test**: Confirmar a limpeza, verificar total e lista, recarregar e verificar que as tarefas removidas continuam ausentes; remover a última tarefa e verificar a mensagem de lista vazia e o desaparecimento do botão.

**Acceptance Scenarios**:

1. **Given** limpeza confirmada, **When** a lista é atualizada, **Then** o contador total reflete a coleção restante e a mudança persiste em `localStorage` após recarregar.
2. **Given** a limpeza remove a última tarefa, **When** a tela é atualizada, **Then** aparece “Nenhuma tarefa cadastrada” e o botão não aparece.
3. **Given** controles de limpeza e confirmação, **When** usados por teclado ou leitor de interface, **Then** seus nomes são acessíveis e suas ações podem ser operadas por teclado.

## Edge Cases

- Com zero tarefas arquivadas, não deve ser possível abrir a confirmação por um botão oculto.
- Quando todas as tarefas forem arquivadas, confirmar produz a lista vazia existente.
- Quando houver tarefas ativas e concluídas junto às arquivadas, somente o status `archived` é removido.
- Cancelar e Esc não alteram a coleção nem `localStorage`.
- A confirmação e seus controles devem continuar legíveis e utilizáveis em viewport estreito e amplo.

## Requirements

### Functional Requirements

- **FR-001**: A interface MUST exibir próximo ao título e contador um botão acessível “Limpar arquivadas (N)” somente quando N, quantidade de tarefas `archived`, for maior que zero.
- **FR-002**: Ativar o botão MUST abrir uma confirmação na própria tela com controles “Confirmar” e “Cancelar”; MUST NOT usar `window.confirm`.
- **FR-003**: Confirmar MUST remover todas e apenas as tarefas com status `archived`, preservando as ativas e concluídas.
- **FR-004**: Cancelar ou pressionar Esc MUST fechar a confirmação sem alterar tarefas nem persistência.
- **FR-005**: Após confirmar, a lista, o contador total existente e a persistência existente em `localStorage` MUST refletir as tarefas restantes após recarregar.
- **FR-006**: Se nenhuma tarefa permanecer, a interface MUST exibir “Nenhuma tarefa cadastrada” e ocultar o botão de limpeza.
- **FR-007**: Os controles MUST ter nomes acessíveis e ser utilizáveis por teclado.
- **FR-008**: Os testes Vitest MUST cobrir visibilidade, contagem, confirmação, remoção exclusiva das arquivadas, cancelamento/Esc, persistência e estado vazio. Se Playwright já estiver disponível no repositório, o fluxo abrir-confirmar-recarregar MUST ser coberto por E2E no preview; nenhuma dependência nova será adicionada.
- **FR-009**: No commit final, `npm run typecheck`, `npm test` e `npm run build` MUST ser executados e registrados no PR.

### Out of Scope

- Remover tarefas ativas ou concluídas individualmente, desfazer a remoção ou criar lixeira.
- Alterar o modelo `Task`, os status existentes ou a chave de armazenamento.
- Mudar busca, filtros, ordenação, paginação ou o contador atual.
- Adicionar dependências.

## Key Entities

- **Tarefa**: registro existente com status atual; a limpeza seleciona somente tarefas cujo status é `archived`.
- **Coleção de tarefas**: coleção existente mantida no estado atual e em `localStorage`; não ganha campos, entidades ou chave de armazenamento.
- **Confirmação de limpeza**: estado transitório da interface para confirmar ou cancelar a ação; não é persistido.

## Success Criteria

### Measurable Outcomes

- **SC-001**: Com zero tarefas arquivadas, nenhum botão de limpeza está presente; com N ≥ 1, o nome mostra exatamente N.
- **SC-002**: Confirmar remove todas e apenas as arquivadas, mantendo as tarefas ativas e concluídas.
- **SC-003**: Cancelar e Esc fecham a confirmação e mantêm intactos lista e armazenamento.
- **SC-004**: Total e persistência correspondem às tarefas restantes depois de recarregar; quando a coleção fica vazia, a mensagem existente aparece e o botão desaparece.
- **SC-005**: Testes automatizados cobrem os comportamentos requeridos e as checagens finais do projeto passam no commit submetido.

## Assumptions

- A tela reutiliza o estado e a persistência atuais de `app/page.tsx` e `app/tasks.ts`.
- `archived` é o status existente das tarefas arquivadas; não é necessário alterar o modelo.
- A interface existente já fornece o contador total e a mensagem “Nenhuma tarefa cadastrada”.
- O `package.json` atual não declara Playwright nem script E2E; essa disponibilidade será confirmada antes da implementação. A issue proíbe adicionar dependências.
- O PR de spec usa `Refs #37` e a implementação só começa após merge humano deste PR.
