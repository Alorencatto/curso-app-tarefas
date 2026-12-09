# Implementation Plan: Botões verdes por finalidade

**Branch**: `046-botoes-verdes` | **Date**: 2026-12-09 | **Spec**: [spec.md](spec.md)

## Summary

Atualizar as classes dos botões principais azuis para verde com hover mais escuro, e o botão textual de restauração para texto verde, preservando estilos cinza/vermelhos, foco, desabilitação e demais usos de azul.

## Technical Context

**Language/Version**: TypeScript, Next.js 16, React 19
**Primary Dependencies**: Dependências atuais; nenhuma nova
**Storage**: N/A
**Testing**: Vitest e Testing Library; E2E condicionado à disponibilidade preexistente de Playwright
**Target Platform**: Web responsiva
**Project Type**: Aplicação web Next.js
**Performance Goals**: Sem mudança de desempenho perceptível
**Constraints**: Alterar somente cores/classes de controles de botão; sem mudanças de comportamento ou acessibilidade
**Scale/Scope**: Botões de ação principal e botão textual “Restaurar dados de exemplo”

## Constitution Check

- Uma issue/branch/PR, limitado à #46: PASS.
- Teste Vitest primeiro e checagens completas no commit final: PASS.
- Nenhuma dependência nova: PASS.
- Ler guia Next.js relevante antes de escrever código do app: PASS (confirmar na etapa de implementação).
- Spec merge humano antes de implementar: PENDING.
- E2E no preview se Playwright disponível: PASS (verificar disponibilidade na etapa de implementação).

## Project Structure

```text
specs/046-botoes-verdes/
├── spec.md
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── checklists/requirements.md
└── tasks.md

__tests__/
└── page.test.tsx
app/
└── page.tsx
```

**Structure Decision**: App Next.js de projeto único; cobertura Vitest em `__tests__` e estilos no componente que declara os botões.

## Complexity Tracking

Nenhuma violação da constituição identificada.
