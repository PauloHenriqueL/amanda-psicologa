const { test, expect } = require('@playwright/test');

const NOME = 'Amanda Soares Alves';
const CRP = 'CRP 04/84772';
const REGISTRO = `Psicóloga · ${CRP}`;
const TELEFONE = '5531974002976';
const URL_SITE = 'https://amandasoaresalves.com.br/';

const whatsapp = (mensagem) => `https://wa.me/${TELEFONE}?text=${encodeURIComponent(mensagem)}`;
const WHATSAPP_PACIENTE = whatsapp('Olá, Amanda. Gostaria de informações sobre avaliação neuropsicológica.');
const WHATSAPP_PROFISSIONAL = whatsapp('Olá, Amanda. Gostaria de encaminhar um paciente para avaliação neuropsicológica.');

const soDigitos = (texto) => texto.replace(/\D/g, '');

test('D001_CA1 WhatsApp aparece na primeira tela e abre com mensagem sobre a avaliação', async ({ page }) => {
  await page.goto('/');

  const principal = page.getByRole('main');
  await expect(principal.getByRole('link', { name: 'Conversar pelo WhatsApp' })).toBeInViewport();
  await expect(principal.getByRole('link', { name: 'Falar sobre um encaminhamento' })).toHaveAttribute('href', WHATSAPP_PROFISSIONAL);

  const links = await page.locator('a[href*="wa.me"]').evaluateAll((as) => as.map((a) => a.getAttribute('href')));
  expect(links.filter((link) => link === WHATSAPP_PACIENTE)).toHaveLength(4);
  expect(links.filter((link) => link !== WHATSAPP_PACIENTE && !link.includes(encodeURIComponent('Quero marcar uma sessão')))).toEqual([WHATSAPP_PROFISSIONAL]);
});

test('D001_CA2 nome completo e CRP no cabeçalho e no rodapé', async ({ page }) => {
  await page.goto('/');

  const cabecalho = page.getByRole('banner');
  await expect(cabecalho).toContainText(NOME);
  await expect(cabecalho).toContainText(REGISTRO);
  await expect(page.getByRole('contentinfo')).toContainText(`${NOME} · ${REGISTRO}`);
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
  await expect(page.locator('#profissionais')).toContainText('segue em acompanhamento com quem o encaminhou');
  expect(texto).not.toMatch(/psicoterapia|supervisão|neuropsicóloga|especialista|R\$|diagnósticos precisos|transforma/i);
});

test('D001_CA4 título, descrição, dados estruturados, robots e sitemap', async ({ page, request }) => {
  await page.goto('/');

  await expect(page).toHaveTitle(`Avaliação Neuropsicológica em BH | ${NOME}`);
  const descricao = await page.locator('meta[name="description"]').getAttribute('content');
  expect(descricao).toContain('Belo Horizonte');
  expect(descricao.length).toBeLessThanOrEqual(160);
  await expect(page.locator('h1')).toHaveText('Avaliação neuropsicológica em Belo Horizonte');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', URL_SITE);
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', URL_SITE);
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', `${URL_SITE}img/og.jpg`);
  expect((await request.get('/img/og.jpg')).ok()).toBe(true);

  const dados = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent());
  expect(dados['@type']).toBe('MedicalBusiness');
  expect(dados.url).toBe(URL_SITE);
  expect(soDigitos(dados.telephone)).toBe(TELEFONE);
  expect(dados.founder.identifier).toBe(CRP);

  expect(await (await request.get('/robots.txt')).text()).toContain(`Sitemap: ${URL_SITE}sitemap.xml`);
  expect(await (await request.get('/sitemap.xml')).text()).toContain(`<loc>${URL_SITE}</loc>`);
});

test('D001_CA5 cabeçalho enxuto não cobre o título da seção', async ({ page }) => {
  await page.goto('/');

  const cabecalho = await page.getByRole('banner').boundingBox();
  expect(cabecalho.height).toBeLessThanOrEqual(72);

  await page.getByRole('main').getByRole('link', { name: 'Como funciona' }).click();
  const titulo = page.getByRole('heading', { name: 'As etapas da avaliação' });
  await expect(titulo).toBeInViewport();
  await expect.poll(async () => (await titulo.boundingBox()).y).toBeGreaterThanOrEqual(cabecalho.height);
});

