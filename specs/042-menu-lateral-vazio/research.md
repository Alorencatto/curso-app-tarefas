# Research: Estrutura vazia para menu lateral

**Feature**: `specs/042-menu-lateral-vazio/`
**Date**: 2026-12-08

## Decisões e evidências

### Base de layout e dependência #34

- **Decisão**: A implementação deverá partir da `main` após o merge humano da spec e preservar o header/footer da issue #34.
- **Evidência**: A issue #34 está fechada como concluída; seu PR de código #36 está fechado e seu commit está contido na `main` consultada. A `specs/032-header-footer/spec.md` documenta header e footer semânticos, link de criação e responsividade.
- **Condição de implementação**: Reconfirmar o estado atualizado de `main`, ler os arquivos relevantes e o guia Next.js em `node_modules/next/dist/docs/` antes de editar código.

### Breakpoint e região lateral vazia

- **Decisão**: Adotar o ponto de corte responsivo existente no projeto, em vez de introduzir um breakpoint independente, e manter a região lateral sem conteúdo e sem controles.
- **Evidência**: A issue requer diferença entre viewport estreito e amplo, mas não determina valores de largura. O plano deixa a seleção exata condicionada à leitura dos estilos e componentes na branch atualizada após a aprovação da spec.
- **Verificação**: Cobrir um viewport estreito e um amplo nos testes/preview; verificar ausência de rolagem horizontal no estreito.

### Estratégia de testes e dependências

- **Decisão**: Usar os testes existentes de Vitest/Testing Library para os critérios estruturais e responsivos. Executar E2E no preview apenas se Playwright já estiver disponível, sem adicioná-lo.
- **Evidência**: O `package.json` da `main` consultada oferece `npm test` (Vitest) e `npm run typecheck`; não declara Playwright nem script E2E.
- **Verificação**: Revalidar `package.json` e configuração na branch de implementação antes de decidir a etapa E2E.

## Alternativas consideradas

- **Adicionar menu com rótulo ou controle expansível**: rejeitada, pois conflita com o escopo vazio e com a proibição explícita de navegação e interação nesta issue.
- **Instalar Playwright para atender ao critério condicional**: rejeitada, pois a issue proíbe novas dependências e requer E2E somente se já disponível.
- **Escolher agora um breakpoint numérico novo**: rejeitada, pois os estilos existentes devem orientar o corte responsivo e evitar inconsistência no projeto.
