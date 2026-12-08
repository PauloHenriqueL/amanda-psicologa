# Demandas — amanda-psicologa

## Objetivo atual
Site posicionado em avaliação neuropsicológica, com o WhatsApp a um toque e legível para o Google.

## Em andamento
- D-007 Agendamento por calendário no site (segunda, quarta e sexta, 8h às 12h; o botão abre o WhatsApp com dia e horário). Código e testes prontos; PR aberto. **Próximo passo:** merge depois que a Amanda aprovar o texto e os horários (`../docs/aprovacao/08-aprovacao-agendamento.md`).

## Fila (em ordem)
- D-003 Medição de cliques no WhatsApp e página de privacidade
- D-004 Páginas por tema (TDAH adulto, TEA, avaliação infantil)

## Bloqueado (precisa do Paulo)
- D-002 Domínio próprio (trocar canonical, Open Graph e sitemap): `amandasoaresalves.com.br` registrado em 2026-12-08 no nome da Amanda. Falta apontar o DNS: o painel do registro.br não mostrou edição de zona (só redirecionamento e troca de servidores DNS).
- D-005 Completar o texto com as respostas da Amanda: públicos e idades atendidos, etapas e prazos, endereço de atendimento (o JSON-LD está sem `address` até a confirmação) e formação a citar.

## Bugs
—

## Feito
- D-000 Adoção do kit — PR #1 — 2026-12-08
- D-001 Reposicionamento em avaliação neuropsicológica — PR #2 — 2026-12-08
- D-006 Remove a frase "Não realizo psicoterapia" — PR #3 — 2026-12-08

## Decisões
- 2026-12-08 Agendamento: calendário fixo (segunda, quarta e sexta, 8h às 12h) que só monta a mensagem do WhatsApp; sem agenda real, sem coletar dado. Exige um script pequeno, e o CLAUDE.md passou a permitir só esse JS.
- 2026-12-08 O site divulga só avaliação, mas não nega psicoterapia: a Amanda continua atendendo em terapia fora do site.
- 2026-12-08 Branch de trabalho: `main`, que é a que o GitHub Pages publica (`master` é a branch padrão do repo, mas está parada no commit inicial).
- 2026-12-08 Testes: Playwright Test servindo a pasta com `python3 -m http.server` (alternativa descartada: pacote de servidor estático, dependência a mais).
