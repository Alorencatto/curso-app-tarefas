# Research: Ícone de tarefa no header

## Decision 1: Reutilizar o header existente

- **Decision**: inserir o ícone decorativo junto à marca do header criado pela issue #34 e reaproveitar os estilos do header.
- **Rationale**: mantém a alteração no escopo da issue #40 e evita duplicar o componente estrutural.
- **Alternatives considered**: criar um header adicional ou nova navegação; ambos duplicariam estrutura ou extrapolariam o escopo.

## Decision 2: Ícone vetorial local

- **Decision**: usar SVG inline simples ou marcação vetorial local, sem pacote de ícones.
- **Rationale**: o ícone é uma forma simples, não exige dependência e pode receber `aria-hidden="true"` e `focusable="false"`.
- **Alternatives considered**: adicionar biblioteca de ícones; desnecessário para uma única forma simples e explicitamente fora das dependências permitidas.

## Decision 3: Preservar nome acessível da marca

- **Decision**: manter “App de Tarefas” como texto visível e fonte do nome acessível; ocultar o SVG de tecnologias assistivas.
- **Rationale**: satisfaz o critério sem duplicar o nome nem fazer do ícone o único rótulo.

## Decision 4: Dependência da issue #34

- **Decision**: preparar a spec agora, mas iniciar implementação apenas quando a #34 estiver concluída e o header base estiver integrado na `main`.
- **Rationale**: a issue #40 declara explicitamente esta dependência. O PR #36 implementa o header mas segue aberto, e a issue #34 continua aberta.
- **Source**: estado GitHub consultado em 2026-12-08; PR #36 aberto, issue #34 aberta.
