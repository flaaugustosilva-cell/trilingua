// Universidade Pessoal — Como escrever os caracteres chineses: à mão e pelo teclado.
// À mão: traços básicos, regras de ordem dos traços, animação de cada caractere da unidade
// (ordem e direção dos traços, radical destacado) e treino com o dedo, corrigido traço a traço.
// Pelo teclado: como instalar e usar o teclado pinyin (e o de escrita à mão) no celular e no computador.
// Dados de traços: vendor/tracos.json (Hanzi Writer / Make Me a Hanzi; ver vendor/LEIA-ME.md).
(function () {
  'use strict';
  const T = window.__trilingua;
  if (!T || !T.state) return;
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  let E = null;          // { unidade, aba: 'mao' | 'teclado' }
  let DADOS = null, carregando = null;
  const writers = {};

  function carregar() {
    if (DADOS) return Promise.resolve(DADOS);
    if (!carregando) carregando = fetch('vendor/tracos.json').then(r => r.json()).then(d => (DADOS = d)).catch(() => (DADOS = {}));
    return carregando;
  }

  const BASICOS = [
    ['横', 'héng', 'horizontal', 'da esquerda para a direita'],
    ['竖', 'shù', 'vertical', 'de cima para baixo'],
    ['撇', 'piě', 'diagonal para a esquerda', 'desce para a esquerda, afinando no fim'],
    ['捺', 'nà', 'diagonal para a direita', 'desce para a direita, engrossando no fim'],
    ['点', 'diǎn', 'ponto', 'traço curto, em geral de cima para baixo e para a direita'],
    ['提', 'tí', 'subida', 'curto, sobe da esquerda para a direita'],
    ['折', 'zhé', 'dobra', 'muda de direção sem levantar a caneta (feito num traço só)'],
    ['钩', 'gōu', 'gancho', 'pequena volta no fim de outro traço, sem levantar a caneta']
  ];
  const REGRAS = [
    ['De cima para baixo', '三'], ['Da esquerda para a direita', '明'], ['Horizontal antes da vertical, quando se cruzam', '十'],
    ['Diagonal para a esquerda (撇) antes da diagonal para a direita (捺)', '人'], ['De fora para dentro', '问'],
    ['Entre, preencha e feche a moldura por último', '国'], ['O centro antes dos lados, quando é simétrico', '小'],
    ['Pontos e traços pequenos costumam ficar para o fim', '我']
  ];

  function caracteresDaUnidade(uid) {
    const l = T.lessonById(uid); if (!l) return [];
    const vistos = new Set(), out = [];
    (l.vocab || []).forEach(id => {
      const w = T.VOCAB[id]; if (!w || !w.zh) return;
      const sils = window.__pron ? window.__pron.silabasZh(w.pinyin, w.zh) : [];
      [...w.zh].forEach((c, i) => { if (/[一-鿿]/.test(c) && !vistos.has(c)) { vistos.add(c); out.push({ c, py: (sils[i] && sils[i].py) || '', palavra: w.zh, pt: w.pt }); } });
    });
    return out;
  }

  // ---------------------------------------------------------------- telas
  function view() {
    const u = window.__trilha ? window.__trilha.unidades().find(x => x.id === E.unidade) : null;
    const abas = `<div class="es-mode ec-abas"><button class="${E.aba === 'mao' ? 'on' : ''}" data-ec="aba" data-v="mao">✍️ À mão</button><button class="${E.aba === 'teclado' ? 'on' : ''}" data-ec="aba" data-v="teclado">⌨️ Pelo teclado</button></div>`;
    return `<div class="tl-barra"><button class="tl-x" data-ec="fechar" aria-label="Voltar">←</button><b>Como escrever os caracteres${u ? ' · ' + esc(u.cod) : ''}</b></div>${abas}
      ${E.aba === 'teclado' ? viewTeclado() : viewMao()}`;
  }
  function quadro(id, cls) { return `<div class="ec-quadro ${cls || ''}" id="${id}"></div>`; }
  function viewMao() {
    const chars = caracteresDaUnidade(E.unidade);
    return `<div class="es-card"><h3 class="ec-h">Os 8 traços básicos</h3>
        <p class="es-muted">Todo caractere é feito destes traços. O nome de cada um está em chinês (com pinyin) e a direção vem ao lado. Um traço com dobra ou gancho é feito sem levantar a caneta.</p>
        <div class="ec-basicos">${BASICOS.map(([h, py, n, d]) => `<div><span class="hanzi-font">${h}</span><b>${py} · ${n}</b><small>${d}</small></div>`).join('')}</div>
        <p class="es-muted">O caractere 永 (yǒng, “eterno”) é usado tradicionalmente para treinar quase todos esses traços:</p>
        <div class="ec-ex">${quadro('ec-ex-永', 'peq')}<button class="es-btn es-ghost es-sm" data-ec="animar" data-v="ec-ex-永" data-c="永">▶ Ver os traços de 永</button></div></div>
      <div class="es-card"><h3 class="ec-h">Regras da ordem dos traços</h3>
        <p class="es-muted">Seguir a ordem certa deixa a escrita mais rápida e bonita e ajuda a lembrar o caractere. Toque em ▶ para ver o exemplo.</p>
        <ol class="ec-regras">${REGRAS.map(([r, c], i) => `<li><div><b>${i + 1}. ${esc(r)}</b><small>Exemplo: <span class="hanzi-font">${c}</span></small></div>${quadro('ec-r' + i, 'mini')}<button class="ec-play" data-ec="animar" data-v="ec-r${i}" data-c="${c}" aria-label="Ver ${c}">▶</button></li>`).join('')}</ol>
        <p class="es-muted">São regras gerais: alguns caracteres têm exceções. Na dúvida, siga a animação.</p></div>
      <div class="es-card"><h3 class="ec-h">No papel</h3><ul class="pr-dicas">
        <li>Use papel quadriculado com a cruz no meio de cada quadrado (田字格, tiánzìgé): ajuda a manter a proporção.</li>
        <li>Cada caractere ocupa um quadrado do mesmo tamanho, por mais traços que tenha.</li>
        <li>Escreva cada caractere de 5 a 10 vezes, dizendo o pinyin em voz alta, e depois a palavra inteira.</li>
        <li>Conte os traços: se o número não bate, a ordem provavelmente está errada.</li>
        <li>Repare no radical (em cor nas animações abaixo): ele se repete em muitos caracteres e dá pista do sentido.</li></ul></div>
      <h3 class="pr-h">Caracteres desta unidade (${chars.length})</h3>
      <p class="es-muted">▶ mostra a ordem e a direção dos traços. ✍️ Praticar: desenhe com o dedo no quadro; o app corrige traço a traço e mostra a dica depois de 3 erros.</p>
      ${chars.map((x, i) => { const d = DADOS && DADOS[x.c];
        return `<div class="es-card ec-char"><div class="ec-char-info"><span class="hanzi-font ec-grande">${x.c}</span><div><b>${esc(x.py)}</b><small>em <span class="hanzi-font">${esc(x.palavra)}</span> · ${esc(x.pt)}</small>${d ? `<small>${d.strokes.length} traços${d.radStrokes && d.radStrokes.length ? ' · radical em cor' : ''}</small>` : ''}</div></div>
          ${quadro('ec-c' + i)}<p class="ec-status" id="ec-s${i}"></p>
          <div class="ec-bts"><button class="es-btn es-ghost es-sm" data-ec="animar" data-v="ec-c${i}" data-c="${x.c}">▶ Ver traços</button><button class="es-btn es-primary es-sm" data-ec="quiz" data-v="ec-c${i}" data-c="${x.c}" data-s="ec-s${i}">✍️ Praticar</button>
          <button class="es-btn es-ghost es-sm" data-ec="som" data-v="${esc(x.c)}">🔊</button></div></div>`; }).join('') || '<p class="es-muted">Esta unidade ainda não tem palavras em mandarim.</p>'}`;
  }
  function viewTeclado() {
    return `<div class="es-card"><h3 class="ec-h">Como funciona</h3>
        <p class="ec-p">No teclado chinês você <b>digita o pinyin sem tons</b> e escolhe o caractere numa lista. Exemplo: digite <code>zhishi</code> e escolha <span class="hanzi-font">知识</span>. Digitar a palavra inteira dá sugestões melhores do que sílaba por sílaba.</p>
        <ul class="pr-dicas"><li>O <b>ü</b> se digita com a letra <b>v</b>: <code>nv</code> → <span class="hanzi-font">女</span> (nǚ), <code>lve</code> → lüe.</li>
          <li>Espaço confirma a primeira sugestão; toque (ou o número, no computador) para escolher outra.</li>
          <li>Muitos teclados aceitam só as iniciais de palavras comuns: <code>zs</code> pode sugerir <span class="hanzi-font">知识</span>.</li>
          <li>No modo chinês, a pontuação sai no formato chinês: 。，？！</li></ul></div>
      <div class="es-card"><h3 class="ec-h">Android (Gboard)</h3><ol class="ec-passos">
        <li>Abra as configurações do Gboard (ícone de engrenagem no teclado, ou Configurações do celular → Sistema → Teclado).</li>
        <li>Idiomas → Adicionar teclado → procure “Chinês (simplificado)”.</li>
        <li>Escolha o layout <b>Pinyin</b>. Se quiser desenhar os caracteres, ative também <b>Escrita à mão</b>.</li>
        <li>Para trocar de idioma, toque no globo 🌐 ou segure a barra de espaço.</li></ol></div>
      <div class="es-card"><h3 class="ec-h">iPhone</h3><ol class="ec-passos">
        <li>Ajustes → Geral → Teclado → Teclados → Adicionar Novo Teclado.</li>
        <li>Escolha “Chinês (Simplificado)” e marque <b>Pinyin – QWERTY</b>. Marque também <b>Escrita à mão</b>, se quiser desenhar.</li>
        <li>Para trocar, toque no globo 🌐 no teclado.</li></ol></div>
      <div class="es-card"><h3 class="ec-h">Computador</h3><ol class="ec-passos">
        <li><b>Windows:</b> Configurações → Hora e idioma → Idioma e região → Adicionar um idioma → “Chinês (simplificado, China)”. O teclado Microsoft Pinyin vem junto. Troque com Windows + Espaço.</li>
        <li><b>Mac:</b> Ajustes do Sistema → Teclado → Fontes de Entrada → Editar → + → Chinês, Simplificado → <b>Pinyin – Simplificado</b>. Troque com Control + Espaço ou a tecla 🌐.</li></ol>
        <p class="es-muted">Os nomes dos menus podem mudar um pouco conforme a versão do sistema.</p></div>
      <div class="es-card"><h3 class="ec-h">Escrita à mão no teclado</h3>
        <p class="ec-p">Os teclados de escrita à mão reconhecem o caractere que você desenha com o dedo. Servem para treinar e para descobrir um caractere que você vê mas não sabe ler. O reconhecimento costuma aceitar ordem errada: para treinar a ordem certa, use a aba “À mão”.</p></div>
      <div class="es-card"><h3 class="ec-h">Nas respostas deste app</h3><ul class="pr-dicas">
        <li>Você pode responder com caracteres (teclado chinês) ou com pinyin e o <b>número do tom</b> depois de cada sílaba: <code>zhi1 shi</code> = zhīshi.</li>
        <li>1 = ā (alto), 2 = á (sobe), 3 = ǎ (desce e sobe), 4 = à (cai). O tom neutro fica sem número (ou 5).</li>
        <li><b>Inglês:</b> se o corretor trocar palavras para o português, adicione o teclado “Inglês” ou desligue a correção automática enquanto estuda.</li></ul></div>`;
  }

  // ---------------------------------------------------------------- Hanzi Writer
  function criar(elId, c) {
    const el = document.getElementById(elId); if (!el || !window.HanziWriter || !DADOS || !DADOS[c]) return null;
    if (writers[elId] && writers[elId].c === c && el.firstChild) return writers[elId].w;
    el.innerHTML = '';
    const tam = el.clientWidth || 160;
    const w = window.HanziWriter.create(el, c, {
      width: tam, height: tam, padding: Math.round(tam * 0.06), showOutline: true, showCharacter: true,
      strokeColor: '#0f172a', radicalColor: '#be123c', outlineColor: '#e2e8f0', highlightColor: '#0d9488', drawingColor: '#4338ca',
      strokeAnimationSpeed: 1, delayBetweenStrokes: 220, drawingWidth: Math.max(14, Math.round(tam * 0.07)),
      charDataLoader: (ch, ok) => ok(DADOS[ch])
    });
    writers[elId] = { c, w };
    return w;
  }
  function montar() {
    if (!E || E.aba !== 'mao') return;
    carregar().then(() => {
      if (!E) return;
      document.querySelectorAll('.ec-quadro').forEach(el => {
        const b = document.querySelector(`[data-ec][data-v="${el.id}"]`); if (b) criar(el.id, b.dataset.c);
      });
    });
  }
  function render(main) {
    main = main || document.getElementById('main-content');
    Object.keys(writers).forEach(k => delete writers[k]);
    main.innerHTML = view();
    if (!DADOS && E.aba === 'mao') carregar().then(() => { if (E) { main.innerHTML = view(); montar(); } }); else montar();
  }

  document.getElementById('main-content').addEventListener('click', ev => {
    if (!E) return;
    const el = ev.target.closest('[data-ec]'); if (!el) return;
    const a = el.dataset.ec;
    if (a === 'fechar') { E = null; T.renderMain(); window.scrollTo(0, 0); }
    else if (a === 'aba') { E.aba = el.dataset.v; render(); }
    else if (a === 'som') T.speakText(el.dataset.v, 'zh', 0.8);
    else if (a === 'animar') { const w = criar(el.dataset.v, el.dataset.c); if (w) { w.cancelQuiz && w.cancelQuiz(); w.showCharacter(); w.animateCharacter(); } }
    else if (a === 'quiz') {
      const w = criar(el.dataset.v, el.dataset.c), st = document.getElementById(el.dataset.s); if (!w) return;
      w.hideCharacter(); if (st) st.textContent = 'Desenhe o primeiro traço.';
      let feitos = 0;
      w.quiz({
        showHintAfterMisses: 3, highlightOnComplete: true,
        onCorrectStroke: d => { feitos = d.strokeNum + 1; if (st) st.textContent = `Traço ${feitos} certo. Continue.`; },
        onMistake: d => { if (st) st.textContent = d.mistakesOnStroke >= 3 ? 'Veja a dica piscando no quadro.' : 'Esse traço não confere: veja a direção e a posição.'; },
        onComplete: d => {
          if (st) st.textContent = d.totalMistakes ? `Concluído com ${d.totalMistakes} erro(s). Tente de novo para fixar.` : 'Perfeito! Nenhum erro.';
          T.addXP(5, 'write'); if (window.__trilha && window.__trilha.somarDia) window.__trilha.somarDia(5);
          T.speakText(el.dataset.c, 'zh', 0.8);
        }
      });
    }
  });

  window.__escrita = { aberto: () => !!E, abrir: (uid, aba) => { E = { unidade: uid, aba: aba || 'mao' }; T.state.activeTab = 'trilha'; T.renderMain(); window.scrollTo(0, 0); }, fechar: () => { E = null; }, render: m => render(m), carregar };
})();
