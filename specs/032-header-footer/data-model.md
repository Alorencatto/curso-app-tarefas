# Data Model: Header e footer informativo

Nenhuma entidade, campo, armazenamento ou formato persistido novo.

- **Coleção de tarefas**: permanece na estrutura atual e continua persistida em `localStorage` sem alterações.
- **Navegação para criação**: referência de apresentação ao formulário existente na tela principal; não cria rota nem dado.
- **Metadados de versão**: versão, SHA/link de commit e data/hora continuam derivados das fontes atuais e aparecem uma vez no footer existente.
- **Informação de armazenamento**: texto estático que explica que os dados ficam salvos neste navegador; não adiciona telemetria ou armazenamento.
