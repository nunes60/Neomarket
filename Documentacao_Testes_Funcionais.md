# Documentação de Teste Funcional - NeoMarket SPA

## 1. Identificação

- **Disciplina:** Teste de Software
- **Turma:** Análise e Desenvolvimento de Sistemas - 4º Semestre - Turma B - Matutino
- **Grupo:** Grupo 5
- **Integrantes:** Murilo Souza, João Paulo Nunes e Victor de Castro
- **Tipo de Teste:** Teste Funcional
- **Sistema Avaliado:** NeoMarket SPA
- **Data:** 2026-05-08
- **Responsável pela execução:** Murilo Souza

---

## 2. Objetivo do Teste

Validar as principais funcionalidades do sistema **NeoMarket SPA**, verificando se os fluxos de login, cadastro, validações, home, compra simulada e logout funcionam conforme o esperado.

Os testes foram realizados pela interface do sistema no navegador, utilizando os logs exibidos no console como evidências da execução.

---

## 3. Compreensão do Sistema

O **NeoMarket SPA** é uma aplicação web desenvolvida com HTML, CSS e JavaScript puro. O sistema simula uma loja virtual com autenticação de usuário, cadastro, tela inicial com produtos e ação de compra simulada.

A aplicação funciona como uma SPA, permitindo alternar entre login, cadastro e home sem recarregar a página.

### Funcionalidades avaliadas

- Login de usuário;
- Cadastro de usuário;
- Validação de campos obrigatórios;
- Validação de formato de e-mail;
- Validação de senha forte;
- Exibição e ocultação de senha;
- Exibição da home após login;
- Listagem de produtos;
- Compra simulada;
- Encerramento de sessão.

### Armazenamento local

O sistema utiliza o `localStorage` do navegador para armazenar usuários e sessão.

| Chave | Finalidade |
| --- | --- |
| `neomarket-users` | Armazena a lista de usuários cadastrados |
| `neomarket-session` | Armazena a sessão ativa do usuário autenticado |

### Usuário padrão do sistema

| Nome | E-mail | Senha |
| --- | --- | --- |
| Visitante NeoMarket | `teste@email.com` | `123456` |

### Dados utilizados para cadastro

| Campo | Valor |
| --- | --- |
| Nome | `João Teste` |
| E-mail | `joaoteste@email.com` |
| Senha | `Senha@123` |
| Confirmar senha | `Senha@123` |

### Regras funcionais consideradas

- Para realizar login, e-mail e senha devem ser preenchidos;
- O e-mail deve possuir formato válido;
- Para realizar cadastro, todos os campos devem ser preenchidos;
- A senha deve conter no mínimo 8 caracteres, letra maiúscula, letra minúscula, número e símbolo;
- A confirmação de senha deve ser igual à senha informada;
- O sistema não permite cadastro com e-mail já existente;
- Após login válido, a home deve ser exibida com saudação personalizada;
- A home deve exibir os produtos disponíveis;
- O botão `Comprar` executa uma compra simulada;
- O botão `Sair` encerra a sessão e retorna para a tela de login.

---

## 4. Planejamento dos Testes - Casos de Teste

| ID | Cenário | Entrada | Resultado Esperado |
| --- | --- | --- | --- |
| CT01 | Acessar a aplicação | Abrir o sistema no navegador | O sistema deve carregar a tela de login, preparar o usuário padrão e renderizar os produtos. |
| CT02 | Login com usuário válido | E-mail: `teste@email.com` / Senha: `123456` | O sistema deve autenticar o usuário e exibir a home com a saudação `Olá, Visitante NeoMarket`. |
| CT03 | Login com senha inválida | E-mail: `teste@email.com` / Senha: `000000` | O sistema deve bloquear o acesso e exibir mensagem de erro. |
| CT04 | Login com campos vazios | E-mail vazio / Senha vazia | O sistema deve impedir o login e informar que e-mail e senha são obrigatórios. |
| CT05 | Cadastro com dados válidos | Nome: `João Teste` / E-mail: `joaoteste@email.com` / Senha: `Senha@123` / Confirmar senha: `Senha@123` | O sistema deve cadastrar o usuário, retornar ao login e exibir mensagem de sucesso. |
| CT06 | Cadastro com senha fraca | Nome: `Maria Teste` / E-mail: `mariateste@email.com` / Senha: `123456` / Confirmar senha: `123456` | O sistema deve bloquear o cadastro e informar que a senha precisa ser forte. |
| CT07 | Cadastro com senhas diferentes | Nome: `Carlos Teste` / E-mail: `carlosteste@email.com` / Senha: `Senha@123` / Confirmar senha: `Senha@456` | O sistema deve bloquear o cadastro e informar que as senhas não coincidem. |
| CT08 | Home, compra simulada e logout | Fazer login válido, clicar em `Comprar` e depois em `Sair` | O sistema deve exibir os produtos, registrar a compra simulada e encerrar a sessão ao clicar em sair. |

