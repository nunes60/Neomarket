const authPanel = document.getElementById('auth-panel');
const homePanel = document.getElementById('home-panel');
const authTitle = document.getElementById('auth-title');
const authHelper = document.getElementById('auth-helper');
const messageBox = document.getElementById('form-message');
const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');
const showRegisterButton = document.getElementById('show-register');
const showLoginButton = document.getElementById('show-login');
const logoutButton = document.getElementById('logout-btn');
const welcomeTitle = document.getElementById('welcome-title');
const productsGrid = document.getElementById('products-grid');
const passwordToggleButtons = document.querySelectorAll('[data-password-toggle]');

const storageKeys = {
  users: 'neomarket-users',
  session: 'neomarket-session',
};

const fallbackUser = {
  name: 'Visitante NeoMarket',
  email: 'teste@email.com',
  password: '123456',
};

const testEmails = [
  'joaoteste@email.com',
  'muriloteste@email.com',
];

const products = [
  {
    name: 'Aurora Headset X',
    price: 'R$ 489,90',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Pulse Keyboard Pro',
    price: 'R$ 699,00',
    image: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Nebula Mouse 8K',
    price: 'R$ 279,00',
    image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Orbit Speaker Max',
    price: 'R$ 349,90',
    image: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Quantum Smartwatch',
    price: 'R$ 799,90',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Lumen Dock Station',
    price: 'R$ 219,90',
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=80',
  },
];

function logFunctionalTest(action, details = {}) {
  const timestamp = new Date().toISOString();
  console.log('[NeoMarket][Teste Funcional]', {
    timestamp,
    action,
    ...details,
  });
}

function readUsers() {
  try {
    const raw = localStorage.getItem(storageKeys.users);
    const users = raw ? JSON.parse(raw) : [];
    logFunctionalTest('Leitura de usuários no localStorage', {
      storageKey: storageKeys.users,
      totalUsers: users.length,
    });
    return users;
  } catch {
    logFunctionalTest('Erro ao ler usuários no localStorage', {
      storageKey: storageKeys.users,
      result: 'Lista vazia retornada',
    });
    return [];
  }
}

function writeUsers(users) {
  localStorage.setItem(storageKeys.users, JSON.stringify(users));
  logFunctionalTest('Usuários gravados no localStorage', {
    storageKey: storageKeys.users,
    totalUsers: users.length,
  });
}

function ensureSeedUser() {
  const users = readUsers();
  const alreadySeeded = users.some((user) => user.email.toLowerCase() === fallbackUser.email);

  if (!alreadySeeded) {
    users.push(fallbackUser);
    writeUsers(users);
    logFunctionalTest('Usuário padrão criado para testes', {
      email: fallbackUser.email,
      name: fallbackUser.name,
    });
  } else {
    logFunctionalTest('Usuário padrão já disponível para testes', {
      email: fallbackUser.email,
      name: fallbackUser.name,
    });
  }
}

function setMessage(text, type = '') {
  messageBox.textContent = text;
  messageBox.className = `message${type ? ` is-${type}` : ''}`;

  if (text) {
    logFunctionalTest('Mensagem exibida na interface', {
      message: text,
      type: type || 'default',
    });
  }
}

function setAuthMode(mode) {
  const isLogin = mode === 'login';
  loginForm.classList.toggle('is-active', isLogin);
  registerForm.classList.toggle('is-active', !isLogin);
  authTitle.textContent = isLogin ? 'Entrar na conta' : 'Criar nova conta';
  authHelper.textContent = isLogin
    ? 'Use as credenciais simuladas ou cadastre uma nova conta para testar o fluxo.'
    : `Preencha os campos abaixo para criar seu acesso na aplicação. E-mails de teste: ${testEmails.join(' e ')}.`;
  setMessage('');
  logFunctionalTest('Modo de autenticação alterado', {
    mode,
    activeForm: isLogin ? 'login-form' : 'register-form',
  });
}

