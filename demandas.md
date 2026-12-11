# Demandas — amanda-psicologa

## Objetivo atual
Site posicionado em avaliação neuropsicológica e psicoterapia, com o WhatsApp a um toque e legível para o Google.

## Em andamento
- D-003 Medição de cliques no WhatsApp e página de privacidade
  - Branch: `d003-medicao-privacidade`
  - Feito: `medicao.js` (aviso de cookies, GA4 só após aceite, evento `clique_whatsapp` sem dado pessoal), página `/privacidade/`, link no rodapé das páginas, testes D003_CA1 a CA4 (desktop e celular).
  - Critérios de aceite: CA1 sem escolha, aviso visível e nada do Google carregado; CA2 aceite carrega `G-G0PDJN79SP` e o clique no WhatsApp gera `clique_whatsapp` com `botao` e `pagina`, nada mais; CA3 recusa vale em todas as páginas e nada carrega; CA4 política no rodapé de todas as páginas, com o link do Google e o botão para mudar a escolha.
  - Próximo passo: o Paulo e a Amanda aprovam o texto da política no PR; depois, merge e conferir no Analytics (Tempo real) que as visitas chegam.
  - Bloqueio: aprovação do texto da política de privacidade.

## Fila (em ordem)
- D-004b Página de avaliação infantil: espera a Amanda confirmar as idades atendidas (D-005).

## Bloqueado (precisa do Paulo)
- D-005 Completar o texto com as respostas da Amanda: públicos e idades atendidos, etapas e prazos, endereço de atendimento (o JSON-LD está sem `address` até a confirmação) e formação a citar.

## Bugs
- B-001 Celular (390px): no cabeçalho, "Psicóloga · CRP 04/84772" quebra em duas linhas e o CRP encosta na borda inferior do cabeçalho.

## Feito
- D-000 Adoção do kit — PR #1 — 2026-12-08
- D-001 Reposicionamento em avaliação neuropsicológica — PR #2 — 2026-12-08
- D-006 Remove a frase "Não realizo psicoterapia" — PR #3 — 2026-12-08
- D-007 Agendamento por calendário no site — PR #4 — 2026-12-08
- D-008 Horários do Google, horários ocupados e bairro no lugar do endereço — PR #5 — 2026-12-08
- D-002 Domínio próprio amandasoaresalves.com.br — PR #6 — 2026-12-09
- D-004 Páginas de TDAH em adultos e de TEA — PR #7 — 2026-12-09
- D-009 Novo visual, psicoterapia (TCC), animações, Instagram e LinkedIn — PR #8 — 2026-12-10
- D-010 Página de TDAH para todas as idades — PR #9 — 2026-12-11
- D-011 Detalhes bordô, logo no cabeçalho e ícone da aba — PR #10 — 2026-12-11
- D-012 Mensagens do WhatsApp com "Vim pelo site" — PR #11 — 2026-12-11
- D-013 Botões da página inicial pedem informações sobre os serviços — PR #12 — 2026-12-11

## Decisões
- 2026-12-08 Horário ocupado é marcado à mão em `agenda-ocupada.json` depois que a Amanda confirma pelo WhatsApp. Clicar em Agendar não bloqueia o horário (a pessoa pode não mandar a mensagem) e o site é estático. Recusado: marcar horários livres como ocupados para parecer movimento, porque engana o paciente.
- 2026-12-08 Agendamento: calendário fixo (segunda, quarta e sexta, 8h às 12h) que só monta a mensagem do WhatsApp; sem agenda real, sem coletar dado. Exige um script pequeno, e o CLAUDE.md passou a permitir só esse JS.
- 2026-12-08 O site divulga só avaliação, mas não nega psicoterapia: a Amanda continua atendendo em terapia fora do site.
- 2026-12-08 Branch de trabalho: `main`, que é a que o GitHub Pages publica (`master` é a branch padrão do repo, mas está parada no commit inicial).
- 2026-12-08 Testes: Playwright Test servindo a pasta com `python3 -m http.server` (alternativa descartada: pacote de servidor estático, dependência a mais).
