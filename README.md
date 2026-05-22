# NeoMarket SPA

Aplicação web em formato de Single Page Application (SPA) desenvolvida com HTML, CSS e JavaScript puro. O projeto simula um fluxo completo de autenticação com telas de login, cadastro e home, além de uma vitrine de produtos fictícios com visual dark mode e efeito glassmorphism.

## Visão geral

A proposta do projeto é demonstrar uma interface de front-end moderna, responsiva e interativa, sem uso de frameworks. Toda a navegação entre as telas acontece no próprio JavaScript, sem recarregar a página.

A aplicação conta com:

- Tela de login
- Tela de cadastro
- Tela de boas-vindas/home
- Validação de formulários no front-end
- Persistência local de usuários e sessão via `localStorage`
- Grid de produtos fictícios
- Botão de mostrar/ocultar senha
- Favicon personalizado em SVG

## Demonstração do fluxo

1. O usuário acessa a tela de login.
2. Pode alternar para a tela de cadastro.
3. No cadastro, precisa preencher um nome, e-mail e senha forte.
4. Após o cadastro, a interface retorna para o login.
5. Com login válido, a home é exibida com saudação e produtos.
6. O botão "Sair" encerra a sessão e volta para o login.

## Tecnologias utilizadas

- HTML
- CSS
- JavaScript Vanilla
- `localStorage`
- Layout responsivo com Flexbox e Grid
- Glassmorphism
- Unsplash para imagens dos produtos

## Estrutura do projeto

```text
NeoMarket/
├── index.html
├── styles.css
├── script.js
├── faviconeomarket.svg
└── README.md
```

## Funcionalidades

### Login

- Campo de e-mail
- Campo de senha com ícone de olho para exibir/ocultar o valor digitado
- Validação básica de preenchimento
- Mensagem de erro quando os dados estão incorretos

### Cadastro

- Campo de nome
- Campo de e-mail
- Campo de senha com exibição/ocultação
- Campo de confirmação de senha
- Validação de senha forte
- Bloqueio quando as senhas não coincidem
- Sugestão de e-mails de teste para cadastro

### Home

- Saudação personalizada
- Visual diferente da tela de login
- Grade responsiva com 6 produtos fictícios
- Cards com imagem, nome, preço e botão "Comprar"
- Ação simulada ao clicar em comprar

## Regras de senha

Para o cadastro, a senha deve:

- Ter pelo menos 8 caracteres
- Conter letras minúsculas
- Conter letras maiúsculas
- Conter números
- Conter símbolos

## Dados de teste

A aplicação já possui um usuário base para testes de login:

- E-mail: `teste@email.com`
- Senha: `123456`

Também foram sugeridos e-mails para cadastro de teste na tela de registro:

- `joaoteste@email.com`
- `muriloteste@email.com`

## Como executar

Como este é um projeto estático, você pode abrir o arquivo `index.html` diretamente no navegador.

### Opção 1: Abrir diretamente

1. Abra a pasta do projeto.
2. Clique duas vezes em `index.html`.
3. Use a aplicação normalmente.

### Opção 2: Servidor local simples

Se preferir usar um servidor local, você pode instalar e executar uma extensão como Live Server no VS Code ou servir a pasta com qualquer servidor HTTP simples.

## Testes automatizados com Playwright

O projeto agora possui uma configuracao pronta de testes end-to-end com Playwright.

### Instalar dependencias

```bash
npm install
npx playwright install
```

### Executar os testes

```bash
npm test
```

### Modos uteis

```bash
npm run test:e2e:headed
npm run test:e2e:ui
npm run test:e2e:debug
```

Os testes sobem automaticamente um servidor local em `http://127.0.0.1:4173` durante a execucao.

### Cenarios automatizados

- Login com usuario padrao
- Login com senha invalida
- Cadastro com dados validos seguido de login
- Bloqueio de cadastro com senha fraca
- Compra simulada e logout

## Observações importantes

- O cadastro e o login são simulados no front-end.
- Os usuários são armazenados em `localStorage` no navegador.
- Não existe backend nem banco de dados real neste projeto.
- O objetivo é demonstrar interface, responsividade e fluxo SPA.

## Melhorias possíveis

- Integrar com uma API real de autenticação
- Persistir usuários em banco de dados
- Adicionar loading states e animações mais avançadas
- Incluir filtro e busca de produtos
- Criar carrinho de compras simulado

## Licença

Projeto de estudo e demonstração de front-end.
