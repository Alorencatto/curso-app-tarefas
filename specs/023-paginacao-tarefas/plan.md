# Implementation Plan: Paginação de tarefas em grupos de dois

**Branch**: `spec/issue-23-paginacao-duas-tarefas` | **Date**: 2026-12-09 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `specs/023-paginacao-tarefas/spec.md`

## Summary

Adicionar controles de navegação para exibir no máximo duas tarefas por vez, mantendo a ordem e os dados atuais. Derivar a fatia visível da coleção carregada; manter primeira página como início e o contador global independente da página.

## Technical Context

- **Language/Version**: TypeScript; Next.js 16 App Router; React 19.
- **Primary Dependencies**: Dependências atuais; nenhuma nova prevista.
- **Storage**: `localStorage` existente para tarefas; índice de página transitório.
- **Testing**: Vitest + Testing Library. O `package.json` consultado não tem Playwright nem script E2E.
- **Target Platform**: Aplicação web responsiva.
- **Project Type**: Aplicação Next.js única.
- **Performance Goals**: Paginação local de uma coleção já carregada; sem requisito adicional.
- **Constraints**: Exatamente dois itens por página; ordem existente; não mutar nem persistir dados; contador global preservado; página inicial após reload.
- **Scale/Scope**: Lista existente de tarefas e seus controles.

## Constitution Check

- Testes Vitest/Testing Library devem ser escritos primeiro e demonstrar falha antes da implementação.
- Antes de alterar código Next.js, ler o guia aplicável em `node_modules/next/dist/docs/`.
- No commit final, executar `npm run typecheck`, `npm test` e `npm run build`, registrando resultados no PR.
- Revalidar Playwright na branch implementada; se já existir, incluir teste E2E no preview sem nova dependência.
- A implementação aguarda o merge humano deste PR de spec.
- O status do Projects será tentado no início e ao abrir o PR de código; campos graváveis não foram disponibilizados na consulta atual.

## Research and Decisions

- `main` está em `0597069f29c74f811d3ba910f37c75828cee6b4f`; a tela atual deriva o contador de `tasks.length` e não contém busca, filtro ou controles de paginação. `package.json` não declara Playwright.
- A issue #21 está fechada, porém busca/filtros não aparecem no código da `main` consultada. A spec condiciona a composição com esses critérios à sua presença na base que for usada na implementação.
- O PR #26 de spec para ordenação registra que #23 ainda não estava integrada quando foi aberto; nenhuma pasta `specs/023-*` existe hoje em `main`. Esta spec atual registra os requisitos revisados na issue reaberta.
- A interface será derivada como fatia da lista ordenada/filtrada existente. Índice e quantidade de páginas são estados de interface; nenhum dado persistido será alterado.
- Ao mudar a quantidade de resultados, manter um índice válido, retornando à última página válida se necessário. Ao recarregar, iniciar na primeira página.

## Project Structure

```text
specs/023-paginacao-tarefas/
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

**Structure Decision**: Aplicação Next.js única; a implementação deve confirmar os caminhos na branch atualizada após o merge da spec. Mudanças previstas limitam-se à página/lista e seus testes existentes.

## Complexity Tracking

Nenhuma complexidade ou dependência adicional planejada.
