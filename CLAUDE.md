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
- Sem dependência em produção: a página carrega só os próprios arquivos e as
  fontes do Google.

## Arquitetura

`index.html` (conteúdo e dados estruturados), `styles.css` e `img/`. Sem framework nem biblioteca; o único JS é o script pequeno do calendário de agendamento, sem dependência externa.
`_config.yml` lista o que o GitHub Pages não publica.

## Ambientes

- Local: porta 4173 · Produção: https://paulohenriquel.github.io/amanda-psicologa/
- Deploy: GitHub Pages publica a raiz da branch `main` a cada push; merge em
  `main` é deploy.
- Repo: PauloHenriqueL/amanda-psicologa (merge autônomo com CI verde).

## Documentos

- `demandas.md` — backlog e "onde parei"
- `REVIEW.md` — checklist do revisor
