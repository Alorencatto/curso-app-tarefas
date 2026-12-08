# Feature Specification: Header e footer informativo

**Feature Branch**: `spec/issue-34-header-footer`

**Created**: 2026-12-05

**Status**: Draft

**Input**: Issue #34 — Adicionar header e completar footer do App de Tarefas

## User Scenarios & Testing

### User Story 1 — Acessar rapidamente a criação de tarefa (Priority: P1)

Como pessoa que usa o App de Tarefas, quero reconhecer a aplicação e encontrar no header um link para criar uma tarefa, para chegar ao formulário sem perder a lista como foco da tela.

**Why this priority**: O header e o acesso direto ao formulário são o principal resultado visível da issue.

**Independent Test**: Verificar a presença do header semântico, da marca e do link acessível; ativar o link por mouse e teclado e confirmar que o formulário fica visível e pronto para uso.

**Acceptance Scenarios**:

1. **Given** a tela principal carregada, **When** a pessoa a percorre, **Then** encontra um elemento semântico `<header>` com a marca “App de Tarefas” e o link “Nova tarefa”.
2. **Given** o link “Nova tarefa” focado, **When** a pessoa o ativa com mouse ou teclado, **Then** a navegação chega ao formulário de criação, que fica visível e utilizável.
3. **Given** uma viewport estreita ou ampla, **When** a tela é exibida ou rolada, **Then** o header permanece disponível, lista e formulário permanecem legíveis e utilizáveis, e o header não encobre o conteúdo.

### User Story 2 — Entender onde os dados são salvos (Priority: P2)

Como pessoa que usa o App de Tarefas, quero ver no rodapé onde meus dados ficam salvos e ainda identificar a versão e o commit, para entender a persistência local e a origem da aplicação.

**Why this priority**: A informação de armazenamento complementa o footer de versão existente sem competir com a lista.

**Independent Test**: Verificar no único `<footer>` o texto “Seus dados ficam salvos neste navegador” e os metadados de versão existentes, sem repetir a identificação da versão.

**Acceptance Scenarios**:

1. **Given** qualquer tela da aplicação, **When** o footer é exibido, **Then** inclui “Seus dados ficam salvos neste navegador” e preserva versão, commit e data/hora atualmente exibidos.
2. **Given** o footer em viewport estreita ou ampla, **When** a lista ou formulário cresce, **Then** o footer permanece legível no fluxo da página e não cobre tarefas ou controles.

### User Story 3 — Preservar o uso atual da lista (Priority: P1)

Como pessoa que já usa o App de Tarefas, quero que o novo header e footer não alterem a tela nem os dados das tarefas, para continuar usando os fluxos atuais.

**Why this priority**: A estrutura visual não pode interromper criação, consulta, estados, contagem ou persistência já existentes.

**Independent Test**: Executar os testes existentes de tarefas e confirmar o título “Tarefas”, o contador e os fluxos de criação e persistência.

**Acceptance Scenarios**:

1. **Given** a tela com tarefas carregadas, **When** header e footer são apresentados, **Then** “Tarefas”, o contador e as ações existentes da lista continuam disponíveis e funcionais.
2. **Given** tarefas salvas no navegador, **When** a tela é atualizada e a pessoa navega ao formulário, **Then** os registros e estados existentes permanecem inalterados.

## Edge Cases

- Em viewport estreita, marca, link e conteúdo do footer podem ocupar mais de uma linha sem transbordar nem sobrepor a lista ou o formulário.
- Se o SHA ou a data do commit não estiverem disponíveis, o footer preserva o comportamento atual de desenvolvimento local, além da nova informação de armazenamento.
- A navegação por âncora deve continuar funcional com teclado e não tornar o título ou contador “Tarefas” inacessíveis.
- A versão é identificada uma única vez no footer, mesmo após acrescentar o novo texto.

## Requirements

### Functional Requirements

- **FR-001**: A tela principal MUST apresentar um elemento semântico `<header>` com a marca “App de Tarefas” e um link acessível chamado “Nova tarefa”.
- **FR-008**: O header MUST permanecer disponível durante a rolagem sem cobrir o conteúdo abaixo dele.
- **FR-002**: Ativar “Nova tarefa” MUST levar ao formulário de criação existente e deixá-lo visível e utilizável por mouse e teclado.
- **FR-003**: O título “Tarefas”, o contador e os fluxos existentes MUST continuar funcionais; esta mudança MUST NOT alterar regras, estados, dados ou persistência das tarefas.
- **FR-004**: O elemento semântico `<footer>` existente MUST informar “Seus dados ficam salvos neste navegador”.
- **FR-005**: O footer MUST preservar a versão, o link/identificação do commit e a data/hora atualmente exibidos, sem duplicar a identificação da versão.
- **FR-006**: Header, conteúdo e footer MUST permanecer legíveis e utilizáveis em viewports estreitas e amplas; o footer MUST permanecer no fluxo e MUST NOT cobrir lista ou formulário.
- **FR-007**: Um teste E2E executado no preview MUST comprovar a navegação pelo link “Nova tarefa” até o formulário e a presença do header e do footer quando Playwright estiver disponível no repositório. Nenhuma dependência nova será introduzida para esse teste.

## Success Criteria

### Measurable Outcomes

- **SC-001**: Na tela principal, leitores de interface encontram um `<header>`, a marca exata e um link “Nova tarefa” que chega ao formulário por mouse e teclado.
- **SC-002**: Um único `<footer>` contém a mensagem de armazenamento e mantém versão, commit e data/hora atuais sem duplicar a versão.
- **SC-003**: Em viewports estreita e ampla, os controles permanecem acessíveis, o header continua disponível durante a rolagem e nem header nem footer encobrem conteúdo.
- **SC-004**: Os testes de regressão mantêm título, contador e operações/persistência de tarefas; o E2E de preview verifica o fluxo crítico quando Playwright estiver disponível.

## Assumptions

- A tela usa o layout Next.js App Router existente; o formulário está na tela principal e não há outras rotas de navegação.
- O footer atual é o único local da identificação de versão, do commit e, em produção, da data/hora do commit.
- O texto “Seus dados ficam salvos neste navegador” descreve a persistência atual em `localStorage`.
- O `package.json` da `main` consultada não inclui Playwright nem script E2E; a condição será revalidada após o merge da spec e antes da implementação. Não será instalada dependência nova.
