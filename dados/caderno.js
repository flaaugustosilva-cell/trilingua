// Universidade Pessoal — Caderno virtual (registro do que é mais importante em cada unidade e no módulo).
// Origem de cada parte:
//   "essencial" e "conceitos": resumem o conteúdo das aulas (dados/unidades/*.js); nada novo de conteúdo.
//   "resumos": apresentações das obras da Biblioteca, escritas pelo Claude a partir do resumo publicado,
//     da página ou de trechos consultados (nível V2 do Doc 02: consulta parcial). Não substituem a leitura.
//   "mapa": mapa conceitual e relacional proposto pelo Claude (sugestão), a partir das aulas e das obras.
//   "atencao": pontos de vigilância da auditoria de 11/12/2026 (docs/auditoria-2026-12-11.md), conferidos.
//   "autores": pessoas responsáveis pelos conteúdos e as obras ligadas a eles. "origem" diz quem trouxe a obra.
// Mapas: nós em grade (c = coluna 0–2, r = linha); tipo: conceito | autor | obra | unidade | alerta.
window.UP_CADERNO = {
  atualizado: '2026-12-11',
  modulos: {
    M01: {
      titulo: 'Conhecimento e realidade',
      sintese: [
        'As três primeiras unidades formam uma escada. Em M01.U01 você separou realidade, percepção e interpretação: o que chega pelos sentidos já é organizado pelo cérebro e precisa ser interpretado, e a interpretação pode errar (ilusões, o casaco no escuro).',
        'Em M01.U02 a pergunta passou a ser quando uma crença vira conhecimento. A resposta clássica pede três condições juntas (crença, verdade e justificação), e Gettier mostrou que nem isso basta: é possível acertar por sorte. A justificação depende de evidências avaliadas por qualidade, não por quantidade.',
        'Em M01.U03 entraram as ferramentas para testar: classificar o tipo de afirmação, formular hipóteses que possam falhar (Popper), distinguir argumento válido de premissa verdadeira, e entender por que confirmar uma previsão não prova a hipótese. A ciência trabalha com graus de confiança e, às vezes, troca de paradigma inteiro (Kuhn).',
        'O fio que liga tudo: conhecimento confiável é aquele que expõe suas razões, aceita crítica e se corrige diante de evidências melhores.'
      ],
      mapa: {
        nos: [
          { id: 'u1', t: 'M01.U01 Percepção e interpretação', tipo: 'unidade', c: 0, r: 0 },
          { id: 'u2', t: 'M01.U02 Crença, verdade e conhecimento', tipo: 'unidade', c: 1, r: 0 },
          { id: 'u3', t: 'M01.U03 Lógica e argumentação', tipo: 'unidade', c: 2, r: 0 },
          { id: 'ev', t: 'Evidência', tipo: 'conceito', c: 1, r: 1 },
          { id: 'er', t: 'Erro e correção: ilusões, Gettier, refutação', tipo: 'conceito', c: 0, r: 2 },
          { id: 'cc', t: 'Conhecimento confiável', tipo: 'conceito', c: 1, r: 2 },
          { id: 'gc', t: 'Graus de confiança e conclusão proporcional', tipo: 'conceito', c: 2, r: 2 },
          { id: 'ci', t: 'Ciência: transparência, crítica, revisabilidade', tipo: 'conceito', c: 1, r: 3 },
          { id: 'pl', t: 'Platão', tipo: 'autor', c: 0, r: 3 },
          { id: 'ge', t: 'Gettier', tipo: 'autor', c: 2, r: 3 },
          { id: 'po', t: 'Popper e Kuhn', tipo: 'autor', c: 2, r: 4 }
        ],
        arestas: [
          ['u1', 'ev', 'a observação produz'], ['u2', 'ev', 'a justificação usa'], ['u3', 'ev', 'hipóteses são testadas com'],
          ['u1', 'er', 'a interpretação pode errar'], ['ev', 'cc', 'sustenta'], ['er', 'cc', 'corrigido, fortalece'],
          ['u3', 'gc', 'leva a'], ['gc', 'cc', 'qualifica'], ['cc', 'ci', 'organizado pela'],
          ['pl', 'er', 'opinião × conhecimento'], ['ge', 'cc', 'C∧V∧J não basta'], ['po', 'ci', 'falseabilidade e paradigmas']
        ]
      },
      atencao: [
        'Separar sempre o que existe (ontologia) do que conseguimos saber (epistemologia). Relatos que se contradizem, como em Rashomon, mostram limites das evidências, não que nenhum fato aconteceu.',
        'Ficção, filme e série contextualizam um conceito, mas não são evidência científica.',
        'Nível de verificação das obras: o Claude conferiu identidade e resumo publicado. Leitura integral, quando você fizer, vira V3; análise crítica sua vira V4.'
      ],
      questoes: [
        'Depois de Gettier, que quarta condição resolveria a sorte epistêmica? Segurança, sensibilidade, competência (virtude) e "conhecimento primeiro" (Williamson) são propostas; não há consenso.',
        'Crenças e expectativas mudam o que percebemos ou só o julgamento que fazemos depois de perceber? A questão continua aberta na filosofia e na ciência cognitiva.',
        'Como medir quanto uma evidência confirma uma hipótese? Há abordagens bayesianas, falseacionistas e confiabilistas em debate.'
      ]
    }
  },

  unidades: {
    'M01.U01': {
      essencial: [
        'Realidade é o que existe; percepção é como sentidos e cérebro captam e organizam; interpretação é o sentido que damos ao que percebemos.',
        'A percepção dá acesso à realidade, mas não é cópia perfeita: o Sol parece se mover porque a Terra gira.',
        'O erro costuma estar na interpretação. No casaco no escuro, a experiência foi real, a interpretação errou e a nova evidência (a luz) corrigiu.',
        'Observação é examinar com método e, muitas vezes, com instrumentos; conclusão é o resultado de um raciocínio.',
        'O conhecimento é anterior à ciência. A ciência é a forma metodologicamente organizada de produzi-lo, marcada por transparência, crítica e revisabilidade.',
        'Ilusões não são defeitos: resultam dos mesmos mecanismos da percepção normal e, por isso, ajudam a estudá-la (Baldo e Haddad).'
      ],
      conceitos: [
        ['Realidade', 'O que existe independentemente da nossa opinião.'],
        ['Percepção', 'Sentidos e cérebro recebendo e organizando informações. Construção ativa, não cópia.'],
        ['Interpretação', 'Significado dado ao que percebemos, influenciado por conhecimentos prévios, linguagem e cultura.'],
        ['Observação', 'Exame atento de um fenômeno, muitas vezes com instrumentos que ampliam os sentidos.'],
        ['Ilusão', 'Diferença sistemática entre o que percebemos e o que existe. Pode ser óptica, sensorial ou cognitiva.'],
        ['Revisabilidade', 'Conclusões mudam quando aparecem evidências melhores.']
      ],
      mapa: {
        nos: [
          { id: 're', t: 'Realidade', tipo: 'conceito', c: 1, r: 0 },
          { id: 'pe', t: 'Percepção (construção ativa)', tipo: 'conceito', c: 0, r: 1 },
          { id: 'ob', t: 'Observação com instrumentos', tipo: 'conceito', c: 2, r: 1 },
          { id: 'in', t: 'Interpretação', tipo: 'conceito', c: 1, r: 2 },
          { id: 'il', t: 'Ilusões (ex.: Müller-Lyer)', tipo: 'conceito', c: 0, r: 3 },
          { id: 'ev', t: 'Nova evidência', tipo: 'conceito', c: 2, r: 3 },
          { id: 'cc', t: 'Conhecimento confiável', tipo: 'conceito', c: 1, r: 4 },
          { id: 'ci', t: 'Ciência: transparência, crítica, revisabilidade', tipo: 'conceito', c: 1, r: 5 },
          { id: 'bh', t: 'Baldo e Haddad (2003)', tipo: 'autor', c: 0, r: 5 },
          { id: 'ga', t: 'Galileu', tipo: 'autor', c: 2, r: 0 },
          { id: 'u2', t: 'M01.U02 Crença e justificação', tipo: 'unidade', c: 2, r: 5 }
        ],
        arestas: [
          ['re', 'pe', 'chega pelos sentidos'], ['re', 'ob', 'é examinada por'], ['pe', 'in', 'recebe sentido na'], ['ob', 'in', 'alimenta'],
          ['pe', 'il', 'pode gerar'], ['ev', 'in', 'corrige'], ['in', 'cc', 'testada, vira'], ['cc', 'ci', 'organizado pela'],
          ['bh', 'il', 'explicam'], ['ga', 'ob', 'telescópio'], ['cc', 'u2', 'continua em']
        ]
      },
      atencao: [
        'A explicação "cultural" da ilusão de Müller-Lyer (ambientes com ângulos retos) está contestada. A página de Michael Bach cita Amir e Firestone (2025, Psychological Review). Não tratar como consenso.',
        'Saber que é ilusão não apaga a ilusão. Isso mostra que parte da percepção funciona de forma automática.',
        'Rashomon é ficção: mostra a falibilidade dos relatos, não que "não existe verdade".'
      ],
      ligacoes: [['M01.U02', 'A interpretação vira crença; a evidência que corrige vira justificação.'], ['M01.U03', 'Observação e interpretação são o ponto de partida de hipóteses testáveis.']]
    },

    'M01.U02': {
      essencial: [
        'Acreditar não basta para conhecer. Uma crença pode ser falsa, verdadeira por acaso ou verdadeira e bem justificada.',
        'Definição clássica: conhecimento ≈ crença (C) ∧ verdade (V) ∧ justificação (J). As três condições juntas.',
        'Platão separou opinião (doxa) de conhecimento (epistēmē). Acertar não é saber.',
        'Gettier (1963) mostrou casos de crença verdadeira e justificada que não parecem conhecimento: o acerto vem de sorte. A definição clássica não é suficiente.',
        'Evidência sustenta a justificação. Vale a qualidade, não a quantidade: qualidade, relevância, independência, reprodutibilidade e limitações.',
        'Mais e melhores evidências dão conclusões mais bem fundamentadas, mas não certeza absoluta.'
      ],
      conceitos: [
        ['Crença', 'O que uma pessoa considera verdadeiro.'],
        ['Verdade', 'Propriedade de uma afirmação que corresponde aos fatos (numa concepção de verdade).'],
        ['Justificação', 'As razões que sustentam a crença.'],
        ['Evidência', 'Informação que dá suporte para avaliar uma afirmação.'],
        ['Sorte epistêmica', 'Acertar por acaso, mesmo com justificação. É o que os casos de Gettier exploram.'],
        ['Competência epistêmica', 'Proposta de Ernest Sosa: conhecer é acertar por manifestar uma competência, não por sorte.'],
        ['Naturalismo metodológico × ontológico', 'Regra de método da ciência (buscar causas naturais testáveis) × tese metafísica (só existe o natural).']
      ],
      mapa: {
        nos: [
          { id: 'cr', t: 'Crença', tipo: 'conceito', c: 0, r: 0 },
          { id: 've', t: 'Verdade', tipo: 'conceito', c: 1, r: 0 },
          { id: 'ju', t: 'Justificação', tipo: 'conceito', c: 2, r: 0 },
          { id: 'op', t: 'Opinião (doxa)', tipo: 'conceito', c: 0, r: 1 },
          { id: 'ev', t: 'Evidência', tipo: 'conceito', c: 2, r: 1 },
          { id: 'co', t: 'Conhecimento ≈ C∧V∧J', tipo: 'conceito', c: 1, r: 2 },
          { id: 'cri', t: 'Critérios: qualidade, relevância, independência', tipo: 'conceito', c: 2, r: 2 },
          { id: 'pl', t: 'Platão (Teeteto)', tipo: 'autor', c: 0, r: 2 },
          { id: 'ga', t: 'Casos de Gettier (1963)', tipo: 'conceito', c: 1, r: 3 },
          { id: 'u3', t: 'M01.U03 Testar hipóteses', tipo: 'unidade', c: 2, r: 3 },
          { id: 'so', t: 'Sorte epistêmica', tipo: 'conceito', c: 1, r: 4 },
          { id: 'sa', t: 'Sosa: competência', tipo: 'autor', c: 2, r: 4 }
        ],
        arestas: [
          ['cr', 'co', 'condição'], ['ve', 'co', 'condição'], ['ju', 'co', 'condição'], ['ev', 'ju', 'sustenta'],
          ['cr', 'op', 'sem justificação, é'], ['ev', 'cri', 'avaliada por'], ['pl', 'op', 'separou de epistēmē'],
          ['ga', 'co', 'mostram que não basta'], ['ga', 'so', 'envolvem'], ['sa', 'so', 'responde à'], ['cri', 'u3', 'continua em']
        ]
      },
      atencao: [
        'Não há consenso sobre o que resolve o problema de Gettier. A competência de Sosa é uma proposta entre várias.',
        'Os exemplos originais de Gettier usam uma premissa falsa (a crença verdadeira é deduzida de uma falsa). Casos posteriores, como os "celeiros falsos", dispensam isso.',
        'Naturalismo metodológico não é o mesmo que ateísmo filosófico (naturalismo ontológico). A ciência adota o primeiro como regra de método.',
        'A pesquisa atribuía ao artigo de Paulo Andrade uma discussão de Müller-Lyer e dos Sistemas 1 e 2. O resumo publicado trata de outra coisa: limites da epistemologia das virtudes e confiança em instituições. Confira ao ler.'
      ],
      ligacoes: [['M01.U01', 'A interpretação de M01.U01 é uma crença; a nova evidência é o que a justifica ou corrige.'], ['M01.U03', 'Avaliar evidências leva a testar hipóteses e a raciocinar com validade.']]
    },

    'M01.U03': {
      essencial: [
        'Antes de avaliar uma afirmação, classifique o tipo de pergunta: empírica (experimental, histórica ou teórica), estética, metafísica ou religiosa. Cada uma se investiga de um jeito.',
        'Hipótese é uma explicação provisória que precisa resistir a testes. Parecer lógica não basta.',
        'Popper: uma teoria científica precisa ser falseável, ou seja, deve ser possível imaginar uma observação que a contradiga.',
        'Confirmar uma previsão não prova a hipótese (seria afirmar o consequente). Refutar usa modus tollens, mas na prática atinge a hipótese junto com hipóteses auxiliares.',
        'Argumento válido não garante conclusão verdadeira: depende também da verdade das premissas.',
        'Kuhn: às vezes a ciência muda de paradigma inteiro, não só acumula dados (geocentrismo → heliocentrismo).',
        'Roteiro de 7 passos: identificar a afirmação, classificar, ver evidências, examinar o método, considerar alternativas, avaliar limites e concluir na medida certa.'
      ],
      conceitos: [
        ['Hipótese', 'Explicação provisória que pode ser posta à prova.'],
        ['Falseabilidade', 'Possibilidade de uma teoria ser contradita por observação (Popper).'],
        ['Validade', 'Propriedade da forma do argumento: se as premissas forem verdadeiras, a conclusão também será.'],
        ['Modus ponens / modus tollens', 'Se p então q; p; logo q. / Se p então q; não q; logo não p. Ambos válidos.'],
        ['Afirmação do consequente', 'Se p então q; q; logo p. Inválido: é o erro de achar que confirmar prova.'],
        ['Condição necessária × suficiente', 'Sem ela não acontece × basta ela para acontecer.'],
        ['Dedução, indução, abdução', 'Garante a conclusão × generaliza da experiência × propõe a melhor explicação.'],
        ['Paradigma', 'Quadro teórico e de modelos de uma área num período (Kuhn).']
      ],
      mapa: {
        nos: [
          { id: 'af', t: 'Afirmação', tipo: 'conceito', c: 1, r: 0 },
          { id: 'tp', t: 'Tipo de pergunta: empírica, estética, metafísica', tipo: 'conceito', c: 1, r: 1 },
          { id: 'hi', t: 'Hipótese (precisa poder falhar)', tipo: 'conceito', c: 1, r: 2 },
          { id: 'ra', t: 'Dedução, indução, abdução (Peirce)', tipo: 'conceito', c: 2, r: 2 },
          { id: 'po', t: 'Popper: falseabilidade', tipo: 'autor', c: 0, r: 2 },
          { id: 'pr', t: 'Previsão testável', tipo: 'conceito', c: 1, r: 3 },
          { id: 'se', t: 'Semmelweis e Hempel', tipo: 'autor', c: 2, r: 3 },
          { id: 'cf', t: 'Confirmação (não prova)', tipo: 'conceito', c: 0, r: 4 },
          { id: 'rf', t: 'Refutação (modus tollens)', tipo: 'conceito', c: 2, r: 4 },
          { id: 'hu', t: 'Hume: limite da indução', tipo: 'autor', c: 0, r: 5 },
          { id: 'cp', t: 'Conclusão proporcional', tipo: 'conceito', c: 1, r: 5 },
          { id: 'dq', t: 'Hipóteses auxiliares (Duhem-Quine)', tipo: 'alerta', c: 2, r: 5 },
          { id: 'ku', t: 'Kuhn: paradigmas', tipo: 'autor', c: 1, r: 6 }
        ],
        arestas: [
          ['af', 'tp', 'primeiro, classificar'], ['tp', 'hi', 'se empírica, formular'], ['ra', 'hi', 'abdução propõe'], ['po', 'hi', 'exige'],
          ['hi', 'pr', 'gera'], ['pr', 'cf', 'se ocorre'], ['pr', 'rf', 'se falha'], ['se', 'rf', 'caso histórico'],
          ['hu', 'cf', 'mostra o limite da'], ['cf', 'cp', 'aumenta a confiança'], ['rf', 'cp', 'elimina alternativa'], ['rf', 'dq', 'atinge também'],
          ['ku', 'cp', 'dentro de um paradigma']
        ]
      },
      atencao: [
        'Afirmar o consequente é inválido na lógica dedutiva. Na ciência, um raciocínio parecido pode ter força abdutiva ou probabilística quando a previsão seria muito improvável sem a hipótese (Chibeni, 2006). São coisas diferentes.',
        'Na ciência, uma previsão que falha refuta o conjunto hipótese + hipóteses auxiliares (instrumento, condições, outras teorias), não a hipótese sozinha (tese de Duhem-Quine).',
        'A implicação da lógica (p → q) não é causalidade. "Se p então q" pode ser verdadeiro sem nenhuma ligação de causa (Castro, 2014).',
        'Hume não usa a expressão "problema da indução": ele analisa a inferência causal baseada no hábito. O nome veio depois (resenha de Araújo, 2011, sobre João Paulo Monteiro).',
        'O caso Semmelweis contado por Hempel é idealizado: deixa de fora a resistência dos colegas e os fatores históricos (Oliveira e Fernandez, 2007).',
        'Falseabilidade é critério filosófico influente, não descrição completa de como a ciência trabalha (ressalva da própria aula).'
      ],
      ligacoes: [['M01.U01', 'O geocentrismo veio de interpretar o movimento aparente do Sol; o heliocentrismo foi uma mudança de paradigma.'], ['M01.U02', 'Testar hipóteses é o modo científico de produzir justificação e reduzir a sorte.']]
    }
  },

  // Autores: nome, datas, unidades, ideia ligada ao curso, obras. origem: aula | pesquisa (pesquisa complementar auditada) | claude.
  autores: [
    { nome: 'Tales de Mileto', datas: 'c. 624–546 a.C.', un: ['M01.U01'], ideia: 'Primeiras explicações naturais e sistemáticas do mundo na Grécia.', obras: ['Nenhum escrito sobreviveu; conhecido por Aristóteles e outros'], origem: 'aula' },
    { nome: 'Platão', datas: 'c. 428–348 a.C.', un: ['M01.U02'], ideia: 'Separou opinião (doxa) de conhecimento (epistēmē). No Teeteto testa três definições de conhecimento e recusa todas.', obras: ['Teeteto', 'Mênon', 'A República'], origem: 'aula' },
    { nome: 'Aristóteles', datas: '384–322 a.C.', un: ['M01.U01', 'M01.U02'], ideia: 'Estudou demonstração, causas e conhecimento científico.', obras: ['Segundos Analíticos', 'Física'], origem: 'aula' },
    { nome: 'Galileu Galilei', datas: '1564–1642', un: ['M01.U01', 'M01.U03'], ideia: 'Observação com instrumentos (telescópio) e experimentação; símbolo da ciência moderna.', obras: ['Sidereus Nuncius (1610)', 'Diálogo sobre os Dois Máximos Sistemas do Mundo (1632)'], origem: 'aula' },
    { nome: 'David Hume', datas: '1711–1776', un: ['M01.U03'], ideia: 'A inferência de causa e efeito vem do hábito e não pode ser justificada só pela razão.', obras: ['Investigação sobre o entendimento humano (1748), Seções IV e V'], origem: 'pesquisa' },
    { nome: 'Ignaz Semmelweis', datas: '1818–1865', un: ['M01.U03'], ideia: 'Testou hipóteses rivais sobre a febre puerperal e mostrou o efeito de lavar as mãos.', obras: ['Caso estudado por Hempel e por Oliveira e Fernandez (2007)'], origem: 'pesquisa' },
    { nome: 'Charles Sanders Peirce', datas: '1839–1914', un: ['M01.U03'], ideia: 'Abdução (propor a melhor explicação), dedução e indução como etapas da investigação.', obras: ['Collected Papers (escritos reunidos)', 'Exposição em português: Silveira (1989)'], origem: 'pesquisa' },
    { nome: 'Franz Carl Müller-Lyer', datas: '1857–1916', un: ['M01.U01'], ideia: 'Descreveu a ilusão das linhas com setas (1889).', obras: ['Ilusão de Müller-Lyer'], origem: 'pesquisa' },
    { nome: 'Karl Popper', datas: '1902–1994', un: ['M01.U03'], ideia: 'Falseabilidade como critério de ciência; confirmações não provam, refutações ensinam.', obras: ['A Lógica da Pesquisa Científica (1934)'], origem: 'aula' },
    { nome: 'Carl Hempel', datas: '1905–1997', un: ['M01.U03'], ideia: 'Usou o caso Semmelweis como modelo do método hipotético-dedutivo.', obras: ['Filosofia da Ciência Natural (1966)'], origem: 'pesquisa' },
    { nome: 'Akira Kurosawa', datas: '1910–1998', un: ['M01.U01', 'M01.U02'], ideia: 'Em Rashomon, quatro relatos incompatíveis do mesmo fato.', obras: ['Rashomon (1950)'], origem: 'pesquisa' },
    { nome: 'Thomas Kuhn', datas: '1922–1996', un: ['M01.U03'], ideia: 'Paradigmas e revoluções científicas.', obras: ['A Estrutura das Revoluções Científicas (1962)'], origem: 'aula' },
    { nome: 'Peter Wason', datas: '1924–2003', un: ['M01.U03'], ideia: 'Tarefa de seleção: tendemos a buscar confirmação e esquecer o modus tollens.', obras: ['Tarefa de seleção (1966)'], origem: 'pesquisa' },
    { nome: 'Edmund Gettier', datas: '1927–2021', un: ['M01.U02'], ideia: 'Crença verdadeira e justificada não basta para conhecimento.', obras: ['Is Justified True Belief Knowledge? (1963), traduções de A. N. Pontes e de Célia Teixeira'], origem: 'aula' },
    { nome: 'Ernest Sosa', datas: 'n. 1940', un: ['M01.U02'], ideia: 'Conhecimento como acerto que manifesta competência (epistemologia das virtudes).', obras: ['Exposição em português: Etcheverry (2021)'], origem: 'pesquisa' },
    { nome: 'Elliott Sober', datas: 'n. 1948', un: ['M01.U02', 'M01.U03'], ideia: 'Textos didáticos sobre conhecimento e sobre a tese cética de Hume.', obras: ['O que é o conhecimento? (trad. 2002)', 'A tese céptica de Hume acerca da indução (trad. 2004)'], origem: 'pesquisa' },
    { nome: 'Norman Swartz', datas: '', un: ['M01.U03'], ideia: 'Condições necessárias e suficientes explicadas com exemplos.', obras: ['Os conceitos de condições necessárias e condições suficientes (1997; trad. 2026)'], origem: 'pesquisa' },
    { nome: 'Stephen Law', datas: '', un: ['M01.U03'], ideia: 'Do problema da indução de Hume ao falsificacionismo de Popper.', obras: ['Indução e filosofia da ciência (trad. 2008)'], origem: 'pesquisa' },
    { nome: 'Silvio Seno Chibeni', datas: '', un: ['M01.U03'], ideia: 'Quando um raciocínio com forma de afirmação do consequente ainda dá apoio a uma teoria.', obras: ['Afirmando o conseqüente (2006)'], origem: 'pesquisa' },
    { nome: 'Marcus V. C. Baldo e Hamilton Haddad', datas: '', un: ['M01.U01'], ideia: 'Percepção como construção ativa; ilusões como janela para estudá-la.', obras: ['Ilusões: o olho mágico da percepção (2003)'], origem: 'pesquisa' },
    { nome: 'André Abath', datas: '', un: ['M01.U01', 'M01.U02'], ideia: 'Relação entre experiência perceptual e crença.', obras: ['Crença e Percepção (2014)'], origem: 'pesquisa' },
    { nome: 'Luís Estevinha Rodrigues', datas: '', un: ['M01.U02'], ideia: 'Roteiro do debate sobre a definição de conhecimento depois de Gettier.', obras: ['Conhecimento (2013)'], origem: 'pesquisa' },
    { nome: 'Eduardo Castro', datas: '', un: ['M01.U03'], ideia: 'Panorama das teorias da causalidade.', obras: ['Causalidade (2014)'], origem: 'pesquisa' },
    { nome: 'Álvaro Nunes', datas: '', un: ['M01.U03'], ideia: 'Validade formal × verdade; guia do empirismo de Hume.', obras: ['Validade formal e verdade (2015)', 'O empirismo de David Hume (2015)'], origem: 'pesquisa' },
    { nome: 'Rodrigo Rocha Silveira', datas: '', un: ['M01.U02'], ideia: 'Caracterização e avaliação do naturalismo filosófico.', obras: ['Natureza, ciência e religião: uma avaliação do naturalismo (2014)'], origem: 'pesquisa' }
  ],

  // Resumos das obras da Biblioteca (id do material → resumo). Base: resumo publicado, página ou trechos (V2).
  resumos: {
    'm-ime-metodo': 'Slides de Renato Vicente (EACH-USP, 2008). Apresentam o conhecimento científico como o mais confiável e o método como princípios gerais: hipóteses, previsões, experimentos, teste com dados e parcimônia. Percorrem a história do método de Aristóteles a Newton, incluindo pensadores islâmicos e medievais, e terminam nos limites: o problema da indução e a tese de Duhem-Quine.',
    'm-usp-teeteto': 'Tese "Conhecimento e memória no Teeteto de Platão" (Luciano Ferreira de Souza, FFLCH-USP, 2016), que traz a tradução integral do diálogo. No Teeteto, Sócrates examina três definições de conhecimento (percepção; opinião verdadeira; opinião verdadeira acompanhada de explicação) e recusa as três. O diálogo termina sem resposta, mas é a origem da ideia de crença verdadeira justificada. A página da USP dá acesso ao arquivo; o uso é só para estudo.',
    'm-gettier-pt': 'Tradução de André Nascimento Pontes (UFAM) do artigo de Gettier (1963), publicada na revista Perspectiva Filosófica (UFPE). Em três páginas, Gettier apresenta dois casos em que alguém tem crença verdadeira e justificada, mas acerta por coincidência: a crença verdadeira é deduzida de uma crença falsa. Conclusão: a definição clássica não dá condições suficientes para conhecer.',
    'm-pucrio-gettier': 'Capítulo de dissertação da PUC-Rio que caracteriza o problema de Gettier: crença verdadeira e bem justificada cujo acerto é coincidência. Discute Thalberg, Lehrer, Fogelin, Sosa e Plantinga, mostra que os primeiros exemplos dependiam de premissas falsas e que casos posteriores evitam isso, e separa respostas internalistas (desempenho responsável do sujeito) de externalistas (condições favoráveis do ambiente).',
    'm-unesp-falsif': 'Texto do curso Redefor/UNESP (2011) sobre o falsificacionismo de Popper: uma teoria é científica se puder ser refutada por testes empíricos. "Todos os cisnes são brancos" é falsificável; "todo cisne branco é branco" não. O método consiste em propor hipóteses, testá-las e eliminar as refutadas, sem chegar a certezas definitivas. O autor estende essa atitude crítica a outras áreas.',
    'm-unesp-ebook': 'Livro digital gratuito da Coleção Temas de Formação (UNESP), volume 1, Filosofia, em oito partes. Para o M01 interessam a Parte II, Teoria do Conhecimento (problemas centrais, papel da observação, modos de justificação), e a Parte VIII, Lógica e Filosofia da Ciência (lógica como cálculo do raciocínio, falsificacionismo, noção de modelo, epistemologia genética). Bom para consulta por capítulo.',
    'pc-ilusoes': 'Artigo de Baldo e Haddad (USP, 2003). A percepção é construção ativa do sistema nervoso, ligada ao ambiente mas não cópia fiel dele. Por ser ambígua, pode produzir percepções diferentes do mesmo estímulo: as ilusões. Elas não são falhas, e sim efeitos dos mesmos mecanismos da percepção comum, com origens ópticas, sensoriais ou cognitivas. Por isso servem para estudar a fisiologia da percepção e sua relação com a ação.',
    'pc-sober-conhecimento': 'Texto didático de Elliott Sober (trad. 2002). Mostra que conhecer exige crença, verdade e justificação, e usa contraexemplos do tipo Gettier para mostrar que essas três condições juntas ainda não bastam.',
    'pc-validade-verdade': 'Álvaro Nunes (2015) mostra, com contraexemplos, que uma forma válida não garante premissas nem conclusão verdadeiras. Só proposições são verdadeiras ou falsas; argumentos são válidos ou inválidos.',
    'pc-swartz-condicoes': 'Norman Swartz (1997, trad. 2026) define condição necessária (sem ela não acontece) e condição suficiente (basta ela), com exemplos e exercícios, e mostra que as duas noções são recíprocas: se A é suficiente para B, B é necessária para A.',
    'pc-ruas-condicoes': 'Paulo Ruas (2022) usa o exemplo do triângulo para mostrar como condições necessárias e suficientes definem exatamente um conceito e como se escrevem em condicionais (se… então) e bicondicionais (se e somente se).',
    'pc-ufmg-logica': 'Slides de Antonio Loureiro (DCC/UFMG). Proposições e conectivos, tabelas-verdade e equivalências (De Morgan), condicional e suas formas (contrapositiva equivalente; recíproca e inversa não), bicondicional e condições necessárias e suficientes, argumentos válidos e inválidos, regras de inferência (modus ponens, modus tollens e outras) e as falácias da afirmação do consequente e da negação do antecedente.',
    'pc-sober-hume': 'Elliott Sober (trad. 2004) expõe a tese cética de Hume: previsões e generalizações a partir da experiência não podem ser justificadas racionalmente, porque dependem de supor que a natureza é uniforme, e essa suposição não pode ser justificada sem andar em círculo.',
    'pc-law-inducao': 'Stephen Law (trad. 2008) apresenta o problema da indução, do ceticismo de Hume sobre inferir o futuro a partir do passado até a resposta de Popper (falsificacionismo) e os limites dessa resposta.',
    'pc-abath': 'Verbete de André Abath (2014). Discute duas posições sobre percepção e crença: o reducionismo (experiências perceptuais são certas formas de crer) e o não reducionismo (não são, mas dependem de crenças sobre o mundo). Avalia se resistem à visão de que a experiência perceptual é independente das crenças, como sugerem ilusões que persistem mesmo quando sabemos que são ilusões. Cita Armstrong, A. D. Smith e Dretske.',
    'pc-andrade': 'Paulo Andrade (Filosofia Unisinos, 2026). Argumenta que a epistemologia das virtudes tem limites diante dos "poluentes epistêmicos", informações duvidosas que parecem legítimas. Vieses cognitivos inconscientes levam a aceitar o que confirma nossas crenças; muitas crenças vêm de processos enviesados, não de virtudes. A saída proposta é recuperar a confiança nas instituições que produzem conhecimento e nos especialistas.',
    'pc-rodrigues-conhecimento': 'Verbete de Luís Estevinha Rodrigues (2013). Parte de Parmênides e Platão, mostra como o problema de Gettier, nos anos 1960, derrubou a definição tripartida e abriu a busca por uma análise adequada, e oferece um roteiro curto de um debate que muitos consideram ainda em aberto.',
    'pc-etcheverry': 'Kátia Etcheverry (2021) examina a teoria de Ernest Sosa: conhecimento é crença verdadeira creditável às competências do agente. Discute contraexemplos que põem em dúvida se essa condição é necessária ou suficiente, e defende que a ideia de "manifestação" da competência responde a eles sem precisar acrescentar uma condição antissorte (como a de Pritchard).',
    'pc-silveira-naturalismo': 'Dissertação de Rodrigo Rocha Silveira (UnB, 2014). Caracteriza o naturalismo na filosofia analítica por duas faces: aproximar filosofia e ciência e opor filosofia e religião. Ao longo do texto separa a face metodológica (a ciência como caminho de conhecimento) da ontológica (só existe o que a ciência reconhece). Avalia quatro argumentos antinaturalistas (Lewis, Plantinga, Nagel e Rea) e conclui que eles pedem repensar o naturalismo como ortodoxia. Leia o sumário e as seções de definição.',
    'pc-semmelweis': 'Oliveira e Fernandez (2007) analisam o relato de Hempel sobre Semmelweis, que descobriu a causa da febre puerperal e como preveni-la. O relato é correto, mas resumido demais, e as omissões favorecem uma imagem idealizada (positivista) da ciência. Os autores recuperam o que ficou de fora: a resistência à teoria e as dificuldades de Semmelweis.',
    'pc-chibeni': 'Silvio Seno Chibeni (2006) parte da acusação de Laudan de que o realismo científico comete a falácia da afirmação do consequente e a compara com o "argumento do milagre" de Putnam. Reconhece a forma parecida com a falácia, mas sustenta que, em circunstâncias especiais, o argumento expressa uma intuição epistemológica legítima, e responde a críticas antirrealistas.',
    'pc-castro-causalidade': 'Verbete de Eduardo Castro (2014) com o mapa das teorias da causalidade: regularistas (Hume, Mackie), contrafactuais (Lewis), probabilísticas (Reichenbach, Lewis, Menzies) e de processos causais (Salmon, Dowe). Trata de problemas como a preempção e a direção da causa.',
    'pc-comciencia-galileu': 'Alfredo Tiomno Tolmasquim (ComCiência, 2014) discute se o método de Galileu era indutivo ou dedutivo e mostra que Einstein foi acusado de especulativo. Conclui que essas disputas perderam força porque a ciência usa vários métodos ao mesmo tempo.',
    'pc-ensaio-erros': 'Rodrigues e Firme (2026) analisam o que quatro licenciandos em Química pensam sobre a natureza da ciência e o erro científico, usando a taxonomia de erros de Douglas Allchin (amostra, observação, conceituais, discursivos). Encontram visões centradas na comprovação experimental e o erro visto como etapa rumo à verdade.',
    'pc-physis-risco': 'Almeida-Filho e Coutinho (2007) defendem rever o conceito de risco na epidemiologia. Partem de Aristóteles e Pascal sobre causalidade e contingência, criticam o risco como explicação do processo saúde-doença e propõem ligá-lo à teoria da complexidade (emergência, não linearidade).',
    'pc-f-rashomon': 'Filme de Akira Kurosawa (1950). Um crime na floresta é contado por quatro pessoas, com versões incompatíveis. Serve para separar limites dos sentidos, memória e interesses de cada testemunha, e para perguntar se a discordância prova que não houve um fato ou só que as evidências não bastam. É ficção.',
    'pc-gettier-teixeira': 'Outra tradução do artigo de Gettier (1963), por Célia Teixeira, em português de Portugal. Mesmo conteúdo da tradução de Pontes: dois casos de crença verdadeira justificada que não é conhecimento.',
    'pc-nunes-hume': 'Álvaro Nunes (2015) apresenta o empirismo de Hume: impressões (vivas) e ideias (cópias mais fracas); relações de ideias, conhecidas a priori, e questões de fato, só pela experiência; e a ideia de conexão necessária entre causa e efeito, que não vem da razão nem de uma impressão, mas do hábito. Serve de guia para as Seções IV e V da Investigação.',
    'pc-kriterion-hume': 'Resenha de Anice Lima de Araújo (2011) do livro "Hume e a Epistemologia" de João Paulo Monteiro. Destaca a tese de que Hume não trata do "problema da indução", e sim do problema da causação, critica a leitura de Russell e explica o hábito como princípio por trás das inferências causais.',
    'pc-peirce': 'Lauro Frederico Barbosa da Silveira (1989) apresenta a ciência como semiótica em Peirce. Abdução e dedução formam uma possibilidade lógica geral; a indução mede com que frequência as consequências previstas se confirmam nos fatos.'
  }
};
