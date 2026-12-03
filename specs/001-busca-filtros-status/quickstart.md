# Quickstart: Busca e filtros por status

## Validação automatizada

Execute no checkout da implementação:

```sh
npm run typecheck
npm test
npm run build
```

Registre no PR o resultado de cada comando no commit final. A validação fica pendente se o preview estiver inacessível ou se a checagem não corresponder ao commit final.

## Cenários manuais no preview

1. Crie ou use tarefas com textos distintos em título e descrição e com status ativo, concluído e arquivado.
2. Pesquise um trecho do título e confirme que só aparecem tarefas correspondentes.
3. Pesquise um trecho que só aparece na descrição e confirme a correspondência.
4. Selecione cada status e confirme que a lista só contém tarefas daquele status; selecione Todos e confirme que a busca continua preenchida.
5. Com um termo e um status ativos, confirme que os dois critérios são aplicados juntos.
6. Use um termo sem correspondência e confirme o estado sem resultados. Limpe a busca e volte a Todos; confirme que títulos, descrições e status das tarefas não foram alterados.
