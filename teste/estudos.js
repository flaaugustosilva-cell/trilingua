// TriLingua — módulo Estudos (versão de teste)
// Telas: Revisar (cartões com repetição espaçada), Aulas (+ glossário), Biblioteca, Atividades.
// Tudo o que você digita ou marca fica só neste aparelho (localStorage).
(function () {
  'use strict';
  const D = window.ESTUDOS;
  const T = window.__trilingua || {};
  const KEY = 'trilingua_teste_estudos_v1';
  const DAY = 864e5;
  const NEW_PER_DAY = 10;
  const NAV_ON = 'es-nav-btn flex flex-col items-center justify-center min-h-[52px] rounded-xl text-xs font-bold text-indigo-600 bg-indigo-50/80';
  const NAV_OFF = 'es-nav-btn flex flex-col items-center justify-center min-h-[52px] rounded-xl text-xs font-semibold text-slate-500 hover:text-slate-800';
  const STATUS = ['Quero ler', 'Lendo', 'Lido'];

  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const dstr = t => { const d = new Date(t); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const today = () => dstr(Date.now());
  const fmtDate = iso => { if (!iso) return ''; const [y, m, d] = iso.split('-'); return `${d}/${m}/${y}`; };
  const etapaById = id => D.aulas.find(a => a.id === id);
  const etapaLabel = id => { const a = etapaById(id); return a ? `${a.aula} · ${a.etapa}` : ''; };

  // ---------------------------------------------------------------- estado
  const S = { mode: 'idiomas', tab: 'revisar', filtro: 'all', srs: {}, newByDay: { date: '', n: 0 }, livros: {}, meusLivros: [], atividades: [], libFiltro: 'all' };
  try { Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
  let queue = [], current = null, revealed = false, sessionDone = 0;

  // ---------------------------------------------------------------- cartões
  function allCards() {
    const cards = [];
    D.aulas.forEach(a => a.perguntas.forEach((p, i) => cards.push({ id: `q:${a.id}:${i}`, tipo: 'Pergunta', aulaId: a.id, frente: p.q, verso: p.a })));
    D.glossario.forEach(g => cards.push({ id: `g:${g.t}`, tipo: 'Termo', aulaId: g.e, frente: g.t, verso: g.d }));
    return cards;
  }
  const filtered = () => allCards().filter(c => S.filtro === 'all' || (S.filtro === 'perguntas' ? c.tipo === 'Pergunta' : S.filtro === 'termos' ? c.tipo === 'Termo' : c.aulaId === S.filtro));
  function buildQueue() {
    if (S.newByDay.date !== today()) S.newByDay = { date: today(), n: 0 };
    const now = Date.now(), cards = filtered();
    const due = cards.filter(c => S.srs[c.id] && S.srs[c.id].due <= now);
    const fresh = cards.filter(c => !S.srs[c.id]).slice(0, Math.max(0, NEW_PER_DAY - S.newByDay.n));
    queue = due.concat(fresh); current = queue.shift() || null; revealed = false;
  }
  function grade(g) {
    if (!current) return;
    const r = S.srs[current.id];
    if (!r) S.newByDay.n++;
    const ivl = r ? r.ivl : 0;
    let next;
    if (g === 'errei') { next = 0; queue.push(current); }
    else if (g === 'acertei') next = ivl < 1 ? 1 : ivl < 3 ? 3 : Math.round(ivl * 2.5);
    else next = ivl < 1 ? 4 : Math.round(ivl * 3.5);
    S.srs[current.id] = { ivl: next, due: g === 'errei' ? Date.now() : Date.now() + next * DAY, reps: (r ? r.reps : 0) + 1 };
    if (g !== 'errei') sessionDone++;
    save(); current = queue.shift() || null; revealed = false; render();
  }

  // ---------------------------------------------------------------- utilidades de tela
  function toast(msg) {
    const t = document.getElementById('toast'); if (!t) return;
    document.getElementById('toast-msg').textContent = msg;
    t.classList.remove('opacity-0'); t.classList.add('opacity-100');
    clearTimeout(toast._t); toast._t = setTimeout(() => { t.classList.add('opacity-0'); t.classList.remove('opacity-100'); }, 2200);
  }
  const filtroOptions = () => [['all', 'Tudo'], ['perguntas', 'Só perguntas'], ['termos', 'Só termos do glossário']].concat(D.aulas.map(a => [a.id, `${a.aula} · ${a.etapa}`]))
    .map(([v, l]) => `<option value="${v}" ${S.filtro === v ? 'selected' : ''}>${esc(l)}</option>`).join('');

  // ---------------------------------------------------------------- REVISAR
  function viewRevisar() {
    const cards = filtered(), now = Date.now();
    const vistos = cards.filter(c => S.srs[c.id]).length;
    const firmes = cards.filter(c => S.srs[c.id] && S.srs[c.id].ivl >= 3).length;
    const hoje = cards.filter(c => S.srs[c.id] && S.srs[c.id].due <= now).length;
    let card;
    if (!current) {
      card = `<div class="es-card es-center"><p class="es-big">Nada para revisar agora</p>
        <p class="es-muted">${sessionDone ? `Você revisou ${sessionDone} cartões nesta sessão. ` : ''}Cartões novos por dia: até ${NEW_PER_DAY}. Volte amanhã ou troque o filtro.</p>
        <button class="es-btn es-ghost" data-es="praticar">Praticar mesmo assim (sem mudar as datas)</button></div>`;
    } else {
      card = `<div class="es-card es-flash">
        <div class="es-row"><span class="es-tag">${current.tipo}</span><span class="es-muted">${esc(etapaLabel(current.aulaId))}</span></div>
        <p class="es-front">${esc(current.frente)}</p>
        ${revealed ? `<div class="es-back">${esc(current.verso)}</div>
          <div class="es-grade"><button class="es-btn es-bad" data-es="g" data-v="errei">Errei</button><button class="es-btn es-good" data-es="g" data-v="acertei">Acertei</button><button class="es-btn es-easy" data-es="g" data-v="facil">Fácil</button></div>
          <p class="es-muted es-center">Errei = volta nesta sessão · Acertei = 1, 3, 7… dias · Fácil = intervalo maior</p>`
          : `<button class="es-btn es-primary es-full" data-es="revelar">Mostrar resposta</button><p class="es-muted es-center">Responda de cabeça (ou em voz alta) antes de virar.</p>`}
      </div>`;
    }
    return `<div class="es-card"><div class="es-row es-between"><h2 class="es-h2">Revisar conceitos</h2><span class="es-muted">${queue.length + (current ? 1 : 0)} na fila</span></div>
      <select class="es-input" data-es="filtro" aria-label="O que revisar">${filtroOptions()}</select>
      <div class="es-stats"><div><b>${cards.length}</b><span>Cartões</span></div><div><b>${vistos}</b><span>Vistos</span></div><div><b>${firmes}</b><span>Firmes</span></div><div><b>${hoje}</b><span>Para hoje</span></div></div>
      <p class="es-muted">"Firme" = intervalo de 3 dias ou mais.</p></div>${card}`;
  }

  // ---------------------------------------------------------------- AULAS + GLOSSÁRIO
  function viewAulas() {
    const aulas = D.aulas.slice().reverse().map(a => `<div class="es-card">
      <div class="es-row es-between"><span class="es-tag">${esc(a.aula)} · ${esc(a.etapa)}</span><span class="es-muted">${esc(a.area)}</span></div>
      <h3 class="es-h3">${esc(a.titulo)}</h3>
      <p class="es-text">${esc(a.ideia)}</p>
      <details class="es-details"><summary>Pontos principais (${a.pontos.length})</summary><ul>${a.pontos.map(p => `<li>${esc(p)}</li>`).join('')}</ul></details>
      <button class="es-btn es-ghost es-full" data-es="revisar-etapa" data-v="${a.id}">Revisar esta etapa (${a.perguntas.length} perguntas + termos)</button>
    </div>`).join('');
    const termos = D.glossario.map(g => `<li class="es-term" data-busca="${esc((g.t + ' ' + g.d).toLowerCase())}"><b>${esc(g.t)}</b><span>${esc(g.d)}</span><small>${esc(etapaLabel(g.e))}</small></li>`).join('');
    return `<div class="es-card"><h2 class="es-h2">${esc(D.curso)}</h2>
        <p class="es-muted">${D.aulas.length} etapas estudadas · conteúdo atualizado em ${fmtDate(D.atualizado)}</p>
        <a class="es-btn es-primary es-full" href="${esc(D.cadernoUrl)}" target="_blank" rel="noopener">Abrir o caderno completo</a></div>
      ${aulas}
      <div class="es-card"><h2 class="es-h2">Glossário (${D.glossario.length} termos)</h2>
        <input class="es-input" type="search" data-es="busca" placeholder="Procurar termo ou palavra..." aria-label="Procurar no glossário">
        <ul class="es-terms">${termos}</ul><p class="es-muted es-none" hidden>Nenhum termo encontrado.</p></div>`;
  }

  // ---------------------------------------------------------------- BIBLIOTECA
  function livros() { return D.biblioteca.map(b => Object.assign({ meu: false }, b)).concat(S.meusLivros.map(b => Object.assign({ meu: true }, b))); }
  function viewBiblioteca() {
    const lista = livros().filter(b => S.libFiltro === 'all' || (S.livros[b.id]?.status || 'Quero ler') === S.libFiltro);
    const chips = [['all', 'Todos']].concat(STATUS.map(s => [s, s])).map(([v, l]) => {
      const n = v === 'all' ? livros().length : livros().filter(b => (S.livros[b.id]?.status || 'Quero ler') === v).length;
      return `<button class="es-chip ${S.libFiltro === v ? 'on' : ''}" data-es="libfiltro" data-v="${esc(v)}">${esc(l)} (${n})</button>`;
    }).join('');
    const itens = lista.map(b => {
      const st = S.livros[b.id]?.status || 'Quero ler', notas = S.livros[b.id]?.notas || '';
      const q = encodeURIComponent(`${b.autor} ${b.titulo}`);
      return `<div class="es-card">
        <div class="es-row es-between"><span class="es-tag">${esc(b.tipo)}</span><span class="es-muted">${b.meu ? 'Adicionado por você' : esc(etapaLabel(b.citadoEm))}</span></div>
        <h3 class="es-h3">${esc(b.titulo)}</h3><p class="es-muted">${esc(b.autor)}${b.ano ? ' · ' + esc(b.ano) : ''}</p>
        ${b.porque ? `<p class="es-text">${esc(b.porque)}</p>` : ''}
        <label class="es-label">Status<select class="es-input" data-es="status" data-id="${esc(b.id)}">${STATUS.map(s => `<option ${s === st ? 'selected' : ''}>${s}</option>`).join('')}</select></label>
        <label class="es-label">Minhas anotações (ficam só neste aparelho)<textarea class="es-input" rows="3" data-es="notas" data-id="${esc(b.id)}" placeholder="Ideias, citações curtas, páginas...">${esc(notas)}</textarea></label>
        <div class="es-row"><a class="es-btn es-ghost" href="https://scholar.google.com/scholar?q=${q}" target="_blank" rel="noopener">Procurar no Google Acadêmico</a>
        ${b.meu ? `<button class="es-btn es-ghost es-danger" data-es="del-livro" data-id="${esc(b.id)}">Excluir</button>` : ''}</div>
      </div>`;
    }).join('') || '<div class="es-card es-center"><p class="es-muted">Nenhum item com este status.</p></div>';
    return `<div class="es-card"><h2 class="es-h2">Biblioteca</h2><p class="es-muted">Livros e artigos citados no curso. Status e anotações ficam só neste aparelho.</p><div class="es-chips">${chips}</div></div>
      ${itens}
      <div class="es-card"><h2 class="es-h2">Adicionar livro ou artigo</h2>
        <input class="es-input" id="nl-titulo" placeholder="Título" aria-label="Título">
        <input class="es-input" id="nl-autor" placeholder="Autor" aria-label="Autor">
        <div class="es-row"><input class="es-input" id="nl-ano" placeholder="Ano" inputmode="numeric" aria-label="Ano">
        <select class="es-input" id="nl-tipo" aria-label="Tipo"><option>Livro</option><option>Artigo</option><option>Capítulo</option><option>Vídeo</option><option>Outro</option></select></div>
        <button class="es-btn es-primary es-full" data-es="add-livro">Adicionar</button></div>`;
  }

  // ---------------------------------------------------------------- ATIVIDADES
  function viewAtividades() {
    const hoje = today();
    const pend = S.atividades.filter(a => !a.feita).sort((a, b) => (a.prazo || '9999').localeCompare(b.prazo || '9999'));
    const feitas = S.atividades.filter(a => a.feita);
    const prazoTxt = a => {
      if (!a.prazo) return 'Sem prazo';
      const dias = Math.round((Date.parse(a.prazo) - Date.parse(hoje)) / DAY);
      return dias < 0 ? `<span class="es-late">Atrasada ${-dias} dia(s) · ${fmtDate(a.prazo)}</span>` : dias === 0 ? '<span class="es-late">É hoje</span>' : `Faltam ${dias} dia(s) · ${fmtDate(a.prazo)}`;
    };
    const item = a => `<li class="es-ativ ${a.feita ? 'feita' : ''}">
      <div><b>${esc(a.titulo)}</b><small>${esc(a.disc || 'Sem disciplina')} · ${a.feita ? 'Concluída' : prazoTxt(a)}</small></div>
      <div class="es-row">${a.feita ? '' : `<button class="es-btn es-good es-sm" data-es="feita" data-id="${a.id}">Concluir</button>`}<button class="es-btn es-ghost es-sm es-danger" data-es="del-ativ" data-id="${a.id}" aria-label="Excluir">✕</button></div></li>`;
    return `<div class="es-card"><h2 class="es-h2">Atividades</h2><p class="es-muted">Trabalhos, provas e leituras com prazo. Ficam só neste aparelho, nada vai para a internet.</p>
        <input class="es-input" id="na-titulo" placeholder="O que fazer (ex.: Avaliação da Etapa 3)" aria-label="Atividade">
        <input class="es-input" id="na-disc" placeholder="Disciplina ou curso" aria-label="Disciplina">
        <label class="es-label">Prazo<input class="es-input" id="na-prazo" type="date"></label>
        <button class="es-btn es-primary es-full" data-es="add-ativ">Adicionar atividade</button></div>
      <div class="es-card"><h2 class="es-h2">Pendentes (${pend.length})</h2>${pend.length ? `<ul class="es-list">${pend.map(item).join('')}</ul>` : '<p class="es-muted">Nada pendente.</p>'}</div>
      ${feitas.length ? `<div class="es-card"><details class="es-details"><summary>Concluídas (${feitas.length})</summary><ul class="es-list">${feitas.map(item).join('')}</ul></details></div>` : ''}
      <div class="es-card"><h2 class="es-h2">Backup dos estudos</h2><p class="es-muted">Guarda revisões, status dos livros, anotações e atividades num arquivo.</p>
        <div class="es-row"><button class="es-btn es-ghost" data-es="backup">Salvar backup</button><button class="es-btn es-ghost" data-es="restaurar">Restaurar backup</button></div></div>`;
  }

  // ---------------------------------------------------------------- moldura
  function applyMode() {
    const est = S.mode === 'estudos';
    const show = (id, on) => { const el = document.getElementById(id); if (el) el.style.display = on ? '' : 'none'; };
    show('lang-controls', !est); show('lesson-row', !est); show('lang-nav', !est); show('es-nav', est);
    const sub = document.getElementById('app-sub'); if (sub) sub.textContent = est ? D.curso : 'PT → EN → 中文';
    document.querySelectorAll('#mode-switch [data-mode]').forEach(b => { const on = b.dataset.mode === S.mode; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    document.querySelectorAll('#es-nav [data-es-tab]').forEach(b => { b.className = b.dataset.esTab === S.tab ? NAV_ON : NAV_OFF; });
  }
  function render() {
    applyMode();
    if (S.mode !== 'estudos') return;
    const main = document.getElementById('main-content');
    try {
      main.innerHTML = S.tab === 'aulas' ? viewAulas() : S.tab === 'biblioteca' ? viewBiblioteca() : S.tab === 'atividades' ? viewAtividades() : viewRevisar();
    } catch (err) {
      main.innerHTML = '<div class="es-card">Algo deu errado nesta tela. Troque de aba ou recarregue a página.</div>';
      if (window.console) console.error(err);
    }
  }
  function setMode(m) {
    if (S.mode === m) return;
    S.mode = m; save();
    if (m === 'idiomas') { applyMode(); if (T.renderMain) T.renderMain(); }
    else { if (S.tab === 'revisar') buildQueue(); render(); }
    window.scrollTo(0, 0);
  }

  // ---------------------------------------------------------------- eventos
  document.querySelectorAll('#mode-switch [data-mode]').forEach(b => b.addEventListener('click', () => setMode(b.dataset.mode)));
  document.querySelectorAll('#es-nav [data-es-tab]').forEach(b => b.addEventListener('click', () => {
    S.tab = b.dataset.esTab; save(); if (S.tab === 'revisar') buildQueue(); render(); window.scrollTo(0, 0);
  }));
  const main = document.getElementById('main-content');
  main.addEventListener('click', e => {
    if (S.mode !== 'estudos') return;
    const el = e.target.closest('[data-es]'); if (!el) return;
    const a = el.dataset.es, id = el.dataset.id;
    if (a === 'revelar') { revealed = true; render(); }
    else if (a === 'g') grade(el.dataset.v);
    else if (a === 'praticar') { queue = filtered().sort(() => Math.random() - 0.5); current = queue.shift() || null; revealed = false; render(); toast('Modo prática: as datas de revisão não mudam.'); }
    else if (a === 'revisar-etapa') { S.filtro = el.dataset.v; S.tab = 'revisar'; save(); buildQueue(); render(); window.scrollTo(0, 0); }
    else if (a === 'libfiltro') { S.libFiltro = el.dataset.v; save(); render(); }
    else if (a === 'add-livro') {
      const g = k => document.getElementById(k).value.trim();
      if (!g('nl-titulo')) { toast('Escreva pelo menos o título.'); return; }
      S.meusLivros.push({ id: 'meu-' + Date.now(), titulo: g('nl-titulo'), autor: g('nl-autor'), ano: g('nl-ano'), tipo: g('nl-tipo') });
      save(); render(); toast('Adicionado à biblioteca.');
    }
    else if (a === 'del-livro') { if (confirm('Excluir este item da biblioteca?')) { S.meusLivros = S.meusLivros.filter(b => b.id !== id); delete S.livros[id]; save(); render(); } }
    else if (a === 'add-ativ') {
      const g = k => document.getElementById(k).value.trim();
      if (!g('na-titulo')) { toast('Escreva o que precisa fazer.'); return; }
      S.atividades.push({ id: 'a' + Date.now(), titulo: g('na-titulo'), disc: g('na-disc'), prazo: g('na-prazo'), feita: false });
      save(); render(); toast('Atividade adicionada.');
    }
    else if (a === 'feita') { const x = S.atividades.find(t => t.id === id); if (x) { x.feita = true; save(); render(); toast('Concluída!'); } }
    else if (a === 'del-ativ') { if (confirm('Excluir esta atividade?')) { S.atividades = S.atividades.filter(t => t.id !== id); save(); render(); } }
    else if (a === 'backup') {
      const blob = new Blob([JSON.stringify(S, null, 2)], { type: 'application/json' });
      const link = document.createElement('a'); link.href = URL.createObjectURL(blob); link.download = `estudos-backup-${today()}.json`; link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    }
    else if (a === 'restaurar') {
      const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'application/json,.json';
      inp.onchange = () => { const f = inp.files[0]; if (!f) return; f.text().then(txt => {
        try { const data = JSON.parse(txt); if (!data || typeof data !== 'object' || !('srs' in data)) throw 0;
          if (!confirm('Substituir os estudos deste aparelho pelo backup?')) return;
          Object.assign(S, data, { mode: 'estudos' }); save(); buildQueue(); render(); toast('Backup restaurado.');
        } catch (err) { toast('Arquivo de backup inválido.'); } }); };
      inp.click();
    }
  });
  main.addEventListener('change', e => {
    if (S.mode !== 'estudos') return;
    const el = e.target.closest('[data-es]'); if (!el) return;
    if (el.dataset.es === 'filtro') { S.filtro = el.value; save(); buildQueue(); render(); }
    else if (el.dataset.es === 'status') { const id = el.dataset.id; S.livros[id] = Object.assign({}, S.livros[id], { status: el.value }); save(); render(); }
  });
  main.addEventListener('input', e => {
    if (S.mode !== 'estudos') return;
    const el = e.target.closest('[data-es]'); if (!el) return;
    if (el.dataset.es === 'notas') { const id = el.dataset.id; S.livros[id] = Object.assign({}, S.livros[id], { notas: el.value }); save(); }
    else if (el.dataset.es === 'busca') {
      const q = el.value.trim().toLowerCase(); let n = 0;
      main.querySelectorAll('.es-term').forEach(li => { const ok = !q || li.dataset.busca.includes(q); li.hidden = !ok; if (ok) n++; });
      const none = main.querySelector('.es-none'); if (none) none.hidden = n > 0;
    }
  });

  if (S.mode === 'estudos' && S.tab === 'revisar') buildQueue();
  render();
  window.__estudos = { S, allCards, buildQueue, grade: g => grade(g) };
})();
