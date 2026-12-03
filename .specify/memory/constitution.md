# Constituição do curso-app-tarefas

## Core Principles

### I. Verificação antes de afirmar
Nenhuma entrega pode ser declarada pronta sem executar, no commit final, `npm run typecheck`, `npm test` e `npm run build`. Os resultados devem constar no PR. Se o preview estiver inacessível ou a checagem corresponder a outro commit, a validação fica pendente e nunca é considerada aprovada.

### II. Teste primeiro
Todo comportamento novo ou correção de bug começa com um teste em Vitest com Testing Library, em `__tests__/`, que falha antes da mudança e passa depois. Se o repositório tiver Playwright (extensão 9 do curso), o fluxo crítico alterado também deve ter um teste E2E no preview.

### III. Stack e simplicidade
O projeto usa Next.js 16 (App Router), React 19, TypeScript, npm e `localStorage`, sem banco de dados nem login. Nenhuma dependência nova pode ser adicionada sem justificativa escrita em `plan.md`. Antes de escrever código Next.js, deve-se ler o guia correspondente em `node_modules/next/dist/docs/`, conforme o `AGENTS.md` do repositório.

### IV. Mudança pequena e rastreável
Cada issue pode ter um PR de spec e um PR de código, cada um em sua própria branch e limitado à feature. O PR de spec prepara e aprova os artefatos SDD e não fecha a issue. O PR de código inclui `Fixes #<número da issue>` e cita a pasta da especificação (`specs/<NNN-nome>/`) e as tarefas (`T001`...). Nenhuma mudança pode sair do escopo da issue.

### V. A pessoa responsável decide
Somente a pessoa responsável aplica os rótulos `openbot:implementar` e `openbot:liberar-orcamento`, aprova a especificação pelo merge do PR de spec e faz o merge dos PRs de código. O Programador cria os artefatos SDD e prepara e abre os PRs de especificação e de implementação; o Revisor participa revisando ambos somente em modo de leitura. Agentes nunca fazem merge nem push na `main`.

### VI. Orçamento por entrega
A meta de alerta é US$ 3 por issue, com no máximo 2 rodadas de revisão, salvo outro valor definido na issue. Ao atingir qualquer limite, o trabalho para e aguarda o rótulo `openbot:liberar-orcamento`. Os números vêm do painel de uso do OpenBot; um valor ausente deve ser registrado como “indisponível”, nunca como zero.

### VII. A especificação é a fonte do trabalho
Os critérios de aceite vêm da issue autorizada e de `specs/<NNN-nome>/spec.md`. O Coordenador encaminha a issue com objetivo, critérios de aceite e limites de escopo; não cria os artefatos SDD nem implementa o código. O Programador usa o Spec Kit para criar e manter a especificação, o plano, o modelo de dados, as tarefas e os demais artefatos necessários, em colaboração de revisão com o Revisor. O Revisor não altera esses arquivos: revisa-os em modo somente de leitura. O Programador abre o PR de spec e aguarda o merge da pessoa responsável antes de implementar o código. Se o SDD identificar ambiguidade ou conflito com a issue, o Programador retorna ao Coordenador antes de prosseguir. Se a revisão apontar erro ou lacuna, o Programador corrige os artefatos em um PR de spec, nunca dentro do PR de código.

## Restrições técnicas

- Stack: Next.js 16 (App Router), React 19, TypeScript e npm.
- Persistência: `localStorage`; sem banco de dados e sem login.
- Dependências novas exigem justificativa em `plan.md`.
- Antes de escrever código Next.js, ler o guia correspondente em `node_modules/next/dist/docs/`, conforme `AGENTS.md`.

## Fluxo de desenvolvimento

- Uma issue pode exigir um PR de spec seguido de um PR de código; cada PR usa sua própria branch, e ambos ficam limitados à feature.
- O Coordenador encaminha a issue autorizada com objetivo, critérios de aceite e limites de escopo; não cria artefatos SDD nem implementa código.
- O Programador cria a estrutura SDD da feature com o Spec Kit, incluindo especificação, plano, modelo de dados e tarefas conforme necessário. Se encontrar ambiguidade ou conflito com a issue, retorna ao Coordenador antes de continuar.
- O Revisor revisa os artefatos SDD e a implementação em modo somente de leitura, sem alterá-los.
- O Programador abre o PR de spec e só inicia a implementação depois do merge da pessoa responsável. A pessoa responsável aprova especificações pelo merge e faz merge dos PRs de código; agentes não fazem merge nem push na `main`.
- A pessoa responsável aplica os rótulos `openbot:implementar` e `openbot:liberar-orcamento`; agentes não os aplicam.
- O Revisor é somente leitura.
- Antes de declarar uma entrega pronta, executar no commit final `npm run typecheck`, `npm test` e `npm run build`, e registrar os resultados no PR.
- Testes começam antes da alteração; o fluxo crítico alterado também recebe teste E2E no preview se houver Playwright no repositório.
- Preview inacessível ou checagem de outro commit significa validação pendente.
- O orçamento é acompanhado pelo painel de uso do OpenBot. Meta de alerta: US$ 3 por issue; máximo: 2 rodadas de revisão, salvo ajuste registrado na issue. Ao atingir um limite, parar e aguardar `openbot:liberar-orcamento`; valores ausentes são “indisponível”, nunca zero.
- Se a revisão ou implementação revelar erro na especificação, o Programador corrige os artefatos em PR de spec separado; ela não é ajustada no PR de código. O Revisor confere em modo somente de leitura e a pessoa responsável aprova pelo merge.

## Regras da memória da fábrica

Regras promovidas pela memória da fábrica devem registrar a origem e a data da promoção.

## Governança

Alterar um princípio exige PR aprovado pela pessoa responsável e uma nova versão da constituição. Regras promovidas pela memória da fábrica (seção 8.4) entram em “Regras da memória da fábrica”, com origem e data. A revisão da constituição usa versionamento semântico: MAJOR para mudança incompatível de princípio, MINOR para princípio ou seção nova ou materialmente ampliada, e PATCH para esclarecimentos sem mudança semântica. A conformidade deve ser conferida nos PRs aplicáveis.

**Versão proposta**: 1.0.0 | **Aprovação**: pendente do merge deste PR | **Última alteração**: 2026-12-03
