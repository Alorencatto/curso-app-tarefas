# Constituição do curso-app-tarefas

## Core Principles

### I. Verificação antes de afirmar
Nenhuma entrega pode ser declarada pronta sem executar, no commit final, `npm run typecheck`, `npm test` e `npm run build`. Os resultados devem constar no PR. Se o preview estiver inacessível ou a checagem corresponder a outro commit, a validação fica pendente e nunca é considerada aprovada.

### II. Teste primeiro
Todo comportamento novo ou correção de bug começa com um teste em Vitest com Testing Library, em `__tests__/`, que falha antes da mudança e passa depois. Se o repositório tiver Playwright (extensão 9 do curso), o fluxo crítico alterado também deve ter um teste E2E no preview.

### III. Stack e simplicidade
O projeto usa Next.js 16 (App Router), React 19, TypeScript, npm e `localStorage`, sem banco de dados nem login. Nenhuma dependência nova pode ser adicionada sem justificativa escrita em `plan.md`. Antes de escrever código Next.js, deve-se ler o guia correspondente em `node_modules/next/dist/docs/`, conforme o `AGENTS.md` do repositório.

### IV. Mudança pequena e rastreável
Cada issue corresponde a uma branch e a um PR. O PR inclui `Fixes #<número da issue>`, cita a pasta da especificação (`specs/<NNN-nome>/`) e as tarefas (`T001`...). Nenhuma mudança pode sair do escopo da issue.

### V. A pessoa responsável decide
Somente a pessoa responsável aplica os rótulos `openbot:implementar` e `openbot:liberar-orcamento`, aprova a especificação pelo merge do PR de spec e faz o merge dos PRs de código. Agentes nunca fazem merge nem push na `main`. O Revisor atua somente em modo de leitura.

### VI. Orçamento por entrega
A meta de alerta é US$ 3 por issue, com no máximo 2 rodadas de revisão, salvo outro valor definido na issue. Ao atingir qualquer limite, o trabalho para e aguarda o rótulo `openbot:liberar-orcamento`. Os números vêm do painel de uso do OpenBot; um valor ausente deve ser registrado como “indisponível”, nunca como zero.

### VII. A especificação é a fonte do trabalho
Os critérios de aceite vêm de `specs/<NNN-nome>/spec.md`. Se o código revelar que a especificação está errada, o agente para, comenta na issue e o Coordenador corrige a especificação por PR. Ninguém ajusta a especificação dentro do PR de código.

## Restrições técnicas

- Stack: Next.js 16 (App Router), React 19, TypeScript e npm.
- Persistência: `localStorage`; sem banco de dados e sem login.
- Dependências novas exigem justificativa em `plan.md`.
- Antes de escrever código Next.js, ler o guia correspondente em `node_modules/next/dist/docs/`, conforme `AGENTS.md`.

## Fluxo de desenvolvimento

- Uma issue, uma branch e um PR, sem alterações fora do escopo da issue.
- A pessoa responsável aprova especificações e faz merges; agentes não fazem merge nem push na `main`.
- A pessoa responsável aplica os rótulos `openbot:implementar` e `openbot:liberar-orcamento`; agentes não os aplicam.
- O Revisor é somente leitura.
- Antes de declarar uma entrega pronta, executar no commit final `npm run typecheck`, `npm test` e `npm run build`, e registrar os resultados no PR.
- Testes começam antes da alteração; o fluxo crítico alterado também recebe teste E2E no preview se houver Playwright no repositório.
- Preview inacessível ou checagem de outro commit significa validação pendente.
- O orçamento é acompanhado pelo painel de uso do OpenBot. Meta de alerta: US$ 3 por issue; máximo: 2 rodadas de revisão, salvo ajuste registrado na issue. Ao atingir um limite, parar e aguardar `openbot:liberar-orcamento`; valores ausentes são “indisponível”, nunca zero.
- Se a implementação mostrar erro na especificação, parar e comentar na issue. O Coordenador corrige a especificação em PR separado; ela não é ajustada no PR de código.

## Regras da memória da fábrica

Regras promovidas pela memória da fábrica devem registrar a origem e a data da promoção.

## Governança

Alterar um princípio exige PR aprovado pela pessoa responsável e uma nova versão da constituição. Regras promovidas pela memória da fábrica (seção 8.4) entram em “Regras da memória da fábrica”, com origem e data. A revisão da constituição usa versionamento semântico: MAJOR para mudança incompatível de princípio, MINOR para princípio ou seção nova ou materialmente ampliada, e PATCH para esclarecimentos sem mudança semântica. A conformidade deve ser conferida nos PRs aplicáveis.

**Versão**: 1.0.0 | **Ratificada**: 2026-12-03 | **Última alteração**: 2026-12-03
