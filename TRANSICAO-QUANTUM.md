# TRANSIÇÃO — Universidade Pessoal → projeto QUANTUM

Documento de transferência, 12/12/2026. Preparado pelo Claude (Departamento de Arquitetura, Tecnologia e Auditoria)
a pedido da Direção (Flavio). A partir desta entrega, o desenvolvimento passa a ser coordenado pelo projeto QUANTUM.

> **Este repositório é público.** Este documento não contém credenciais, dados reais do estudante nem código do
> QUANTUM. Não excluir este repositório nem desativar o GitHub Pages: o app instalado nos aparelhos depende dele.

## 0. Em uma página

- **O que é:** PWA estática (HTML + JavaScript, sem servidor) publicada em
  `https://flaaugustosilva-cell.github.io/universidade-pessoal-app/`. Áreas: **Universidade** (Caderno, Exercícios,
  Aulas, Biblioteca) e **Idiomas** (inglês, mandarim, Libras). Botão **Q** de consulta local às aulas.
- **Onde ficam os dados:** só no aparelho do estudante (`localStorage`), nunca no repositório. O app protege, migra
  e faz backup desses dados (seção 4).
- **Estado do código:** `main` em `6c8e672` (botão Q) publicado. **PR 12** (backup integral) e **PR 13**
  (planejamento QUANTUM + este documento) abertos, **aguardando revisão; nenhum merge sem autorização**.
- **Testes:** 80 automatizados (Node + Playwright/Chromium) no ramo do PR 12, todos passando; CI no GitHub Actions.
- **Regras que não mudam:** não perder dados; XP nunca é domínio; domínio exige evidência; simplicidade na tela
  (`docs/diretrizes.md`, no PR 12); nada pessoal no repositório; nenhum merge sem a Direção.

## 1. Situação dos repositórios e PRs (12/12/2026)

| Item | Situação |
|---|---|
| `universidade-pessoal-app` (`main`) | `6c8e672` "Inclui botão Q…" sobre `6113692` (PR 11). Publicado no Pages. |
| PR 10 · núcleo de proteção dos dados | Mesclado (`ea145ed`). |
| PR 11 · IDs permanentes e migração | Mesclado (`6113692`) e publicado; verificado no site em 11/12. |
| PR 12 · backup integral e restauração segura | **Aberto.** Ramo `claude/backup-integral-1797020298`. Interface simplificada aprovada pela Direção em 11/12; revisão final do diário de restauração feita (`05bafdb`); `main` (botão Q) mesclado no ramo em `7f0a7fa`, 80/80 testes. Aguarda revisão final e autorização de merge. |
| PR 13 · planejamento QUANTUM + este documento | **Aberto.** Só documentação. |
| `universidade-pessoal` (privado) | Protótipo v0.1 (Python + SQLite, 32 testes), congelado como marco (tag `v0.1.0` = `c538b02`). Não é o app em uso. |
| `trilingua` (público) | App antigo; virou a base deste app. Mantido como está. |

### Conflitos entre o PR 12 e o botão Q (`6c8e672`)

- **De código:** só a lista de arquivos do modo offline (`fonte/build_app.py` e `sw.js`). Resolvido mantendo os dois
  (`app/consulta.js` e `app/backup.js`); `index.html` regenerado; 80/80 testes, incluindo o teste do Q.
- **De comportamento (nenhum bloqueante, registrados para o QUANTUM):**
  1. `app/consulta.js` lê `UP_UNIDADES_LISTA` direto e **não filtra itens `"obsoleto": true`** (regra do PR 11). Hoje
     nenhum item é obsoleto; quando houver, o Q mostraria pergunta aposentada. Correção simples: filtrar `obsoleto`.
  2. O painel do Q usa `<dialog>.showModal()` (camada superior do navegador). Com ele aberto, os avisos de proteção
     de dados (`#up-avisos`) ficam por baixo até o Q ser fechado. Não perde dados; só atrasa a leitura do aviso.
  3. O Q não grava nada (conferido pelo teste). Ele se chama "QUANTUM" na tela, mas é **busca local** nas aulas, sem
     IA e sem rede: está alinhado aos requisitos R5, R6 e R13 (seção 9).
  4. O botão Q fica fixo no canto inferior direito (z-index 60). A janela de backup (z-index 9998) fica por cima dele,
     como esperado.

