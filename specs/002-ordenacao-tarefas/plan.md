# Implementation Plan: Ordenação da lista de tarefas

**Branch**: `spec/002-ordenacao-tarefas` | **Date**: 2026-12-04 | **Spec**: [spec.md](spec.md)

**Input**: `specs/002-ordenacao-tarefas/spec.md`

## Summary

Adicionar controle de ordenação temporário à lista existente. Aplicar busca/status primeiro e ordenação depois; se a paginação da #23 estiver integrada no momento da implementação, paginar a lista já ordenada. Não alterar persistência. Usar cópia derivada e índice original como desempate estável, sem dependências novas.

## Technical Context

**Language/Version**: TypeScript (versão configurada no projeto)
**Primary Dependencies**: Next.js 16, React 19; sem dependências novas
**Storage**: `localStorage` já existente; nenhuma chave/preferência nova
**Testing**: Vitest, Testing Library; checar Playwright no repositório antes da implementação
**Target Platform**: Aplicação web Next.js App Router
**Project Type**: Web application
**Performance Goals**: Ordenação local dos itens já carregados; manter interação síncrona simples
**Constraints**: Ordenação não pode mutar array/dados nem persistir preferência; compose com filtros #21 e paginação #23; nenhuma alteração fora da issue
**Scale/Scope**: Lista local de tarefas existente

## Constitution Check

- Test-first: testes de interface e integração em `__tests__/page.test.tsx` devem falhar antes da mudança.
- Simplicidade: sem dependências novas; operações sobre derivados, sem alteração do formato persistido.
- Governança: este PR contém somente SDD; implementação em PR separado depois de merge humano da spec.
- Verificação final do PR de código: `npm run typecheck`, `npm test`, `npm run build`.
- E2E: incluir teste Playwright no preview se a extensão estiver disponível.

## Research and Design

Decisão: implementar o estado da opção na interface com padrão `createdAt` decrescente e aplicar sort estável após busca/status. Usar `toSorted` apenas se compatível com alvo TypeScript/ambiente; de outro modo usar `[...filtered].sort(...)`. Comparação de títulos sem distinção de caixa via `localeCompare` com locale padrão do navegador e `sensitivity: "base"`; o sentido Z–A inverte a comparação e os empates permanecem estáveis. O desempate usa a posição prévia dos resultados.

Alternativas rejeitadas: mutar `tasks` com `.sort()` (altera a ordem usada por efeitos e pode persistir); salvar a opção em `localStorage` (fora do escopo); adicionar biblioteca de ordenação (desnecessário para array local).

Dependências: #21 é requisito para composição com busca/status; #23 pode ser integrada depois. A implementação começa apenas quando o PR desta spec estiver mergeado e as dependências da issue estiverem disponíveis na `main`; até então este plano descreve o contrato de ordenação sem implementar as dependências alheias.

## Data Model

Sem mudanças no modelo persistido. `Task.createdAt` e `Task.title` existentes são apenas chaves de projeção para apresentação. A opção selecionada é estado transitório e não é persistida.

## Project Structure

```text
specs/002-ordenacao-tarefas/
├── spec.md
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
└── tasks.md

app/page.tsx
__tests__/page.test.tsx
```

**Structure Decision**: Aplicação single-project existente, com interface em `app/page.tsx` e testes em `__tests__/`.

## Validation Strategy

Cobrir as quatro opções, padrão, empates estáveis, preservação de busca/status, paginação global quando integrada, imutabilidade dos dados e reset para Mais recentes após recarregar. Rodar typecheck, suíte Vitest e build no SHA final do PR de código. O preview deve corresponder ao SHA desse PR.
