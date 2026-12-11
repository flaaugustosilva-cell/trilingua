// Universidade Pessoal — migrações do registro da Universidade (funções puras, testadas em Node).
// Regras (Fase 1, aprovadas em 11/12/2026): copiar antes, validar antes de substituir, nunca sobrescrever em
// conflito, manter a correspondência entre IDs antigos e novos, poder repetir sem efeito (idempotente).
(function (g) {
  'use strict';
  const ESQUEMA_ATUAL = 2;
  const igual = (a, b) => JSON.stringify(a) === JSON.stringify(b);

  // Quantas chaves do registro ainda usam IDs antigos da tabela.
  function pendentesIds(estado, tabela) {
    const mapa = (tabela && tabela.mapa) || {};
    return Object.keys((estado && estado.srs) || {}).filter(k => Object.prototype.hasOwnProperty.call(mapa, k)).length;
  }

  // Esquema 1 → 2: cartões passam de IDs por posição/texto para IDs permanentes.
  // Retorna { estado, relatorio } sem alterar o objeto recebido.
  function idsPermanentes(estadoOriginal, tabela, agora) {
    const estado = JSON.parse(JSON.stringify(estadoOriginal || {}));
    const mapa = (tabela && tabela.mapa) || {};
    const srs = estado.srs && typeof estado.srs === 'object' ? estado.srs : {};
    const novo = {}, conflitos = Object.assign({}, estado.srsConflitos || {});
    let convertidos = 0, nConflitos = 0;
    // Primeiro as chaves que não mudam (já novas ou desconhecidas), para que tenham precedência.
    for (const [k, v] of Object.entries(srs)) if (!Object.prototype.hasOwnProperty.call(mapa, k)) novo[k] = v;
    for (const [k, v] of Object.entries(srs)) {
      if (!Object.prototype.hasOwnProperty.call(mapa, k)) continue;
      const n = mapa[k];
      if (Object.prototype.hasOwnProperty.call(novo, n)) {
        // Conflito: já existe progresso no ID novo. Não sobrescreve; guarda o antigo à parte.
        if (!igual(novo[n], v)) { conflitos[k] = { valor: v, idNovo: n }; nConflitos++; }
      } else { novo[n] = v; convertidos++; }
    }
    estado.srs = novo;
    if (nConflitos || Object.keys(conflitos).length) estado.srsConflitos = conflitos;
    const relatorio = { de: estadoOriginal && estadoOriginal.esquema || 1, para: ESQUEMA_ATUAL, tabela: (tabela && tabela.versao) || 0,
      convertidos, conflitos: nConflitos, em: agora || new Date().toISOString() };
    if (convertidos || nConflitos || (estado.esquema || 1) < ESQUEMA_ATUAL)
      estado.migracoes = (estado.migracoes || []).concat([Object.assign({ tipo: 'ids-permanentes' }, relatorio)]);
    estado.esquema = Math.max(estado.esquema || 1, ESQUEMA_ATUAL);
    return { estado, relatorio };
  }

  // Confere que nada se perdeu: todo valor de srs antigo está no novo (no ID novo, no mesmo ID ou nos conflitos)
  // e que os demais campos não mudaram.
  function validarIds(antes, depois, tabela) {
    const erros = [], mapa = (tabela && tabela.mapa) || {};
    const a = (antes && antes.srs) || {}, d = (depois && depois.srs) || {}, c = (depois && depois.srsConflitos) || {};
    for (const [k, v] of Object.entries(a)) {
      const alvo = Object.prototype.hasOwnProperty.call(mapa, k) ? mapa[k] : k;
      const ok = igual(d[alvo], v) || (c[k] && igual(c[k].valor, v));
      if (!ok) erros.push('cartão sem correspondência: ' + k);
    }
    for (const k of Object.keys(antes || {})) {
      if (['srs', 'srsConflitos', 'migracoes', 'esquema'].includes(k)) continue;
      if (!igual(antes[k], depois[k])) erros.push('campo alterado: ' + k);
    }
    try { JSON.parse(JSON.stringify(depois)); } catch (e) { erros.push('não serializa'); }
    return erros;
  }

  g.UPMigracoes = { ESQUEMA_ATUAL, idsPermanentes, validarIds, pendentesIds };
})(typeof window !== 'undefined' ? window : globalThis);
