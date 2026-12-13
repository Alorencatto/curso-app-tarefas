# Research: Progresso de conclusão das tarefas

## Decisões e evidências

- A issue #51 define a regra: tarefas concluídas ÷ (tarefas ativas + concluídas); arquivadas ficam fora de ambos.
- O indicador representa a coleção inteira, independente de busca, filtros ou paginação, e não muda persistência nem modelo.
- A issue registra que não há Playwright em dependências ou scripts na cópia consultada; confirmar novamente na branch de implementação.
- A constituição define Next.js 16, React 19, TypeScript, npm, localStorage, Vitest e Testing Library; testes devem preceder o código e três checagens devem ser registradas no PR final.
- A issue #31 documenta o contador Total existente como derivado da coleção inteira, mas esta feature mantém esse contador sem alterações.

## Decisões de produto concretizadas

- Percentual exibido como inteiro arredondado ao inteiro mais próximo, entre 0 e 100.
- Denominador zero produz 0% e barra vazia; nenhuma entidade nem campo persistido é adicionado.
- Nome e valor devem estar disponíveis a tecnologias assistivas; o número textual do percentual garante comunicação sem depender de cor.

## Alternativas rejeitadas

- Contar a lista filtrada ou a página atual: não representa a coleção inteira pedida.
- Incluir arquivadas no cálculo: contradiz a decisão de produto da issue.
- Armazenar progresso separado: duplicaria estado e poderia divergir da coleção atual.
- Adicionar biblioteca de barra/progresso ou E2E: desnecessário e fora da restrição de não adicionar dependências.
