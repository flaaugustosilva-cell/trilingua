# Histórico de mudanças

## Fase 1 · PR 1 — Linha de base e proteção imediata dos dados (11/12/2026)

- Linha de base registrada em `docs/linha-de-base-90aa013.md`.
- Novo `app/nucleo.js`, usado por Universidade, Idiomas, Trilha, Libras e Recomendações:
  - registro ilegível não é mais sobrescrito: vai para `up_quarentena:<chave>:<data>` com cópia conferida; se a cópia falhar, a chave fica bloqueada e o original intacto;
  - falha de gravação mostra aviso na tela, com botão para baixar a cópia do registro.
- Testes automatizados (`node --test` + Playwright) e GitHub Actions. Ver `testes/LEIA-ME.md`.
- Revisão do GPT (11/12): leitura que falha também bloqueia a gravação daquela área; a cópia das chaves antigas do
  TriLingua passa pelo núcleo; mensagens de sucesso só aparecem quando a gravação funcionou.
- Formato dos registros não mudou: a versão anterior continua lendo os mesmos dados.
