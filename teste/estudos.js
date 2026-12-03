// TriLingua — módulo Estudos (versão de teste)
// Estudos: Revisar (autoexplicação + repetição espaçada intercalada), Praticar (lições com domínio),
//          Aulas (resumo, mapa conceitual próprio, materiais), Materiais (vídeos, textos, artigos, livros).
// Idiomas: cartões extras na aba Aulas (4 vertentes, leitura/áudio extensivo, radicais, vozes variadas).
// Tudo o que você digita ou marca fica só neste aparelho (localStorage).
(function () {
  'use strict';
  const D = window.ESTUDOS;
  const T = window.__trilingua || {};
  const KEY = 'trilingua_teste_estudos_v2';
  const DAY = 864e5;
  const NEW_PER_DAY = 10;
  const NAV_ON = 'es-nav-btn flex flex-col items-center justify-center min-h-[52px] rounded-xl text-xs font-bold text-indigo-600 bg-indigo-50/80';
  const NAV_OFF = 'es-nav-btn flex flex-col items-center justify-center min-h-[52px] rounded-xl text-xs font-semibold text-slate-500 hover:text-slate-800';
  const STATUS = ['Quero ver', 'Em andamento', 'Concluído'];
  const TIPOS = ['Vídeo', 'Texto', 'Artigo', 'Livro', 'Enciclopédia'];
  const META_SEMANA = { en: 140, zh: 70 }; // minutos por semana no plano (Bloco C)
  const VERTENTES = [
    ['input', 'Ouvir e ler', 'Entrada com foco no sentido: podcasts, vídeos, textos fáceis'],
    ['output', 'Falar e escrever', 'Produção com foco no sentido: contar, explicar, escrever'],
    ['lingua', 'Estudar a língua', 'Vocabulário, gramática, pronúncia, tons, caracteres'],
    ['fluencia', 'Fluência', 'Repetir o que já sabe, mais rápido e sem travar']
  ];

  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const dstr = t => { const d = new Date(t); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const today = () => dstr(Date.now());
  const fmtDate = iso => { if (!iso) return ''; const [y, m, d] = iso.split('-'); return `${d}/${m}/${y}`; };
  const weekStart = () => { const d = new Date(); const wd = (d.getDay() + 6) % 7; return dstr(Date.now() - wd * DAY); };
  const shuffle = arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const etapaById = id => D.aulas.find(a => a.id === id);
  const etapaLabel = id => { const a = etapaById(id); return a ? `${a.aula} · ${a.etapa}` : ''; };
  const faixa = p => p >= 95 ? ['Excelente', 'es-b5'] : p >= 85 ? ['Domínio consistente', 'es-b4'] : p >= 75 ? ['Domínio funcional', 'es-b3'] : p >= 60 ? ['Em desenvolvimento', 'es-b2'] : ['Reconstruir fundamentos', 'es-b1'];

  // ---------------------------------------------------------------- estado
  const S = { mode: 'idiomas', tab: 'revisar', filtro: 'all', srs: {}, newByDay: { date: '', n: 0 }, mat: {}, meusMateriais: [], matFiltro: 'all',
    pratica: {}, mapas: {}, vertentes: {}, vozVariada: false };
  try { Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
  window.__esVozVariada = !!S.vozVariada;

  // ---------------------------------------------------------------- REVISAR (cartões)
  let queue = [], current = null, revealed = false, sessionDone = 0, minhaExplicacao = '';
  function allCards() {
    const cards = [];
    D.aulas.forEach(a => a.perguntas.forEach((p, i) => cards.push({ id: `q:${a.id}:${i}`, tipo: 'Pergunta', aulaId: a.id, frente: p.q, verso: p.a })));
    D.glossario.forEach(g => cards.push({ id: `g:${g.t}`, tipo: 'Termo', aulaId: g.e, frente: g.t, verso: g.d }));
    return cards;
  }
  const filtered = () => allCards().filter(c => S.filtro === 'all' || (S.filtro === 'perguntas' ? c.tipo === 'Pergunta' : S.filtro === 'termos' ? c.tipo === 'Termo' : c.aulaId === S.filtro));
  // Intercalação: novos cartões alternam entre etapas e tipos, em vez de virem em bloco.
  function intercalar(cards) {
    const grupos = {};
    shuffle(cards).forEach(c => { const k = c.aulaId + c.tipo; (grupos[k] = grupos[k] || []).push(c); });
    const filas = Object.values(grupos), out = [];
    while (filas.some(f => f.length)) filas.forEach(f => { if (f.length) out.push(f.shift()); });
    return out;
  }
  function buildQueue() {
    if (S.newByDay.date !== today()) S.newByDay = { date: today(), n: 0 };
    const now = Date.now(), cards = filtered();
    const due = shuffle(cards.filter(c => S.srs[c.id] && S.srs[c.id].due <= now));
    const fresh = intercalar(cards.filter(c => !S.srs[c.id])).slice(0, Math.max(0, NEW_PER_DAY - S.newByDay.n));
    queue = intercalar(due.concat(fresh)); current = queue.shift() || null; revealed = false; minhaExplicacao = '';
  }
  let praticaLivre = false;
  function grade(g) {
    if (!current) return;
    if (!praticaLivre) {
      const r = S.srs[current.id];
      if (!r) S.newByDay.n++;
      const ivl = r ? r.ivl : 0;
      let next;
      if (g === 'errei') { next = 0; queue.push(current); }
      else if (g === 'acertei') next = ivl < 1 ? 1 : ivl < 3 ? 3 : Math.round(ivl * 2.5);
      else next = ivl < 1 ? 4 : Math.round(ivl * 3.5);
      S.srs[current.id] = { ivl: next, due: g === 'errei' ? Date.now() : Date.now() + next * DAY, reps: (r ? r.reps : 0) + 1 };
      save();
    } else if (g === 'errei') queue.push(current);
    if (g !== 'errei') sessionDone++;
    current = queue.shift() || null; revealed = false; minhaExplicacao = ''; render();
  }
  const filtroOptions = () => [['all', 'Tudo (intercalado)'], ['perguntas', 'Só perguntas'], ['termos', 'Só termos do glossário']].concat(D.aulas.map(a => [a.id, `${a.aula} · ${a.etapa}`]))
    .map(([v, l]) => `<option value="${v}" ${S.filtro === v ? 'selected' : ''}>${esc(l)}</option>`).join('');
  function viewRevisar() {
    const cards = filtered(), now = Date.now();
    const vistos = cards.filter(c => S.srs[c.id]).length;
    const firmes = cards.filter(c => S.srs[c.id] && S.srs[c.id].ivl >= 3).length;
    const hoje = cards.filter(c => S.srs[c.id] && S.srs[c.id].due <= now).length;
    let card;
    if (!current) {
      card = `<div class="es-card es-center"><p class="es-big">Nada para revisar agora</p>
        <p class="es-muted">${sessionDone ? `Você revisou ${sessionDone} cartões nesta sessão. ` : ''}Entram até ${NEW_PER_DAY} cartões novos por dia. Volte amanhã, troque o filtro ou vá para Praticar.</p>
        <button class="es-btn es-ghost" data-es="praticar-livre">Revisar mesmo assim (sem mudar as datas)</button></div>`;
    } else {
      const ehPergunta = current.tipo === 'Pergunta';
      card = `<div class="es-card es-flash">
        <div class="es-row es-between"><span class="es-tag">${current.tipo}</span><span class="es-muted">${esc(etapaLabel(current.aulaId))}${praticaLivre ? ' · prática livre' : ''}</span></div>
        <p class="es-front">${esc(ehPergunta ? current.frente : `O que significa "${current.frente}"?`)}</p>
        ${revealed ? `
          ${minhaExplicacao.trim() ? `<div class="es-mine"><b>Sua explicação</b><span>${esc(minhaExplicacao)}</span></div>` : ''}
          <div class="es-back"><b>Resposta</b><span>${esc(current.verso)}</span></div>
          <p class="es-muted">Compare: o que faltou ou sobrou na sua explicação? Depois, avalie com honestidade.</p>
          <div class="es-grade"><button class="es-btn es-bad" data-es="g" data-v="errei">Errei</button><button class="es-btn es-good" data-es="g" data-v="acertei">Acertei</button><button class="es-btn es-easy" data-es="g" data-v="facil">Fácil</button></div>`
        : `<label class="es-label">Explique com suas palavras antes de virar (o porquê, com um exemplo)
            <textarea class="es-input" rows="3" data-es="explic" placeholder="Escreva aqui ou responda em voz alta...">${esc(minhaExplicacao)}</textarea></label>
          <button class="es-btn es-primary es-full" data-es="revelar">Mostrar resposta</button>`}
      </div>`;
    }
    return `<div class="es-card"><div class="es-row es-between"><h2 class="es-h2">Revisar conceitos</h2><span class="es-muted">${queue.length + (current ? 1 : 0)} na fila</span></div>
      <select class="es-input" data-es="filtro" aria-label="O que revisar">${filtroOptions()}</select>
      <div class="es-stats"><div><b>${cards.length}</b><span>Cartões</span></div><div><b>${vistos}</b><span>Vistos</span></div><div><b>${firmes}</b><span>Firmes</span></div><div><b>${hoje}</b><span>Para hoje</span></div></div>
      <p class="es-muted">Explicar o porquê antes de ver a resposta fixa mais do que só lembrar. Os cartões vêm misturados entre etapas.</p></div>${card}`;
  }

  // ---------------------------------------------------------------- PRATICAR (lições)
  let P = null; // sessão de prática: { id, titulo, itens, i, escolha, acertos, erros }
  function iniciarPratica(id, soErros) {
    let itens;
    if (id === 'misto') itens = shuffle(Object.entries(D.praticas).flatMap(([e, qs]) => qs.map(q => Object.assign({ e }, q)))).slice(0, 10);
    else itens = shuffle(D.praticas[id].map(q => Object.assign({ e: id }, q)));
    if (soErros) itens = soErros;
    itens = itens.map(q => { const ordem = shuffle(q.ops.map((t, k) => k)); return Object.assign({}, q, { ordem }); });
    P = { id, titulo: id === 'misto' ? 'Treino misturado' : `${etapaLabel(id)} — ${etapaById(id).titulo}`, itens, i: 0, escolha: null, acertos: 0, erros: [] };
  }
  function viewPraticar() {
    if (P && P.i < P.itens.length) {
      const q = P.itens[P.i], respondeu = P.escolha !== null;
      const ops = q.ordem.map(k => {
        let cls = 'es-opt';
        if (respondeu) cls += k === q.c ? ' certa' : k === P.escolha ? ' errada' : ' apagada';
        return `<button class="${cls}" data-es="op" data-v="${k}" ${respondeu ? 'disabled' : ''}>${esc(q.ops[k])}</button>`;
      }).join('');
      return `<div class="es-card"><div class="es-row es-between"><span class="es-tag">${esc(etapaLabel(q.e))}</span><span class="es-muted">Questão ${P.i + 1} de ${P.itens.length}</span></div>
        <div class="es-prog"><i style="width:${Math.round(P.i / P.itens.length * 100)}%"></i></div>
        <p class="es-front">${esc(q.q)}</p><div class="es-opts">${ops}</div>
        ${respondeu ? `<div class="${P.escolha === q.c ? 'es-back' : 'es-mine es-wrong'}"><b>${P.escolha === q.c ? 'Certo!' : 'Não foi dessa vez.'}</b><span>${esc(q.exp)}</span></div>
          <button class="es-btn es-primary es-full" data-es="proxima">${P.i + 1 < P.itens.length ? 'Próxima' : 'Ver resultado'}</button>`
        : '<p class="es-muted">Pense no porquê antes de tocar numa alternativa.</p>'}
        <button class="es-btn es-ghost es-sm" data-es="sair-pratica">Sair da lição</button></div>`;
    }
    if (P) {
      const pct = Math.round(P.acertos / P.itens.length * 100), [nome, cls] = faixa(pct);
      return `<div class="es-card es-center"><p class="es-muted">${esc(P.titulo)}</p><p class="es-score">${pct}%</p>
        <span class="es-badge ${cls}">${nome}</span><p class="es-muted">${P.acertos} de ${P.itens.length} corretas. Domínio a partir de 85%, como no seu plano.</p></div>
        ${P.erros.length ? `<div class="es-card"><h2 class="es-h2">Para rever (${P.erros.length})</h2><ul class="es-list">${P.erros.map(q => `<li class="es-term"><b>${esc(q.q)}</b><span>Resposta: ${esc(q.ops[q.c])}</span><small>${esc(q.exp)}</small></li>`).join('')}</ul>
          <button class="es-btn es-primary es-full" data-es="refazer-erros">Refazer só as que errei</button></div>` : ''}
        <button class="es-btn es-ghost es-full" data-es="sair-pratica">Voltar às lições</button>`;
    }
    const linha = (id, titulo, sub, n) => {
      const r = S.pratica[id];
      const badge = r ? (() => { const [nome, cls] = faixa(r.best); return `<span class="es-badge ${cls}">${nome} · melhor ${r.best}%</span>`; })() : '<span class="es-badge">Ainda não feita</span>';
      return `<div class="es-card"><div class="es-row es-between"><span class="es-tag">${esc(sub)}</span><span class="es-muted">${n} questões</span></div>
        <h3 class="es-h3">${esc(titulo)}</h3><div class="es-row">${badge}${r ? `<span class="es-muted">última: ${r.last}% em ${fmtDate(r.date)}</span>` : ''}</div>
        <button class="es-btn es-primary es-full" data-es="pratica" data-v="${id}">${r ? 'Treinar de novo' : 'Começar'}</button></div>`;
    };
    const total = Object.values(D.praticas).reduce((n, qs) => n + qs.length, 0);
    return `<div class="es-card"><h2 class="es-h2">Praticar</h2><p class="es-muted">Exercícios de aplicação: situações novas, não decoreba. Cada resposta traz a explicação. Domínio a partir de 85%.</p></div>
      ${linha('misto', 'Treino misturado (todas as etapas)', 'Intercalado', 10)}
      ${D.aulas.filter(a => D.praticas[a.id]).map(a => linha(a.id, a.titulo, `${a.aula} · ${a.etapa}`, D.praticas[a.id].length)).join('')}
      <p class="es-muted es-center">${total} exercícios no total. Novas lições entram a cada etapa que você estudar.</p>`;
  }
  function responder(k) {
    const q = P.itens[P.i]; if (P.escolha !== null) return;
    P.escolha = k; if (k === q.c) P.acertos++; else P.erros.push(q);
    render();
  }
  function proxima() {
    P.i++; P.escolha = null;
    if (P.i >= P.itens.length && !P.soErros) {
      const pct = Math.round(P.acertos / P.itens.length * 100), r = S.pratica[P.id] || { best: 0 };
      S.pratica[P.id] = { best: Math.max(r.best || 0, pct), last: pct, date: today() }; save();
    }
    render(); window.scrollTo(0, 0);
  }

  // ---------------------------------------------------------------- AULAS (+ mapa próprio + materiais)
  const materiais = () => D.materiais.map(m => Object.assign({ meu: false }, m)).concat(S.meusMateriais.map(m => Object.assign({ meu: true, etapas: [] }, m)));
  const matLink = m => m.url ? `<a class="es-btn es-primary es-sm" href="${esc(m.url)}" target="_blank" rel="noopener">${m.busca ? 'Buscar' : 'Abrir'}</a>`
    : `<a class="es-btn es-ghost es-sm" href="https://scholar.google.com/scholar?q=${encodeURIComponent(m.autor + ' ' + m.titulo)}" target="_blank" rel="noopener">Procurar</a>`;
  function viewAulas() {
    const aulas = D.aulas.slice().reverse().map(a => {
      const termos = D.glossario.filter(g => g.e === a.id).map(g => g.t);
      const mapa = S.mapas[a.id] || [];
      const mats = D.materiais.filter(m => m.etapas.includes(a.id));
      const opts = termos.map(t => `<option>${esc(t)}</option>`).join('');
      return `<div class="es-card">
      <div class="es-row es-between"><span class="es-tag">${esc(a.aula)} · ${esc(a.etapa)}</span><span class="es-muted">${esc(a.area)}</span></div>
      <h3 class="es-h3">${esc(a.titulo)}</h3>
      <p class="es-text">${esc(a.ideia)}</p>
      ${a.mapa ? `<details class="es-details"><summary>Mapa conceitual da etapa</summary><a href="${esc(a.mapa)}" target="_blank" rel="noopener"><img class="es-mapa" src="${esc(a.mapa)}" alt="Mapa conceitual: ${esc(a.titulo)}" loading="lazy"></a><p class="es-muted es-center">Toque para ver em tamanho cheio.</p></details>` : ''}
      <details class="es-details"><summary>Pontos principais (${a.pontos.length})</summary><ul>${a.pontos.map(p => `<li>${esc(p)}</li>`).join('')}</ul></details>
      <details class="es-details"><summary>Materiais desta etapa (${mats.length})</summary>
        <div class="es-mini">${mats.map(m => `<div class="es-mrow"><div><b>${esc(m.titulo)}</b><small>${esc(m.tipo)} · ${esc(m.idioma)}${m.gratis ? ' · grátis' : ' · pago'}</small></div>${matLink(m)}</div>`).join('')}</div></details>
      <details class="es-details" ${mapa.length ? 'open' : ''}><summary>Meu mapa conceitual (${mapa.length} ligações)</summary>
        <p class="es-muted">Ligue dois conceitos e escreva a relação. Montar o próprio mapa fixa mais do que olhar um pronto.</p>
        ${mapa.length ? `<ul class="es-links">${mapa.map((l, i) => `<li><span><b>${esc(l.a)}</b> → <i>${esc(l.r)}</i> → <b>${esc(l.b)}</b></span><button class="es-x" data-es="del-lig" data-id="${a.id}" data-v="${i}" aria-label="Apagar ligação">✕</button></li>`).join('')}</ul>` : ''}
        <div class="es-mapform"><select class="es-input" id="ma-${a.id}" aria-label="Conceito A">${opts}</select>
          <input class="es-input" id="mr-${a.id}" placeholder="relação (ex.: é corrigida por)" aria-label="Relação">
          <select class="es-input" id="mb-${a.id}" aria-label="Conceito B">${opts}</select>
          <button class="es-btn es-ghost es-full" data-es="add-lig" data-id="${a.id}">Adicionar ligação</button></div></details>
      <div class="es-row"><button class="es-btn es-ghost" data-es="revisar-etapa" data-v="${a.id}">Revisar</button>${D.praticas[a.id] ? `<button class="es-btn es-ghost" data-es="pratica" data-v="${a.id}">Praticar</button>` : ''}</div>
    </div>`;
    }).join('');
    const termos = D.glossario.map(g => `<li class="es-term" data-busca="${esc((g.t + ' ' + g.d).toLowerCase())}"><b>${esc(g.t)}</b><span>${esc(g.d)}</span><small>${esc(etapaLabel(g.e))}</small></li>`).join('');
    return `<div class="es-card"><h2 class="es-h2">${esc(D.curso)}</h2>
        <p class="es-muted">${D.aulas.length} etapas estudadas · conteúdo atualizado em ${fmtDate(D.atualizado)}</p>
        <a class="es-btn es-primary es-full" href="${esc(D.cadernoUrl)}" target="_blank" rel="noopener">Abrir o caderno completo</a></div>
      ${aulas}
      <div class="es-card"><h2 class="es-h2">Glossário (${D.glossario.length} termos)</h2>
        <input class="es-input" type="search" data-es="busca" placeholder="Procurar termo ou palavra..." aria-label="Procurar no glossário">
        <ul class="es-terms">${termos}</ul><p class="es-muted es-none" hidden>Nenhum termo encontrado.</p></div>`;
  }

  // ---------------------------------------------------------------- MATERIAIS
  function viewMateriais() {
    const todos = materiais();
    const lista = todos.filter(m => S.matFiltro === 'all' || m.tipo === S.matFiltro || (S.matFiltro === 'Texto' && m.tipo === 'Enciclopédia'));
    const chips = [['all', 'Todos']].concat(['Vídeo', 'Texto', 'Artigo', 'Livro'].map(t => [t, t === 'Texto' ? 'Textos' : t + 's'])).map(([v, l]) => {
      const n = v === 'all' ? todos.length : todos.filter(m => m.tipo === v || (v === 'Texto' && m.tipo === 'Enciclopédia')).length;
      return `<button class="es-chip ${S.matFiltro === v ? 'on' : ''}" data-es="matfiltro" data-v="${esc(v)}">${esc(l)} (${n})</button>`;
    }).join('');
    const itens = lista.map(m => {
      const st = S.mat[m.id]?.status || 'Quero ver', notas = S.mat[m.id]?.notas || '';
      return `<div class="es-card">
        <div class="es-row es-between"><span class="es-tag">${esc(m.tipo)}</span><span class="es-muted">${m.meu ? 'Adicionado por você' : esc(m.etapas.map(etapaLabel).join(' · '))}</span></div>
        <h3 class="es-h3">${esc(m.titulo)}</h3><p class="es-muted">${esc(m.autor || '')}${m.ano ? ' · ' + esc(m.ano) : ''} · ${esc(m.idioma || '')}${m.meu ? '' : m.gratis ? ' · acesso livre' : ' · pago'}</p>
        ${m.porque ? `<p class="es-text">${esc(m.porque)}</p>` : ''}
        <div class="es-row">${matLink(m)}${m.meu ? `<button class="es-btn es-ghost es-sm es-danger" data-es="del-mat" data-id="${esc(m.id)}">Excluir</button>` : ''}</div>
        <details class="es-details"><summary>Status e anotações · ${esc(st)}</summary>
          <label class="es-label">Status<select class="es-input" data-es="status" data-id="${esc(m.id)}">${STATUS.map(s => `<option ${s === st ? 'selected' : ''}>${s}</option>`).join('')}</select></label>
          <label class="es-label">Minhas anotações (ficam só neste aparelho)<textarea class="es-input" rows="3" data-es="notas" data-id="${esc(m.id)}" placeholder="Ideias, citações curtas, páginas...">${esc(notas)}</textarea></label></details>
      </div>`;
    }).join('') || '<div class="es-card es-center"><p class="es-muted">Nenhum material deste tipo.</p></div>';
    return `<div class="es-card"><h2 class="es-h2">Materiais</h2><p class="es-muted">Vídeo-aulas, textos, artigos e livros sobre o que você está estudando. A cada etapa nova, entram materiais novos.</p><div class="es-chips">${chips}</div></div>
      ${itens}
      <div class="es-card"><h2 class="es-h2">Adicionar material seu</h2>
        <input class="es-input" id="nm-titulo" placeholder="Título" aria-label="Título">
        <input class="es-input" id="nm-autor" placeholder="Autor ou canal" aria-label="Autor">
        <input class="es-input" id="nm-url" placeholder="Link (opcional)" inputmode="url" aria-label="Link">
        <select class="es-input" id="nm-tipo" aria-label="Tipo">${TIPOS.map(t => `<option>${t}</option>`).join('')}</select>
        <button class="es-btn es-primary es-full" data-es="add-mat">Adicionar</button></div>
      <div class="es-card"><h2 class="es-h2">Backup dos estudos</h2><p class="es-muted">Guarda revisões, resultados das lições, mapas, status e anotações num arquivo.</p>
        <div class="es-row"><button class="es-btn es-ghost" data-es="backup">Salvar backup</button><button class="es-btn es-ghost" data-es="restaurar">Restaurar backup</button></div></div>`;
  }

  // ---------------------------------------------------------------- IDIOMAS: cartões extras na aba Aulas
  function minutosSemana(lang) {
    const w = S.vertentes[lang]; return w && w.semana === weekStart() ? w.min : { input: 0, output: 0, lingua: 0, fluencia: 0 };
  }
  function viewIdiomasExtra() {
    const lang = (T.state && T.state.targetLang) || 'en', nomeL = lang === 'zh' ? 'mandarim' : 'inglês';
    const min = minutosSemana(lang), alvo = Math.round(META_SEMANA[lang] / 4), total = Object.values(min).reduce((a, b) => a + b, 0);
    const linhas = VERTENTES.map(([k, nome, desc]) => {
      const v = min[k] || 0, pct = Math.min(100, Math.round(v / alvo * 100));
      return `<div class="es-vt"><div class="es-row es-between"><b>${nome}</b><span class="es-muted">${v} / ${alvo} min</span></div><small>${desc}</small>
        <div class="es-prog"><i style="width:${pct}%"></i></div>
        <div class="es-row">${[5, 10, 15].map(n => `<button class="es-btn es-ghost es-sm" data-esi="add-min" data-k="${k}" data-v="${n}">+${n}</button>`).join('')}${v ? `<button class="es-btn es-ghost es-sm" data-esi="add-min" data-k="${k}" data-v="-5">−5</button>` : ''}</div></div>`;
    }).join('');
    const ext = (D.extensivo[lang] || []).map(r => `<div class="es-mrow"><div><b>${esc(r.titulo)}</b><small>${esc(r.nota)}</small></div><a class="es-btn es-primary es-sm" href="${esc(r.url)}" target="_blank" rel="noopener">Abrir</a></div>`).join('');
    const rad = lang === 'zh' ? `<div class="es-card"><h2 class="es-h2">Famílias de radicais</h2>
        <p class="es-muted">Caracteres do seu vocabulário que repetem a mesma parte. Estudar juntos os que compartilham o radical ajuda quem está começando.</p>
        ${D.radicais.map(r => `<div class="es-rad"><div class="es-radh"><span class="hanzi-font">${r.radical}</span><small>${esc(r.nome)}</small></div>
          <div class="es-radc">${r.chars.map(([c, py, ex]) => `<div><span class="hanzi-font">${c}</span><small>${py}</small><small>${esc(ex)}</small></div>`).join('')}</div></div>`).join('')}
        <label class="es-check"><input type="checkbox" data-esi="voz" ${S.vozVariada ? 'checked' : ''}> Variar as vozes no áudio em mandarim (treino de tons)</label>
        <p class="es-muted">Ouvir várias vozes ajuda a maioria a reconhecer os tons. Usa as vozes do aparelho, a voz online e pequenas mudanças de altura. Se ficar mais difícil para você, desligue.</p></div>` : '';
    return `<div id="es-idiomas" class="space-y-4">
      <div class="es-card"><div class="es-row es-between"><h2 class="es-h2">Equilíbrio da semana · ${nomeL}</h2><span class="es-muted">${total} / ${META_SEMANA[lang]} min</span></div>
        <p class="es-muted">As 4 vertentes (Paul Nation) devem ter tempo parecido. Anote os minutos de tudo o que fizer, no app ou fora dele.</p>${linhas}</div>
      <div class="es-card"><h2 class="es-h2">Leitura e áudio extensivo</h2><p class="es-muted">Muito material fácil, quase tudo compreensível, por prazer. Conta como "Ouvir e ler".</p><div class="es-mini">${ext}</div></div>
      ${rad}</div>`;
  }
  function injetarIdiomas() {
    if (S.mode !== 'idiomas' || !T.state || T.state.activeTab !== 'lessons') return;
    const main = document.getElementById('main-content');
    if (document.getElementById('es-idiomas')) return;
    main.insertAdjacentHTML('afterbegin', viewIdiomasExtra());
  }
  function refazerIdiomas() { const el = document.getElementById('es-idiomas'); if (el) el.remove(); injetarIdiomas(); }

  // ---------------------------------------------------------------- moldura
  function toast(msg) {
    const t = document.getElementById('toast'); if (!t) return;
    document.getElementById('toast-msg').textContent = msg;
    t.classList.remove('opacity-0'); t.classList.add('opacity-100');
    clearTimeout(toast._t); toast._t = setTimeout(() => { t.classList.add('opacity-0'); t.classList.remove('opacity-100'); }, 2200);
  }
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
      main.innerHTML = S.tab === 'praticar' ? viewPraticar() : S.tab === 'aulas' ? viewAulas() : S.tab === 'materiais' ? viewMateriais() : viewRevisar();
    } catch (err) {
      main.innerHTML = '<div class="es-card">Algo deu errado nesta tela. Troque de aba ou recarregue a página.</div>';
      if (window.console) console.error(err);
    }
  }
  function setMode(m) {
    if (S.mode === m) return;
    S.mode = m; save();
    if (m === 'idiomas') { applyMode(); if (T.renderMain) T.renderMain(); injetarIdiomas(); }
    else { if (S.tab === 'revisar') buildQueue(); render(); }
    window.scrollTo(0, 0);
  }

  // ---------------------------------------------------------------- eventos
  document.querySelectorAll('#mode-switch [data-mode]').forEach(b => b.addEventListener('click', () => setMode(b.dataset.mode)));
  document.querySelectorAll('#es-nav [data-es-tab]').forEach(b => b.addEventListener('click', () => {
    S.tab = b.dataset.esTab; save(); praticaLivre = false; if (S.tab === 'revisar') buildQueue(); render(); window.scrollTo(0, 0);
  }));
  const main = document.getElementById('main-content');
  new MutationObserver(() => injetarIdiomas()).observe(main, { childList: true });
  main.addEventListener('click', e => {
    const ei = e.target.closest('[data-esi]');
    if (ei && ei.dataset.esi === 'add-min') {
      const lang = T.state.targetLang, k = ei.dataset.k, n = parseInt(ei.dataset.v, 10);
      const min = Object.assign({ input: 0, output: 0, lingua: 0, fluencia: 0 }, minutosSemana(lang));
      min[k] = Math.max(0, (min[k] || 0) + n); S.vertentes[lang] = { semana: weekStart(), min }; save(); refazerIdiomas(); return;
    }
    if (S.mode !== 'estudos') return;
    const el = e.target.closest('[data-es]'); if (!el) return;
    const a = el.dataset.es, id = el.dataset.id;
    if (a === 'revelar') { const ta = main.querySelector('[data-es="explic"]'); minhaExplicacao = ta ? ta.value : ''; revealed = true; render(); }
    else if (a === 'g') grade(el.dataset.v);
    else if (a === 'praticar-livre') { praticaLivre = true; queue = intercalar(filtered()); current = queue.shift() || null; revealed = false; render(); toast('Prática livre: as datas de revisão não mudam.'); }
    else if (a === 'revisar-etapa') { S.filtro = el.dataset.v; S.tab = 'revisar'; praticaLivre = false; save(); buildQueue(); render(); window.scrollTo(0, 0); }
    else if (a === 'pratica') { iniciarPratica(el.dataset.v); S.tab = 'praticar'; save(); render(); window.scrollTo(0, 0); }
    else if (a === 'op') responder(parseInt(el.dataset.v, 10));
    else if (a === 'proxima') proxima();
    else if (a === 'refazer-erros') { const erros = P.erros.map(q => { const c = Object.assign({}, q); delete c.ordem; return c; }); const id0 = P.id; iniciarPratica(id0, erros); P.soErros = true; P.titulo += ' · só os erros'; render(); window.scrollTo(0, 0); }
    else if (a === 'sair-pratica') { P = null; render(); window.scrollTo(0, 0); }
    else if (a === 'add-lig') {
      const A = document.getElementById('ma-' + id).value, R = document.getElementById('mr-' + id).value.trim(), B = document.getElementById('mb-' + id).value;
      if (!R) { toast('Escreva a relação entre os conceitos.'); return; }
      if (A === B) { toast('Escolha dois conceitos diferentes.'); return; }
      (S.mapas[id] = S.mapas[id] || []).push({ a: A, r: R, b: B }); save(); render(); toast('Ligação adicionada.');
    }
    else if (a === 'del-lig') { S.mapas[id].splice(parseInt(el.dataset.v, 10), 1); save(); render(); }
    else if (a === 'matfiltro') { S.matFiltro = el.dataset.v; save(); render(); }
    else if (a === 'add-mat') {
      const g = k => document.getElementById(k).value.trim();
      if (!g('nm-titulo')) { toast('Escreva pelo menos o título.'); return; }
      const url = g('nm-url');
      if (url && !/^https?:\/\//i.test(url)) { toast('O link precisa começar com http:// ou https://'); return; }
      S.meusMateriais.push({ id: 'meu-' + Date.now(), titulo: g('nm-titulo'), autor: g('nm-autor'), url, tipo: g('nm-tipo'), idioma: '' });
      save(); render(); toast('Material adicionado.');
    }
    else if (a === 'del-mat') { if (confirm('Excluir este material?')) { S.meusMateriais = S.meusMateriais.filter(m => m.id !== id); delete S.mat[id]; save(); render(); } }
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
          Object.assign(S, data, { mode: 'estudos' }); save(); window.__esVozVariada = !!S.vozVariada; buildQueue(); render(); toast('Backup restaurado.');
        } catch (err) { toast('Arquivo de backup inválido.'); } }); };
      inp.click();
    }
  });
  main.addEventListener('change', e => {
    const ei = e.target.closest('[data-esi="voz"]');
    if (ei) { S.vozVariada = ei.checked; window.__esVozVariada = S.vozVariada; save(); toast(S.vozVariada ? 'Vozes variadas ligadas.' : 'Vozes variadas desligadas.'); return; }
    if (S.mode !== 'estudos') return;
    const el = e.target.closest('[data-es]'); if (!el) return;
    if (el.dataset.es === 'filtro') { S.filtro = el.value; praticaLivre = false; save(); buildQueue(); render(); }
    else if (el.dataset.es === 'status') { const id = el.dataset.id; S.mat[id] = Object.assign({}, S.mat[id], { status: el.value }); save(); render(); }
  });
  main.addEventListener('input', e => {
    if (S.mode !== 'estudos') return;
    const el = e.target.closest('[data-es]'); if (!el) return;
    if (el.dataset.es === 'notas') { const id = el.dataset.id; S.mat[id] = Object.assign({}, S.mat[id], { notas: el.value }); save(); }
    else if (el.dataset.es === 'explic') minhaExplicacao = el.value;
    else if (el.dataset.es === 'busca') {
      const q = el.value.trim().toLowerCase(); let n = 0;
      main.querySelectorAll('.es-term').forEach(li => { const ok = !q || li.dataset.busca.includes(q); li.hidden = !ok; if (ok) n++; });
      const none = main.querySelector('.es-none'); if (none) none.hidden = n > 0;
    }
  });

  if (S.mode === 'estudos' && S.tab === 'revisar') buildQueue();
  if (!['revisar', 'praticar', 'aulas', 'materiais'].includes(S.tab)) S.tab = 'revisar';
  render(); injetarIdiomas();
  window.__estudos = { S, allCards, buildQueue, grade: g => grade(g) };
})();
