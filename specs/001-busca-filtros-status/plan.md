# Implementation Plan: Busca e filtros por status

**Branch**: `spec/001-busca-filtros` | **Date**: 2026-12-03 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `specs/001-busca-filtros-status/spec.md`

## Summary

Adicionar à lista de tarefas busca parcial no título e na descrição, além de filtro por status. Os dois critérios atuam em conjunto e só alteram quais itens aparecem. A implementação deve aproveitar a lista e os estados já existentes, sem alterar o formato persistido nem adicionar dependências.

## Technical Context

**Language/Version**: TypeScript 7.0.2 (configuração atual do repositório)

**Primary Dependencies**: Next.js 16.4.6, React 19.3.1, Vitest 5.1.2, Testing Library 16.3.3; nenhuma dependência nova planejada

**Storage**: `localStorage` existente; busca e filtro não persistem novos dados

**Testing**: `npm run typecheck`, `npm test` (Vitest com Testing Library) e `npm run build`; Playwright não está instalado no `package.json`

**Target Platform**: Navegadores suportados pelo app web Next.js

**Project Type**: Aplicação web Next.js com App Router

**Performance Goals**: Sem meta adicional; aplicar critérios à lista já carregada e manter a resposta interativa ao digitar e selecionar status

**Constraints**: Seguir `.specify/memory/constitution.md`; começar com testes em `__tests__/`; ler o guia Next.js correspondente em `node_modules/next/dist/docs/` antes de escrever código; justificar por escrito em `plan.md` qualquer dependência nova; preservar os dados e status das tarefas

**Scale/Scope**: Uma lista local, uma tela, uma história de usuário; filtrar tarefas pelos campos existentes `title`, `description` e `status`

## Constitution Check

| Princípio | Verificação para o plano | Resultado |
|---|---|---|
| I. Verificação antes de afirmar | As checagens obrigatórias serão registradas no PR do código e precisam corresponder ao commit final; esta etapa entrega somente a especificação. | Conforme |
| II. Teste primeiro | Tarefas de teste Vitest/Testing Library precedem a alteração e cobrem busca, status, combinação e ausência de resultados. | Conforme |
| III. Stack e simplicidade | Usa stack e persistência existentes; nenhuma dependência nova planejada. Leitura do guia Next.js antes da implementação. | Conforme |
| IV. Mudança pequena e rastreável | A futura issue/branch/PR fica limitada à busca e aos filtros e referencia esta pasta e as tarefas. | Conforme |
| V. A pessoa responsável decide | O PR de spec será submetido para aprovação; agentes não farão merge nem aplicarão rótulos. | Conforme |
| VI. Orçamento por entrega | A meta e o limite de revisão serão incluídos no modelo de issue pelo Coordenador após o merge da especificação. | Conforme |
| VII. Especificação como fonte | A implementação seguirá os critérios de `spec.md`; divergências param para correção da spec em PR separado. | Conforme |

**Gate inicial**: aprovado. **Gate após o desenho**: aprovado; não há dependências, dados persistidos novos, contratos externos nem violações que exijam justificativa.

## Project Structure

### Documentation (this feature)

```text
specs/001-busca-filtros-status/
├── spec.md
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── checklists/
│   └── requirements.md
└── tasks.md
```

### Source Code (repository root)

```text
app/
├── page.tsx                 # Lista, estado da tela e interações
└── tasks.ts                 # Tipo, status e dados das tarefas existentes
__tests__/
└── page.test.tsx            # Testes da interface e das interações
```

**Structure Decision**: Projeto web existente. A mudança deve ficar na tela de tarefas e nos testes dessa tela, sem introduzir módulos ou camadas novas. `app/tasks.ts` só muda se a implementação demonstrar necessidade; a busca não altera o modelo nem o armazenamento.

## Complexity Tracking

Sem violações da constituição; nenhuma complexidade adicional a justificar.
