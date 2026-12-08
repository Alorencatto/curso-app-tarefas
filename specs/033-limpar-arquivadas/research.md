# Research: Limpar tarefas arquivadas com confirmação

## Decisões e evidências

- A issue #37 descreve a coleção única de tarefas no estado da página e persistida em `localStorage` via `STORAGE_KEY` em `app/tasks.ts`.
- O status `archived` já existe e tarefas arquivadas permanecem na lista; o contador atual representa a coleção inteira.
- A remoção deve filtrar apenas `archived`, preservando demais status e reutilizando o fluxo existente de atualização e persistência.
- A confirmação deve ser parte da interface e permitir confirmar, cancelar ou fechar com Esc sem mutação ao cancelar.
- O estado vazio possui mensagem existente “Nenhuma tarefa cadastrada”; não requer novo comportamento persistido.
- A issue proíbe dependências novas e indica que Playwright não consta no `package.json` atual. Revalidar no início da implementação.

## Alternativas

- Usar `window.confirm`: rejeitada, pois a issue exige confirmação na tela.
- Criar uma chave de armazenamento ou modelo de contador: rejeitada, pois a coleção e o contador existentes já fornecem os dados necessários e a issue exclui mudança de modelo/armazenamento.
- Apagar a coleção inteira e recriar tarefas: rejeitada, pois removeria tarefas ativas/concluídas.
- Adicionar Playwright: rejeitada; somente usar se já disponível, sem dependências novas.
