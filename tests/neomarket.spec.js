const { test, expect } = require('@playwright/test');

async function login(page, email, password) {
  await page.locator('#login-email').fill(email);
  await page.locator('#login-password').fill(password);
  await page.getByRole('button', { name: 'Entrar' }).click();
}

async function openRegister(page) {
  await page.getByRole('button', { name: 'Criar nova conta' }).click();
  await expect(page.locator('#register-form')).toHaveClass(/is-active/);
}

test.describe('NeoMarket SPA', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle('NeoMarket');
  });

  test('permite login com usuario padrao', async ({ page }) => {
    await login(page, 'teste@email.com', '123456');

    await expect(page.locator('#home-panel')).toBeVisible();
    await expect(page.locator('#welcome-title')).toHaveText('Olá, Visitante NeoMarket');
    await expect(page.locator('.product-card')).toHaveCount(6);
  });

  test('mostra erro no login com senha invalida', async ({ page }) => {
    await login(page, 'teste@email.com', '000000');

    await expect(page.locator('#auth-panel')).toBeVisible();
    await expect(page.locator('#form-message')).toHaveText('os dados preenchidos estão incorretos.');
  });

  test('cadastra novo usuario e faz login em seguida', async ({ page }) => {
    const email = `playwright.${Date.now()}@email.com`;

    await openRegister(page);
    await page.locator('#register-name').fill('Usuario Playwright');
    await page.locator('#register-email').fill(email);
    await page.locator('#register-password').fill('Senha@123');
    await page.locator('#register-confirm-password').fill('Senha@123');
    await page.getByRole('button', { name: 'Cadastrar' }).click();

    await expect(page.locator('#login-form')).toHaveClass(/is-active/);
    await expect(page.locator('#form-message')).toHaveText('Conta criada com sucesso. Faça login para continuar.');

    await login(page, email, 'Senha@123');

    await expect(page.locator('#home-panel')).toBeVisible();
    await expect(page.locator('#welcome-title')).toHaveText('Olá, Usuario Playwright');
  });

  test('bloqueia cadastro com senha fraca', async ({ page }) => {
    await openRegister(page);
    await page.locator('#register-name').fill('Maria Teste');
    await page.locator('#register-email').fill('mariateste@email.com');
    await page.locator('#register-password').fill('123456');
    await page.locator('#register-confirm-password').fill('123456');
    await page.getByRole('button', { name: 'Cadastrar' }).click();

    await expect(page.locator('#form-message')).toHaveText(
      'Crie uma senha forte com letras maiúsculas, minúsculas, números e símbolos.',
    );
  });

  test('permite comprar e encerrar sessao apos login', async ({ page }) => {
    await login(page, 'teste@email.com', '123456');

    await page.getByRole('button', { name: 'Comprar' }).first().click();
    await expect(page.locator('#form-message')).toHaveText(
      'Compra simulada com sucesso. Produto adicionado apenas para demonstração.',
    );

    await page.getByRole('button', { name: 'Sair' }).click();

    await expect(page.locator('#auth-panel')).toBeVisible();
    await expect(page.locator('#login-form')).toHaveClass(/is-active/);
    await expect(page.locator('#form-message')).toHaveText('Sessão encerrada com sucesso.');
  });
});