// Universidade Pessoal — M01.U02. Conteúdo estudado em 02/12/2026 (antes registrado como Aula 001, Etapa 2).
// Nomenclatura definida pelo estudante em 10/12/2026: Etapa 2 = M01.U02.
// Objetivos, avaliação e relação com outras unidades ainda não foram registrados (não inventar).
UP.registrarUnidade({
  codigo: 'M01.U02',
  versao: 1,
  recebido: '2026-12-02',
  atualizado: '2026-12-10',
  idiomasAula: 'aula-002',
  etapas: [{
    "id": "b1",
    "nome": "Bloco 1",
    "titulo": "Verdade, crença, justificação e evidência",
    "area": "Filosofia — Epistemologia",
    "ideia": "Acreditar não basta para conhecer. Conhecimento exige que a afirmação seja verdadeira e que existam boas razões (justificação) apoiadas em evidências.",
    "pontos": [
      "Crença é o que alguém considera verdadeiro; verdade é a afirmação corresponder aos fatos; evidência é o dado que apoia; justificação são as razões.",
      "Definição clássica: conhecimento é crença verdadeira justificada (C ∧ V ∧ J).",
      "Acertar por acaso não é saber.",
      "Problema de Gettier (1963): crença verdadeira e justificada que ainda assim não parece conhecimento.",
      "Platão separou opinião (doxa) de conhecimento (epistēmē).",
      "Quantidade de evidências não é qualidade: avalie qualidade, relevância, independência, replicabilidade e limitações."
    ],
    "perguntas": [
      {
        "id": "p01",
        "q": "De onde vem a palavra \"epistemologia\"?",
        "a": "Do grego epistēmē (conhecimento) + lógos (estudo, discurso)."
      },
      {
        "id": "p02",
        "q": "O que Platão chamava de doxa e de epistēmē?",
        "a": "Doxa é opinião; epistēmē é conhecimento."
      },
      {
        "id": "p03",
        "q": "Dê um exemplo de afirmação verdadeira que só vale sob certas condições.",
        "a": "\"A água pura congela a cerca de 0 °C\" só vale sob pressão atmosférica normal."
      },
      {
        "id": "p04",
        "q": "Por que uma previsão com satélite e modelos é mais bem fundamentada do que \"vai chover porque as nuvens estão escuras\"?",
        "a": "Porque usa mais evidências e de melhor qualidade (satélite, umidade, pressão, temperatura, modelos). Ainda não dá certeza, mas a conclusão fica mais bem fundamentada."
      },
      {
        "id": "p05",
        "q": "O que significa o símbolo ∧ na fórmula do conhecimento?",
        "a": "\"E\": as três condições (crença, verdade e justificação) precisam valer ao mesmo tempo."
      },
      {
        "id": "p06",
        "q": "500 relatos sem grupo de controle ou 1 estudo bem planejado: qual vale mais e por quê?",
        "a": "O estudo bem planejado. Quantidade não é qualidade: ele tem grupo de controle, amostra adequada, estatística e pode ser verificado de forma independente."
      }
    ],
    "praticas": [
      {
        "id": "x01",
        "q": "Maria acredita que vai chover porque leu no horóscopo. E chove. Pela definição clássica, qual condição falha?",
        "ops": [
          "Justificação (J)",
          "Crença (C)",
          "Verdade (V)"
        ],
        "c": 0,
        "exp": "Ela acredita e é verdade, mas o horóscopo não é uma boa razão. Acertou por sorte."
      },
      {
        "id": "x02",
        "q": "João sempre pega o ônibus das 8h e tem boas razões para crer que hoje também passará às 8h. Mas hoje o ônibus atrasou. O que falha?",
        "ops": [
          "Verdade (V): a crença era falsa.",
          "Justificação (J)",
          "Crença (C)"
        ],
        "c": 0,
        "exp": "Mesmo bem justificada, uma crença falsa não é conhecimento."
      },
      {
        "id": "x03",
        "q": "Uma pessoa olha um relógio que sempre funcionou e lê 14h. É mesmo 14h, mas o relógio parou nessa hora ontem. Por que o caso lembra o problema de Gettier?",
        "ops": [
          "A crença é verdadeira e justificada, mas acertou por sorte.",
          "A crença é falsa.",
          "A pessoa não tinha razão nenhuma para acreditar."
        ],
        "c": 0,
        "exp": "Ela tinha boa razão (o relógio costuma funcionar) e acertou, mas o acerto não veio dessa razão. Um exemplo parecido já aparece em Bertrand Russell."
      },
      {
        "id": "x04",
        "q": "Para saber se um remédio funciona, qual evidência é mais forte?",
        "ops": [
          "Um estudo com grupo de controle, sorteio dos participantes e confirmação independente.",
          "Mil comentários positivos numa rede social.",
          "A opinião de uma pessoa famosa."
        ],
        "c": 0,
        "exp": "Quantidade não é qualidade. O estudo controlado compara grupos e descarta outras explicações."
      },
      {
        "id": "x05",
        "q": "Três sites trazem a mesma notícia, mas todos copiaram de uma única fonte. Qual critério de evidência está fraco?",
        "ops": [
          "Independência",
          "Relevância",
          "Quantidade"
        ],
        "c": 0,
        "exp": "Três cópias de uma mesma fonte valem como uma só."
      },
      {
        "id": "x06",
        "q": "Para saber se um fertilizante aumenta a produção de soja, alguém mede a altura dos agricultores que o usam. Qual critério falha?",
        "ops": [
          "Relevância: o dado não responde à pergunta.",
          "Independência",
          "Reprodutibilidade"
        ],
        "c": 0,
        "exp": "O dado precisa responder à pergunta investigada: aqui, a produção da soja."
      },
      {
        "id": "x07",
        "q": "\"Acho que meu time vai ganhar o campeonato.\" Para Platão, isso é mais:",
        "ops": [
          "Doxa (opinião)",
          "Epistēmē (conhecimento)"
        ],
        "c": 0,
        "exp": "É uma opinião, sem a justificação que faria dela conhecimento."
      },
      {
        "id": "x08",
        "q": "Não há evidências suficientes nem a favor nem contra uma afirmação. Qual é a atitude mais racional?",
        "ops": [
          "Suspender o julgamento até ter mais evidências.",
          "Acreditar, porque ninguém provou o contrário.",
          "Negar, porque ninguém provou."
        ],
        "c": 0,
        "exp": "Sem razões suficientes, dizer \"ainda não sei\" é a posição mais honesta."
      },
      {
        "id": "x09",
        "q": "Como avaliar melhor duas explicações concorrentes?",
        "ops": [
          "Comparar a qualidade, a relevância e a verificação independente das evidências de cada uma.",
          "Contar qual lado tem mais dados.",
          "Ver qual lado defende sua posição com mais convicção."
        ],
        "c": 0,
        "exp": "É a lição da correção da Etapa 2: quantidade de dados não basta."
      }
    ],
    "glossario": [
      {
        "id": "causalidade",
        "t": "Causalidade",
        "d": "Quando um fato realmente provoca outro (causa e efeito)."
      },
      {
        "id": "conhecimento-definicao-classica",
        "t": "Conhecimento (definição clássica)",
        "d": "Crença verdadeira justificada: C ∧ V ∧ J."
      },
      {
        "id": "correlacao",
        "t": "Correlação",
        "d": "Dois fatos que aparecem juntos, sem que um necessariamente cause o outro."
      },
      {
        "id": "crenca",
        "t": "Crença",
        "d": "Aquilo que uma pessoa considera verdadeiro."
      },
      {
        "id": "doxa",
        "t": "Doxa",
        "d": "Palavra grega para opinião; Platão a opõe a epistēmē."
      },
      {
        "id": "episteme",
        "t": "Epistēmē",
        "d": "Palavra grega para conhecimento."
      },
      {
        "id": "epistemologia",
        "t": "Epistemologia",
        "d": "Área da filosofia que estuda o conhecimento: o que é, como se justifica e seus limites."
      },
      {
        "id": "evidencia",
        "t": "Evidência",
        "d": "Informação ou dado que dá suporte para avaliar uma afirmação."
      },
      {
        "id": "grupo-de-controle",
        "t": "Grupo de controle",
        "d": "Grupo que não recebe o tratamento testado, usado para comparação."
      },
      {
        "id": "independencia-da-evidencia",
        "t": "Independência (da evidência)",
        "d": "Evidências vindas de fontes ou investigações que não dependem umas das outras."
      },
      {
        "id": "justificacao",
        "t": "Justificação",
        "d": "As razões que sustentam uma crença ou afirmação."
      },
      {
        "id": "problema-de-gettier",
        "t": "Problema de Gettier",
        "d": "Casos de crença verdadeira e justificada que ainda assim não parecem conhecimento (Gettier, 1963)."
      },
      {
        "id": "qualidade-da-evidencia",
        "t": "Qualidade (da evidência)",
        "d": "Dados obtidos por procedimentos confiáveis."
      },
      {
        "id": "relevancia-da-evidencia",
        "t": "Relevância (da evidência)",
        "d": "Os dados respondem de fato à pergunta investigada."
      },
      {
        "id": "replicabilidade",
        "t": "Replicabilidade",
        "d": "Um novo estudo, com novos dados, chega a resultados consistentes com o original."
      },
      {
        "id": "reprodutibilidade",
        "t": "Reprodutibilidade",
        "d": "Refazer a análise com os mesmos dados e métodos e obter o mesmo resultado."
      },
      {
        "id": "suspensao-do-julgamento",
        "t": "Suspensão do julgamento",
        "d": "Não afirmar nem negar algo por falta de razões suficientes (\"não sei\")."
      },
      {
        "id": "verdade",
        "t": "Verdade",
        "d": "Propriedade de uma afirmação que corresponde aos fatos, segundo uma concepção de verdade."
      }
    ],
    "mapa": "caderno/mapa-m01-u02.svg"
  }],
  auditoria: [
    '2026-12-02 — conteúdo estudado e registrado no caderno (então chamado Aula 001, Etapa 2).',
    '2026-12-10 — passa a ser M01.U02 por decisão do estudante; textos, perguntas, exercícios e glossário mantidos sem alteração.'
  ]
});
