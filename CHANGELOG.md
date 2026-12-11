# Histórico de mudanças

## Fase 1 · PR 2 — IDs permanentes e migração segura (11/12/2026)

- Perguntas (`p01`...), exercícios (`x01`...) e termos do glossário (slug do termo) de M01.U01–U03 ganharam `id` permanente.
- Cartões passam de `q:<unidade>:<bloco>:<posição>` e `g:<termo>` para `q:<unidade>:<bloco>:<id>` e `g:<unidade>:<id>`.
- `dados/ids-legado.js`: tabela congelada (gerada de 90aa013) que converte o progresso antigo. `app/migracoes.js`: migração pura e testada.
- Registro da Universidade ganha `esquema: 2`. Antes de migrar, cópia conferida em `up_pre_migracao:up_universidade_v1:<data>`;
  validação antes de substituir; conflito nunca sobrescreve (fica em `srsConflitos`); relatório em `migracoes`.
- `fonte/build_app.py` recusa ID faltando, repetido ou removido (`dados/ids-publicados.json`, cumulativo).
- Revisão do GPT (11/12): conflitos sucessivos guardados em lista (data, origem, valor existente), sem duplicar; validação
  confere conflitos e histórico anteriores. Build também exige ID de blocos e objetivos, recusa colisão de identificador
  completo, protege a tabela congelada por impressão digital e aceita `"obsoleto": true` para aposentar sem reutilizar ID.
  O app não cria cartão sem ID (sem alternativa posicional). CI confere `dados/ids-publicados.json`.
  Procedimento de recuperação em `docs/recuperacao.md`.

## Fase 1 · PR 1 — Linha de base e proteção imediata dos dados (11/12/2026)

- Linha de base registrada em `docs/linha-de-base-90aa013.md`.
- Novo `app/nucleo.js`, usado por Universidade, Idiomas, Trilha, Libras e Recomendações:
  - registro ilegível não é mais sobrescrito: vai para `up_quarentena:<chave>:<data>` com cópia conferida; se a cópia falhar, a chave fica bloqueada e o original intacto;
  - falha de gravação mostra aviso na tela, com botão para baixar a cópia do registro.
- Testes automatizados (`node --test` + Playwright) e GitHub Actions. Ver `testes/LEIA-ME.md`.
- Revisão do GPT (11/12): leitura que falha também bloqueia a gravação daquela área; a cópia das chaves antigas do
  TriLingua passa pelo núcleo; mensagens de sucesso só aparecem quando a gravação funcionou.
- Formato dos registros não mudou: a versão anterior continua lendo os mesmos dados.