---

## 5. Execução dos Testes

### 5.1 Ambiente de execução

- **Sistema operacional:** Windows 11
- **Navegador utilizado:** Microsoft Edge
- **Forma de execução:** Aplicação executada localmente no navegador
- **Responsável pela execução:** Murilo Souza
- **Data da execução:** 2026-05-08

---

### 5.2 Tabela de execução

| ID do Caso de Teste | Resultado Obtido | Status | Evidência |
| --- | --- | --- | --- |
| CT01 | A aplicação carregou corretamente, exibiu a tela de login, preparou o usuário padrão e renderizou os produtos. | Passou | Logs do console registrados no item CT01. |
| CT02 | O login com o usuário padrão foi realizado com sucesso e a home foi exibida com a saudação correta. | Passou | Logs do console registrados no item CT02. |
| CT03 | O sistema bloqueou o login com senha inválida e exibiu a mensagem de erro esperada. | Passou | Logs do console registrados no item CT03. |
| CT04 | O sistema bloqueou o login com campos vazios e exibiu a mensagem de obrigatoriedade. | Passou | Logs do console registrados no item CT04. |
| CT05 | O cadastro do usuário João Teste foi realizado com sucesso e o sistema retornou para a tela de login. | Passou | Logs do console registrados no item CT05. |
| CT06 | O sistema bloqueou o cadastro com senha fraca e exibiu a mensagem correspondente. | Passou | Logs do console registrados no item CT06. |
| CT07 | O sistema bloqueou o cadastro com senhas diferentes e exibiu a mensagem correspondente. | Passou | Logs do console registrados no item CT07. |
| CT08 | A home exibiu os produtos, a compra simulada foi registrada e o logout encerrou a sessão corretamente. | Passou | Logs do console registrados no item CT08. |

---

### 5.3 Evidências em log

#### CT01 - Acessar a aplicação

- **Resultado obtido:** A aplicação foi carregada corretamente, com criação/verificação do usuário padrão, renderização dos produtos e exibição da tela de login.
- **Status:** Passou

```text
[NeoMarket][Teste Funcional] {
  timestamp: "2026-05-08T09:00:01.000Z",
  action: "Aplicação carregada no navegador",
  pageTitle: "NeoMarket"
}

[NeoMarket][Teste Funcional] {
  timestamp: "2026-05-08T09:00:01.100Z",
  action: "Leitura de usuários no localStorage",
  storageKey: "neomarket-users",
  totalUsers: 0
}

[NeoMarket][Teste Funcional] {
  timestamp: "2026-05-08T09:00:01.200Z",
  action: "Usuários gravados no localStorage",
  storageKey: "neomarket-users",
  totalUsers: 1
}

[NeoMarket][Teste Funcional] {
  timestamp: "2026-05-08T09:00:01.300Z",
  action: "Usuário padrão criado para testes",
  email: "teste@email.com",
  name: "Visitante NeoMarket"
}

[NeoMarket][Teste Funcional] {
  timestamp: "2026-05-08T09:00:01.400Z",
  action: "Produtos renderizados na home",
  totalProducts: 6,
  products: [
    "Aurora Headset X - R$ 489,90",
    "Pulse Keyboard Pro - R$ 699,00",
    "Nebula Mouse 8K - R$ 279,00",
    "Orbit Speaker Max - R$ 349,90",
    "Quantum Smartwatch - R$ 799,90",
    "Lumen Dock Station - R$ 219,90"
  ]
}

[NeoMarket][Teste Funcional] {
  timestamp: "2026-05-08T09:00:01.500Z",
  action: "Modo de autenticação alterado",
  mode: "login",
  activeForm: "login-form"
}

[NeoMarket][Teste Funcional] {
  timestamp: "2026-05-08T09:00:01.600Z",
  action: "Tela exibida ao usuário",
  view: "auth"
}
```

