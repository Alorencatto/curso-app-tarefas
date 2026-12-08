# Implementation Plan: Limpar tarefas arquivadas com confirmação

**Branch**: `spec/issue-37-limpar-arquivadas` | **Date**: 2026-12-08 | **Spec**: [spec.md](spec.md)

**Input**: Issue #37 — Limpar tarefas arquivadas com confirmação

## Summary

Adicionar à lista um botão que informa a quantidade de tarefas arquivadas e abre uma confirmação acessível na própria tela. Confirmar filtra apenas tarefas com status `archived` por meio do estado e persistência existentes; cancelar ou Esc apenas fecha a confirmação. Não alterar o modelo, contador, armazenamento nem os demais fluxos.

## Technical Context

- **Language/Version**: TypeScript, versão definida pelo projeto.
- **Primary Dependencies**: Next.js 16 App Router, React 19; sem dependências novas.
- **Storage**: `localStorage` e utilitários existentes em `app/tasks.ts`.
- **Testing**: Vitest e Testing Library, seguindo os testes existentes em `__tests__/`.
- **Target Platform**: aplicação web responsiva do App de Tarefas.
- **Project Type**: aplicação Next.js de página única.
- **Performance Goals**: atualizar a coleção local existente sem operações de rede ou demora perceptível.
- **Constraints**: preservar tarefas não arquivadas, o contador e a chave de armazenamento; sem Playwright caso não esteja já instalado.
- **Scale/Scope**: ação em lote sobre tarefas arquivadas na coleção carregada.

## Constitution Check

- Testes Vitest/Testing Library serão escritos primeiro e devem falhar antes da implementação.
- E2E no preview é condicional à disponibilidade já existente do Playwright; revalidar `package.json` e não adicionar dependências.
- Ler guia pertinente de Next.js em `node_modules/next/dist/docs/` antes de código Next.js, conforme `AGENTS.md`.
- Executar `npm run typecheck`, `npm test` e `npm run build` no commit final e registrar os resultados no PR.
- Não alterar os dados persistidos, o modelo, a chave, nem os fluxos fora da remoção de arquivadas.
- Abrir este PR documental com `Refs #37`; aguardar merge humano para iniciar implementação.
- Status do projeto será tentado pelo caminho autorizado disponível; se o campo não estiver gravável, registrar a indisponibilidade.
- Orçamento de US$ 3 e duas rodadas de revisão: consumo indisponível nesta execução; não inferido como zero.

## Decisions

- Derivar N da coleção carregada filtrando o status existente `archived`, sem manter contador separado.
- Reutilizar a função de atualização/persistência atual da tela para remover somente arquivadas e manter consistência entre estado e `localStorage`.
- Manter a confirmação como estado transitório da página com controles nativamente focáveis, nomes claros e tratamento de Esc; sem `window.confirm` e sem nova dependência.
- Preservar a mensagem de lista vazia existente; a interface reage à coleção resultante sem adicionar novo modelo ou armazenamento.
- Usar Vitest/Testing Library para confirmar renderização, fluxos, persistência e regressões; E2E só se Playwright já existir.

## Project Structure

```text
specs/033-limpar-arquivadas/
├── spec.md
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── checklists/requirements.md
└── tasks.md

app/page.tsx
app/tasks.ts
__tests__/page.test.tsx
```

**Structure Decision**: Uma página e utilitários de tarefa existentes; testes de interface no arquivo existente. Confirmar os pontos exatos na branch de implementação após o merge desta spec.

## Complexity Tracking

Nenhuma dependência, camada ou entidade persistida nova planejada.
