# Quickstart: Ícone de tarefa no header

## Pré-requisito

A issue #34 deve estar concluída e seu header integrado à `main`. O PR de spec não autoriza ainda a implementação de código.

## Implementação após o merge humano da dependência e desta spec

1. Criar/retomar branch `feat/issue-40-icone-header` a partir da `main` atualizada.
2. Confirmar os caminhos do header, CSS e testes no código atual.
3. Escrever o teste de interface para o ícone decorativo junto da marca e validar seu nome acessível; confirmar primeiro que falha.
4. Adicionar o ícone vetorial decorativo no header e estilos responsivos mínimos, sem dependências.
5. Marcar somente as tarefas implementadas em `tasks.md`.
6. Executar no commit final:

```bash
npm run typecheck
npm test
npm run build
```

7. Verificar preview em viewport estreito e amplo. Rodar o E2E no preview somente se Playwright já estiver disponível, sem instalar dependências.
