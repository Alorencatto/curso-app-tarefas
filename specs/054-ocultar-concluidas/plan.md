# Implementation Plan: Ocultar tarefas concluídas

**Branch**: `spec/issue-54-ocultar-concluidas` | **Date**: 2026-12-12 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `/specs/054-ocultar-concluidas/spec.md`

## Summary

Adicionar um controle temporário na lista que deriva os itens visíveis da coleção existente e remove da apresentação apenas os concluídos. A coleção original continua sendo fonte do contador Total e do progresso global; uma visualização sem itens explica que os concluídos estão ocultos.

## Technical Context

- **Language/Version**: TypeScript, Next.js 16 App Router, React 19.
- **Primary Dependencies**: Dependências atuais; nenhuma nova.
- **Storage**: `localStorage` existente para tarefas; nenhuma preferência será gravada.
- **Testing**: Vitest e Testing Library; conferir Playwright e scripts na base após merge da spec.
- **Target Platform**: Web, desktop e telas estreitas.
- **Project Type**: Aplicação web Next.js única.
- **Constraints**: Manter arquivadas visíveis; total e progresso são globais; filtro afeta somente renderização; manter estados e dados ao ocultar/mostrar.
- **Scale/Scope**: Controle único junto à lista e estado vazio associado na página de tarefas.

## Constitution Check

- Criar testes Vitest/Testing Library primeiro e confirmar falha antes de alterar o comportamento.
- Não adicionar dependências.
- Ler o guia Next.js correspondente em `node_modules/next/dist/docs/` antes de modificar código Next.js.
- Rodar typecheck, Vitest e build no commit final e registrar no PR de código.
- Verificar Playwright após atualizar a base; se já disponível, cobrir o fluxo no preview.
- Implementação depende do merge humano deste PR de spec. Revisão/merge humanos.
- Orçamento e rodadas de revisão: indisponíveis nesta execução; não tratados como zero.

## Project Structure

```text
specs/054-ocultar-concluidas/
├── spec.md
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── checklists/requirements.md
└── tasks.md

app/page.tsx
__tests__/page.test.tsx
```

**Structure Decision**: Aplicação Next.js única; o controle e o estado filtrado serão implementados na página atual e cobertos pelos testes da página, preservando a coleção global como fonte de persistência e indicadores.

## Decisions

- Manter uma flag de apresentação local e não persistida.
- Derivar a lista exibida sem mutar a coleção original e excluir somente as tarefas concluídas.
- Distinguir lista realmente vazia de lista sem resultados porque tarefas concluídas estão ocultas.
- Calcular contador e progresso da coleção integral, sem reaproveitar a projeção visível.
- Nenhuma dependência nova planejada.

## Complexity Tracking

Nenhuma complexidade ou dependência adicional planejada.
