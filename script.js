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

function readUsers() {
  try {
    const raw = localStorage.getItem(storageKeys.users);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function writeUsers(users) {
  localStorage.setItem(storageKeys.users, JSON.stringify(users));
}

function ensureSeedUser() {
  const users = readUsers();
  const alreadySeeded = users.some((user) => user.email.toLowerCase() === fallbackUser.email);

  if (!alreadySeeded) {
    users.push(fallbackUser);
    writeUsers(users);
  }
}

function setMessage(text, type = '') {
  messageBox.textContent = text;
  messageBox.className = `message${type ? ` is-${type}` : ''}`;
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
}

function showView(view) {
  const isHome = view === 'home';
  authPanel.hidden = isHome;
  homePanel.hidden = !isHome;
  document.body.classList.toggle('home-view', isHome);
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
  showView('home');
}

function closeSession() {
  localStorage.removeItem(storageKeys.session);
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

  productsGrid.querySelectorAll('.product-action').forEach((button) => {
    button.addEventListener('click', () => {
      setMessage('Compra simulada com sucesso. Produto adicionado apenas para demonstração.', 'success');
    });
  });
}

function updatePasswordToggle(button) {
  const targetId = button.dataset.passwordToggle;
  const input = document.getElementById(targetId);

  if (!input) {
    return;
  }

  const isVisible = input.type === 'text';
  input.type = isVisible ? 'password' : 'text';
  button.textContent = isVisible ? '👁' : '🙈';
  button.setAttribute('aria-label', isVisible ? 'Mostrar senha' : 'Ocultar senha');
  button.setAttribute('aria-pressed', String(!isVisible));
  button.classList.toggle('is-visible', !isVisible);
}

passwordToggleButtons.forEach((button) => {
  button.addEventListener('click', () => updatePasswordToggle(button));
});

loginForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const email = normalizeEmail(document.getElementById('login-email').value);
  const password = document.getElementById('login-password').value;

  if (!email || !password) {
    setMessage('Preencha e-mail e senha para continuar.', 'error');
    return;
  }

  if (!isValidEmail(email)) {
    setMessage('os dados preenchidos estão incorretos.', 'error');
    return;
  }

  const users = readUsers();
  const matchedUser = users.find((user) => normalizeEmail(user.email) === email && user.password === password);

  if (!matchedUser) {
    setMessage('os dados preenchidos estão incorretos.', 'error');
    return;
  }

  setMessage('Login realizado com sucesso.', 'success');
  openSession(matchedUser);
});

registerForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const name = document.getElementById('register-name').value.trim();
  const email = normalizeEmail(document.getElementById('register-email').value);
  const password = document.getElementById('register-password').value;
  const confirmPassword = document.getElementById('register-confirm-password').value;

  if (!name || !email || !password || !confirmPassword) {
    setMessage('Preencha todos os campos do cadastro.', 'error');
    return;
  }

  if (!isValidEmail(email)) {
    setMessage('Informe um e-mail válido para cadastrar.', 'error');
    return;
  }

  if (!isStrongPassword(password)) {
    setMessage('Crie uma senha forte com letras maiúsculas, minúsculas, números e símbolos.', 'error');
    return;
  }

  if (password !== confirmPassword) {
    setMessage('As senhas não coincidem.', 'error');
    return;
  }

  const users = readUsers();

  if (users.some((user) => normalizeEmail(user.email) === email)) {
    setMessage('Esse e-mail já está cadastrado.', 'error');
    return;
  }

  const newUser = { name, email, password };
  users.push(newUser);
  writeUsers(users);

  registerForm.reset();
  setAuthMode('login');
  setMessage('Conta criada com sucesso. Faça login para continuar.', 'success');
});

showRegisterButton.addEventListener('click', () => setAuthMode('register'));
showLoginButton.addEventListener('click', () => setAuthMode('login'));
logoutButton.addEventListener('click', closeSession);

document.addEventListener('DOMContentLoaded', () => {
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
        showView('home');
      }
    } catch {
      localStorage.removeItem(storageKeys.session);
    }
  }
});
