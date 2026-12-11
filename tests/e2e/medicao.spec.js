const { test, expect } = require('@playwright/test');

const PAGINAS = ['/', '/avaliacao-tdah/', '/avaliacao-tea/'];

async function interceptarGoogle(page) {
  const pedidos = [];
  await page.route('https://www.googletagmanager.com/**', (rota) => {
    pedidos.push(rota.request().url());
    return rota.fulfill({ contentType: 'application/javascript', body: '' });
  });
  return pedidos;
}

const eventos = (page) =>
  page.evaluate(() => window.dataLayer.map((args) => Array.from(args)).filter((a) => a[0] === 'event'));

test('D003_CA1 sem escolha, aparece o aviso e o Google Analytics não carrega', async ({ page }) => {
  const pedidos = await interceptarGoogle(page);
  await page.goto('/');

  const aviso = page.getByRole('region', { name: 'Aviso de cookies' });
  await expect(aviso).toBeVisible();
  await expect(aviso.getByRole('link', { name: 'Política de privacidade' })).toHaveAttribute('href', '/privacidade/');
  await page.getByRole('main').getByRole('link', { name: 'Conversar pelo WhatsApp' }).click();
  expect(pedidos).toEqual([]);
  expect(await eventos(page)).toEqual([]);
});

test('D003_CA2 aceitando, carrega o G-G0PDJN79SP e o clique no WhatsApp vira evento sem dado pessoal', async ({ page }) => {
  const pedidos = await interceptarGoogle(page);
  await page.goto('/avaliacao-tea/');

  await page.getByRole('button', { name: 'Aceitar' }).click();
  await expect(page.getByRole('region', { name: 'Aviso de cookies' })).toBeHidden();
  await expect.poll(() => pedidos).toEqual(['https://www.googletagmanager.com/gtag/js?id=G-G0PDJN79SP']);

  await page.getByRole('main').getByRole('link', { name: 'Conversar pelo WhatsApp' }).click();
  expect(await eventos(page)).toEqual([
    ['event', 'clique_whatsapp', { botao: 'Conversar pelo WhatsApp', pagina: '/avaliacao-tea/' }],
  ]);

  await page.reload();
  await expect(page.getByRole('region', { name: 'Aviso de cookies' })).toBeHidden();
  await expect.poll(() => pedidos.length).toBe(2);
});

test('D003_CA3 recusando, nada é carregado e a escolha vale nas outras páginas', async ({ page }) => {
  const pedidos = await interceptarGoogle(page);
  await page.goto('/');

  await page.getByRole('button', { name: 'Recusar' }).click();
  await page.goto('/avaliacao-tdah/');
  await expect(page.getByRole('region', { name: 'Aviso de cookies' })).toBeHidden();
  await page.getByRole('main').getByRole('link', { name: 'Conversar pelo WhatsApp' }).click();
  expect(pedidos).toEqual([]);
  expect(await eventos(page)).toEqual([]);
});

test('D003_CA4 política de privacidade no rodapé de todas as páginas, com o link do Google e a troca de escolha', async ({ page }) => {
  const erros = [];
  page.on('pageerror', (erro) => erros.push(erro.message));
  await interceptarGoogle(page);

  for (const caminho of PAGINAS) {
    await page.goto(caminho);
    await expect(page.getByRole('contentinfo').getByRole('link', { name: 'Política de privacidade' })).toHaveAttribute('href', '/privacidade/');
  }

  await page.goto('/privacidade/');
  await page.getByRole('button', { name: 'Recusar' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Política de privacidade');
  await expect(page.getByRole('contentinfo')).toContainText('Amanda Soares Alves · Psicóloga · CRP 04/84772');
  await expect(page.getByRole('link', { name: 'Como o Google usa informações de sites ou apps que usam nossos serviços' }))
    .toHaveAttribute('href', /policies\.google\.com\/technologies\/partner-sites/);

  await page.getByRole('button', { name: 'Mudar minha escolha sobre cookies' }).click();
  await expect(page.getByRole('region', { name: 'Aviso de cookies' })).toBeVisible();

  const texto = await page.evaluate(() => document.body.textContent);
  expect(texto).not.toMatch(/neuropsicóloga|especialista|R\$/i);
  expect(erros).toEqual([]);
});
