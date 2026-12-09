// Universidade Pessoal — Aula 001: ponto de retomada e relação PROPOSTA com o currículo.
// A relação abaixo é SUGESTÃO DO CLAUDE (09/12/2026), feita comparando o caderno com os temas do Documento 01.
// Não está confirmada: não muda status de unidade nem nível de domínio. Para confirmar, troque estado para 'confirmada'.
window.UP_AULA001 = {
  retomada: {
    estado: 'divergente', // 'divergente' até o estudante decidir
    documentos: 'Documentos 01 e 03: etapas 1 e 2 concluídas; etapa 3 a seguir.',
    caderno: 'Caderno: Etapa 3 registrada em 02/12/2026 (com correção da avaliação); progresso 3 de 5. Faltam a Etapa 4 (limites do conhecimento e pensamento crítico) e a Etapa 5 (síntese e avaliação final).',
    texto: ''
  },
  relacoes: {
    estado: 'proposta', autor: 'Claude', data: '2026-12-09',
    etapas: {
      'u001-e1': [
        ['M01.U01', 'principal', 'realidade, percepção, interpretação, movimento aparente, correção por nova evidência'],
        ['M01.U07', 'parcial', 'linha histórica e formas do conhecimento'],
        ['M01.U02', 'parcial', 'ceticismo, empirismo e racionalismo']
      ],
      'u001-e2': [
        ['M01.U02', 'principal', 'crença, verdade, justificação, C ∧ V ∧ J, Gettier, doxa e epistēmē'],
        ['M01.U04', 'parcial', 'qualidade, relevância e independência das evidências; correlação e causalidade']
      ],
      'u001-e3': [
        ['M01.U06', 'principal', 'hipótese, falseabilidade (Popper), confirmação e refutação, previsão'],
        ['M01.U05', 'parcial', 'tipos de afirmação, variáveis e controle, roteiro de investigação'],
        ['M01.U08', 'parcial', 'paradigmas (Kuhn), revisão de teorias']
      ]
    },
    pendentes: 'Etapa 4 (limites do conhecimento e pensamento crítico) e Etapa 5 (síntese) ainda não registradas; provavelmente tocam M01.U08 e M01.U04.',
    observacao: 'M01.U03 (lógica e argumentação) não aparece de forma direta nas etapas registradas.'
  }
};
