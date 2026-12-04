# Data Model: Total de tarefas cadastradas

Nenhuma entidade, campo ou formato persistido novo.

- **Coleção de tarefas carregada**: coleção existente mantida pela aplicação após leitura de `localStorage`; cada item conserva seus dados e estado atuais.
- **Total exibido**: quantidade derivada do tamanho da coleção carregada. Inclui tarefas ativas, concluídas e arquivadas.
- **Conjunto visível**: subconjunto opcional produzido por busca/filtro/paginação; não é a fonte do total.

O contador é somente apresentação. Não altera tarefas nem `localStorage`.
