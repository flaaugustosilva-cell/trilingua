// Testes do núcleo de gravação (app/nucleo.js), sem navegador. Dados fictícios.
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const CODIGO = fs.readFileSync(path.join(__dirname, '..', '..', 'app', 'nucleo.js'), 'utf8');

// Armazenamento falso com falhas controláveis.
function armazenamento(inicial = {}, { falharEm = () => false } = {}) {
  const m = new Map(Object.entries(inicial));
  return {
    get length() { return m.size; },
    key: i => [...m.keys()][i] ?? null,
    getItem: k => (m.has(k) ? m.get(k) : null),
    setItem(k, v) { if (falharEm(k)) { const e = new Error('cheio'); e.name = 'QuotaExceededError'; throw e; } m.set(k, String(v)); },
    removeItem: k => m.delete(k),
    _mapa: m
  };
}
function nucleo(st) {
  const g = { localStorage: st };
  vm.runInNewContext(CODIGO, { window: g, globalThis: g });
  return g.UPNucleo;
}

test('lê registro válido sem alterar nada', () => {
  const st = armazenamento({ up_universidade_v1: '{"srs":{},"un":{"M99.U01":{"conclusao":{"data":"2000-01-01"}}}}' });
  const N = nucleo(st);
  const r = N.ler('up_universidade_v1');
  assert.equal(r.estado, 'ok');
  assert.equal(r.valor.un['M99.U01'].conclusao.data, '2000-01-01');
  assert.equal(st._mapa.size, 1);
  assert.equal(N.problemas().length, 0);
});

test('chave vazia volta como "vazio"', () => {
  const N = nucleo(armazenamento());
  assert.equal(N.ler('up_trilha_v1').estado, 'vazio');
});

test('registro ilegível vai para quarentena com cópia idêntica', () => {
  const bruto = '{"un":{"M99.U01":1}, QUEBRADO';
  const st = armazenamento({ up_universidade_v1: bruto });
  const N = nucleo(st);
  const r = N.ler('up_universidade_v1');
  assert.equal(r.estado, 'ilegivel');
  assert.ok(r.quarentena.startsWith('up_quarentena:up_universidade_v1:'));
  assert.equal(st.getItem(r.quarentena), bruto);
  assert.equal(st.getItem('up_universidade_v1'), bruto, 'o original não muda na leitura');
  assert.equal(N.bloqueada('up_universidade_v1'), false, 'com cópia conferida a chave é liberada');
  assert.equal(N.problemas()[0].tipo, 'ilegivel');
});

test('JSON válido que não é objeto também é tratado como ilegível', () => {
  for (const bruto of ['5', 'null', '[1,2]', '"texto"']) {
    const st = armazenamento({ k: bruto });
    const r = nucleo(st).ler('k');
    assert.equal(r.estado, 'ilegivel', bruto);
    assert.equal(st.getItem(r.quarentena), bruto);
  }
});

test('se a quarentena falhar, o original fica intacto e bloqueado para gravação', () => {
  const bruto = '{QUEBRADO';
  const st = armazenamento({ up_libras_v1: bruto }, { falharEm: k => k.startsWith('up_quarentena:') });
  const N = nucleo(st);
  const r = N.ler('up_libras_v1');
  assert.equal(r.estado, 'ilegivel');
  assert.equal(r.quarentena, null);
  assert.equal(N.bloqueada('up_libras_v1'), true);
  assert.equal(N.gravar('up_libras_v1', { novo: true }), false);
  assert.equal(st.getItem('up_libras_v1'), bruto, 'nada foi gravado por cima');
  assert.equal(N.problemas().filter(p => p.tipo === 'bloqueada').length, 0, 'o aviso de ilegível já cobre; sem aviso repetido');
});

test('quarentena que grava mas não confere também mantém o bloqueio', () => {
  const bruto = '{QUEBRADO';
  const st = armazenamento({ k: bruto });
  const set = st.setItem; st.setItem = (k, v) => set.call(st, k, k.startsWith('up_quarentena:') ? v.slice(0, 3) : v);
  const N = nucleo(st);
  assert.equal(N.ler('k').quarentena, null);
  assert.equal(N.gravar('k', {}), false);
  assert.equal(st.getItem('k'), bruto);
});

test('falha de gravação retorna false e é registrada (não é silenciosa)', () => {
  const st = armazenamento({}, { falharEm: k => k === 'up_idiomas_v2' });
  const N = nucleo(st);
  assert.equal(N.gravar('up_idiomas_v2', { xp: 1 }), false);
  const p = N.problemas();
  assert.equal(p.length, 1);
  assert.equal(p[0].tipo, 'gravacao');
  assert.equal(p[0].erro, 'QuotaExceededError');
});

test('gravação normal grava JSON', () => {
  const st = armazenamento();
  const N = nucleo(st);
  assert.equal(N.gravar('up_trilha_v1', { meta: 20 }), true);
  assert.equal(st.getItem('up_trilha_v1'), '{"meta":20}');
});

test('armazenamento indisponível não derruba a leitura', () => {
  const st = { getItem() { throw new Error('SecurityError'); } };
  const N = nucleo(st);
  assert.equal(N.ler('x').estado, 'indisponivel');
});

test('falha temporária de leitura: gravação posterior não sobrescreve o registro que não foi lido', () => {
  const original = '{"un":{"M99.U01":{"conclusao":{"data":"2000-01-02"}}}}';
  const st = armazenamento({ up_universidade_v1: original });
  const get = st.getItem; let falhas = 1;
  st.getItem = k => { if (falhas-- > 0) throw new Error('falha momentânea'); return get(k); };
  const N = nucleo(st);
  assert.equal(N.ler('up_universidade_v1').estado, 'indisponivel');
  assert.equal(N.bloqueada('up_universidade_v1'), true);
  // a leitura e a gravação voltaram a funcionar, mas o app está com um registro vazio na memória
  assert.equal(N.gravar('up_universidade_v1', { srs: {} }), false);
  assert.equal(st.getItem('up_universidade_v1'), original);
  assert.equal(N.problemas().filter(p => p.tipo === 'bloqueada').length, 0, 'sem aviso repetido');
});

test('quarentenas lista as cópias guardadas', () => {
  const st = armazenamento({ a: '{x', b: '{y' });
  const N = nucleo(st);
  N.ler('a'); N.ler('b');
  assert.equal(N.quarentenas().length, 2);
});

test('reabrir com o mesmo registro ilegível não duplica a quarentena', () => {
  const st = armazenamento({ k: '{x' });
  const a = nucleo(st).ler('k').quarentena;
  const b = nucleo(st).ler('k').quarentena;
  assert.equal(a, b);
  assert.equal(nucleo(st).quarentenas().length, 1);
});
