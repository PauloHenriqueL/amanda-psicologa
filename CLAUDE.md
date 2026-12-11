# CLAUDE.md — amanda-psicologa

## O que é

Site de uma página da psicóloga Amanda Soares Alves (CRP 04/84772), em Belo
Horizonte. Apresenta a avaliação neuropsicológica e leva o visitante ao
WhatsApp. HTML e CSS estáticos, sem build. Fica de fora: agendamento
online, área de paciente, blog.

## Comandos

```bash
npm ci && npx playwright install chromium   # setup
npm run serve                  # http://127.0.0.1:4173
scripts/checar-rapido          # suíte E2E (desktop + mobile)
npm test                       # o mesmo, direto
```

## Requisitos não funcionais

- Idioma: pt-BR no código, UI e mensagens.
- Mobile-first; telas validadas em ~390px e ~1440px.
- Publicidade segue o Art. 20 do Código de Ética do Psicólogo: nome completo
  e CRP sempre visíveis; sem preço, depoimento, promessa de resultado ou
  título que a profissional não tenha.
- Nenhum dado de paciente no repositório, que é público.
- Sem dependência em produção: a página carrega só os próprios arquivos, as
  fontes do Google e, só depois do aceite no aviso de cookies, o Google
  Analytics (`medicao.js`).
- LGPD: nada vai ao Google Analytics antes do aceite, e nenhum evento leva
  dado pessoal (nome, telefone, texto da mensagem). Mudou o que é medido,
  atualize `privacidade/index.html`.

## Arquitetura

`index.html` (conteúdo e dados estruturados), `styles.css` e `img/`. Sem framework nem biblioteca; JS: o script do calendário de agendamento e `medicao.js` (aviso de cookies, Google Analytics `G-G0PDJN79SP` e o evento `clique_whatsapp`, com os parâmetros `botao` e `pagina`), carregado em todas as páginas.
`_config.yml` lista o que o GitHub Pages não publica.

**Agenda ocupada:** `agenda-ocupada.json` é uma lista de horários já marcados, no formato `"AAAA-MM-DD HH:MM"` (ex.: `["2026-12-09 09:00"]`). O calendário mostra esses horários em cinza. Quem confirma uma sessão pelo WhatsApp acrescenta o horário aqui. Só horários reais: nada de marcar horário livre como ocupado.

## Ambientes

- Local: porta 4173 · Produção: https://amandasoaresalves.com.br/
- Deploy: GitHub Pages publica a raiz da branch `main` a cada push; merge em
  `main` é deploy.
- Repo: PauloHenriqueL/amanda-psicologa (merge autônomo com CI verde).

## Documentos

- `demandas.md` — backlog e "onde parei"
- `REVIEW.md` — checklist do revisor
