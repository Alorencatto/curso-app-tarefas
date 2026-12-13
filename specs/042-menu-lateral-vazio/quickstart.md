# Quickstart: validar estrutura vazia para menu lateral

## Pré-requisitos

- Node.js e npm compatíveis com o projeto.
- Dependências instaladas com `npm ci`.

## Verificação automatizada

1. Execute `npm run typecheck` e confirme que não há erros.
2. Execute `npm test` e confirme que passam os testes estruturais/responsivos novos e os testes atuais das tarefas, header e footer.
3. Execute `npm run build` e confirme que a compilação de produção termina com sucesso.
4. Se Playwright já estiver instalado e configurado no repositório, execute o E2E correspondente no preview. Não adicione dependências para este fim.

## Conferência manual no preview

1. Abra o preview associado ao commit final do PR de código.
2. Em viewport amplo, confirme que há uma região lateral vazia separada do conteúdo principal, sem títulos, links, botões, ícones ou controles.
3. Em viewport estreito, confirme que a região lateral some, o conteúdo principal ocupa a largura disponível e a página não apresenta rolagem horizontal.
4. Em ambos os viewports, confira header, tarefas, controles existentes e footer; confirme que não há sobreposição ou mudança de comportamento.
5. Registre no PR o SHA do preview e o resultado, inclusive qualquer bloqueio de acesso.
