# Data Model: Ocultar tarefas concluídas

## Entidades existentes

### Tarefa

Usa o modelo e os status já mantidos pela aplicação. Não são adicionados campos, estados, identificadores ou valores persistidos para atender a esta feature.

### Coleção de tarefas

A coleção carregada continua sendo a fonte para persistência, contador global e indicador de progresso.

## Estado de apresentação

- `hideCompleted`: booleano transitório da página, inicializado como `false` em cada carregamento.
- Não é parte da entidade Tarefa nem da coleção persistida.
- **Invariante**: alternar o valor não altera a coleção nem escreve qualquer preferência em `localStorage`.

## Projeção visível

- Se `hideCompleted` for falso, contém todas as tarefas.
- Se verdadeiro, contém todas as tarefas exceto as cujo status existente seja concluído.
- Tarefas arquivadas permanecem na projeção.
- A condição de mensagem vazia distingue coleção de tamanho zero da projeção vazia de coleção não vazia.