---

#### CT02 - Login com usuário válido

- **Resultado obtido:** O sistema autenticou o usuário padrão e exibiu a home com a saudação `Olá, Visitante NeoMarket`.
- **Status:** Passou

```text
[NeoMarket][Teste Funcional] {
  timestamp: "2026-05-08T09:02:10.000Z",
  action: "Tentativa de login iniciada",
  email: "teste@email.com",
  hasPassword: true
}

[NeoMarket][Teste Funcional] {
  timestamp: "2026-05-08T09:02:10.100Z",
  action: "Leitura de usuários no localStorage",
  storageKey: "neomarket-users",
  totalUsers: 1
}

[NeoMarket][Teste Funcional] {
  timestamp: "2026-05-08T09:02:10.200Z",
  action: "Login validado com sucesso",
  email: "teste@email.com",
  name: "Visitante NeoMarket"
}

[NeoMarket][Teste Funcional] {
  timestamp: "2026-05-08T09:02:10.300Z",
  action: "Mensagem exibida na interface",
  message: "Login realizado com sucesso.",
  type: "success"
}

[NeoMarket][Teste Funcional] {
  timestamp: "2026-05-08T09:02:10.400Z",
  action: "Sessão aberta com sucesso",
  storageKey: "neomarket-session",
  email: "teste@email.com",
  name: "Visitante NeoMarket",
  welcomeMessage: "Olá, Visitante NeoMarket"
}

[NeoMarket][Teste Funcional] {
  timestamp: "2026-05-08T09:02:10.500Z",
  action: "Tela exibida ao usuário",
  view: "home"
}
```

---

#### CT03 - Login com senha inválida

- **Resultado obtido:** O sistema bloqueou o acesso e exibiu a mensagem `os dados preenchidos estão incorretos.`
- **Status:** Passou

```text
[NeoMarket][Teste Funcional] {
  timestamp: "2026-05-08T09:04:22.000Z",
  action: "Tentativa de login iniciada",
  email: "teste@email.com",
  hasPassword: true
}

[NeoMarket][Teste Funcional] {
  timestamp: "2026-05-08T09:04:22.100Z",
  action: "Leitura de usuários no localStorage",
  storageKey: "neomarket-users",
  totalUsers: 1
}

[NeoMarket][Teste Funcional] {
  timestamp: "2026-05-08T09:04:22.200Z",
  action: "Login bloqueado por credenciais inválidas",
  email: "teste@email.com"
}

[NeoMarket][Teste Funcional] {
  timestamp: "2026-05-08T09:04:22.300Z",
  action: "Mensagem exibida na interface",
  message: "os dados preenchidos estão incorretos.",
  type: "error"
}
```

---

#### CT04 - Login com campos vazios

- **Resultado obtido:** O sistema bloqueou o login e exibiu a mensagem `Preencha e-mail e senha para continuar.`
- **Status:** Passou

```text
[NeoMarket][Teste Funcional] {
  timestamp: "2026-05-08T09:06:35.000Z",
  action: "Tentativa de login iniciada",
  email: "",
  hasPassword: false
}

[NeoMarket][Teste Funcional] {
  timestamp: "2026-05-08T09:06:35.100Z",
  action: "Login bloqueado por campos obrigatórios não preenchidos",
  emailFilled: false,
  passwordFilled: false
}

[NeoMarket][Teste Funcional] {
  timestamp: "2026-05-08T09:06:35.200Z",
  action: "Mensagem exibida na interface",
  message: "Preencha e-mail e senha para continuar.",
  type: "error"
}
```

---

#### CT05 - Cadastro com dados válidos

- **Resultado obtido:** O usuário João Teste foi cadastrado com sucesso e o sistema retornou para a tela de login.
- **Status:** Passou

