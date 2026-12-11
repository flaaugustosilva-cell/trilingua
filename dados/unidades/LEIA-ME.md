# Unidades do currículo

Cada unidade estudada vira um arquivo `Mxx.Uyy.js` nesta pasta, com o código exato do Documento 01
(Currículo Progressivo). O formato está em `MODELO.js.txt`.

Modelo mínimo de cada unidade: objetivos, explicação, prática, avaliação, fontes e relação com outras
unidades. O app mostra na tela da unidade o que está presente e o que falta.

Regras (Documentos 02 e 03):

- Só entra conteúdo efetivamente estudado e auditado. O app não inventa unidades nem conteúdo.
- O domínio (NA, D0–D5) é registrado pelo estudante no app, por objetivo, com data real e evidência.
  Ele nunca é calculado a partir de XP, tempo, quantidade ou percentual de exercícios.
- Trechos que não vêm da aula ficam marcados como sugestão do Claude.
- Correções da auditoria aumentam `versao` e entram em `auditoria`, sem apagar o histórico.
- IDs permanentes: etapas, perguntas (`p01`...), exercícios (`x01`...), termos do glossário (slug do termo) e
  objetivos têm `id`. Depois de publicados, nunca mudam nem são removidos, porque o progresso salvo no aparelho
  é ligado a eles. O build confere isso com `dados/ids-publicados.json` e recusa ID faltando, inválido, repetido ou removido.
  Para aposentar conteúdo, marque `"obsoleto": true` e mantenha o item: ele some das telas e o ID não é reutilizado.
  Os blocos `etapas` e `objetivos` são JSON (aspas duplas). A tabela `dados/ids-legado.js` é protegida por impressão digital.
  `dados/ids-legado.js` é a tabela congelada que converte o progresso salvo com os IDs antigos (por posição).

Use só a nomenclatura `Mxx.Uyy`. O caderno virtual tem uma seção por unidade em `fonte/caderno/mxx.md`.

Depois de adicionar ou alterar uma unidade:

    python3 fonte/build_app.py
    python3 fonte/build_caderno.py
