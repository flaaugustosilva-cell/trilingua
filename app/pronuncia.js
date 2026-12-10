// Universidade Pessoal — guia de pronúncia de palavras e frases (inglês e mandarim).
// Inglês: dados/pronuncia.js (AFI + sílabas aproximadas + dicas de articulação).
// Mandarim: gerado a partir do pinyin, sílaba por sílaba (inicial, final e tom), com as
// mudanças de tom do 3º tom em sequência. Tudo é aproximação para falantes de português do Brasil.
(function () {
  'use strict';
  const T = window.__trilingua || {};
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // ---------------------------------------------------------------- mandarim: pinyin → sílabas
  const MARCAS = { 'ā': 'a1', 'á': 'a2', 'ǎ': 'a3', 'à': 'a4', 'ē': 'e1', 'é': 'e2', 'ě': 'e3', 'è': 'e4', 'ī': 'i1', 'í': 'i2', 'ǐ': 'i3', 'ì': 'i4',
    'ō': 'o1', 'ó': 'o2', 'ǒ': 'o3', 'ò': 'o4', 'ū': 'u1', 'ú': 'u2', 'ǔ': 'u3', 'ù': 'u4', 'ǖ': 'ü1', 'ǘ': 'ü2', 'ǚ': 'ü3', 'ǜ': 'ü4' };
  const INICIAIS = ['zh', 'ch', 'sh', 'b', 'p', 'm', 'f', 'd', 't', 'n', 'l', 'g', 'k', 'h', 'j', 'q', 'x', 'r', 'z', 'c', 's', 'y', 'w'];
  const FINAIS = ['a', 'o', 'e', 'i', 'u', 'ü', 'ai', 'ei', 'ao', 'ou', 'an', 'en', 'ang', 'eng', 'ong', 'er', 'ia', 'ie', 'iao', 'iu', 'ian', 'in', 'iang', 'ing', 'iong',
    'ua', 'uo', 'uai', 'ui', 'uan', 'un', 'uang', 'ueng', 'ue', 'üe', 'üan', 'ün'];
  const VALIDAS = new Set(FINAIS.concat(...INICIAIS.map(i => FINAIS.map(f => i + f))));
  VALIDAS.delete('i'); VALIDAS.delete('u'); VALIDAS.delete('ü'); // sem inicial, i/u/ü se escrevem yi/wu/yu

  function semTom(s) { let base = '', tons = []; for (const ch of s) { const m = MARCAS[ch]; if (m) { base += m[0]; tons.push(+m[1]); } else base += ch; } return { base, tom: tons[0] || 0 }; }
  function segmentar(pal) { // pal: uma palavra em pinyin com marcas (ex.: "xuéxí")
    const orig = [...pal.normalize('NFC').toLowerCase().replace(/v/g, 'ü')], out = [];
    let i = 0;
    while (i < orig.length) {
      let achou = 0;
      for (let n = Math.min(6, orig.length - i); n >= 1; n--) { const b = semTom(orig.slice(i, i + n).join('')).base; if (VALIDAS.has(b)) { achou = n; break; } }
      if (!achou) achou = 1;
      const pedaco = orig.slice(i, i + achou).join(''), st = semTom(pedaco);
      if (/[a-zü]/.test(st.base)) out.push({ py: pedaco, base: st.base, tom: st.tom });
      i += achou;
    }
    return out;
  }
  function analisar(base) {
    let ini = INICIAIS.find(x => base.startsWith(x) && base.length > x.length) || '', fin = base.slice(ini.length);
    if (ini === 'y') { fin = fin[0] === 'i' ? fin : fin[0] === 'u' ? 'ü' + fin.slice(1) : 'i' + fin; ini = ''; }
    else if (ini === 'w') { fin = fin[0] === 'u' ? fin : 'u' + fin; ini = ''; }
    else if (['j', 'q', 'x'].includes(ini) && fin[0] === 'u') fin = 'ü' + fin.slice(1);
    fin = ({ iu: 'iou', ui: 'uei', un: 'uen', ue: 'üe' })[fin] || fin;
    if (fin === 'i' && ['z', 'c', 's'].includes(ini)) fin = 'iZ';
    if (fin === 'i' && ['zh', 'ch', 'sh', 'r'].includes(ini)) fin = 'iR';
    return { ini, fin };
  }
  const INI_PT = { b: 'p', p: 'p(h)', m: 'm', f: 'f', d: 't', t: 't(h)', n: 'n', l: 'l', g: 'k', k: 'k(h)', h: 'rr', j: 'dj', q: 'tch(h)', x: 'ch', zh: 'dj', ch: 'tch(h)', sh: 'ch', r: 'r', z: 'dz', c: 'ts(h)', s: 's', '': '' };
  const FIN_PT = { a: 'a', o: 'ó', e: 'â', i: 'i', iZ: '(z)', iR: '(r)', u: 'u', 'ü': 'ü', ai: 'ai', ei: 'ei', ao: 'au', ou: 'ou', an: 'an', en: 'ân', ang: 'ang', eng: 'âng', ong: 'ung', er: 'ar',
    ia: 'iá', ie: 'iê', iao: 'iau', iou: 'iou', ian: 'iên', in: 'in', iang: 'iang', ing: 'ing', iong: 'iung', ua: 'uá', uo: 'uó', uai: 'uai', uei: 'uei', uan: 'uan', uen: 'uen', uang: 'uang', ueng: 'uâng',
    'üe': 'üê', 'üan': 'üen', 'ün': 'ün' };
  const DICA_INI = {
    semSopro: ['b', 'd', 'g', 'j', 'zh', 'z'], comSopro: ['p', 't', 'k', 'q', 'ch', 'c'],
    txt: {
      semSopro: '“p, t, k, dj, dz” sem sopro (b, d, g, j, zh, z): soltam pouco ar, soando entre p/b, t/d, k/g.',
      comSopro: '“(h)” = com sopro (p, t, k, q, ch, c): solte um jato de ar depois da consoante, como quem apaga uma vela.',
      h: 'h: som raspado na garganta, como o “r” de “rato” no Rio de Janeiro.',
      j: 'j: língua encostada atrás dos dentes de baixo e lábios em sorriso; um “dj” leve, sem sopro.',
      q: 'q: mesma posição do j (sorriso, língua embaixo), mas “tch” com sopro.',
      x: 'x: “ch” com lábios em sorriso e a ponta da língua atrás dos dentes de baixo.',
      zh: 'zh: ponta da língua virada para cima, no céu da boca; “dj” sem sopro.',
      ch: 'ch: língua virada para cima como no zh, “tch” com sopro.',
      sh: 'sh: “ch” de “chave” com a ponta da língua virada para cima.',
      r: 'r: língua virada para cima, parecido com o “r” do inglês ou um “j” bem suave.',
      z: 'z: “dz” juntos, sem sopro.', c: 'c: “ts” juntos, com sopro forte.'
    }
  };
  const DICA_FIN = {
    e: 'e: não é o “e” do português; diga “â” com a boca meio aberta, lá do fundo.',
    en: 'en/eng: “â” + n ou ng.', eng: 'en/eng: “â” + n ou ng.',
    'ü': 'ü: diga “i” com os lábios arredondados de “u” (como o “u” do francês).', 'üe': 'ü: diga “i” com os lábios arredondados de “u” (como o “u” do francês).',
    'üan': 'ü: diga “i” com os lábios arredondados de “u” (como o “u” do francês).', 'ün': 'ü: diga “i” com os lábios arredondados de “u” (como o “u” do francês).',
    ian: '“ian” se escreve assim, mas soa “iên”.', iou: '“iu” no pinyin soa “iou” (o “o” é curto).', uei: '“ui” no pinyin soa “uei”.', uen: '“un” no pinyin soa “uen”.',
    iZ: 'Depois de z, c, s, o “i” não soa “i”: prolongue o zumbido do próprio z/s, com a boca quase fechada.',
    iR: 'Depois de zh, ch, sh, r, o “i” não soa “i”: prolongue o som com a língua virada para cima.',
    er: 'er: “ar” com a língua enrolando para cima.', o: 'o (bo, po, mo, fo): um “uó” bem curto.'
  };
  const nasal = f => /n$/.test(f) && !/ng$/.test(f) ? 'n' : /ng$/.test(f) ? 'ng' : '';
  const DICA_NASAL = { n: 'n final: toque a ponta da língua atrás dos dentes de cima e pare ali, sem nasalizar como “ã”.', ng: 'ng final: feche no fundo da boca como em “sing” do inglês, sem pronunciar o “g”.' };
  const TOM = { 1: { s: '¯', n: '1º tom', d: 'alto e reto, como sustentar uma nota cantada' }, 2: { s: '↗', n: '2º tom', d: 'sobe, como um “hã?” de pergunta' },
    3: { s: '↘↗', n: '3º tom', d: 'desce bem baixo e sobe um pouco' }, 4: { s: '↘', n: '4º tom', d: 'cai forte e rápido, como um “pá!” de ordem' }, 0: { s: '·', n: 'tom neutro', d: 'curto e leve, sem força' } };

  function silabasZh(pinyin, hanzi) {
    const sils = String(pinyin || '').split(/[\s'’\-]+|(?=[,.?!，。？！])/).flatMap(p => segmentar(p.replace(/[,.?!，。？！]/g, '')));
    const chars = [...String(hanzi || '').replace(/[\s,.?!，。？！、；：“”]/g, '')];
    sils.forEach((x, i) => { Object.assign(x, analisar(x.base)); x.hz = chars.length === sils.length ? chars[i] : ''; x.efetivo = x.tom; x.nota = ''; });
    for (let i = 0; i < sils.length; i++) {
      const x = sils[i], prox = sils[i + 1];
      if (x.tom === 3 && prox && prox.tom === 3) { x.efetivo = 2; x.nota = '3º + 3º: este vira 2º tom (sobe)'; }
      else if (x.tom === 3 && prox) x.nota = 'antes de outro tom, o 3º só desce (não sobe)';
    }
    for (let i = 0; i + 2 < sils.length; i++) if (sils[i].tom === 3 && sils[i + 1].tom === 3 && sils[i + 2].tom === 3) { sils.cadeia = true; break; }
    return sils;
  }
  function dicasZh(sils) {
    const d = [];
    const add = t => { if (t && !d.includes(t)) d.push(t); };
    sils.forEach(x => {
      if (DICA_INI.semSopro.includes(x.ini)) add(DICA_INI.txt.semSopro);
      if (DICA_INI.comSopro.includes(x.ini)) add(DICA_INI.txt.comSopro);
      add(DICA_INI.txt[x.ini]);
      add(DICA_FIN[x.fin]);
      if (!['iZ', 'iR'].includes(x.fin)) add(DICA_NASAL[nasal(x.fin)]);
    });
    return d;
  }

  // ---------------------------------------------------------------- inglês
  const EN = () => window.UP_PRONUNCIA_EN || { sons: {}, palavras: {} };
  const palavrasEn = txt => (String(txt || '').match(/[A-Za-z']+/g) || []);
  const forte = sil => esc(sil).replace(/([A-ZÁÉÍÓÚÂÊÔÃÕÇ]{2,}|(?<![a-záéíóúâêôãõç])[A-ZÁÉÍÓÚÂÊÔ](?![a-záéíóúâêôãõç]))/g, '<b>$1</b>');

  // ---------------------------------------------------------------- HTML
  const somBtns = (texto, lang) => `<div class="pr-sons"><button type="button" class="pr-som" data-pr-som="${esc(texto)}" data-pr-lang="${lang}" data-pr-rate="1">🔊 Ouvir</button><button type="button" class="pr-som" data-pr-som="${esc(texto)}" data-pr-lang="${lang}" data-pr-rate="0.6">🐢 Devagar</button></div>`;
  function htmlEn(texto, opts) {
    const D = EN(), ws = palavrasEn(texto);
    const itens = ws.map(w => ({ w, g: D.palavras[w.toLowerCase()] || null }));
    const dicas = [];
    itens.forEach(x => (x.g ? x.g.dicas : []).forEach(k => { if (!dicas.includes(k)) dicas.push(k); }));
    if (itens.some(x => x.g && /[A-Z]{2}/.test(x.g.sil)) && !dicas.includes('tonica')) dicas.unshift('tonica');
    const falta = itens.filter(x => !x.g).map(x => x.w);
    return `<div class="pr-box en">${opts && opts.semTitulo ? '' : '<p class="pr-tit">Como pronunciar <small>aproximação · inglês americano</small></p>'}
      <div class="pr-sils">${itens.map(x => `<div class="pr-sil"><span class="pr-orig">${esc(x.w)}</span>${x.g ? `<span class="pr-aprox">${forte(x.g.sil)}</span><span class="pr-ipa">/${esc(x.g.ipa)}/</span>` : '<span class="pr-ipa">ouça o áudio</span>'}</div>`).join('')}</div>
      ${dicas.length ? `<ul class="pr-dicas">${dicas.map(k => D.sons[k] ? `<li>${esc(D.sons[k])}</li>` : '').join('')}</ul>` : ''}
      ${falta.length ? `<p class="pr-nota">Ainda sem guia escrito: ${esc(falta.join(', '))}. Use o áudio.</p>` : ''}
      ${somBtns(texto, 'en')}</div>`;
  }
  function htmlZh(pinyin, hanzi, opts) {
    const sils = silabasZh(pinyin, hanzi), dicas = dicasZh(sils);
    const notas = sils.filter(x => x.nota).map(x => `${esc(x.hz || x.py)} (${esc(x.py)}): ${esc(x.nota)}`);
    if (sils.cadeia) notas.push('Com três ou mais 3º tons seguidos, quais viram 2º depende de como as palavras se agrupam; siga o áudio');
    return `<div class="pr-box zh">${opts && opts.semTitulo ? '' : '<p class="pr-tit">Como pronunciar <small>aproximação · sílaba por sílaba</small></p>'}
      <div class="pr-sils">${sils.map(x => { const t = TOM[x.efetivo] || TOM[0];
        return `<div class="pr-sil t${x.efetivo}">${x.hz ? `<span class="pr-hz hanzi-font">${esc(x.hz)}</span>` : ''}<span class="pr-orig">${esc(x.py)}</span><span class="pr-aprox">${esc(INI_PT[x.ini] + (FIN_PT[x.fin] || x.fin))}</span><span class="pr-tom"><i>${x.efetivo === 3 && x.nota ? '↘' : t.s}</i> ${t.n}${x.efetivo === 3 && x.nota ? ' (meio)' : ''}</span></div>`; }).join('')}</div>
      <ul class="pr-dicas">${[...new Set(sils.map(x => x.efetivo))].map(n => `<li><b>${TOM[n].s} ${TOM[n].n}</b>: ${TOM[n].d}.</li>`).join('')}${notas.map(n => `<li>${n}.</li>`).join('')}${dicas.map(d => `<li>${esc(d)}</li>`).join('')}</ul>
      ${somBtns(hanzi || pinyin, 'zh')}</div>`;
  }
  // Guia para o alvo de um exercício: { lang, texto (en/hanzi), pinyin }
  function html(alvo, opts) {
    if (!alvo) return '';
    try { return alvo.lang === 'zh' ? (alvo.pinyin ? htmlZh(alvo.pinyin, alvo.texto, opts) : '') : htmlEn(alvo.texto, opts); }
    catch (e) { if (window.console) console.error(e); return ''; }
  }

  document.addEventListener('click', ev => {
    const b = ev.target.closest('[data-pr-som]'); if (!b || !T.speakText) return;
    T.speakText(b.dataset.prSom, b.dataset.prLang, +b.dataset.prRate || 1);
  });

  window.__pron = { html, silabasZh, segmentar };
})();
