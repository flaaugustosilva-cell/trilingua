// Consulta apenas ao material das aulas distribuído com a página. Sem rede ou persistência.
(() => {
  'use strict';
  const aulas = (window.UP_UNIDADES_LISTA || []).flatMap(u =>
    (u.etapas || []).filter(e => e.ideia && e.pontos?.length && e.perguntas?.length)
      .map(e => ({...e, codigo:u.codigo})));
  if (!aulas.length || document.getElementById('up-q')) return;
  const host = document.createElement('div');
  host.id = 'up-q';
  document.body.append(host);
  const ui = host.attachShadow({mode:'open'});
  ui.innerHTML = `
    <style>
      *{box-sizing:border-box}
      button,input,select{font:inherit;color:inherit;border:1px solid #cfd8e9;border-radius:13px;padding:10px;background:white;min-height:44px}
      button{cursor:pointer;font-weight:600}
      button:focus-visible,select:focus-visible,input:focus-visible{outline:3px solid #0f937e}
      #abrir{position:fixed;bottom:calc(86px + env(safe-area-inset-bottom));right:12px;z-index:60;width:48px;height:48px;background:#17375d;color:white;border:2px solid #87e4d7;border-radius:50%;font:bold 23px Georgia;box-shadow:0 4px 14px #16325540}
      dialog{position:fixed;inset:auto 10px max(10px,env(safe-area-inset-bottom)) auto;margin:0;padding:0;width:min(410px,calc(100vw - 20px));max-width:none;max-height:90vh;max-height:90dvh;border:0;border-radius:20px;color:#193452;background:white;font:15px/1.45 system-ui;box-shadow:0 10px 48px #1234}
      dialog::backdrop{background:#12213d50}
      header,form,nav{display:flex;align-items:center;gap:6px;padding:12px}
      header{background:#17375d;color:white;justify-content:space-between}
      header b{letter-spacing:.08em}small{display:block;color:#bcf1e9}
      #fechar{font-size:22px;width:44px;background:transparent;border-color:#ffffff60;padding:0}
      select{margin:12px;width:calc(100% - 24px);font-size:16px}
      #log{height:clamp(112px,33dvh,310px);overflow:auto;background:#f1f5fb;padding:12px;overscroll-behavior:contain}
      p{padding:11px;margin:0 0 8px;border-radius:14px;background:white;overflow-wrap:anywhere;white-space:pre-line}
      .eu{margin-left:26px;background:#d6f6ed}
      nav{flex-wrap:wrap;font-size:13px;padding-bottom:0}
      nav button{flex:auto;padding:6px}
      input{min-width:0;flex:1;font-size:16px}
      form button{background:#17375d;color:white}
    </style>
    <button id="abrir" aria-label="Abrir QUANTUM" aria-haspopup="dialog">Q</button>
    <dialog aria-label="QUANTUM">
      <header><div><b>QUANTUM</b><small>Consulta local às aulas</small></div><button id="fechar" aria-label="Fechar">×</button></header>
      <select aria-label="Escolher aula"></select>
      <div id="log" role="log" aria-live="polite"></div>
      <nav><button id="resumo">Resumo</button><button id="quiz">Me pergunte</button><button id="pista">Outra pista</button></nav>
      <form><input aria-label="Pergunta" placeholder="Ex. O que é crença?" maxlength="400" autocomplete="off" required><button>Buscar</button></form>
    </dialog>`;
  const get = s => ui.querySelector(s);
  const tela = get('dialog'), log = get('#log'), escolha = get('select'), campo = get('input');
  aulas.forEach((a,i) => escolha.add(new Option(a.codigo+' · '+a.titulo, i)));
  escolha.selectedIndex = aulas.length - 1;
  const atual = () => aulas[escolha.selectedIndex];
  let pista = 0, pergunta = 0;
  function mostrar(texto, eu=false) {
    const p = document.createElement('p');
    p.textContent = texto;
    if (eu) p.className = 'eu';
    log.append(p);
    if (log.children.length > 40) log.firstChild.remove();
    log.scrollTop = log.scrollHeight;
  }
  function termos(texto) {
    const palavras = texto.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').split(/[^a-z0-9]+/);
    return new Set(palavras.filter(x => x.length > 2 && !['como','que','por','uma','qual','das','dos','para','sao','sobre','explique','isso','tem','com','mais'].includes(x))
      .map(x => x.length > 4 ? x.replace(/s$/,'') : x));
  }
  function responder(texto) {
    mostrar(texto,true);
    const busca = [...termos(texto)];
    let melhor = 0, trecho, indice;
    const ordem = [escolha.selectedIndex,...aulas.map((_,i)=>i).filter(i=>i!==escolha.selectedIndex)];
    for (const i of ordem) {
      const a = aulas[i];
      for (const frase of [...a.pontos,a.ideia]) {
        const palavras = termos(frase);
        const nota = busca.filter(x => palavras.has(x)).length;
        if (nota > melhor) { melhor = nota; trecho = frase; indice = i; }
      }
    }
    if (!melhor) return mostrar('Não encontrei esse assunto nas aulas. Tente “percepção”, “crença” ou “Popper”.');
    escolha.selectedIndex = indice;
    pista = pergunta = 0;
    mostrar(atual().codigo+' · '+atual().titulo+'\n'+trecho);
  }
  get('#abrir').onclick = () => {
    tela.showModal();
    if (!log.children.length) mostrar('Busco trechos em todas as aulas disponíveis, sem IA generativa. Para revisar, escolha uma aula acima. A conversa some ao recarregar.');
  };
  get('#fechar').onclick = () => tela.close();
  get('form').onsubmit = e => {
    e.preventDefault();
    if (campo.value.trim()) responder(campo.value.trim());
    campo.value = '';
    campo.blur();
  };
  get('#resumo').onclick = () => mostrar(atual().codigo+' · '+atual().ideia);
  escolha.onchange = () => { pista = pergunta = 0; get('#resumo').click(); };
  get('#quiz').onclick = () => mostrar(atual().codigo+' · '+atual().perguntas[pergunta++ % atual().perguntas.length].q);
  get('#pista').onclick = () => mostrar(atual().codigo+' · '+atual().pontos[pista++ % atual().pontos.length]);
})();
