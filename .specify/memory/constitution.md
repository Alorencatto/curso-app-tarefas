# Constituição do curso-app-tarefas

## Core Principles

### I. Verificação antes de afirmar
Nenhuma entrega pode ser declarada pronta sem executar, no commit final, `npm run typecheck`, `npm test` e `npm run build`. Os resultados devem constar no PR. Se o preview estiver inacessível ou a checagem corresponder a outro commit, a validação fica pendente e nunca é considerada aprovada.

### II. Teste primeiro
Todo comportamento novo ou correção de bug começa com um teste em Vitest com Testing Library, em `__tests__/`, que falha antes da mudança e passa depois. Se o repositório tiver Playwright (extensão 9 do curso), o fluxo crítico alterado também deve ter um teste E2E no preview.

### III. Stack e simplicidade
O projeto usa Next.js 16 (App Router), React 19, TypeScript, npm e `localStorage`, sem banco de dados nem login. Nenhuma dependência nova pode ser adicionada sem justificativa escrita em `plan.md`. Antes de escrever código Next.js, deve-se ler o guia correspondente em `node_modules/next/dist/docs/`, conforme o `AGENTS.md` do repositório.

### IV. Mudança pequena e rastreável
Cada etapa usa sua própria branch e PR. O PR de spec referencia a issue com `Refs #<número>` e contém os artefatos de especificação. O PR de código também usa `Refs #<número>`, cita a pasta da especificação e os IDs das tarefas. Em `specs/`, o PR de código pode marcar `[X]` nas tarefas concluídas desta issue. Preserve o escopo da issue. Após confirmar que o commit do merge do PR de código está ativo em produção, o Coordenador fecha a issue vinculada como concluída e confere o estado final. A issue permanece aberta até essa confirmação.

### V. A pessoa responsável decide
Somente a pessoa responsável aplica o rótulo `openbot:implementar`, aprova a especificação pelo merge do PR de spec e faz o merge dos PRs de código. O Programador prepara e abre os PRs de especificação e de implementação; o Revisor revisa ambos somente em modo de leitura. Agentes nunca fazem merge nem push na `main`.

### VI. Telemetria da entrega
Registre somente tempos confirmados entre repasses de agentes. A telemetria é informativa e não condiciona a continuidade do trabalho.

### VII. A especificação é a fonte do trabalho
Os critérios de aceite vêm de `specs/<NNN-nome>/spec.md`. O Programador usa o Spec Kit para preparar a especificação, o plano e as tarefas em um PR de spec e aguarda o merge da pessoa responsável antes de implementar. Se o SDD identificar ambiguidade ou conflito com a issue, o Programador retorna ao Coordenador antes de prosseguir. Se a revisão apontar erro ou lacuna na especificação, a correção é feita em PR de spec, revisado pelo Revisor em modo somente de leitura e aprovado pelo merge da pessoa responsável. A revisão da spec confere a cobertura dos critérios e a coerência dos artefatos. A revisão do código confere o comportamento e os testes.

## Restrições técnicas

- Stack: Next.js 16 (App Router), React 19, TypeScript e npm.
- Persistência: `localStorage`; sem banco de dados e sem login.
- Dependências novas exigem justificativa em `plan.md`.
- Antes de escrever código Next.js, ler o guia correspondente em `node_modules/next/dist/docs/`, conforme `AGENTS.md`.

## Fluxo de desenvolvimento

- Identifique se o PR é de spec ou de código antes de aplicar as checagens da etapa.
- O Coordenador prepara a issue com critérios de aceite e limites de escopo. Diante de ambiguidade ou conflito no SDD, o Programador retorna ao Coordenador antes de continuar.
- O Programador usa o Spec Kit para preparar a especificação, o plano e as tarefas e abre um PR de spec. A implementação começa somente depois do merge desse PR pela pessoa responsável.
- O Revisor revisa especificações e implementação em modo somente de leitura; a pessoa responsável aprova especificações pelo merge e faz merge dos PRs de código. Agentes não fazem merge nem push na `main`.
- A pessoa responsável aplica o rótulo `openbot:implementar`; agentes não os aplicam.
- O Revisor é somente leitura.
- Antes de declarar uma entrega pronta, executar no commit final `npm run typecheck`, `npm test` e `npm run build`, e registrar os resultados no PR.
- Testes começam antes da alteração; o fluxo crítico alterado também recebe teste E2E no preview se houver Playwright no repositório.
- Preview inacessível ou checagem de outro commit significa validação pendente.
- Se a revisão ou implementação revelar erro na especificação, corrigi-la em PR de spec separado; ela não é ajustada no PR de código. A pessoa responsável aprova a correção pelo merge.

## Regras da memória da fábrica

Regras promovidas pela memória da fábrica devem registrar a origem e a data da promoção.

## Governança

Alterar um princípio exige PR aprovado pela pessoa responsável e uma nova versão da constituição. Regras promovidas pela memória da fábrica (seção 8.4) entram em “Regras da memória da fábrica”, com origem e data. A revisão da constituição usa versionamento semântico: MAJOR para mudança incompatível de princípio, MINOR para princípio ou seção nova ou materialmente ampliada, e PATCH para esclarecimentos sem mudança semântica. A conformidade deve ser conferida nos PRs aplicáveis.

**Versão proposta**: 2.0.0 | **Aprovação**: pendente do merge deste PR | **Última alteração**: 2026-12-04
