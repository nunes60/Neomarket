# Documentação de Teste Funcional Automatizado com Playwright - NeoMarket SPA

## 1. Introdução

O **Playwright** é uma ferramenta moderna de automação de testes end-to-end criada pela Microsoft. Ela permite controlar navegadores por código, simulando o comportamento real do usuário em interfaces web e validando fluxos completos da aplicação, como preenchimento de formulários, navegação entre telas, cliques em botões e verificação de mensagens exibidas na página.

Além de automatizar a execução dos cenários, o Playwright oferece recursos importantes para fins acadêmicos e profissionais, como relatórios de execução, rastreamento de falhas, capturas de tela em erro e maior repetibilidade dos testes. Neste projeto, sua adoção é adequada porque o **NeoMarket SPA** é uma aplicação front-end estática, executada localmente, com fluxos de interface bem definidos e facilmente verificáveis por automação.

---

## 2. Identificação

- **Disciplina:** Teste de Software
- **Turma:** Análise e Desenvolvimento de Sistemas - 4º Semestre - Turma B - Matutino
- **Grupo:** Grupo 5
- **Integrantes:** Murilo Souza, João Paulo Nunes e Victor de Castro
- **Tipo de Teste:** Teste Funcional Automatizado
- **Ferramenta Utilizada:** Playwright
- **Sistema Avaliado:** NeoMarket SPA
- **Data:** 2026-05-21
- **Responsável pela execução:** Murilo Souza

---

## 3. Objetivo do Teste

Validar, de forma automatizada, os principais fluxos funcionais do sistema **NeoMarket SPA**, garantindo que login, cadastro, validações e logout continuem funcionando corretamente a cada execução local da suíte.

Os testes foram implementados com **Playwright**, executados contra a aplicação servida localmente por um servidor HTTP simples, simulando o uso real da interface no navegador.

---

## 4. Escopo da Automação

O **NeoMarket SPA** é uma aplicação web desenvolvida com HTML, CSS e JavaScript puro. Como o sistema não depende de backend, a automação foi configurada para subir a aplicação localmente e interagir diretamente com os elementos da interface.

### Arquivos principais da automação

- `playwright.config.js` - configuração da execução automatizada;
- `tests/neomarket.spec.js` - suíte principal de testes end-to-end;
- `package.json` - scripts para execução local da suíte.

### Regras funcionais verificadas pela suíte atual

- Login com usuário padrão;
- Bloqueio de login com credenciais inválidas;
- Cadastro com dados válidos;
- Validação de senha fraca no cadastro;
- Exibição da home após autenticação;
- Exibição da listagem de produtos;
- Compra simulada;
- Encerramento de sessão.

### Dados de teste utilizados

| Tipo | Valor |
| --- | --- |
| Usuário padrão | `teste@email.com` |
| Senha do usuário padrão | `123456` |
| Senha forte para cadastro | `Senha@123` |
| E-mail dinâmico de cadastro | `playwright.<timestamp>@email.com` |

---

## 5. Planejamento dos Testes Automatizados

| ID | Cenário Automatizado | Entrada | Resultado Esperado |
| --- | --- | --- | --- |
| PT01 | Login com usuário padrão | E-mail: `teste@email.com` / Senha: `123456` | O sistema deve autenticar o usuário, exibir a home, a saudação `Olá, Visitante NeoMarket` e os 6 produtos. |
| PT02 | Login com senha inválida | E-mail: `teste@email.com` / Senha: `000000` | O sistema deve manter o usuário na tela de autenticação e exibir a mensagem `os dados preenchidos estão incorretos.` |
| PT03 | Cadastro válido seguido de login | Nome: `Usuario Playwright` / E-mail dinâmico / Senha: `Senha@123` | O sistema deve cadastrar o usuário, retornar ao login e permitir o acesso com o novo usuário. |
| PT04 | Cadastro com senha fraca | Nome: `Maria Teste` / E-mail: `mariateste@email.com` / Senha: `123456` | O sistema deve bloquear o cadastro e exibir a mensagem de senha forte obrigatória. |
| PT05 | Compra simulada e logout | Login válido, clique em `Comprar` e depois em `Sair` | O sistema deve registrar a compra simulada, retornar para a tela de login e informar que a sessão foi encerrada com sucesso. |

---

## 6. Ambiente de Execução

### 6.1 Ambiente utilizado

