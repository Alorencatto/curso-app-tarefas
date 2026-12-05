# Implementation Plan: Header e footer informativo

**Branch**: `spec/issue-34-header-footer` | **Date**: 2026-12-05 | **Spec**: [spec.md](spec.md)

**Input**: Issue #34 — Adicionar header e completar footer do App de Tarefas

## Summary

Adicionar a marca e um link semântico no header do layout, levando ao formulário existente na tela principal, e complementar o footer de versão existente com a informação sobre armazenamento local. Preservar o conteúdo e os fluxos de tarefas e garantir que o layout continue utilizável em viewports estreitas e amplas.

## Technical Context

- **Stack**: Next.js 16 App Router, React 19, TypeScript e npm.
- **UI**: `app/layout.tsx` contém o layout raiz e monta `VersionLabel`; `app/page.tsx` contém a tela, o título, contador e formulário; `app/globals.css` contém os estilos globais e responsivos; `app/version.tsx` implementa o footer semântico.
- **Storage**: `localStorage`, sem mudanças previstas.
- **Testing**: Vitest e Testing Library. No `package.json` da `main` em 2026-12-05 não há Playwright nem script E2E; revalidar antes da implementação.
- **Dependencies**: nenhuma dependência nova. O teste E2E no preview é executado se Playwright já estiver disponível, conforme a issue.
- **Preview**: validar o fluxo principal no preview associado ao PR de código; a disponibilidade e os controles de acesso serão conferidos durante a implementação.

## Constitution Check

- Testes Vitest/Testing Library serão escritos primeiro e devem falhar antes da implementação.
- Se Playwright estiver disponível, o teste E2E do fluxo principal será incluído e executado no preview; não instalar dependências novas.
- `npm run typecheck`, `npm test` e `npm run build` serão executados no commit final e registrados no PR de código.
- O fluxo de tarefas e `localStorage` não deve mudar.
- Esta implementação aguarda o merge humano deste PR de spec.
- Referência dos PRs: `Refs #34`, conforme a instrução específica da issue; sem fechamento automático.
- Status do projeto: a integração não expõe campos de status graváveis nesta execução; a issue continua em Backlog até que o status possa ser atualizado.
- Orçamento e rodadas de revisão: indisponíveis nesta execução; não tratados como zero.

## Decisions

- Manter o header no layout raiz e disponível durante a rolagem, para que a marca e o link estejam presentes na tela principal sem criar rotas ou destinos inexistentes; manter o header no fluxo para não encobrir conteúdo.
- Apontar o link a uma âncora do formulário de criação existente, garantindo chegada visível e acesso subsequente aos controles pelo teclado.
- Estender o footer já montado pelo layout, sem criar um segundo footer nem duplicar texto de versão.
- Manter conteúdo e footer no fluxo normal da página, evitando um rodapé fixo que possa encobrir controles ou itens.
- Reutilizar CSS existente e seus breakpoints; não adicionar biblioteca ou modificar a lógica das tarefas.

## Project Structure

```text
specs/032-header-footer/
├── spec.md
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── checklists/requirements.md
└── tasks.md

app/layout.tsx
app/page.tsx
app/globals.css
app/version.tsx
__tests__/page.test.tsx
```

**Structure Decision**: Aplicação Next.js única. O layout raiz, a tela existente, o CSS global, o footer atual e os testes da página cobrem os caminhos previstos. Confirmar os pontos exatos na branch de implementação depois do merge humano da spec.

## Complexity Tracking

Nenhuma dependência ou camada adicional planejada.