## 2. Arquitetura

### Arquivos

| Caminho | Papel |
|---|---|
| `index.html` | **Gerado** por `python3 fonte/build_app.py` a partir de `fonte/idiomas-base.html` (motor TriLingua) + scripts. Nunca editar à mão. |
| `sw.js` | Service worker, "rede primeiro", cache `universidade-v1`, lista `ASSETS` gerada pelo build. |
| `app/nucleo.js` | **Único caminho de gravação** dos dados do estudante: leitura protegida, quarentena de ilegível, gravação verificada, avisos, bloqueio, congelamento. |
| `app/migracoes.js` | Funções puras de migração: Aula 001 → M01, IDs permanentes (`esquema` 2), validação. |
| `dados/ids-legado.js` | Tabela **congelada** IDs antigos → permanentes (protegida por SHA-256 no build). |
| `dados/ids-publicados.json` | Registro cumulativo de IDs publicados; o build recusa ID removido ou repetido. |
| `app/backup.js` (PR 12) | Backup `up-backup/1`, análise, prévia, juntar/trocar, cópia prévia, diário, reversão. |
| `app/universidade.js` | Área Universidade (currículo, domínio NA/D0–D5, revisões, caderno, exercícios, biblioteca). |
| `app/trilha.js`, `app/revisar.js`, `app/recomendacoes.js`, `app/libras.js`, `app/pronuncia.js`, `app/escrita.js` | Idiomas: trilha de lições, revisão mista, aulas/recomendações, Libras, pronúncia, escrita de caracteres. |
| `app/consulta.js` | Botão Q: consulta local às aulas, sem gravar. |
| `dados/curriculo.js` | Matriz do Doc 01 (12 módulos, 114 unidades). |
| `dados/unidades/Mxx.Uyy.js` | Conteúdo de cada unidade (modelo em `MODELO.js.txt`, regras em `LEIA-ME.md`). |
| `dados/caderno.js`, `complementos.js`, `situacao.js`, `documentos.js`, `pronuncia.js`, `recomendacoes.js` | Caderno virtual, Biblioteca, ponto de retomada, documentos, pronúncia, recomendações. |
| `caderno/` + `fonte/build_caderno.py` | Caderno web para leitura e impressão (`pip install markdown`). |
| `vendor/` | `hanzi-writer` (MIT) e `tracos.json` (Arphic PL), recortado por `fonte/gerar_tracos.py`. |
| `docs/` | Diretrizes, recuperação, formato do backup, linha de base, planejamento QUANTUM. |
| `testes/` | `unidade/` (Node), `navegador/` (Playwright), `manual/` (reversões). |

### Ordem de carregamento

No `<head>`: `nucleo` → `migracoes` → `ids-legado` → `backup` (desfaz restauração interrompida **antes** de qualquer
área ler) → dados → unidades. No fim do `<body>`: motor de idiomas → vendor → idiomas → `universidade` → `consulta`.

### Chaves no aparelho (`localStorage`)

| Chave | Conteúdo |
|---|---|
| `up_universidade_v1` | Universidade (`esquema: 2`): `srs`, `un` (avaliações, conclusão, revisões), `contrib`, `mapas`, `mat`, `meusMateriais`, `pratica`, `srsConflitos`, `migracoes`. |
| `up_idiomas_v2` | Idiomas (inglês e mandarim juntos): XP, cartões, palavras adicionadas. |
| `up_trilha_v1`, `up_libras_v1`, `up_recomendacoes_v1` | Trilha, Libras, recomendações marcadas. |
| `up_quarentena:<chave>:<data>` | Cópia exata de registro ilegível. |
| `up_pre_migracao:<chave>:<data>` | Cópia antes de cada migração. |
| `up_pre_restauracao:<data>` (PR 12) | Estado anterior a cada restauração. |
| `up_conflitos_restauracao` (PR 12) | Diferenças guardadas ao juntar uma cópia. |
| `up_restauracao_pendente` (PR 12) | Diário de restauração (existe só durante a operação). |
| `trilingua_state_v2`, `trilingua_state_v1`, `trilingua_teste_estudos_v2` | Dados antigos do TriLingua, **nunca apagados**. |

