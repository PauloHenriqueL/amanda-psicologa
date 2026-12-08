const { test, expect } = require('@playwright/test');

const WHATSAPP = 'https://wa.me/5531974002976?text=';
const IDENTIFICACAO = 'Amanda Soares Alves · Psicóloga · CRP 04/84772';
const URL_SITE = 'https://paulohenriquel.github.io/amanda-psicologa/';

test('D001_CA1 WhatsApp aparece na primeira tela e abre com mensagem sobre a avaliação', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('link', { name: 'Conversar pelo WhatsApp' }).first()).toBeInViewport();

  const links = await page.locator('a[href*="wa.me"]').evaluateAll((as) => as.map((a) => a.href));
  expect(links.length).toBeGreaterThanOrEqual(4);
  for (const link of links) {
    expect(link.startsWith(WHATSAPP)).toBe(true);
    expect(decodeURIComponent(link)).toContain('avaliação neuropsicológica');
  }
});

test('D001_CA2 nome completo e CRP no cabeçalho e no rodapé', async ({ page }) => {
  await page.goto('/');

  const cabecalho = page.locator('header');
  await expect(cabecalho).toContainText('Amanda Soares Alves');
  await expect(cabecalho).toContainText('Psicóloga · CRP 04/84772');
  await expect(page.locator('footer')).toContainText(IDENTIFICACAO);
});

test('D001_CA3 só avaliação é oferecida e o texto respeita o Art. 20', async ({ page }) => {
  await page.goto('/');

  // textContent, não innerText: innerText ignora as respostas das perguntas fechadas.
  const texto = await page.evaluate(() =>
    [
      document.title,
      document.body.textContent,
      document.querySelector('script[type="application/ld+json"]').textContent,
      ...Array.from(document.querySelectorAll('meta[content]'), (meta) => meta.content),
    ].join('\n'),
  );
  expect(texto.match(/psicoterapia/gi)).toHaveLength(1);
  await expect(page.locator('#profissionais')).toContainText('Não realizo psicoterapia');
  expect(texto).not.toMatch(/supervisão|neuropsicóloga|especialista|R\$|diagnósticos precisos|transforma/i);
});

test('D001_CA4 título, descrição, dados estruturados, robots e sitemap', async ({ page, request }) => {
  await page.goto('/');

  await expect(page).toHaveTitle('Avaliação Neuropsicológica em BH | Amanda Soares Alves');
  const descricao = await page.locator('meta[name="description"]').getAttribute('content');
  expect(descricao).toContain('Belo Horizonte');
  expect(descricao.length).toBeLessThanOrEqual(160);
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('h1')).toHaveText('Avaliação neuropsicológica em Belo Horizonte');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', URL_SITE);
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', `${URL_SITE}img/og.jpg`);
  expect((await request.get('/img/og.jpg')).ok()).toBe(true);

  const dados = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent());
  expect(dados['@type']).toBe('MedicalBusiness');
  expect(dados.telephone).toBe('+55-31-97400-2976');
  expect(dados.founder.identifier).toBe('CRP 04/84772');

  expect(await (await request.get('/robots.txt')).text()).toContain(`Sitemap: ${URL_SITE}sitemap.xml`);
  expect(await (await request.get('/sitemap.xml')).text()).toContain(`<loc>${URL_SITE}</loc>`);
});

test('D001_CA5 cabeçalho enxuto não cobre o título da seção', async ({ page }) => {
  await page.goto('/');

  const cabecalho = await page.locator('header').boundingBox();
  expect(cabecalho.height).toBeLessThanOrEqual(72);

  await page.locator('.hero-cta').getByRole('link', { name: 'Como funciona' }).click();
  const titulo = page.getByRole('heading', { name: 'As etapas da avaliação' });
  await expect(titulo).toBeInViewport();
  await expect.poll(async () => (await titulo.boundingBox()).y).toBeGreaterThanOrEqual(cabecalho.height);
});

test('D001_CA6 telefone e e-mail são links e a foto é leve', async ({ page, request }) => {
  await page.goto('/');

  await expect(page.getByRole('link', { name: /Telefone/ })).toHaveAttribute('href', 'tel:+5531974002976');
  await expect(page.getByRole('link', { name: /E-mail/ })).toHaveAttribute('href', /^mailto:/);

  const foto = page.getByAltText('Amanda Soares Alves, psicóloga');
  await expect(foto).toHaveAttribute('width', '660');
  await expect(foto).toHaveAttribute('height', '991');
  const resposta = await request.get(await foto.getAttribute('src'));
  expect((await resposta.body()).length).toBeLessThan(80 * 1024);
});

test('D001_CA7 página carrega sem erro no console', async ({ page }) => {
  const erros = [];
  page.on('console', (msg) => msg.type() === 'error' && erros.push(msg.text()));
  page.on('pageerror', (erro) => erros.push(erro.message));

  await page.goto('/');

  await expect(page.locator('h1')).toBeVisible();
  expect(erros).toEqual([]);
});
