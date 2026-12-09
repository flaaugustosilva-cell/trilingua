# Universidade Pessoal

App de estudo da Universidade Pessoal (antigo TriLingua). Duas áreas:

- **Universidade**: Currículo Progressivo (12 módulos, 114 unidades, 13 percursos disciplinares),
  registro de domínio por objetivo (NA, D0–D5) com data e evidência, revisões após 1, 7, 30 e 90 dias,
  prática de recuperação, prática orientada, aulas com mapas conceituais, glossário e biblioteca.
- **Idiomas**: inglês e mandarim (repetição espaçada, escuta, fala, escrita e tons). XP e sequência de dias
  ficam só aqui e não indicam domínio acadêmico.

Segue os documentos de referência, versão proposta 1.0 de 09/12/2026:
01 — Currículo Progressivo · 02 — Modelos e Metodologias (MAPII) · 03 — Guia de Funcionamento.

O progresso fica salvo no aparelho de quem usa (localStorage); nada é enviado para este repositório.
Ao abrir esta versão pela primeira vez, o progresso do TriLingua (`trilingua_state_v2`) e da área Estudos
de teste (`trilingua_teste_estudos_v2`) é copiado para as chaves novas (`up_idiomas_v2`, `up_universidade_v1`).
As chaves antigas não são apagadas.

## Como adicionar uma unidade

1. Crie `dados/unidades/Mxx.Uyy.js` a partir de `dados/unidades/MODELO.js.txt` (regras em `dados/unidades/LEIA-ME.md`).
2. Rode `python3 fonte/build_app.py` (gera `index.html` e atualiza `sw.js`).

## Estrutura

| Caminho | O que é |
|---|---|
| `index.html` | App publicado (gerado; não editar à mão) |
| `fonte/build_app.py` | Gera o app |
| `fonte/idiomas-base.html` | Motor de idiomas do TriLingua, sem alterações |
| `app/universidade.js` | Área Universidade |
| `dados/curriculo.js` | Estrutura do Documento 01 |
| `dados/aulas-anteriores.js` | Aula 001 (registro anterior ao currículo; código de unidade a confirmar) |
| `dados/unidades/` | Uma unidade por arquivo |
| `caderno/` | Caderno virtual |
| `teste/` | Versão de teste antiga (TriLingua + Estudos), mantida sem alterações |