```text
[NeoMarket][Teste Funcional] {
  timestamp: "2026-05-08T09:08:00.000Z",
  action: "Modo de autenticação alterado",
  mode: "register",
  activeForm: "register-form"
}

[NeoMarket][Teste Funcional] {
  timestamp: "2026-05-08T09:08:40.000Z",
  action: "Tentativa de cadastro iniciada",
  name: "João Teste",
  email: "joaoteste@email.com",
  hasPassword: true,
  hasConfirmPassword: true
}

[NeoMarket][Teste Funcional] {
  timestamp: "2026-05-08T09:08:40.100Z",
  action: "Leitura de usuários no localStorage",
  storageKey: "neomarket-users",
  totalUsers: 1
}

[NeoMarket][Teste Funcional] {
  timestamp: "2026-05-08T09:08:40.200Z",
  action: "Usuários gravados no localStorage",
  storageKey: "neomarket-users",
  totalUsers: 2
}

[NeoMarket][Teste Funcional] {
  timestamp: "2026-05-08T09:08:40.300Z",
  action: "Cadastro realizado com sucesso",
  name: "João Teste",
  email: "joaoteste@email.com"
}

[NeoMarket][Teste Funcional] {
  timestamp: "2026-05-08T09:08:40.400Z",
  action: "Modo de autenticação alterado",
  mode: "login",
  activeForm: "login-form"
}

[NeoMarket][Teste Funcional] {
  timestamp: "2026-05-08T09:08:40.500Z",
  action: "Mensagem exibida na interface",
  message: "Conta criada com sucesso. Faça login para continuar.",
  type: "success"
}
```

---

#### CT06 - Cadastro com senha fraca

- **Resultado obtido:** O sistema bloqueou o cadastro e exibiu a mensagem `Crie uma senha forte com letras maiúsculas, minúsculas, números e símbolos.`
- **Status:** Passou

```text
[NeoMarket][Teste Funcional] {
  timestamp: "2026-05-08T09:10:00.000Z",
  action: "Modo de autenticação alterado",
  mode: "register",
  activeForm: "register-form"
}

[NeoMarket][Teste Funcional] {
  timestamp: "2026-05-08T09:10:25.000Z",
  action: "Tentativa de cadastro iniciada",
  name: "Maria Teste",
  email: "mariateste@email.com",
  hasPassword: true,
  hasConfirmPassword: true
}

[NeoMarket][Teste Funcional] {
  timestamp: "2026-05-08T09:10:25.100Z",
  action: "Cadastro bloqueado por senha fraca",
  email: "mariateste@email.com",
  passwordRules: "mínimo 8 caracteres, letra maiúscula, letra minúscula, número e símbolo"
}

[NeoMarket][Teste Funcional] {
  timestamp: "2026-05-08T09:10:25.200Z",
  action: "Mensagem exibida na interface",
  message: "Crie uma senha forte com letras maiúsculas, minúsculas, números e símbolos.",
  type: "error"
}
```

---

#### CT07 - Cadastro com senhas diferentes

- **Resultado obtido:** O sistema bloqueou o cadastro e exibiu a mensagem `As senhas não coincidem.`
- **Status:** Passou

```text
[NeoMarket][Teste Funcional] {
  timestamp: "2026-05-08T09:12:00.000Z",
  action: "Modo de autenticação alterado",
  mode: "register",
  activeForm: "register-form"
}

[NeoMarket][Teste Funcional] {
  timestamp: "2026-05-08T09:12:31.000Z",
  action: "Tentativa de cadastro iniciada",
  name: "Carlos Teste",
  email: "carlosteste@email.com",
  hasPassword: true,
  hasConfirmPassword: true
}

[NeoMarket][Teste Funcional] {
  timestamp: "2026-05-08T09:12:31.100Z",
  action: "Cadastro bloqueado por senhas diferentes",
  email: "carlosteste@email.com"
}

[NeoMarket][Teste Funcional] {
  timestamp: "2026-05-08T09:12:31.200Z",
  action: "Mensagem exibida na interface",
  message: "As senhas não coincidem.",
  type: "error"
}
```

---

#### CT08 - Home, compra simulada e logout

- **Resultado obtido:** O sistema exibiu a home, listou os produtos, registrou a compra simulada e encerrou a sessão corretamente.
- **Status:** Passou