## 3. Funcionalidades (todas devem ser preservadas)

- **Universidade:** Caderno virtual (resumo, mapa conceitual por unidade e integrado do módulo, autores e obras,
  glossário, pontos de atenção); Exercícios (praticar, revisar com repetição espaçada, atividades); Aulas (texto,
  vídeo e áudio); Biblioteca (fontes grátis e não em inglês, com níveis V0–V4); "Meu registro" por unidade:
  domínio NA/D0–D5 por objetivo, conclusão, revisões 1/7/30/90, contribuições.
- **Idiomas:** Trilha (lições curtas, ouvir/falar/escrever, meta diária, pontos fracos); Revisar (cartões mistos);
  Aulas (recomendações); pronúncia (EN manual, ZH pelo pinyin); escrita de caracteres; Libras (link para o sinal em
  vídeo + registro pelos 5 parâmetros, sem descrever sinais). XP só aqui.
- **Proteção de dados:** quarentena, gravação verificada, avisos, migração com cópia e validação, IDs permanentes.
- **Backup (PR 12):** "Salvar cópia" / "Recuperar de uma cópia"; juntar por padrão; "Trocar" em Detalhes.
- **Q:** consulta local às aulas e perguntas de revisão, sem gravar.
- **Offline:** PWA instalável; funciona sem internet (o áudio "online" precisa de rede; há voz do aparelho).

## 4. Preservação do app instalado e dos dados

1. **Não renomear** o repositório nem desativar o Pages: o endereço é a "casa" do app instalado e do seu armazenamento.
   Mudar de endereço = outro armazenamento, vazio (os dados ficariam presos no endereço antigo).
2. **Não mudar os nomes das chaves** sem migração com cópia prévia (`UPNucleo.guardarCopia`) e validação, como em
   `app/migracoes.js`.
3. **Toda gravação passa por `UPNucleo.gravar`.** Nada de `localStorage.setItem` direto nas áreas.
4. **Nunca apagar** quarentenas, cópias pré-migração/pré-restauração ou chaves antigas sem ação explícita do estudante.
5. **IDs publicados nunca mudam nem são reutilizados**; aposentar com `"obsoleto": true`.
6. O service worker é "rede primeiro": uma publicação nova chega na próxima abertura com internet. Testar offline
   depois de cada mudança na lista de arquivos.
7. Antes de qualquer mudança estrutural no armazenamento (por exemplo IndexedDB, Fase 2): incluir no backup
   (`bancos`, já reservado), migrar com cópia e testar ida e volta.
8. Recomendar ao estudante **salvar uma cópia** antes de grandes atualizações.

## 5. Dependências

- **Em uso no app:** nenhuma dependência externa obrigatória. Tailwind compilado embutido no `index.html`;
  `vendor/hanzi-writer.min.js` + `vendor/tracos.json` locais. APIs do navegador: `localStorage`, Service Worker,
  `speechSynthesis`, `SpeechRecognition` (quando houver), `crypto.subtle` (SHA-256 do backup).
- **Opcional com rede:** áudio "online" pelo serviço de voz do Google Tradutor; links externos (Spread the Sign,
  vídeos, textos da Biblioteca).
- **Para desenvolver:** Python 3 (build; `markdown` para o caderno web), Node 22 e Playwright 1.63.0 (testes),
  GitHub Actions (`.github/workflows/testes.yml`: build reproduzível + `npm test`).

## 6. Testes

    python3 fonte/build_app.py
    npm install && npx playwright install chromium
    npm test

- 80 testes no ramo do PR 12 (unidade: núcleo, migrações, build de IDs, backup; navegador: proteção dos dados,
  IDs permanentes, backup, consulta Q). O CI também falha se `index.html`, `sw.js` ou `dados/ids-publicados.json` não
  estiverem regenerados.
- Manuais: `testes/manual/reversao.js` e `reversao-ids.js` (reverter código sem perder dados).
- **Não verificado:** Safari/iOS, Firefox, Windows, leitor de tela, arquivos de backup muito grandes.
- Só dados fictícios nos testes; nunca declarar teste que não foi executado.

