# Research: Header e footer informativo

## Decisões e evidências

- A issue #34 pede uma moldura semântica para a tela principal e um texto explicativo no footer existente, mantendo intacta a gestão de tarefas e o armazenamento.
- `main` está no commit `115bb49f467f52a02a4cee814be942b176cadaaf`, após o merge do PR #33. `app/layout.tsx` monta `VersionLabel`; `app/page.tsx` contém o formulário e o título/contador; `app/version.tsx` contém o único `<footer>` com versão, link de commit e data/hora opcional.
- O formulário existente não tem navegação por âncora; o header pode apontar ao formulário sem criar página ou rota.
- `app/globals.css` tem layout de conteúdo com largura máxima de 640 px e regra responsiva para itens da lista em viewports até 480 px. O footer atual participa do fluxo normal da página.
- O header solicitado é persistente; a decisão de plano é mantê-lo disponível durante a rolagem, sem tirá-lo do fluxo nem sobrepor o conteúdo.
- `package.json` declara Next.js 16, React 19, Vitest e Testing Library, mas não declara Playwright nem script E2E. A disponibilidade deve ser revalidada na implementação; a issue proíbe dependências novas.
- A constituição exige teste primeiro, verificação completa e aguardar merge humano da spec.

## Alternativas

- Criar uma nova página ou rota para “Nova tarefa”: rejeitada porque o formulário já existe na tela principal e a issue exclui páginas/rotas inexistentes.
- Fixar o footer na borda inferior da janela: rejeitada porque pode cobrir a lista ou o formulário; a composição deve manter o rodapé no fluxo normal.
- Criar outro footer ou repetir a versão no header: rejeitada porque a issue pede completar o footer semântico existente e não duplicar identificação de versão.
- Adicionar Playwright como dependência: rejeitada porque a issue proíbe dependências novas; o E2E fica condicionado à disponibilidade existente.
