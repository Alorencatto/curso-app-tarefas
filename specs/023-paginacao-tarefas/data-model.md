# Data Model: Paginação de tarefas em grupos de dois

## Entidades existentes

### Coleção de tarefas

- Persistida pelo mecanismo atual da aplicação.
- Mantém seus campos, estados e ordem atuais.
- Não será alterada pelo recurso de paginação.

### Página visível (derivada)

- Estado transitório de interface, iniciado em zero (primeira página).
- Tamanho fixo de duas tarefas.
- Conteúdo calculado por fatiamento da lista resultante após critérios existentes de busca/filtro, quando presentes.
- Não é serializada em `localStorage` nem afeta a coleção.

### Total exibido

- Contador existente derivado da coleção completa.
- Não deriva apenas da página visível e não ganha novo estado persistido.

## Invariantes

- `0 <= pageIndex < pageCount` quando `pageCount > 0`.
- `pageCount = ceil(visibleResultCount / 2)`; para resultado vazio, não há controles de navegação.
- A ordem relativa dos itens em cada página corresponde à lista existente.
- Mudar página não altera tarefas, estados, ordem persistida ou total global.
- Ao mudar critérios que reduzam resultados, o índice é corrigido para uma página válida.
