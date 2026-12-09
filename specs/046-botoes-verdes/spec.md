# Feature Specification: Botões verdes por finalidade

**Feature Branch**: `046-botoes-verdes`
**Created**: 2026-12-09
**Status**: Draft
**Input**: Issue #46: trocar para verde os controles de botão atualmente azuis, mantendo cores de ações secundárias e destrutivas.

## User Scenarios & Testing

### User Story 1 - Identificar a ação principal (Priority: P1)

Como pessoa usuária, quero reconhecer os botões de ação principal pela cor verde e manter texto, foco e estado desabilitado legíveis.

**Why this priority**: Atualiza a cor de destaque pedida sem mudar a hierarquia ou o comportamento das ações.

**Independent Test**: Verificar os botões principais em telas amplas e estreitas, incluindo hover, foco por teclado e desabilitado.

**Acceptance Scenarios**:

1. **Given** um botão principal habilitado, **When** ele é exibido ou recebe hover, **Then** mostra fundo verde ou um tom mais escuro, com texto legível.
2. **Given** um botão principal em foco por teclado ou desabilitado, **When** seu estado é exibido, **Then** foco e desabilitação continuam claramente visíveis e utilizáveis conforme o estado.

### User Story 2 - Preservar semântica das outras ações (Priority: P1)

Como pessoa usuária, quero continuar distinguindo ações secundárias e destrutivas, enquanto “Restaurar dados de exemplo” mantém aparência textual sem fundo.

**Why this priority**: Evita confundir ações por finalidade ao mudar o destaque principal.

**Independent Test**: Inspecionar controles semânticos em testes Vitest e confirmar cor e estilo das ações secundárias e destrutivas.

**Acceptance Scenarios**:

1. **Given** uma ação secundária ou destrutiva, **When** é renderizada, **Then** mantém, respectivamente, estilo cinza ou vermelho.
2. **Given** o botão textual “Restaurar dados de exemplo”, **When** é renderizado, **Then** mantém estilo sem fundo e texto verde.

## Requirements

### Functional Requirements
- **FR-001**: Botões principais que hoje usam azul MUST passar a usar fundo verde e hover em tom mais escuro, mantendo contraste legível.
- **FR-002**: O botão “Restaurar dados de exemplo” MUST usar texto verde e manter seu estilo sem fundo.
- **FR-003**: Botões secundários MUST continuar cinza e botões destrutivos MUST continuar vermelhos.
- **FR-004**: Estados visíveis de foco via teclado e desabilitado MUST continuar preservados.
- **FR-005**: Testes Vitest MUST cobrir as cores alteradas e a preservação das classes semânticas. Um teste E2E no preview será feito se Playwright já estiver disponível, sem adicionar dependências.
- **FR-006**: A mudança MUST limitar-se às cores dos controles de botão, sem alterar outros usos de azul, rótulos, comportamento, acessibilidade ou hierarquia.

## Success Criteria
- **SC-001**: Testes comprovam que os botões principais têm as classes verdes, e o botão textual mantém classe verde sem fundo.
- **SC-002**: Testes comprovam que classes cinza secundárias e vermelhas destrutivas permanecem inalteradas.
- **SC-003**: `npm run typecheck`, `npm test` e `npm run build` passam no commit final.
- **SC-004**: Estados de foco e desabilitado permanecem visíveis e os botões continuam responsivos em telas amplas e estreitas.

## Assumptions
- A classificação semântica e os estilos atuais de botões são a fonte para identificar quais controles azuis são principais.
- Playwright não será adicionado como dependência; E2E é condicionado à disponibilidade preexistente.
- Somente estilos de controles de botão entram no escopo.
