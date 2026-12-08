# REVIEW — amanda-psicologa

Checklist do revisor. Cada item nasce de um bug que chegou à produção ou quase.
O revisor confere **só os itens cujo gatilho o diff aciona** e ignora estilo.

Formato: `- [gatilho] → conferir: ... (origem: B-xxx / PR #nn)`

## Itens

- [mexeu em texto visível ou meta tags] → conferir: nome completo e CRP presentes; sem preço, depoimento, promessa de resultado ou título não registrado (origem: kit, Art. 20 do Código de Ética)
- [adicionou arquivo na raiz que não é do site] → conferir: entrou no `exclude` do `_config.yml` (origem: kit)
- [teste que lê o texto da página para barrar conteúdo] → conferir: usa `textContent` ou abre os `<details>`; `innerText` ignora o conteúdo de `<details>` fechado (origem: D-001)
