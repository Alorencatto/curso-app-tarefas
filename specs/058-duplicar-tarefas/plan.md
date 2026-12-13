# Implementation Plan: Duplicar tarefas

**Branch**: `spec/issue-58-duplicar-tarefas` | **Date**: 2026-12-12 | **Spec**: [spec.md](spec.md)

## Summary
Adicionar ação “Duplicar” às tarefas e reutilizar o fluxo existente de criação/persistência para inserir no início uma tarefa ativa com título e descrição copiados, ID/data pelos mecanismos existentes.

## Technical Context
- TypeScript, Next.js 16 App Router, React 19, npm.
- Modelo, coleção e persistência existentes em `app/tasks.ts` e `localStorage`.
- Vitest/Testing Library; verificar Playwright após merge.
- Sem dependências ou mudanças de esquema; interface e mecanismos de tarefa atuais.

## Constitution Check
- Teste primeiro e confirmar falha antes da implementação.
- Ler guia Next.js em `node_modules/next/dist/docs/` antes de alterar código.
- Executar typecheck, Vitest e build no commit final.
- Revisão/merges humanos; implementar somente após merge desta spec.

## Decisions
- Construir a cópia pelo modelo e funções atuais, preservando título/descrição e iniciando ativa.
- Inserir no início sem mutar origem ou outros registros; usar geração atual de ID/data.
- E2E somente se Playwright já existir; nenhuma dependência nova.
