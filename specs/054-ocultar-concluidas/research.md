# Research: Ocultar tarefas concluídas

## Decisões

1. **Estado do controle**: usar estado de interface iniciado como desligado. A issue exige reinício após reload e proíbe persistência adicional.
2. **Condição de ocultação**: usar o status concluído existente. Arquivadas continuam visíveis, mesmo se sua história anterior incluía conclusão; a regra de domínio/status atual decide a classificação.
3. **Coleção global**: renderizar uma projeção filtrada, mantendo a coleção carregada para persistência, contador Total e progresso global.
4. **Estado vazio**: a mensagem atual de coleção vazia continua quando a coleção é realmente vazia. Uma coleção não vazia sem itens visíveis recebe explicação de filtro.
5. **E2E**: `package.json` e scripts consultados na cópia local não incluem Playwright; revalidar na base de implementação depois do merge.

## Referências consultadas

- Issue #54 e seus critérios de aceite.
- Constituição em `.specify/memory/constitution.md`.
- Implementações e specs existentes de lista vazia (#28), total (#31) e progresso (#51).
- `package.json` da cópia disponível: Vitest/Testing Library presentes; Playwright não listado.
