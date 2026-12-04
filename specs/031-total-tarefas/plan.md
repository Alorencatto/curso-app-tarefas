# Implementation Plan: Total de tarefas cadastradas

**Branch**: `spec/issue-31-total-tarefas` | **Date**: 2026-12-04 | **Spec**: [spec.md](spec.md)

## Summary

Mostrar junto ao título “Tarefas” a quantidade da coleção existente, calculada a partir dos dados já carregados. A contagem inclui todos os estados e permanece independente de busca, filtros ou paginação disponíveis. Nenhum contador separado será persistido.

## Technical Context

- **Stack**: Next.js 16 App Router, React 19, TypeScript e npm.
- **State/storage**: coleção atual de tarefas, persistida em `localStorage`.
- **Testing**: Vitest e Testing Library; Playwright não consta nas dependências observadas na `main` consultada em 2026-12-04; revalidar antes da implementação.
- **Dependencies**: nenhuma dependência nova prevista.
- **Code scope**: cabeçalho/lista da tela de tarefas e testes da página, com caminhos confirmados na branch de implementação após o merge desta spec.
- **External dependencies**: nenhuma prevista. Busca/filtros (#21) não estão integrados à `main` no momento do planejamento; compor com eles se já estiverem disponíveis na base atualizada da implementação.

## Constitution Check

- Testes Vitest/Testing Library serão escritos primeiro e devem falhar antes da mudança.
- O guia Next.js correspondente em `node_modules/next/dist/docs/` será lido antes de alterar código Next.js.
- `npm run typecheck`, `npm test` e `npm run build` serão executados no commit final e registrados no PR de código.
- A disponibilidade de Playwright será revalidada; se instalado, criar teste E2E no preview.
- A implementação aguarda o merge humano deste PR de spec.
- Orçamento/rodadas de revisão: valores indisponíveis nesta execução; não tratados como zero.

## Decisions

- Derivar a contagem da coleção carregada já usada para exibir as tarefas; não criar estado persistido adicional.
- Contar elementos independentemente do status e da seleção visível por busca/filtro/paginação.
- Usar `Total: N` ao lado do título “Tarefas”, preservando a mensagem existente para coleção vazia.
- Não introduzir dependências.

## Project Structure

```text
specs/031-total-tarefas/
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

**Structure Decision**: aplicação Next.js única no repositório; a interface e seus testes existentes serão os únicos caminhos de código previstos, sujeitos à confirmação na branch atualizada após o merge da spec.

## Complexity Tracking

Nenhuma complexidade ou dependência adicional planejada.
