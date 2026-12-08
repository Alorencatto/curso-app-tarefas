# Implementation Plan: Ícone de tarefa no header

**Branch**: `spec/issue-40-icone-header` | **Date**: 2026-12-08 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification for issue #40

## Summary

Acrescentar ao header existente um ícone simples de lista/checklist decorativo, junto à marca “App de Tarefas”. Reutilizar os componentes e estilos do header da #34, manter o texto da marca como nome acessível e preservar integralmente o link “Nova tarefa”, o footer e os fluxos de tarefas.

## Technical Context

- **Stack**: Next.js App Router, React, TypeScript, CSS e npm.
- **UI**: header e marca introduzidos pela issue #34; confirmar os caminhos concretos na branch de implementação após a conclusão da dependência.
- **Testing**: Vitest e Testing Library. Playwright será verificado antes da implementação; E2E de preview apenas se já estiver disponível no repositório.
- **Dependencies**: nenhuma dependência nova.
- **Storage**: nenhuma alteração.
- **Preview**: confirmar o estado do preview ligado ao commit final; validar o header em viewport estreito e amplo se o preview estiver acessível.

## Constitution Check

- Teste Vitest/Testing Library será escrito primeiro e deve falhar antes da alteração de UI.
- O E2E no preview será incluído se Playwright já existir; não adicionar dependências.
- Executar `npm run typecheck`, `npm test` e `npm run build` no commit final e registrar no PR de código.
- Alterar somente a marca dentro do header e estilos necessários; sem alterações ao footer, link, dados ou fluxos de tarefas.
- A issue #40 depende da conclusão da #34. O trabalho de código só pode começar depois de confirmado o merge do PR de código da #34.
- O PR desta etapa usa `Refs #40`, sem fechamento automático. Aprovação e merge humanos.
- Status do GitHub Projects: será atualizado para In Progress ao iniciar implementação e In Review após abrir o PR de código; a atualização de Status não pôde ser feita nesta etapa porque a integração rejeitou o nome do campo `Status`.

## Decisions

- Colocar o ícone no elemento da marca já existente, à esquerda do texto, para manter o nome textual e a semântica presentes.
- Implementar o ícone com SVG inline simples ou marcação vetorial equivalente já disponível, com `aria-hidden="true"` e `focusable="false"`; não criar controle interativo nem instalar pacote de ícones.
- Herdar a cor e o alinhamento da marca, dimensionando o ícone de forma discreta para não competir com o link “Nova tarefa”.
- Usar os estilos responsivos existentes do header; ajustar apenas o necessário para manter o alinhamento e permitir quebra sem sobreposição em viewport estreito.
- Reutilizar testes de página existentes para provar estrutura semântica, nome da marca, decoração acessível, presença do link e ausência de regressões nos fluxos de tarefas.

## Project Structure

```text
specs/040-icone-tarefa-header/
├── spec.md
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── checklists/requirements.md
└── tasks.md

app/layout.tsx
app/globals.css
__tests__/page.test.tsx
```

**Structure Decision**: Mudança pequena na marca do header existente e seus estilos, com cobertura nos testes de página. Os caminhos exatos serão confirmados na branch de implementação após a conclusão da dependência da #34.

## Complexity Tracking

Nenhuma dependência ou camada adicional planejada.