## 7. Pendências

| Pendência | Origem |
|---|---|
| Revisão final e merge do PR 12 (com autorização) | Direção |
| Filtrar `obsoleto` no Q; avisos de proteção visíveis com o Q aberto | seção 1 |
| Tela para rever conflitos da mescla; excluir cópias antigas; lembretes de backup (D10) | PR 12 |
| Separar estudo / domínio / retenção / transferência; evidência obrigatória; D3+ só com tarefa inédita; registrar avaliador (D3, D4) | Fase 1e |
| Revisões adaptativas sem fim (1/7/30/90 → 180/365 → adaptativo), por unidade/objetivo/conceito (D1) | Fase 1f |
| Caderno web no cache offline; fonte única do caderno (D9) | Fase 1g |
| Objetivos, metas e tarefas de M01.U01–U03 (GPT); completar M01.U03 com lógica (D8); recuperar evidências de 02/12 (D2) | Pedagogia |
| Registro de produção (tentativas) em IndexedDB (D5), PELA leve, caderno de erros/perguntas | Fase 2 |
| Painel "Hoje", busca universal, contraste/tela larga | Fase 3 |
| Grafo, investigações, portfólio | Fase 4 |
| Exportação JSONL/Markdown, importação validada, sincronização, contrato `quantum-up v1` (D10) | Fase 5 |
| Título público do caderno "Caderno de Estudos" (D7) | Fase 1 |

## 8. Planejamento pedagógico

- **Fases:** 1 Integridade → 2 PELA e produção → 3 Experiência → 4 Conhecimento integrado → 5 Interoperabilidade.
  Fases 2–5 aprovadas só como direção; cada uma precisa de avaliação ao começar.
- **Decisões D1–D10** (aprovadas 11/12/2026): D1 marcos 1/7/30/90 após a conclusão pedagógica, datas previstas e reais
  separadas, depois 180/365 configuráveis e adaptativo sem fim, revisão por unidade/objetivo/conceito, dificuldade
  pontual não reinicia a unidade · D2 M01.U01/U02 "estudadas", NA sem evidência · D3 evidência obrigatória, D3+ com
  tarefa inédita, autoavaliação nunca basta para D3+ · D4 avaliador, modalidade, data, evidência, nível,
  justificativa, ajuda, situação da auditoria; domínio, complexidade, autonomia e transferência separados · D5
  IndexedDB na Fase 2, no backup · D6 Actions + node --test + Playwright · D7 "Caderno de Estudos", público separado
  do privado · D8 manter M01.U03, GPT completa · D9 caderno de fonte única · D10 sincronização na Fase 5.
- **Próxima etapa proposta (não implementada):** avaliação por domínio e evidências. Tarefa → tentativa → avaliação →
  revisão. Para o estudante, por unidade: **Próxima tarefa**, **Onde estou**, **Revisões**. Proposta completa e as 5
  decisões pendentes estão com a Direção (arquivo do projeto `propostas/proposta-avaliacao-dominio-evidencias.md`).
- **Papéis:** GPT professor; Gemini pesquisador; Claude auditor, organizador e desenvolvedor; NotebookLM opcional;
  o estudante decide. Ciclo: Aprender → Complementar → Auditar → Preservar.

## 9. Exigências dos documentos pedagógicos v1.1 e situação no app

### Doc 01 · Currículo Progressivo

| Exigência | Situação |
|---|---|
| 12 módulos, 114 unidades, códigos Mxx.Uyy, síntese por módulo | Atendido (`dados/curriculo.js`) |
| 3 fases (formação integrada → aprofundamento em 13 percursos → produção) | Registrado; percursos ainda sem conteúdo |
| Inglês e mandarim (pinyin, caracteres, tons) no percurso de linguagens | Atendido na área Idiomas |
| Competência transversal PELA (sem novas unidades nem horas) | **Pendente** (Fase 2) |
| "Conclusão registrada não equivale à retenção demonstrada" | **Pendente** (Fase 1e) |
| App registra progresso e revisões, mas não define o ritmo | Atendido |

### Doc 02 · Modelos e Metodologias (MAPII + PELA)

