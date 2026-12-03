# Research: Busca e filtros por status

## Decisões

### Filtrar a lista já carregada

- **Decisão**: Aplicar o termo e o status à lista atual em memória, sem alterar o estado das tarefas salvas.
- **Racional**: A tela já carrega todas as tarefas do `localStorage`; os critérios só precisam controlar a apresentação dos itens.
- **Alternativas consideradas**: Filtrar os dados persistidos ou fazer busca remota. Ambas acrescentariam complexidade e poderiam alterar o comportamento/dados sem benefício para esta lista local.

### Busca parcial no título e na descrição

- **Decisão**: Comparar o termo com título ou descrição, sem diferenciar maiúsculas de minúsculas.
- **Racional**: A pessoa responsável escolheu título e descrição; a busca parcial permite encontrar um trecho sem saber o texto inteiro.
- **Alternativas consideradas**: Buscar somente pelo título, opção rejeitada pela escolha do usuário; adicionar busca difusa ou normalização avançada, que não foi solicitada.

### Combinar critérios sem dependência nova

- **Decisão**: Exibir tarefa somente quando corresponder ao termo e ao status selecionado; Todos não restringe status.
- **Racional**: A regra é direta, verificável e compatível com o campo `status` existente. Não há biblioteca de busca no projeto e não há necessidade de adicionar uma.
- **Alternativas consideradas**: Implementar uma busca difusa ou adicionar uma biblioteca, ambas fora do escopo e sem justificativa de benefício.

## Resultado da pesquisa

O repositório define `TaskStatus` como `active`, `completed` e `archived`, com título e descrição opcional. A tela e os testes da página já existem. `package.json` inclui Vitest e Testing Library e não inclui Playwright. Não há perguntas técnicas pendentes.
