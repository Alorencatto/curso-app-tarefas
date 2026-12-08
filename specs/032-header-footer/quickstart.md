# Quickstart: Header e footer informativo

## Verificação manual após implementação

1. Abra a tela principal e confirme o header semântico, a marca “App de Tarefas” e o link “Nova tarefa”.
2. Ative “Nova tarefa” com mouse e teclado; confirme que o formulário fica visível e utilizável.
3. Confirme que “Tarefas”, o contador e as operações da lista continuam presentes e que as tarefas persistidas não mudam.
4. Confirme que o único footer mostra “Seus dados ficam salvos neste navegador” e mantém versão, commit e data/hora sem repetição da versão.
5. Verifique em viewport estreito e amplo: header disponível durante a rolagem, texto legível, controles alcançáveis e footer abaixo do conteúdo, sem cobrir lista ou formulário.
6. Execute o teste E2E no preview se Playwright já estiver disponível; registre a limitação se não estiver.
7. Rode `npm run typecheck`, `npm test` e `npm run build` no commit final.

A implementação começa somente após o merge humano do PR de spec.
