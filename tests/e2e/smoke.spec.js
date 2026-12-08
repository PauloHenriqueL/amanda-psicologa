const { test, expect } = require('@playwright/test');

test('site carrega sem erro no console', async ({ page }) => {
  const erros = [];
  page.on('console', (msg) => msg.type() === 'error' && erros.push(msg.text()));
  page.on('pageerror', (erro) => erros.push(erro.message));

  await page.goto('/');

  await expect(page.locator('h1')).toBeVisible();
  expect(erros).toEqual([]);
});
