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
- Os IDs de etapas, perguntas e objetivos não devem mudar depois de publicados, porque o progresso
  salvo no aparelho é ligado a eles.

Use só a nomenclatura `Mxx.Uyy`. O caderno virtual tem uma seção por unidade em `fonte/caderno/mxx.md`.

Depois de adicionar ou alterar uma unidade:

    python3 fonte/build_app.py
    python3 fonte/build_caderno.py
