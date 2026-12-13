# Feature Specification: Ícone de tarefa no header

**Feature Branch**: `spec/issue-40-icone-header`

**Created**: 2026-12-08

**Status**: Draft

**Input**: Issue #40 — Exibir ícone de tarefa no header

## User Scenarios & Testing

### User Story 1 — Reconhecer a marca do aplicativo (Priority: P1)

Como pessoa que usa o App de Tarefas, quero ver um ícone discreto de lista/checklist junto da marca no header, para identificar rapidamente a finalidade do aplicativo sem perder a clareza da marca textual e do acesso à criação de tarefa.

**Why this priority**: O ícone é a mudança visual central desta issue e complementa o header definido pela issue #34.

**Independent Test**: Com o header base disponível, verificar que o header contém o ícone decorativo e a marca textual com nome acessível “App de Tarefas”; conferir que o link “Nova tarefa” segue presente e utilizável.

**Acceptance Scenarios**:

1. **Given** o header base carregado, **When** a pessoa visualiza a marca, **Then** um ícone simples de lista/checklist aparece junto do texto “App de Tarefas”.
2. **Given** tecnologias assistivas lendo a marca, **When** encontram o ícone, **Then** o nome acessível continua sendo fornecido pelo texto da marca e o ícone não acrescenta nome duplicado.
3. **Given** uma viewport estreita ou ampla, **When** o header é apresentado, **Then** marca, ícone e link “Nova tarefa” continuam legíveis e utilizáveis sem sobreposição ou quebra indevida.
4. **Given** a tela com o header atualizado, **When** a pessoa usa a criação e gestão de tarefas, **Then** os fluxos existentes permanecem funcionais.

## Edge Cases

- O ícone não deve ser o único conteúdo da marca nem substituir seu nome acessível.
- Em viewport estreita, o ícone não deve empurrar ou sobrepor o link “Nova tarefa”.
- O ícone não deve criar um link, botão, ação ou destino de navegação.

## Requirements

### Functional Requirements

- **FR-001**: O header MUST exibir um ícone simples de lista/checklist junto da marca textual “App de Tarefas”.
- **FR-002**: O ícone MUST ser decorativo para leitores de tela e MUST NOT duplicar o nome acessível fornecido pela marca textual.
- **FR-003**: A cor e a tipografia do ícone MUST combinar com o header e o ícone MUST NOT competir visualmente com “Nova tarefa”.
- **FR-004**: Ícone, marca e link “Nova tarefa” MUST permanecer legíveis e utilizáveis em viewports estreitas e amplas, sem sobreposição ou quebra do header.
- **FR-005**: O header e os fluxos existentes de criação e gestão de tarefas MUST continuar funcionando sem mudanças em texto/comportamento do link, footer, dados ou fluxos de tarefas.
- **FR-006**: Se Playwright já estiver disponível no repositório, um teste E2E no preview MUST verificar a presença do ícone junto da marca e a usabilidade do header em viewport estreito e amplo. Nenhuma dependência será adicionada para isso.

## Success Criteria

### Measurable Outcomes

- **SC-001**: Um teste automatizado confirma o ícone dentro do header semântico, junto à marca textual e com o nome acessível da marca preservado.
- **SC-002**: Em viewports estreita e ampla, marca, ícone e link permanecem visíveis, legíveis e sem sobreposição.
- **SC-003**: Testes existentes confirmam que criação e gestão de tarefas seguem funcionando; o E2E no preview é executado se Playwright já estiver disponível.

## Assumptions

- O header base da issue #34 será concluído e integrado antes desta implementação, conforme a dependência declarada pela issue #40.
- A marca textual “App de Tarefas” é a fonte do nome acessível; o ícone será puramente decorativo e sem ação.
- O repositório usa Next.js App Router, React, TypeScript, CSS e Vitest/Testing Library; não há dependências novas previstas.
- A implementação reutilizará o header existente e seu sistema visual, sem alterar o footer, a navegação “Nova tarefa” ou os dados e fluxos de tarefas.
