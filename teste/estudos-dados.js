// TriLingua — Estudos (versão de teste)
// Conteúdo do curso. Este é o arquivo atualizado a cada aula nova.
// Dados pessoais (notas, prazos, anotações) NÃO ficam aqui: ficam só no aparelho.
window.ESTUDOS = {
  curso: 'Universidade Pessoal',
  cadernoUrl: 'https://claude.ai/artifact/Q3ykP44DVsLHN55kYHu5nc',
  atualizado: '2026-12-03',

  aulas: [
    {
      id: 'u001-e1',
      aula: 'Aula 001', etapa: 'Etapa 1',
      titulo: 'Como compreendemos a realidade?',
      area: 'Filosofia — Epistemologia',
      ideia: 'O que percebemos não é necessariamente o que existe. Conhecimento confiável vem de separar realidade, percepção e interpretação e de corrigir interpretações com evidências.',
      pontos: [
        'Realidade é o que existe; percepção é o que os sentidos captam; interpretação é o sentido que damos ao que percebemos.',
        'O Sol parece se mover, mas é a rotação da Terra que causa esse movimento aparente.',
        'No casaco no escuro, a realidade não mudou: a interpretação errou e a nova evidência (a luz) a corrigiu.',
        'O conhecimento é muito anterior à ciência: fogo, ferramentas, plantas comestíveis e estações já eram conhecidos na pré-história.',
        'Ciência é uma forma historicamente desenvolvida e metodologicamente organizada de produzir conhecimento.',
        'A ciência tem três marcas: transparência, crítica e revisabilidade.'
      ],
      perguntas: [
        { q: 'Qual a diferença entre percepção e interpretação? Dê um exemplo seu.', a: 'Percepção é o que os sentidos captam e organizam; interpretação é o significado que damos a isso. Ex.: ouvir um barulho na porta (percepção) e achar que é visita (interpretação).' },
        { q: 'Por que vemos o Sol "se mover" no céu?', a: 'Porque a Terra gira em torno do próprio eixo (rotação). O movimento do Sol é aparente.' },
        { q: 'No caso do casaco no escuro, o que mudou quando a luz acendeu: a realidade, a percepção ou a interpretação?', a: 'Só a interpretação. A realidade continuou sendo um casaco, e a experiência de ver uma forma foi real.' },
        { q: 'Cite três coisas que humanos pré-históricos descobriram sem ciência institucionalizada.', a: 'Quaisquer três entre: plantas comestíveis, animais perigosos, controle do fogo, migração dos animais, mudança das estações, materiais para ferramentas.' },
        { q: 'Quais são as três marcas da ciência acrescentadas na correção da Etapa 1?', a: 'Transparência, crítica e revisabilidade.' }
      ]
    },
    {
      id: 'u001-e2',
      aula: 'Aula 001', etapa: 'Etapa 2',
      titulo: 'Verdade, crença, justificação e evidência',
      area: 'Filosofia — Epistemologia',
      ideia: 'Acreditar não basta para conhecer. Conhecimento exige que a afirmação seja verdadeira e que existam boas razões (justificação) apoiadas em evidências.',
      pontos: [
        'Crença é o que alguém considera verdadeiro; verdade é a afirmação corresponder aos fatos; evidência é o dado que apoia; justificação são as razões.',
        'Definição clássica: conhecimento é crença verdadeira justificada (C ∧ V ∧ J).',
        'Acertar por acaso não é saber.',
        'Problema de Gettier (1963): crença verdadeira e justificada que ainda assim não parece conhecimento.',
        'Platão separou opinião (doxa) de conhecimento (epistēmē).',
        'Quantidade de evidências não é qualidade: avalie qualidade, relevância, independência, replicabilidade e limitações.'
      ],
      perguntas: [
        { q: 'De onde vem a palavra "epistemologia"?', a: 'Do grego epistēmē (conhecimento) + lógos (estudo, discurso).' },
        { q: 'O que Platão chamava de doxa e de epistēmē?', a: 'Doxa é opinião; epistēmē é conhecimento.' },
        { q: 'Dê um exemplo de afirmação verdadeira que só vale sob certas condições.', a: '"A água pura congela a cerca de 0 °C" só vale sob pressão atmosférica normal.' },
        { q: 'Por que uma previsão com satélite e modelos é mais bem fundamentada do que "vai chover porque as nuvens estão escuras"?', a: 'Porque usa mais evidências e de melhor qualidade (satélite, umidade, pressão, temperatura, modelos). Ainda não dá certeza, mas a conclusão fica mais bem fundamentada.' },
        { q: 'O que significa o símbolo ∧ na fórmula do conhecimento?', a: '"E": as três condições (crença, verdade e justificação) precisam valer ao mesmo tempo.' },
        { q: '500 relatos sem grupo de controle ou 1 estudo bem planejado: qual vale mais e por quê?', a: 'O estudo bem planejado. Quantidade não é qualidade: ele tem grupo de controle, amostra adequada, estatística e pode ser verificado de forma independente.' }
      ]
    },
    {
      id: 'u001-e3',
      aula: 'Aula 001', etapa: 'Etapa 3',
      titulo: 'Como distinguir conhecimento confiável de opinião?',
      area: 'Filosofia — Epistemologia e Filosofia da Ciência',
      ideia: 'Antes de avaliar uma afirmação, descubra que tipo de pergunta ela responde. Hipóteses precisam poder falhar diante dos fatos (Popper), as conclusões têm graus de confiança, e às vezes a ciência muda de paradigma inteiro (Kuhn).',
      pontos: [
        'Afirmações empíricas, estéticas e metafísicas se investigam de jeitos diferentes.',
        'Hipótese é uma explicação provisória que precisa resistir à investigação.',
        'Popper: uma teoria científica deve ser falseável. Um cisne negro contradiz "todos os cisnes são brancos".',
        'Confirmação favorece uma hipótese, mas não a prova de forma definitiva.',
        'Kuhn (1962): a ciência às vezes muda por troca de paradigma, como do geocentrismo ao heliocentrismo.',
        'Roteiro de 7 passos: afirmação, tipo, evidências, método, alternativas, limitações, conclusão proporcional.'
      ],
      perguntas: [
        { q: '"A pizza de Nápoles é a mais gostosa do mundo." Que tipo de afirmação é e como se investiga?', a: 'Estética: "mais gostosa" é juízo de gosto. Investiga-se por experiência, interpretação e critérios estéticos, não por medição.' },
        { q: 'No experimento das plantas e da luz, o que precisa ficar igual e o que muda?', a: 'Ficam iguais água, solo, temperatura e espécie; muda só a exposição à luz.' },
        { q: 'Qual a diferença entre confirmação e previsão?', a: 'Confirmação é evidência que favorece a hipótese; previsão é o resultado que a teoria permite antecipar antes de observar.' },
        { q: 'Por que "minha família sempre comeu e faz bem" não basta para uma conclusão geral?', a: 'É a experiência de poucas pessoas, sem comparação nem controle de outros fatores. Serve como ponto de partida, não como conclusão geral.' },
        { q: 'Quais são os 7 passos do roteiro de investigação, em ordem?', a: 'Identificar a afirmação, classificar a questão, identificar as evidências, examinar o método, considerar alternativas, avaliar as limitações, formular uma conclusão proporcional.' }
      ]
    }
  ],

  glossario: [
    { t: 'Afirmação empírica', d: 'Afirmação que se verifica por experiência, experimentos e medições.', e: 'u001-e3' },
    { t: 'Afirmação estética', d: 'Afirmação sobre beleza ou gosto; avaliada por experiência, interpretação e critérios estéticos.', e: 'u001-e3' },
    { t: 'Afirmação metafísica ou religiosa', d: 'Afirmação sobre o que está além do que se pode observar; avaliada por argumentação filosófica e teologia.', e: 'u001-e3' },
    { t: 'Causalidade', d: 'Quando um fato realmente provoca outro (causa e efeito).', e: 'u001-e2' },
    { t: 'Ceticismo', d: 'Corrente que questiona se é possível ter conhecimento seguro e quais justificativas bastam.', e: 'u001-e1' },
    { t: 'Ciência', d: 'Forma historicamente desenvolvida e metodologicamente organizada de produzir conhecimento.', e: 'u001-e1' },
    { t: 'Conclusão', d: 'Resultado de um raciocínio a partir de informações e premissas.', e: 'u001-e1' },
    { t: 'Confirmação', d: 'Evidência que favorece uma hipótese, sem prová-la de forma definitiva.', e: 'u001-e3' },
    { t: 'Conhecimento (definição clássica)', d: 'Crença verdadeira justificada: C ∧ V ∧ J.', e: 'u001-e2' },
    { t: 'Conhecimento científico', d: 'Investigação sistemática que usa evidências e métodos adequados.', e: 'u001-e1' },
    { t: 'Conhecimento empírico', d: 'Saber que vem da experiência do dia a dia.', e: 'u001-e1' },
    { t: 'Correlação', d: 'Dois fatos que aparecem juntos, sem que um necessariamente cause o outro.', e: 'u001-e2' },
    { t: 'Crença', d: 'Aquilo que uma pessoa considera verdadeiro.', e: 'u001-e2' },
    { t: 'Crítica (na ciência)', d: 'Toda afirmação precisa estar aberta ao questionamento.', e: 'u001-e1' },
    { t: 'Doxa', d: 'Palavra grega para opinião; Platão a opõe a epistēmē.', e: 'u001-e2' },
    { t: 'Empirismo', d: 'Corrente que vê a experiência e a observação como fontes fundamentais do conhecimento.', e: 'u001-e1' },
    { t: 'Epistēmē', d: 'Palavra grega para conhecimento.', e: 'u001-e2' },
    { t: 'Epistemologia', d: 'Área da filosofia que estuda o conhecimento: o que é, como se justifica e seus limites.', e: 'u001-e2' },
    { t: 'Evidência', d: 'Informação ou dado que dá suporte para avaliar uma afirmação.', e: 'u001-e2' },
    { t: 'Falseabilidade', d: 'Critério de Popper: uma teoria científica deve admitir alguma observação possível que a contradiga.', e: 'u001-e3' },
    { t: 'Grupo de controle', d: 'Grupo que não recebe o tratamento testado, usado para comparação.', e: 'u001-e2' },
    { t: 'Hipótese', d: 'Explicação provisória que pode ser posta à prova por uma investigação.', e: 'u001-e3' },
    { t: 'Idealismo', d: 'Correntes que dão papel fundamental à mente, às ideias ou à consciência na realidade.', e: 'u001-e1' },
    { t: 'Independência (da evidência)', d: 'Evidências vindas de fontes ou investigações que não dependem umas das outras.', e: 'u001-e2' },
    { t: 'Interpretação', d: 'Significado que damos ao que percebemos, usando conhecimentos e crenças.', e: 'u001-e1' },
    { t: 'Justificação', d: 'As razões que sustentam uma crença ou afirmação.', e: 'u001-e2' },
    { t: 'Modelo geocêntrico', d: 'Modelo em que a Terra ocupa o centro do cosmos.', e: 'u001-e3' },
    { t: 'Modelo heliocêntrico', d: 'Modelo em que a Terra é um planeta que orbita o Sol.', e: 'u001-e3' },
    { t: 'Movimento aparente', d: 'Movimento que parece acontecer, mas é causado pelo movimento do observador (ex.: o Sol no céu).', e: 'u001-e1' },
    { t: 'Observação', d: 'Ato de examinar um fenômeno com os sentidos e, muitas vezes, com instrumentos.', e: 'u001-e1' },
    { t: 'Opinião', d: 'Afirmação que pode ser razoável, mas não está suficientemente justificada.', e: 'u001-e3' },
    { t: 'Paradigma', d: 'Para Kuhn, a estrutura teórica e os modelos que orientam uma área; sua troca muda a compreensão da área inteira.', e: 'u001-e3' },
    { t: 'Percepção', d: 'Processo em que sentidos e cérebro recebem e organizam informações do ambiente.', e: 'u001-e1' },
    { t: 'Previsão', d: 'Resultado que uma teoria permite antecipar.', e: 'u001-e3' },
    { t: 'Problema de Gettier', d: 'Casos de crença verdadeira e justificada que ainda assim não parecem conhecimento (Gettier, 1963).', e: 'u001-e2' },
    { t: 'Qualidade (da evidência)', d: 'Dados obtidos por procedimentos confiáveis.', e: 'u001-e2' },
    { t: 'Racionalismo', d: 'Corrente que dá à razão o papel central na construção e justificação do conhecimento.', e: 'u001-e1' },
    { t: 'Realidade', d: 'Aquilo que existe, independentemente da nossa opinião.', e: 'u001-e1' },
    { t: 'Realismo filosófico', d: 'Corrente que afirma existir uma realidade independente das nossas representações mentais.', e: 'u001-e1' },
    { t: 'Refutação', d: 'Evidência que contradiz uma hipótese.', e: 'u001-e3' },
    { t: 'Relevância (da evidência)', d: 'Os dados respondem de fato à pergunta investigada.', e: 'u001-e2' },
    { t: 'Replicabilidade', d: 'Um novo estudo, com novos dados, chega a resultados consistentes com o original.', e: 'u001-e2' },
    { t: 'Reprodutibilidade', d: 'Refazer a análise com os mesmos dados e métodos e obter o mesmo resultado.', e: 'u001-e2' },
    { t: 'Revisabilidade', d: 'Conclusões podem mudar quando surgem evidências melhores.', e: 'u001-e1' },
    { t: 'Revisão', d: 'Mudança de uma explicação diante de novos dados.', e: 'u001-e3' },
    { t: 'Rotação', d: 'Giro da Terra em torno do próprio eixo; causa o dia, a noite e o movimento aparente do Sol.', e: 'u001-e1' },
    { t: 'Suspensão do julgamento', d: 'Não afirmar nem negar algo por falta de razões suficientes ("não sei").', e: 'u001-e2' },
    { t: 'Transparência (na ciência)', d: 'Outros pesquisadores precisam poder entender como a conclusão foi alcançada.', e: 'u001-e1' },
    { t: 'Variável controlada', d: 'Fator mantido igual no experimento para não interferir no resultado.', e: 'u001-e3' },
    { t: 'Verdade', d: 'Propriedade de uma afirmação que corresponde aos fatos, segundo uma concepção de verdade.', e: 'u001-e2' }
  ],

  biblioteca: [
    { id: 'b-platao-teeteto', autor: 'Platão', titulo: 'Teeteto', ano: 'c. 369 a.C.', tipo: 'Diálogo', citadoEm: 'u001-e2', porque: 'O diálogo em que Platão pergunta o que é conhecimento; dele vem a ideia de "crença verdadeira com justificação".' },
    { id: 'b-aristoteles-analiticos', autor: 'Aristóteles', titulo: 'Segundos Analíticos', ano: 'séc. IV a.C.', tipo: 'Tratado', citadoEm: 'u001-e2', porque: 'Onde Aristóteles trata de demonstração e de conhecimento científico.' },
    { id: 'b-galileu-dialogo', autor: 'Galileu Galilei', titulo: 'Diálogo sobre os Dois Máximos Sistemas do Mundo', ano: '1632', tipo: 'Livro', citadoEm: 'u001-e1', porque: 'A defesa do heliocentrismo que marca o início da ciência moderna.' },
    { id: 'b-popper-logica', autor: 'Karl Popper', titulo: 'A Lógica da Pesquisa Científica', ano: '1934', tipo: 'Livro', citadoEm: 'u001-e3', porque: 'Onde Popper apresenta a falseabilidade como critério de ciência.' },
    { id: 'b-kuhn-estrutura', autor: 'Thomas Kuhn', titulo: 'A Estrutura das Revoluções Científicas', ano: '1962', tipo: 'Livro', citadoEm: 'u001-e3', porque: 'Paradigmas e revoluções científicas; citado diretamente pela aula.' },
    { id: 'b-gettier-1963', autor: 'Edmund Gettier', titulo: 'Is Justified True Belief Knowledge?', ano: '1963', tipo: 'Artigo', citadoEm: 'u001-e2', porque: 'Artigo de 3 páginas que questionou a definição clássica de conhecimento.' }
  ]
};