| Exigência | Situação |
|---|---|
| Domínio NA e D0–D5 por objetivo, NA ≠ D0, meta definida antes, sem erro crítico, sem compensação por média | Motor atendido; **faltam objetivos e evidência obrigatória** |
| Escalas separadas C1–C6, D0–D5, A1–A5, T0–T4 (não psicométricas) | **Pendente** (C/A/T) |
| XP, tempo e quantidade não comprovam domínio | Atendido |
| Revisões 1/7/30/90 com data real; ampliar após sucesso; retestar após correção; não inferir retenção sem revisão | Parcial (encerra depois de 90; D1 pendente) |
| Avaliar separadamente desempenho imediato, retenção e transferência | **Pendente** |
| PELA: antes, durante, depois do bloco, aplicação; estratégias por tipo de material | **Pendente** (leve e opcional) |
| Fontes V0–V4, extensão de leitura registrada à parte | V0–V4 atendido; extensão pendente |
| 21 h/semana, ciclo diário e semanal | Exibido; o app não impõe ritmo |
| Idiomas adaptativos e integrados ao assunto | Atendido |

### Doc 03 · Guia de Funcionamento

| Exigência | Situação |
|---|---|
| Ciclo Aprender → Complementar → Auditar → Preservar; transferência entre IAs por unidade/bloco | Processo em uso |
| Nunca inventar consultas ou registros; corrigir sem apagar histórico | Atendido (histórico preservado, migrações com cópia) |
| Caderno por unidade: Identificação, Conhecimento, Produção pessoal, Biblioteca, Aprendizagem, Continuidade | Parcial (falta produção pessoal privada) |
| Guardar tentativas, respostas originais e correções | **Pendente** (Fase 2) |
| Roteiro de leitura por fonte; questões ligadas a fontes e objetivos | **Pendente** |
| Separar conclusão, domínio, retenção e transferência; não declarar domínio sem evidência | **Pendente** (Fase 1e) |
| IDs estáveis; esquema versionado; testes de migração | Atendido (PR 11) |
| Backup validado e restauração segura | Atendido no PR 12 (aguarda merge) |
| Offline; celular e computador | Atendido (caderno web offline pendente) |
| Dados pessoais fora do GitHub | Atendido |
| Não presumir sincronização | Atendido (backup manual) |

## 10. Integração com o QUANTUM

Requisitos R1–R14 em `docs/planejamento/integracao-quantum.md`: IDs permanentes; estado versionado; função pura
`contextoAtual()`; um único ponto de integração; funcionamento integral sem o assistente; nenhum envio automático de
dados pessoais; compartilhamento só por ação do estudante, com indicação clara do conteúdo; espaço para ícone
flutuante movimentável; interromper a interação; sugestões só com confirmação; gravações só pelo `UPNucleo`;
offline preservado; compatibilidade futura com `quantum-up v1` (contrato ainda não presente neste repositório).

O botão Q atual cumpre R5, R6, R10 e R13 e ocupa o lugar do ícone flutuante (R9), mas ainda não é movimentável e não
usa `contextoAtual()`.

## 11. Regras para quem continuar

1. Ler `docs/diretrizes.md` (chega ao `main` com o PR 12; enquanto isso, está no ramo dele) antes de qualquer mudança (simplicidade + proteção dos dados).
2. PRs pequenos e reversíveis, com testes, capturas no celular e no computador, `CHANGELOG.md` e estratégia de recuperação.
3. Nenhum merge sem autorização explícita da Direção.
4. Só dados fictícios nos testes; nunca publicar registros pessoais, respostas ou avaliações.
5. Fontes da Biblioteca: grátis e não em inglês (exceto 3 interativos aprovados); em Idiomas, inglês pode, pago não.
6. Só a nomenclatura Mxx.Uyy; XP nunca vira domínio; SHA-256 não é criptografia.
7. Não declarar testes não executados; separar automatizado, manual e limitação.

## Referências no repositório

`README.md` · `CHANGELOG.md` · `docs/diretrizes.md` · `docs/recuperacao.md` · `docs/formato-backup.md` (PR 12) ·
`docs/linha-de-base-90aa013.md` · `docs/planejamento/integracao-quantum.md` · `dados/unidades/LEIA-ME.md` ·
`testes/LEIA-ME.md`.