test('D001_CA6 telefone e e-mail são links e a foto é leve', async ({ page, request }) => {
  await page.goto('/');

  const telefone = page.getByRole('link', { name: /Telefone/ });
  await expect(telefone).toHaveAttribute('href', `tel:+${TELEFONE}`);
  expect(`55${soDigitos(await telefone.innerText())}`).toBe(TELEFONE);
  await expect(page.getByRole('link', { name: /E-mail/ })).toHaveAttribute('href', /^mailto:/);

  const foto = page.getByAltText(`${NOME}, psicóloga`);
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

test('D007_CA1 calendário mostra só os dias de atendimento e monta o WhatsApp com dia e horário', async ({ page }) => {
  await page.goto('/');

  const botao = page.locator('#agendar-btn');
  await expect(botao).toHaveAttribute('aria-disabled', 'true');

  const dias = await page.locator('#cal-dias button.cal-dia:not([disabled])').evaluateAll((bs) => bs.map((b) => b.getAttribute('aria-label')));
  expect(dias.length).toBeGreaterThan(0);
  expect(dias.every((rotulo) => /^((segunda|terça|quarta|quinta|sexta)-feira|sábado)/.test(rotulo))).toBe(true);

  await page.locator('#cal-dias button.cal-dia:not([disabled])').first().click();
  await page.getByRole('button', { name: '09:00' }).click();

  const href = await botao.getAttribute('href');
  expect(href).toContain('wa.me/5531974002976');
  expect(decodeURIComponent(href)).toMatch(/Quero marcar uma sessão para ((segunda|terça|quarta|quinta|sexta)-feira|sábado), \d+\/\d+ às 09:00\./);
});

test('D008_CA1 horário ocupado na agenda aparece desativado', async ({ page }) => {
  const amanha = new Date();
  amanha.setDate(amanha.getDate() + 1);
  while (amanha.getDay() === 0) amanha.setDate(amanha.getDate() + 1);
  const dia = `${amanha.getFullYear()}-${String(amanha.getMonth() + 1).padStart(2, '0')}-${String(amanha.getDate()).padStart(2, '0')}`;
  await page.route('**/agenda-ocupada.json', (rota) => rota.fulfill({ json: [`${dia} 08:00`] }));

  await page.goto('/');
  await page.locator('#cal-dias button.cal-dia:not([disabled])').first().click();

  await expect(page.getByRole('button', { name: '08:00, ocupado' })).toBeDisabled();
  await expect(page.getByRole('button', { name: '09:00' })).toBeEnabled();
});

for (const [caminho, tema] of [['/avaliacao-tdah-adulto/', 'TDAH'], ['/avaliacao-tea/', 'TEA']]) {
  test(`D004_CA1 página de ${tema}: título, canônico, CRP, agendamento e Art. 20`, async ({ page, request }) => {
    const erros = [];
    page.on('pageerror', (erro) => erros.push(erro.message));
    await page.goto(caminho);

    await expect(page).toHaveTitle(new RegExp(`${tema}.*Amanda Soares Alves`));
    await expect(page.getByRole('heading', { level: 1 })).toContainText(tema);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://amandasoaresalves.com.br${caminho}`);
    await expect(page.locator('footer')).toContainText(`${NOME} · ${REGISTRO}`);
    await expect(page.getByRole('main').getByRole('link', { name: 'Agendar', exact: true })).toHaveAttribute('href', '/#agendar');
    await expect(page.getByRole('main').getByRole('link', { name: 'Conversar pelo WhatsApp' })).toHaveAttribute('href', new RegExp(`wa\\.me/${TELEFONE}`));

    const texto = await page.evaluate(() => [document.title, document.body.textContent].join('\n'));
    expect(texto).not.toMatch(/psicoterapia|supervisão|neuropsicóloga|especialista|R\$|diagnósticos precisos|transforma|\bcura\b/i);

    const sitemap = await (await request.get('/sitemap.xml')).text();
    expect(sitemap).toContain(`https://amandasoaresalves.com.br${caminho}`);

    await page.goto('/');
    await expect(page.locator(`#para-quem a[href="${caminho}"]`)).toBeVisible();
    expect(erros).toEqual([]);
  });
}
