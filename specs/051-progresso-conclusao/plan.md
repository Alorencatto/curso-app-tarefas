# Implementation Plan: Progresso de conclusão das tarefas

**Branch**: `spec/issue-51-progresso-conclusao` | **Date**: 2026-12-10 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `/specs/051-progresso-conclusao/spec.md`

## Summary

Exibir acima da lista o percentual e a contagem global de tarefas concluídas, derivando os valores da coleção atual: concluídas ÷ (ativas + concluídas). Arquivadas ficam fora do cálculo. Busca, filtros e paginação não reduzem a coleção fonte; não haverá contador persistido nem alteração no modelo.

## Technical Context

- **Language/Version**: TypeScript, Next.js 16 App Router, React 19.
- **Primary Dependencies**: React e dependências existentes; nenhuma nova.
- **Storage**: Coleção de tarefas existente em `localStorage`; nenhum dado novo persistido.
- **Testing**: Vitest e Testing Library; confirmar Playwright e scripts na base da implementação.
- **Target Platform**: Web, desktop e telas estreitas.
- **Project Type**: Aplicação web Next.js única.
- **Constraints**: Usar a coleção global carregada, preservar busca/filtros/paginação e contador Total; acessibilidade sem depender de cor; não apresentar valor definitivo antes do carregamento.
- **Scale/Scope**: Indicador único acima da lista na tela principal de tarefas.

## Constitution Check

- Testes Vitest/Testing Library serão escritos primeiro e verificados em falha antes da implementação.
- Nenhuma dependência nova prevista.
- Antes de alterar código Next.js, ler a documentação correspondente em `node_modules/next/dist/docs/`.
- Rodar `npm run typecheck`, `npm test` e `npm run build` no commit final e registrar os resultados no PR de código.
- Revalidar Playwright na base atualizada; se estiver disponível, cobrir o fluxo no preview sem adicionar dependência.
- Implementação condicionada ao merge humano deste PR de spec.
- Orçamento e rodadas de revisão: indisponíveis nesta execução; não tratados como zero.

## Project Structure

```text
specs/051-progresso-conclusao/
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

**Structure Decision**: Aplicação Next.js única; espera-se inserir o indicador na tela de tarefas e cobrir os comportamentos nos testes existentes dessa página. Confirmar caminhos e modelo de estados na branch atualizada após o merge da spec.

## Decisions

- Usar a coleção global existente como única fonte dos valores; filtrar estados arquivados antes da soma.
- Derivar percentual inteiro arredondado ao inteiro mais próximo; para denominador zero, usar 0% e barra vazia.
- Exibir nome, fração e percentual em texto e associar nome/valor acessíveis à barra.
- Não alterar dados, contador Total, busca, filtros, paginação ou dependências.

## Complexity Tracking

Nenhuma complexidade ou dependência adicional planejada.
