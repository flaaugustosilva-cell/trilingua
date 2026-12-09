// Universidade Pessoal — registro das unidades recebidas.
// Cada arquivo dados/unidades/Mxx.Uyy.js chama UP.registrarUnidade({...}). Ver dados/unidades/LEIA-ME.md.
(function () {
  'use strict';
  const lista = window.UP_UNIDADES_LISTA = [];
  window.UP = {
    registrarUnidade(u) {
      if (!u || !/^M\d\d\.U\d\d$/.test(u.codigo || '')) { console.error('Unidade com código inválido', u); return; }
      if (lista.some(x => x.codigo === u.codigo)) { console.error('Unidade registrada duas vezes', u.codigo); return; }
      const ids = new Set();
      (u.objetivos || []).forEach(o => { if (!o.id || ids.has(o.id)) console.error('Objetivo sem id ou repetido em', u.codigo, o); ids.add(o.id); });
      lista.push(u);
    }
  };
})();
