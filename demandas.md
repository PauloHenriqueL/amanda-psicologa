# Demandas — amanda-psicologa

## Objetivo atual
Site posicionado em avaliação neuropsicológica, com o WhatsApp a um toque e legível para o Google.

## Em andamento
### D-000 Adoção do kit
- Branch: d000-adocao-kit · PR: #1 (aberto)
- Feito: Playwright Test, CI, `scripts/checar-rapido`, `CLAUDE.md`, `REVIEW.md`, `_config.yml`.
- **Próximo passo:** aprovação do PR pelo Paulo (merge em `main` publica o site).
- Bloqueio: —

## Fila (em ordem)
- D-001 Reposicionamento em avaliação neuropsicológica
- D-002 Domínio próprio (trocar canonical, Open Graph e sitemap)
- D-003 Medição de cliques no WhatsApp e página de privacidade
- D-004 Páginas por tema (TDAH adulto, TEA, avaliação infantil)

## Bloqueado (precisa do Paulo)
—

## Bugs
—

## Feito
—

## Decisões
- 2026-12-08 Branch de trabalho: `main`, que é a que o GitHub Pages publica (`master` é a branch padrão do repo, mas está parada no commit inicial).
- 2026-12-08 Testes: Playwright Test servindo a pasta com `python3 -m http.server` (alternativa descartada: pacote de servidor estático, dependência a mais).
