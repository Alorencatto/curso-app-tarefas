# Quickstart: Botões verdes por finalidade

Após o merge humano da spec:

1. Confira que `playwright` não foi adicionado como dependência e consulte o guia Next.js pertinente em `node_modules/next/dist/docs/`.
2. Atualize testes Vitest primeiro e confirme falha devido às classes azuis; cubra principais, restauração, secundários, destrutivos, foco e desabilitado.
3. Altere apenas as classes dos botões da issue.
4. Rode `npm run typecheck`, `npm test` e `npm run build` no commit final.
5. Verifique o preview em viewports estreito e amplo; E2E apenas se a infraestrutura Playwright estiver presente.
