# Research: Ordenação da lista de tarefas

## Decisões

- A chave temporal é o campo existente `Task.createdAt`; recente significa instante maior primeiro.
- A chave textual é `Task.title`, em comparação sem distinção de caixa e acento para uma ordem alfabética amigável (`localeCompare`, sensibilidade base).
- A ordenação é estável. Usar índice de entrada como desempate explícito para não depender de diferenças ambientais de implementação.
- A ordenação age sobre cópia dos resultados; não reordena nem salva o array persistido.
- A ordem do pipeline é: tarefas carregadas → busca/status → ordenação → paginação, quando esta estiver integrada.
- A escolha existe somente em estado da interface; recarregar retorna ao padrão Mais recentes.

## Alternativas consideradas

- Mutar o array com `sort`: rejeitado porque altera a fonte de estado.
- Persistir a escolha: rejeitado porque a issue exige reset ao recarregar.
- Dependência externa: rejeitada por ser desnecessária e não prevista no orçamento/escopo.

## Dependências e limites

Na leitura em 2026-12-04, PR #24 da issue #21 está aberto sem merge e a issue #23 está aberta sem implementação integrada. Logo, busca/filtro estão presentes somente no futuro ramo da feature #21 e paginação não foi implementada. A implementação da #25 deve aguardar a resolução dessas dependências na branch principal, conforme os critérios de composição.
