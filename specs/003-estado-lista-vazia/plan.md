# Implementation Plan: Estado para lista sem tarefas cadastradas

**Branch**: `spec/issue-28-lista-vazia` | **Date**: 2026-12-04 | **Spec**: [spec.md](spec.md)

## Summary

Exibir a mensagem definida pela issue quando a coleção de tarefas já carregada está vazia. Preservar as tarefas existentes, `localStorage` e o estado de “nenhum resultado” da busca/filtros quando essa feature estiver integrada.

## Technical Context

- **Stack**: Next.js 16 App Router, React 19, TypeScript e npm.
- **State/storage**: estado de tarefas e `localStorage` existentes; sem persistência nova.
- **Testing**: Vitest e Testing Library; Playwright não consta nas dependências observadas na branch `main`.
- **Dependencies**: nenhuma nova.
- **Code scope**: interface da lista e testes da página; confirmar os caminhos na branch de implementação atualizada.

## Constitution Check

- Testes Vitest/Testing Library serão escritos primeiro e devem falhar antes da mudança.
- O guia Next.js aplicável em `node_modules/next/dist/docs/` será lido antes de alterar código Next.js.
- `npm run typecheck`, `npm test` e `npm run build` serão executados no commit final e registrados no PR de código.
- Playwright não está instalado na `main` inspecionada; revalidar sua disponibilidade antes de implementar.
- O PR de spec será revisado em modo somente leitura; implementação somente após merge humano deste PR.
- Meta de alerta US$ 3; máximo de 2 rodadas de revisão. Valor de telemetria indisponível até consulta ao painel.

## Decisions

- Renderizar o estado vazio a partir da coleção carregada, sem inserir itens artificiais nem alterar armazenamento.
- Manter o estado de busca sem resultados semanticamente separado do estado de coleção vazia.
- Não adicionar dependências.

## Project Structure

```text
specs/003-estado-lista-vazia/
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

## Complexity Tracking

Nenhuma complexidade ou dependência adicional planejada.
