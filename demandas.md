# Demandas — amanda-psicologa

## Objetivo atual
Site posicionado em avaliação neuropsicológica, com o WhatsApp a um toque e legível para o Google.

## Em andamento
### D-001 Reposicionamento em avaliação neuropsicológica
- Branch: d001-reposicionamento-avaliacao (sobre d000-adocao-kit) · PR: #2 (aberto)
- Critérios de aceite (um teste E2E cada, em `tests/e2e/site.spec.js`, desktop e mobile):
  - CA1: dado um visitante, quando a página abre, então há um link de WhatsApp visível sem rolar, e todo link de WhatsApp leva ao número da Amanda com mensagem sobre avaliação neuropsicológica.
  - CA2: o cabeçalho e o rodapé mostram nome completo, "Psicóloga" e CRP 04/84772.
  - CA3: a página oferece só avaliação; psicoterapia aparece uma vez, na frase "Não realizo psicoterapia"; não há preço, promessa de resultado nem título de especialista.
  - CA4: título, descrição, h1 único, canonical, Open Graph e JSON-LD `MedicalBusiness` válidos; `robots.txt` e `sitemap.xml` respondem.
  - CA5: o cabeçalho fixo tem no máximo 72px e não cobre o título da seção ao navegar por âncora.
  - CA6: telefone e e-mail são links; a foto tem dimensões declaradas e menos de 80 KB.
  - CA7: a página carrega sem erro no console.
- Feito: conteúdo, CSS mobile-first, SEO, foto WebP, remoção do JS e das sobras do template; 14 testes passando.
- **Próximo passo:** aprovação do Paulo; merge do #1 e depois do #2 em `main` (publica o site).
- Bloqueio: —

## Fila (em ordem)
- D-002 Domínio próprio (trocar canonical, Open Graph e sitemap)
- D-003 Medição de cliques no WhatsApp e página de privacidade
- D-004 Páginas por tema (TDAH adulto, TEA, avaliação infantil)

## Bloqueado (precisa do Paulo)
- D-000 Adoção do kit — PR #1 aberto, aguardando aprovação (merge em `main` publica o site).
- D-001 depende de confirmar com a Amanda: públicos e idades atendidos, etapas e prazos, endereço de atendimento e formação a citar.

## Bugs
—

## Feito
—

## Decisões
- 2026-12-08 Branch de trabalho: `main`, que é a que o GitHub Pages publica (`master` é a branch padrão do repo, mas está parada no commit inicial).
- 2026-12-08 Testes: Playwright Test servindo a pasta com `python3 -m http.server` (alternativa descartada: pacote de servidor estático, dependência a mais).
