# Implementation Plan: Filtrar tarefas por status

**Branch**: `spec/issue-63-filtro-status` | **Date**: 2026-12-13 | **Spec**: [spec.md](spec.md)

## Summary
Adicionar um filtro transitório por status à lista existente, mantendo o checkbox “Ocultar concluídas” e aplicando ambos os critérios apenas à renderização. Total e progresso continuam derivados da coleção completa.

## Technical Context
- TypeScript, Next.js 16 App Router, React 19, npm.
- Status e coleção existentes em `app/tasks.ts` / `app/page.tsx`, persistidos em `localStorage`.
- Vitest/Testing Library já disponíveis. Playwright não consta nos scripts ou dependências; não adicionar E2E nem dependência.
- Sem mudanças no modelo, na chave de armazenamento ou em novas dependências.

## Constitution Check
- Testes Vitest/Testing Library primeiro; confirmar falha antes da implementação.
- Ler guia Next.js em `node_modules/next/dist/docs/` antes de alterar código.
- Executar `npm run typecheck`, `npm test` e `npm run build` no commit final.
- Abrir PR de código somente após merge humano da spec; não fazer merge.

## Decisions
- Representar o filtro selecionado como estado local de interface com “Todos” como inicial.
- Compor o filtro de status com a condição atual de ocultar concluídas; não mutar nem persistir os registros ao filtrar.
- Calcular total e progresso a partir da coleção, antes de filtrar a lista.
- Diferenciar coleção sem tarefas de coleção com resultado vazio por filtros, com orientação contextual.
- Não incluir busca textual, ordenação ou paginação.