- **Sistema operacional:** Windows
- **Runtime JavaScript:** Node.js `v24.11.1`
- **Gerenciador de pacotes:** npm `11.6.2`
- **Framework de teste:** `@playwright/test` `^1.60.0`
- **Servidor local da aplicação:** `http-server` `^14.1.1`
- **Navegador automatizado:** Chromium (projeto `Desktop Chrome`)
- **Endereço local utilizado:** `http://127.0.0.1:4173`
- **Comando de execução validado:** `npm test`

### 6.2 Configuração de execução

Durante a execução dos testes:

- o Playwright sobe automaticamente um servidor local para a aplicação;
- a suíte acessa a página inicial pelo `baseURL` configurado;
- cada cenário interage com os formulários e botões da interface;
- as validações são feitas por meio de asserções sobre mensagens, visibilidade de painéis e quantidade de produtos renderizados;
- em falhas, a configuração prevê retenção de evidências técnicas como trace, screenshot e vídeo.

---

## 7. Resultado da Execução Automatizada

### 7.1 Resumo geral

- **Total de testes automatizados executados:** 5
- **Testes aprovados:** 5
- **Testes reprovados:** 0
- **Status geral:** Sucesso
- **Duração observada:** 13.9 segundos
- **Data da execução validada:** 2026-05-21

### 7.2 Tabela de execução

| ID do Teste | Resultado Obtido | Status | Evidência funcional coletada |
| --- | --- | --- | --- |
| PT01 | O login com o usuário padrão foi realizado com sucesso, com exibição da home, saudação correta e 6 produtos visíveis. | Aprovado | Asserções aplicadas: `#home-panel` visível; `#welcome-title` com texto `Olá, Visitante NeoMarket`; contagem de `.product-card` igual a `6`. |
| PT02 | O sistema bloqueou o login com senha inválida e exibiu a mensagem esperada de erro. | Aprovado | Asserções aplicadas: `#auth-panel` permaneceu visível; `#form-message` exibiu `os dados preenchidos estão incorretos.` |
| PT03 | O sistema cadastrou um novo usuário com e-mail dinâmico, retornou ao login e autenticou esse usuário com sucesso. | Aprovado | Asserções aplicadas: `#register-form` ativo durante o cadastro; retorno ao `#login-form`; mensagem `Conta criada com sucesso. Faça login para continuar.`; após login, `#welcome-title` exibiu `Olá, Usuario Playwright`. |
| PT04 | O sistema bloqueou o cadastro com senha fraca e exibiu a mensagem correspondente. | Aprovado | Asserção aplicada: `#form-message` exibiu `Crie uma senha forte com letras maiúsculas, minúsculas, números e símbolos.` |
| PT05 | O sistema executou a compra simulada e realizou logout com retorno para a tela de login. | Aprovado | Asserções aplicadas: mensagem de compra simulada exibida; clique em `Sair`; `#auth-panel` visível; `#login-form` ativo; mensagem `Sessão encerrada com sucesso.` |

### 7.3 Evidências complementares

Além do status final da suíte, a automação gera e mantém evidências complementares que fortalecem a comprovação da execução:

- saída consolidada no terminal com total de cenários executados, aprovados e tempo total de execução;
- relatório HTML gerado automaticamente pelo Playwright após a execução da suíte;
- asserções explícitas implementadas em `tests/neomarket.spec.js`, permitindo rastrear exatamente o que foi verificado em cada cenário;
- configuração de rastreabilidade em `playwright.config.js`, com `trace`, `screenshot` e `video` preservados em caso de falha.

### 7.4 Saída observada no terminal

```text
> neomarket@1.0.0 test
> playwright test

Running 5 tests using 5 workers
  5 passed (13.9s)

To open last HTML report run:

  npx playwright show-report
```

---

## 8. Cobertura Atual e Casos Ainda Não Automatizados

A suíte atual cobre os fluxos mais importantes do sistema, mas ainda não automatiza todos os cenários descritos em `Documentacao_Testes_Funcionais.md`.

### Casos ainda não cobertos nesta versão

- CT01 - acesso inicial com validação completa da carga da tela e preparação do usuário padrão;
- CT04 - tentativa de login com campos vazios;
- CT07 - cadastro com senhas diferentes;
- validação de formato inválido de e-mail no login e no cadastro;
- verificação específica de alternância de visibilidade dos campos de senha.

---

## 9. Conclusão

A automação funcional com Playwright foi configurada com sucesso no projeto **NeoMarket SPA** e a execução validada localmente apresentou **100% de aprovação** nos cenários atualmente cobertos.

Esta documentação complementa a documentação manual existente e estabelece uma base mais objetiva para repetição dos testes, análise de regressão e evolução da cobertura automatizada do sistema, com evidências mais concretas do que simplesmente o status final de aprovação.