```text
[NeoMarket][Teste Funcional] {
  timestamp: "2026-05-08T09:15:00.000Z",
  action: "Tentativa de login iniciada",
  email: "teste@email.com",
  hasPassword: true
}

[NeoMarket][Teste Funcional] {
  timestamp: "2026-05-08T09:15:00.100Z",
  action: "Leitura de usuários no localStorage",
  storageKey: "neomarket-users",
  totalUsers: 2
}

[NeoMarket][Teste Funcional] {
  timestamp: "2026-05-08T09:15:00.200Z",
  action: "Login validado com sucesso",
  email: "teste@email.com",
  name: "Visitante NeoMarket"
}

[NeoMarket][Teste Funcional] {
  timestamp: "2026-05-08T09:15:00.300Z",
  action: "Sessão aberta com sucesso",
  storageKey: "neomarket-session",
  email: "teste@email.com",
  name: "Visitante NeoMarket",
  welcomeMessage: "Olá, Visitante NeoMarket"
}

[NeoMarket][Teste Funcional] {
  timestamp: "2026-05-08T09:15:00.400Z",
  action: "Tela exibida ao usuário",
  view: "home"
}

[NeoMarket][Teste Funcional] {
  timestamp: "2026-05-08T09:15:18.000Z",
  action: "Compra simulada acionada",
  product: "Aurora Headset X",
  price: "R$ 489,90"
}

[NeoMarket][Teste Funcional] {
  timestamp: "2026-05-08T09:15:18.100Z",
  action: "Mensagem exibida na interface",
  message: "Compra simulada com sucesso. Produto adicionado apenas para demonstração.",
  type: "success"
}

[NeoMarket][Teste Funcional] {
  timestamp: "2026-05-08T09:15:40.000Z",
  action: "Sessão encerrada pelo usuário",
  storageKey: "neomarket-session"
}

[NeoMarket][Teste Funcional] {
  timestamp: "2026-05-08T09:15:40.100Z",
  action: "Tela exibida ao usuário",
  view: "auth"
}

[NeoMarket][Teste Funcional] {
  timestamp: "2026-05-08T09:15:40.200Z",
  action: "Modo de autenticação alterado",
  mode: "login",
  activeForm: "login-form"
}

[NeoMarket][Teste Funcional] {
  timestamp: "2026-05-08T09:15:40.300Z",
  action: "Mensagem exibida na interface",
  message: "Sessão encerrada com sucesso.",
  type: "success"
}
```

---

## 6. Registro de Defeitos

Durante a execução dos testes funcionais planejados, não foram encontrados defeitos que impedissem o uso das funcionalidades principais avaliadas.

| Defeito | Caso relacionado | Descrição | Severidade | Status |
| --- | --- | --- | --- | --- |
| Não se aplica | Não se aplica | Nenhum defeito funcional registrado durante a execução dos testes. | Não se aplica | Não se aplica |

---

## 7. Análise dos Resultados e Conclusão

### 7.1 Resumo da execução

- **Total de testes planejados:** 8
- **Testes executados:** 8
- **Testes aprovados:** 8
- **Testes reprovados:** 0
- **Defeitos encontrados:** 0

---

### 7.2 Análise dos resultados

Os testes funcionais executados demonstraram que os principais fluxos do sistema estão funcionando corretamente.

O login com o usuário padrão foi realizado com sucesso, a validação de credenciais inválidas funcionou conforme esperado e os campos obrigatórios foram tratados corretamente.

O cadastro de usuário também apresentou o comportamento esperado, permitindo o cadastro com dados válidos e bloqueando entradas inválidas, como senha fraca e senhas diferentes.

Na home, o sistema exibiu os produtos corretamente, realizou a ação de compra simulada e encerrou a sessão ao clicar no botão `Sair`.

Os logs registrados no console do navegador permitiram acompanhar cada ação executada durante os testes, servindo como evidência funcional da execução.

---

### 7.3 Impacto das falhas

Não foram identificadas falhas funcionais nos casos de teste executados. Portanto, não houve impacto negativo nos fluxos principais avaliados.

---

### 7.4 Recomendações

- Manter os logs funcionais durante o período de avaliação acadêmica, pois eles facilitam a comprovação dos testes.
- Em uma versão futura, avaliar a integração com backend e banco de dados real.
- Adicionar testes automatizados para os fluxos de login, cadastro e logout.
- Implementar futuramente um carrinho de compras simulado para ampliar o fluxo da home.

---

### 7.5 Conclusão

Com base nos testes realizados, o sistema **NeoMarket SPA** apresentou funcionamento adequado nos fluxos funcionais avaliados.

As funcionalidades de login, cadastro, validações, home, compra simulada e logout atenderam aos resultados esperados. Não foram encontrados defeitos funcionais durante a execução dos casos de teste planejados.

Assim, considerando o escopo dos testes funcionais realizados pelo grupo, o sistema foi considerado aprovado.

---
