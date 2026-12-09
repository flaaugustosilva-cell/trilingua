// Universidade Pessoal — Aula 001 (registro anterior ao Currículo Progressivo)
// Conteúdo do curso. Este é o arquivo atualizado a cada aula nova.
// Dados pessoais (notas, prazos, anotações) NÃO ficam aqui: ficam só no aparelho.
window.ESTUDOS = {
  curso: 'Universidade Pessoal',
  cadernoUrl: 'caderno/',
  atualizado: '2026-12-03',

  aulas: [
    {
      id: 'u001-e1',
      mapa: 'caderno/mapa-u001-e1.svg',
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
      mapa: 'caderno/mapa-u001-e2.svg',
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
      mapa: 'caderno/mapa-u001-e3.svg',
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

  // Materiais: vídeo-aulas, textos, artigos e livros sobre cada etapa. Só links conferidos.
  // tipo: Vídeo | Texto | Artigo | Livro | Enciclopédia · idioma: PT | EN · gratis: acesso livre e legal
  materiais: [
    { id: 'm-cc-knowledge', tipo: 'Vídeo', titulo: 'The Meaning of Knowledge (Crash Course Philosophy #7)', autor: 'Crash Course / PBS', idioma: 'EN', gratis: true, etapas: ['u001-e1', 'u001-e2'],
      url: 'https://thecrashcourse.com/courses/the-meaning-of-knowledge-crash-course-philosophy-7/',
      porque: 'Vídeo curto sobre crença, justificação e a definição tradicional de conhecimento, terminando nos casos de Gettier. Bom também para treinar o inglês.' },
    { id: 'm-cc-popper', tipo: 'Vídeo', titulo: 'Karl Popper, ciência e pseudociência (Crash Course Philosophy)', autor: 'Crash Course / PBS', idioma: 'EN', gratis: true, etapas: ['u001-e3'],
      url: 'https://www.youtube.com/results?search_query=Crash+Course+Philosophy+Karl+Popper+science+pseudoscience', busca: true,
      porque: 'Episódio da mesma série sobre Popper e a diferença entre ciência e pseudociência. O link abre a busca no YouTube.' },
    { id: 'm-ime-metodo', tipo: 'Texto', titulo: 'Método Científico (slides de aula)', autor: 'Renato Vicente (EACH-USP)', idioma: 'PT', gratis: true, etapas: ['u001-e1', 'u001-e3'],
      url: 'https://www.ime.usp.br/~rvicente/MetodoCientifico.pdf',
      porque: 'Começa com as mesmas perguntas do curso: o que é conhecimento confiável, como obtê-lo e quais os limites do método científico.' },
    { id: 'm-ufs-fisica3', tipo: 'Texto', titulo: 'O método científico moderno (Introdução à Física, Aula 3)', autor: 'CESAD / UFS', idioma: 'PT', gratis: true, etapas: ['u001-e1', 'u001-e3'],
      url: 'https://cesad.ufs.br/ORBI/public/uploadCatalago/16494516022012Introducao_a_Fisica_Aula_3.pdf',
      porque: 'Aula universitária que liga o método científico à física: experimento, teoria e diferença entre ciência e pseudociência.' },
    { id: 'm-gutenberg-teeteto', tipo: 'Livro', titulo: 'Theaetetus (Teeteto)', autor: 'Platão, trad. Benjamin Jowett', ano: 'c. 369 a.C.', idioma: 'EN', gratis: true, etapas: ['u001-e1', 'u001-e2'],
      url: 'https://www.gutenberg.org/ebooks/1726',
      porque: 'O diálogo testa a ideia de que conhecimento é percepção (Etapa 1) e depois a de crença verdadeira com explicação (Etapa 2). Domínio público.' },
    { id: 'm-usp-teeteto', tipo: 'Livro', titulo: 'Teeteto: tradução integral (anexa a uma tese da USP)', autor: 'Tese de doutorado, FFLCH-USP', idioma: 'PT', gratis: true, etapas: ['u001-e1', 'u001-e2'],
      url: 'https://teses.usp.br/teses/disponiveis/8/8143/tde-14022017-100758/en.php',
      porque: 'Tese sobre a memória no Teeteto que traz a tradução completa do diálogo para o português.' },
    { id: 'm-gettier-pt', tipo: 'Artigo', titulo: 'Conhecimento é crença verdadeira justificada?', autor: 'Edmund Gettier, trad. André Nascimento Pontes', ano: '1963 (trad. 2013)', idioma: 'PT', gratis: true, etapas: ['u001-e2'],
      url: 'https://periodicos.ufpe.br/revistas/index.php/perspectivafilosofica/article/view/230219',
      porque: 'Tradução para o português do artigo original de 3 páginas, publicada na revista Perspectiva Filosófica (UFPE).' },
    { id: 'm-iep-gettier', tipo: 'Enciclopédia', titulo: 'Gettier Problems', autor: 'Internet Encyclopedia of Philosophy', idioma: 'EN', gratis: true, etapas: ['u001-e2'],
      url: 'https://iep.utm.edu/Gettier/',
      porque: 'Explicação didática dos casos de Gettier e das tentativas de resposta. Enciclopédia acadêmica revisada.' },
    { id: 'm-sep-knowledge', tipo: 'Enciclopédia', titulo: 'The Analysis of Knowledge', autor: 'Stanford Encyclopedia of Philosophy', idioma: 'EN', gratis: true, etapas: ['u001-e2'],
      url: 'https://plato.stanford.edu/entries/knowledge-analysis/',
      porque: 'Texto de referência sobre a definição de conhecimento como crença verdadeira justificada. Nível avançado.' },
    { id: 'm-pucrio-gettier', tipo: 'Texto', titulo: 'Caracterização do Problema de Gettier (capítulo de dissertação)', autor: 'PUC-Rio', idioma: 'PT', gratis: true, etapas: ['u001-e2'],
      url: 'https://www.maxwell.vrac.puc-rio.br/17904/17904_3.PDF',
      porque: 'Capítulo em português que apresenta o problema de Gettier com calma, passo a passo.' },
    { id: 'm-unesp-falsif', tipo: 'Texto', titulo: 'Falsificacionismo', autor: 'Unesp / Redefor', idioma: 'PT', gratis: true, etapas: ['u001-e3'],
      url: 'https://acervodigital.unesp.br/bitstream/123456789/39946/4/filo_m4d8_tm02.pdf',
      porque: 'Material de formação de professores sobre Popper e o problema de separar ciência de não ciência.' },
    { id: 'm-ufs-metod5', tipo: 'Texto', titulo: 'A crise da ciência moderna e a filosofia da ciência (Metodologia Científica, Aula 5)', autor: 'CESAD / UFS', idioma: 'PT', gratis: true, etapas: ['u001-e3'],
      url: 'https://cesad.ufs.br/ORBI/public/uploadCatalago/14135809042014Introducao_a_Metodologia_Cientifica_Aula_5.pdf',
      porque: 'Aula que apresenta a filosofia da ciência do século XX e o exemplo do cisne negro.' },
    { id: 'm-unesp-ebook', tipo: 'Livro', titulo: 'Coleção Temas de Formação: Filosofia (vol. 1)', autor: 'Unesp / Redefor', idioma: 'PT', gratis: true, etapas: ['u001-e3'],
      url: 'https://acervodigital.unesp.br/bitstream/unesp/179736/3/unesp-nead-redefor_ebook_coltemasform_filosofia_v1_librleg_20141027.pdf',
      porque: 'Livro digital gratuito. A Parte VIII trata de lógica e filosofia da ciência: falsificacionismo e a noção de modelo.' },
    { id: 'm-sep-popper', tipo: 'Enciclopédia', titulo: 'Karl Popper', autor: 'Stanford Encyclopedia of Philosophy', idioma: 'EN', gratis: true, etapas: ['u001-e3'],
      url: 'https://plato.stanford.edu/entries/popper/',
      porque: 'Vida e ideias de Popper, com seções sobre o problema da demarcação e a falseabilidade.' },
    { id: 'm-sep-kuhn', tipo: 'Enciclopédia', titulo: 'Thomas Kuhn', autor: 'Stanford Encyclopedia of Philosophy', idioma: 'EN', gratis: true, etapas: ['u001-e3'],
      url: 'https://plato.stanford.edu/entries/thomas-kuhn/',
      porque: 'Paradigmas, ciência normal e revoluções científicas, explicados por um especialista em Kuhn.' },
    { id: 'm-kuhn-livro', tipo: 'Livro', titulo: 'A Estrutura das Revoluções Científicas', autor: 'Thomas Kuhn', ano: '1962', idioma: 'PT', gratis: false, etapas: ['u001-e3'],
      porque: 'A obra citada na aula. Livro pago; procure na biblioteca da faculdade.' },
    { id: 'm-popper-livro', tipo: 'Livro', titulo: 'A Lógica da Pesquisa Científica', autor: 'Karl Popper', ano: '1934', idioma: 'PT', gratis: false, etapas: ['u001-e3'],
      porque: 'Onde Popper apresenta a falseabilidade. Livro pago; procure na biblioteca da faculdade.' }
  ],

  // Lições para treinar: exercícios de aplicação (não repetem as avaliações do curso).
  // c = índice da alternativa correta (as alternativas são embaralhadas na tela).
  praticas: {
    'u001-e1': [
      { q: 'Uma colher dentro de um copo d\'água parece quebrada. A pessoa diz: "a colher quebrou". O que é percepção e o que é interpretação?', ops: ['Percepção: a colher parece quebrada. Interpretação: "a colher quebrou".', 'Percepção: "a colher quebrou". Interpretação: a colher parece quebrada.', 'As duas coisas são a realidade.'], c: 0, exp: 'A imagem vista é a percepção. "Quebrou" é a interpretação, e está errada: a luz muda de direção ao passar da água para o ar (refração).' },
      { q: 'Qual frase descreve apenas uma percepção?', ops: ['Ouvi um trovão.', 'Vem uma tempestade para cá.', 'O raio caiu a 3 km daqui.'], c: 0, exp: 'Ouvir o trovão é o dado dos sentidos. As outras frases já são conclusões tiradas a partir dele.' },
      { q: 'Num trem parado, você vê o trem do lado começar a andar e sente que o seu é que se move. Que ideia da aula isso ilustra?', ops: ['Movimento aparente: a percepção não corresponde ao que acontece.', 'Revisabilidade da ciência.', 'Conhecimento técnico.'], c: 0, exp: 'Como no Sol "nascendo", a sensação vem da relação entre observador e objeto, e não do que de fato se move.' },
      { q: 'Por que descobrir plantas comestíveis na pré-história conta como produção de conhecimento, mas não como ciência moderna?', ops: ['Havia observação, tentativa e transmissão, mas sem método sistemático e institucionalizado.', 'Porque aquele conhecimento não era verdadeiro.', 'Porque só a ciência produz conhecimento.'], c: 0, exp: 'O conhecimento é anterior à ciência. A ciência é uma forma organizada e metódica de produzi-lo, que surgiu muito depois.' },
      { q: 'Um pesquisador divulga um resultado, mas se recusa a contar como fez o experimento. Que marca da ciência ele desrespeita?', ops: ['Transparência', 'Revisabilidade', 'Interpretação'], c: 0, exp: 'Sem saber o método, ninguém consegue examinar nem repetir o trabalho.' },
      { q: '"Só aceito como conhecimento aquilo que posso observar e testar." Essa frase está mais próxima de qual corrente?', ops: ['Empirismo', 'Racionalismo', 'Idealismo', 'Ceticismo'], c: 0, exp: 'O empirismo coloca a experiência e a observação como fontes principais do conhecimento.' },
      { q: '"Sei que os ângulos internos de um triângulo no plano somam 180° sem precisar medir triângulos." Essa ideia combina mais com:', ops: ['Racionalismo', 'Empirismo', 'Ceticismo'], c: 0, exp: 'O racionalismo destaca a razão: na geometria, a demonstração vale sem depender de medições.' },
      { q: 'Uma teoria aceita há anos é corrigida quando surgem medições melhores. Isso mostra:', ops: ['Revisabilidade: conclusões mudam com evidências melhores.', 'Que a ciência não produz conhecimento.', 'Que a teoria antiga era só opinião.'], c: 0, exp: 'Corrigir-se diante de evidências melhores é uma força da ciência, não uma fraqueza.' },
      { q: 'Um historiador lê uma carta do século XVIII e conclui o que o autor pensava sobre a escravidão. O que é o dado e o que é a interpretação?', ops: ['Dado: a carta. Interpretação: a conclusão sobre o que o autor pensava.', 'Os dois são a mesma coisa.', 'A carta é a interpretação; a conclusão é o dado.'], c: 0, exp: 'Na história, como na física, separamos o dado (o documento) da leitura que fazemos dele.' }
    ],
    'u001-e2': [
      { q: 'Maria acredita que vai chover porque leu no horóscopo. E chove. Pela definição clássica, qual condição falha?', ops: ['Justificação (J)', 'Crença (C)', 'Verdade (V)'], c: 0, exp: 'Ela acredita e é verdade, mas o horóscopo não é uma boa razão. Acertou por sorte.' },
      { q: 'João sempre pega o ônibus das 8h e tem boas razões para crer que hoje também passará às 8h. Mas hoje o ônibus atrasou. O que falha?', ops: ['Verdade (V): a crença era falsa.', 'Justificação (J)', 'Crença (C)'], c: 0, exp: 'Mesmo bem justificada, uma crença falsa não é conhecimento.' },
      { q: 'Uma pessoa olha um relógio que sempre funcionou e lê 14h. É mesmo 14h, mas o relógio parou nessa hora ontem. Por que o caso lembra o problema de Gettier?', ops: ['A crença é verdadeira e justificada, mas acertou por sorte.', 'A crença é falsa.', 'A pessoa não tinha razão nenhuma para acreditar.'], c: 0, exp: 'Ela tinha boa razão (o relógio costuma funcionar) e acertou, mas o acerto não veio dessa razão. Um exemplo parecido já aparece em Bertrand Russell.' },
      { q: 'Para saber se um remédio funciona, qual evidência é mais forte?', ops: ['Um estudo com grupo de controle, sorteio dos participantes e confirmação independente.', 'Mil comentários positivos numa rede social.', 'A opinião de uma pessoa famosa.'], c: 0, exp: 'Quantidade não é qualidade. O estudo controlado compara grupos e descarta outras explicações.' },
      { q: 'Três sites trazem a mesma notícia, mas todos copiaram de uma única fonte. Qual critério de evidência está fraco?', ops: ['Independência', 'Relevância', 'Quantidade'], c: 0, exp: 'Três cópias de uma mesma fonte valem como uma só.' },
      { q: 'Para saber se um fertilizante aumenta a produção de soja, alguém mede a altura dos agricultores que o usam. Qual critério falha?', ops: ['Relevância: o dado não responde à pergunta.', 'Independência', 'Reprodutibilidade'], c: 0, exp: 'O dado precisa responder à pergunta investigada: aqui, a produção da soja.' },
      { q: '"Acho que meu time vai ganhar o campeonato." Para Platão, isso é mais:', ops: ['Doxa (opinião)', 'Epistēmē (conhecimento)'], c: 0, exp: 'É uma opinião, sem a justificação que faria dela conhecimento.' },
      { q: 'Não há evidências suficientes nem a favor nem contra uma afirmação. Qual é a atitude mais racional?', ops: ['Suspender o julgamento até ter mais evidências.', 'Acreditar, porque ninguém provou o contrário.', 'Negar, porque ninguém provou.'], c: 0, exp: 'Sem razões suficientes, dizer "ainda não sei" é a posição mais honesta.' },
      { q: 'Como avaliar melhor duas explicações concorrentes?', ops: ['Comparar a qualidade, a relevância e a verificação independente das evidências de cada uma.', 'Contar qual lado tem mais dados.', 'Ver qual lado defende sua posição com mais convicção.'], c: 0, exp: 'É a lição da correção da Etapa 2: quantidade de dados não basta.' }
    ],
    'u001-e3': [
      { q: '"O pôr do sol de hoje foi o mais bonito do ano." Que tipo de afirmação é?', ops: ['Estética', 'Empírica, por experimento', 'Metafísica'], c: 0, exp: 'É um juízo de beleza. Investiga-se por experiência, interpretação e critérios estéticos.' },
      { q: 'Qual destas afirmações é falseável?', ops: ['Todo metal conduz eletricidade.', 'Amanhã vai chover ou não vai chover.', 'Tudo acontece por uma razão que nunca poderemos conhecer.'], c: 0, exp: 'Bastaria achar um metal que não conduz para contradizê-la. As outras não podem ser contrariadas por nenhuma observação.' },
      { q: 'Você quer testar se ouvir música ajuda a memorizar. O que deve ser igual entre os dois grupos?', ops: ['O material estudado, o tempo de estudo e o tipo de teste.', 'Se ouvem música ou não.', 'Nada precisa ser igual.'], c: 0, exp: 'Só a música muda. O resto fica igual para que a diferença possa ser atribuída a ela.' },
      { q: 'Nesse teste da música, qual é a variável que você muda de propósito (variável independente)?', ops: ['Ouvir ou não ouvir música', 'A nota no teste de memória', 'O tempo de estudo'], c: 0, exp: 'A nota é o que você mede (variável dependente); o tempo de estudo fica controlado.' },
      { q: 'A passagem da física de Newton para a relatividade de Einstein costuma ser dada como exemplo de:', ops: ['Mudança de paradigma (Kuhn)', 'Simples acúmulo de dados', 'Opinião'], c: 0, exp: 'Mudou a própria forma de entender espaço, tempo e gravidade, e não só os dados.' },
      { q: 'Você lê: "Cientistas provam que café faz viver mais". Qual passo do roteiro pergunta como os dados foram obtidos?', ops: ['Examinar o método', 'Classificar a questão', 'Identificar a afirmação'], c: 0, exp: 'É o passo 4 do roteiro: como as informações foram obtidas?' },
      { q: 'Um estudo com 20 pessoas encontrou que dormir mais melhorou a memória. Qual é a conclusão proporcional?', ops: ['Há um indício num grupo pequeno; precisa de mais estudos.', 'Está provado que dormir mais melhora a memória de todos.', 'O estudo não vale nada.'], c: 0, exp: 'Conclusão proporcional: afirmar só o que as evidências permitem.' },
      { q: 'Alguém observou mil cisnes brancos. Isso:', ops: ['Confirma a hipótese "todos os cisnes são brancos", mas não a prova.', 'Prova a hipótese para sempre.', 'Refuta a hipótese.'], c: 0, exp: 'Confirmações favorecem a hipótese, mas não a tornam definitiva.' },
      { q: 'Uma teoria que sempre encontra um jeito de explicar qualquer resultado, até resultados opostos, é para Popper:', ops: ['Pouco científica, porque nada poderia contrariá-la.', 'Muito forte, porque nunca erra.', 'Uma mudança de paradigma.'], c: 0, exp: 'Uma teoria que explica tudo não arrisca nada. Para Popper, isso indica que ela não é falseável.' }
    ]
  },

  // Idiomas: leitura e áudio extensivo (muito material fácil, por prazer).
  extensivo: {
    en: [
      { titulo: 'BBC Learning English (6 Minute English e outros)', url: 'https://www.bbc.co.uk/learningenglish', nota: 'Episódios curtos com transcrição, vocabulário e exercícios.' },
      { titulo: 'VOA Learning English', url: 'https://learningenglish.voanews.com/', nota: 'Notícias com vocabulário limitado, lidas mais devagar.' },
      { titulo: 'Crash Course Philosophy #7 (do seu curso)', url: 'https://thecrashcourse.com/courses/the-meaning-of-knowledge-crash-course-philosophy-7/', nota: 'Conteúdo da Etapa 2 em inglês: estuda dois assuntos de uma vez.' }
    ],
    zh: [
      { titulo: 'Hacking Chinese: 10 recursos gratuitos de leitura', url: 'https://www.hackingchinese.com/10-best-free-chinese-reading-resources-beginner-intermediate-advanced/', nota: 'Lista de leituras graduadas grátis, do iniciante ao avançado.' },
      { titulo: 'Mandarin Companion (leitores graduados)', url: 'https://mandarincompanion.com/', nota: 'Livros pagos; o nível "Breakthrough" é para quem está começando.' },
      { titulo: 'Mandarin Corner (vídeos)', url: 'https://www.youtube.com/results?search_query=Mandarin+Corner+beginner', nota: 'Vídeos para iniciantes e intermediários. O link abre a busca no YouTube.' }
    ]
  },

  // Mandarim: caracteres do seu vocabulário agrupados pelo radical (estudar juntos ajuda iniciantes).
  radicais: [
    { radical: '讠', nome: 'yán · fala, palavra (forma de 言)', chars: [['识', 'shí', '知识'], ['证', 'zhèng', '证据'], ['设', 'shè', '假设'], ['论', 'lùn', '理论']] },
    { radical: '王', nome: 'wáng · jade (forma de 玉)', chars: [['现', 'xiàn', '现实'], ['理', 'lǐ', '真理 · 理论 · 理由']] }
  ]
};
