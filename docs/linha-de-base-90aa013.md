# Linha de base da Fase 1 — commit 90aa013 (11/12/2026)

Ponto de partida das mudanças da Fase 1 (integridade pedagógica e técnica), autorizadas pela Direção em 11/12/2026.
Corresponde ao app publicado no GitHub Pages em 11/12/2026, depois do PR 9 (Universidade em 4 áreas).
Para voltar a esta versão: `git revert` dos PRs da Fase 1, ou `git checkout 90aa013 -- .` numa branch nova.

## Dados do estudante no aparelho (localStorage)

Nada disso fica no repositório. Formatos observados no código desta versão:

| Chave | Área | Conteúdo principal | Versão de esquema |
|---|---|---|---|
| `up_universidade_v1` | Universidade | `un` (por unidade: `aval`, `conclusao`, `revisoes`, `passo`, `proxima`), `srs` (cartões), `pratica`, `mapas`, `mat`, `meusMateriais`, `contrib`, preferências de tela | nenhuma |
| `up_idiomas_v2` | Idiomas (motor TriLingua) | `xp`, `srs`, `skillsCount`, `targetLang`, `customWords`, `streak`, `newByDay` etc. | `version: 2` |
| `up_trilha_v1` | Trilha de idiomas | `meta`, `dia`, `en`/`zh` (`feitas`, `erros`) | nenhuma |
| `up_libras_v1` | Libras | `ativo`, `sinais` (descrições escritas pelo estudante) | nenhuma |
| `up_recomendacoes_v1` | Aulas de idiomas | `filtro`, `marcas` | nenhuma |
| `trilingua_state_v2`, `trilingua_teste_estudos_v2` | Cópias antigas do TriLingua | preservadas, só leitura | — |

IDs que ligam o progresso ao conteúdo: cartões `q:<unidade>:<bloco>:<posição>` e `g:<termo>`; práticas e mapas por `<unidade>:<bloco>`.

## Defeitos conhecidos nesta linha de base

Confirmados por teste no diagnóstico de 11/12/2026:

1. Registro da Universidade ilegível era substituído por um vazio ao abrir o app.
2. Falhas de gravação eram silenciosas em todas as áreas.
3. IDs de cartões dependem da posição da pergunta; termos dependem do texto.
4. Restauração de backup aceita tipos inválidos e mistura em vez de substituir; Trilha, Libras e Recomendações não têm backup.
5. Unidade pode ser concluída sem domínio; "Concluída" não reflete avaliações posteriores; avaliação aceita evidência vazia.
6. Revisões de unidade em 1, 8, 38 e 128 dias, encerradas depois disso; explicações escritas nos cartões são descartadas.
7. Caderno web fora do cache offline.
8. Sem testes automatizados.

Cada PR da Fase 1 diz qual destes itens trata.
