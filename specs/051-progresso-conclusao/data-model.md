# Data Model: Progresso de conclusão das tarefas

Nenhuma entidade, campo ou formato persistido novo.

- **Coleção de tarefas carregada**: fonte existente com tarefas ativas, concluídas e arquivadas.
- **Numerador (X)**: tarefas concluídas na coleção atual.
- **Denominador (Y)**: tarefas ativas e concluídas; exclui arquivadas.
- **Percentual (Z)**: X/Y × 100, arredondado ao inteiro mais próximo, com zero quando Y = 0.
- **Indicador apresentado**: valores derivados durante a renderização; não persistidos. Busca, filtros e paginação não são fontes desse cálculo.