function showView(view) {
  const isHome = view === 'home';
  authPanel.hidden = isHome;
  homePanel.hidden = !isHome;
  document.body.classList.toggle('home-view', isHome);
  logFunctionalTest('Tela exibida ao usuário', {
    view,
  });
}

function normalizeEmail(email) {
  return email.trim().toLowerCase();
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isStrongPassword(password) {
  return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/.test(password);
}

function openSession(user) {
  localStorage.setItem(storageKeys.session, JSON.stringify({
    name: user.name,
    email: user.email,
  }));
  welcomeTitle.textContent = `Olá, ${user.name}`;
  logFunctionalTest('Sessão aberta com sucesso', {
    storageKey: storageKeys.session,
    email: user.email,
    name: user.name,
    welcomeMessage: welcomeTitle.textContent,
  });
  showView('home');
}

function closeSession() {
  localStorage.removeItem(storageKeys.session);
  logFunctionalTest('Sessão encerrada pelo usuário', {
    storageKey: storageKeys.session,
  });
  showView('auth');
  setAuthMode('login');
  setMessage('Sessão encerrada com sucesso.', 'success');
  loginForm.reset();
}

function renderProducts() {
  productsGrid.innerHTML = products
    .map(
      (product) => `
        <article class="product-card">
          <div class="product-media">
            <img src="${product.image}" alt="${product.name}" />
          </div>
          <div class="product-body">
            <div class="product-info">
              <h3>${product.name}</h3>
              <p class="product-price">${product.price}</p>
            </div>
            <button type="button" class="btn product-action">Comprar</button>
          </div>
        </article>
      `,
    )
    .join('');

  logFunctionalTest('Produtos renderizados na home', {
    totalProducts: products.length,
    products: products.map((product) => `${product.name} - ${product.price}`),
  });

  productsGrid.querySelectorAll('.product-action').forEach((button, index) => {
    button.addEventListener('click', () => {
      const product = products[index];
      logFunctionalTest('Compra simulada acionada', {
        product: product.name,
        price: product.price,
      });
      setMessage('Compra simulada com sucesso. Produto adicionado apenas para demonstração.', 'success');
    });
  });
}

function updatePasswordToggle(button) {
  const targetId = button.dataset.passwordToggle;
  const input = document.getElementById(targetId);

  if (!input) {
    logFunctionalTest('Campo de senha não encontrado para alternância de visibilidade', {
      targetId,
    });
    return;
  }

  const isVisible = input.type === 'text';
  input.type = isVisible ? 'password' : 'text';
  button.textContent = isVisible ? '👁' : '🙈';
  button.setAttribute('aria-label', isVisible ? 'Mostrar senha' : 'Ocultar senha');
  button.setAttribute('aria-pressed', String(!isVisible));
  button.classList.toggle('is-visible', !isVisible);
  logFunctionalTest('Visibilidade de senha alterada', {
    targetId,
    visible: !isVisible,
  });
}

passwordToggleButtons.forEach((button) => {
  button.addEventListener('click', () => updatePasswordToggle(button));
});

loginForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const email = normalizeEmail(document.getElementById('login-email').value);
  const password = document.getElementById('login-password').value;

  logFunctionalTest('Tentativa de login iniciada', {
    email,
    hasPassword: Boolean(password),
  });

  if (!email || !password) {
    logFunctionalTest('Login bloqueado por campos obrigatórios não preenchidos', {
      emailFilled: Boolean(email),
      passwordFilled: Boolean(password),
    });
    setMessage('Preencha e-mail e senha para continuar.', 'error');
    return;
  }

  if (!isValidEmail(email)) {
    logFunctionalTest('Login bloqueado por e-mail inválido', {
      email,
    });
    setMessage('os dados preenchidos estão incorretos.', 'error');
    return;
  }

  const users = readUsers();
  const matchedUser = users.find((user) => normalizeEmail(user.email) === email && user.password === password);

  if (!matchedUser) {
    logFunctionalTest('Login bloqueado por credenciais inválidas', {
      email,
    });
    setMessage('os dados preenchidos estão incorretos.', 'error');
    return;
  }

  logFunctionalTest('Login validado com sucesso', {
    email: matchedUser.email,
    name: matchedUser.name,
  });
  setMessage('Login realizado com sucesso.', 'success');
  openSession(matchedUser);
});

registerForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const name = document.getElementById('register-name').value.trim();
  const email = normalizeEmail(document.getElementById('register-email').value);
  const password = document.getElementById('register-password').value;
  const confirmPassword = document.getElementById('register-confirm-password').value;

  logFunctionalTest('Tentativa de cadastro iniciada', {
    name,
    email,
    hasPassword: Boolean(password),
    hasConfirmPassword: Boolean(confirmPassword),
  });

  if (!name || !email || !password || !confirmPassword) {
    logFunctionalTest('Cadastro bloqueado por campos obrigatórios não preenchidos', {
      nameFilled: Boolean(name),
      emailFilled: Boolean(email),
      passwordFilled: Boolean(password),
      confirmPasswordFilled: Boolean(confirmPassword),
    });
    setMessage('Preencha todos os campos do cadastro.', 'error');
    return;
  }

  if (!isValidEmail(email)) {
    logFunctionalTest('Cadastro bloqueado por e-mail inválido', {
      email,
    });
    setMessage('Informe um e-mail válido para cadastrar.', 'error');
    return;
  }

  if (!isStrongPassword(password)) {
    logFunctionalTest('Cadastro bloqueado por senha fraca', {
      email,
      passwordRules: 'mínimo 8 caracteres, letra maiúscula, letra minúscula, número e símbolo',
    });
    setMessage('Crie uma senha forte com letras maiúsculas, minúsculas, números e símbolos.', 'error');
    return;
  }

  if (password !== confirmPassword) {
    logFunctionalTest('Cadastro bloqueado por senhas diferentes', {
      email,
    });
    setMessage('As senhas não coincidem.', 'error');
    return;
  }

  const users = readUsers();

  if (users.some((user) => normalizeEmail(user.email) === email)) {
    logFunctionalTest('Cadastro bloqueado por e-mail já cadastrado', {
      email,
    });
    setMessage('Esse e-mail já está cadastrado.', 'error');
    return;
  }

  const newUser = { name, email, password };
  users.push(newUser);
  writeUsers(users);

  logFunctionalTest('Cadastro realizado com sucesso', {
    name,
    email,
  });

  registerForm.reset();
  setAuthMode('login');
  setMessage('Conta criada com sucesso. Faça login para continuar.', 'success');
});

showRegisterButton.addEventListener('click', () => setAuthMode('register'));
showLoginButton.addEventListener('click', () => setAuthMode('login'));
logoutButton.addEventListener('click', closeSession);

document.addEventListener('DOMContentLoaded', () => {
  logFunctionalTest('Aplicação carregada no navegador', {
    pageTitle: document.title,
  });

  ensureSeedUser();
  renderProducts();
  setAuthMode('login');
  showView('auth');

  const sessionRaw = localStorage.getItem(storageKeys.session);
  if (sessionRaw) {
    try {
      const session = JSON.parse(sessionRaw);
      if (session?.name && session?.email) {
        welcomeTitle.textContent = `Olá, ${session.name}`;
        logFunctionalTest('Sessão existente restaurada', {
          storageKey: storageKeys.session,
          email: session.email,
          name: session.name,
          welcomeMessage: welcomeTitle.textContent,
        });
        showView('home');
      }
    } catch {
      localStorage.removeItem(storageKeys.session);
      logFunctionalTest('Sessão inválida removida do localStorage', {
        storageKey: storageKeys.session,
      });
    }
  } else {
    logFunctionalTest('Nenhuma sessão ativa encontrada', {
      storageKey: storageKeys.session,
    });
  }
});
