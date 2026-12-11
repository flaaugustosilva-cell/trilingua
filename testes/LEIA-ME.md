# Testes automatizados

Só dados fictícios. Nenhum registro real do estudante entra no repositório.

    npm install                       # instala o Playwright (só para os testes)
    npx playwright install chromium   # navegador dos testes
    npm test                          # roda tudo

- `unidade/` — lógica pura, em Node (`node --test`), sem navegador.
- `navegador/` — o app de verdade no Chromium, servido desta pasta. `apoio.js` tem o servidor e os registros fictícios.
- `manual/` — verificações que dependem de outra versão do código (por exemplo, reversão). Não rodam no GitHub Actions.

O GitHub Actions (`.github/workflows/testes.yml`) roda `npm test` e confere se `index.html` e `sw.js` foram gerados
com `python3 fonte/build_app.py` depois da última mudança.
