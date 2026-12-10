// Universidade Pessoal — guia de pronúncia do inglês (americano), palavra por palavra.
// Para falantes de português do Brasil. É uma aproximação: confirme sempre ouvindo o áudio.
// Campos: ipa = transcrição fonética (AFI); sil = sílabas aproximadas em português
// (MAIÚSCULAS = sílaba forte; "th" e "dh" = sons do th, ver dicas); dicas = chaves de UP_PRONUNCIA_EN.sons.
// Para incluir palavras de unidades novas, acrescente entradas em "palavras" (chave em minúsculas).
window.UP_PRONUNCIA_EN = {
  sons: {
    tonica: 'A parte em MAIÚSCULAS é a sílaba forte: dê mais força e duração a ela.',
    schwa: '“â” fraco: vogal curta e relaxada, quase engolida. É o som mais comum do inglês nas sílabas fracas.',
    final: 'Termine na consoante. Não acrescente “i” no fim (diga “test”, não “testi”).',
    longo: 'Vogal longa (“íi”, “úu”): estique um pouco mais que no português.',
    ae: '“é” bem aberto, com a boca quase na posição de “á”.',
    r: 'R do inglês: a ponta da língua não toca nada; ela se curva um pouco para trás, parecido com o “r” caipira.',
    h: 'H soprado e leve, como um “rr” bem suave, só de ar (nunca mudo como no português).',
    thS: '“th” surdo: ponha a ponta da língua entre os dentes e sopre o ar. Não é “s”, nem “f”, nem “t”.',
    thV: '“dh” (th sonoro): língua entre os dentes, com a garganta vibrando. Não é “d”.',
    flap: 'No inglês americano, o “t” entre vogais vira um toque rápido, como o “r” de “caro”.',
    kmudo: 'O “k” antes de “n” no começo da palavra é mudo.',
    w: '“w” soa como um “u” rápido que já desliza para a vogal seguinte.',
    dj: '“dj” como em “adjetivo”, numa sílaba só.',
    tch: '“tch” como em “tchau”.',
    sh: '“-tion” soa “chân”, com o “ch” de “chave”.',
    er: 'Vogal com “r” (como em “learn”, “research”): diga “â” já com a língua curvada do r inglês.'
  },
  palavras: {
    knowledge:     { ipa: 'ˈnɑː.lɪdʒ',          sil: 'NÁ-lidj',          dicas: ['kmudo', 'tonica', 'dj', 'final'] },
    reality:       { ipa: 'ri.ˈæ.lə.ti',        sil: 'ri-É-lâ-ri',       dicas: ['r', 'ae', 'schwa', 'flap'] },
    truth:         { ipa: 'truːθ',              sil: 'TRÚU-th',          dicas: ['r', 'longo', 'thS'] },
    science:       { ipa: 'ˈsaɪ.əns',           sil: 'SAI-âns',          dicas: ['schwa', 'final'] },
    philosophy:    { ipa: 'fə.ˈlɑː.sə.fi',      sil: 'fâ-LÁ-sâ-fi',      dicas: ['schwa', 'tonica'] },
    nature:        { ipa: 'ˈneɪ.tʃɚ',           sil: 'NEI-tchâr',        dicas: ['tch', 'er'] },
    experience:    { ipa: 'ɪk.ˈspɪr.i.əns',     sil: 'iks-PÍ-ri-âns',    dicas: ['r', 'schwa', 'final'] },
    evidence:      { ipa: 'ˈe.vɪ.dəns',         sil: 'É-vi-dâns',        dicas: ['tonica', 'schwa', 'final'] },
    question:      { ipa: 'ˈkwes.tʃən',         sil: 'KUÉS-tchân',       dicas: ['w', 'tch', 'schwa'] },
    learn:         { ipa: 'lɝːn',               sil: 'LÂRN',             dicas: ['er', 'final'] },
    belief:        { ipa: 'bɪ.ˈliːf',           sil: 'bi-LÍIF',          dicas: ['longo', 'final'] },
    justification: { ipa: 'ˌdʒʌs.tɪ.fɪ.ˈkeɪ.ʃən', sil: 'djâs-ti-fi-KEI-chân', dicas: ['dj', 'sh', 'schwa', 'tonica'] },
    reason:        { ipa: 'ˈriː.zən',           sil: 'RÍI-zân',          dicas: ['r', 'longo', 'schwa'] },
    hypothesis:    { ipa: 'haɪ.ˈpɑː.θə.sɪs',    sil: 'rai-PÁ-thâ-sis',   dicas: ['h', 'thS', 'schwa', 'final'] },
    theory:        { ipa: 'ˈθɪr.i',             sil: 'THÍ-ri',           dicas: ['thS', 'r'] },
    experiment:    { ipa: 'ɪk.ˈsper.ɪ.mənt',    sil: 'iks-PÉ-ri-mânt',   dicas: ['r', 'schwa', 'final'] },
    research:      { ipa: 'ˈriː.sɝːtʃ',         sil: 'RÍI-sârtch',       dicas: ['r', 'longo', 'er', 'tch'] },
    explanation:   { ipa: 'ˌek.splə.ˈneɪ.ʃən',  sil: 'eks-plâ-NEI-chân', dicas: ['schwa', 'sh', 'tonica'] },
    test:          { ipa: 'test',               sil: 'TÉST',             dicas: ['final'] },
    what:          { ipa: 'wʌt',                sil: 'UÂT',              dicas: ['w', 'final'] },
    is:            { ipa: 'ɪz',                 sil: 'IZ',               dicas: [] },
    how:           { ipa: 'haʊ',                sil: 'RÁU',              dicas: ['h'] },
    do:            { ipa: 'duː',                sil: 'DÚU',              dicas: ['longo'] },
    we:            { ipa: 'wiː',                sil: 'UÍI',              dicas: ['w', 'longo'] },
    know:          { ipa: 'noʊ',                sil: 'NÔU',              dicas: ['kmudo'] },
    i:             { ipa: 'aɪ',                 sil: 'ÁI',               dicas: [] },
    want:          { ipa: 'wɑːnt',              sil: 'UÁNT',             dicas: ['w', 'final'] },
    to:            { ipa: 'tə',                 sil: 'tâ',               dicas: ['schwa'] },
    understand:    { ipa: 'ˌʌn.dɚ.ˈstænd',      sil: 'ân-dâr-STÉND',     dicas: ['er', 'ae', 'final'] },
    have:          { ipa: 'hæv',                sil: 'RÉV',              dicas: ['h', 'ae', 'final'] },
    can:           { ipa: 'kæn',                sil: 'KÉN',              dicas: ['ae'] },
    justify:       { ipa: 'ˈdʒʌs.tɪ.faɪ',       sil: 'DJÂS-ti-fai',      dicas: ['dj', 'tonica'] },
    this:          { ipa: 'ðɪs',                sil: 'DHIS',             dicas: ['thV'] },
    need:          { ipa: 'niːd',               sil: 'NÍID',             dicas: ['longo', 'final'] },
    more:          { ipa: 'mɔːr',               sil: 'MÓR',              dicas: ['r'] },
    a:             { ipa: 'ə',                  sil: 'â',                dicas: ['schwa'] }
  }
};
