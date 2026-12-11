// Testes da migração para IDs permanentes (app/migracoes.js), sem navegador. Dados fictícios.
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const raiz = path.join(__dirname, '..', '..');
const g = {};
vm.runInNewContext(fs.readFileSync(path.join(raiz, 'app', 'migracoes.js'), 'utf8'), { window: g, globalThis: g });
vm.runInNewContext(fs.readFileSync(path.join(raiz, 'dados', 'ids-legado.js'), 'utf8'), { window: g });
const M = g.UPMigracoes, L = g.UP_IDS_LEGADO;
const copia = o => JSON.parse(JSON.stringify(o));

const antigo = () => ({
  srs: {
    'q:M01.U01:b1:0': { ivl: 3, due: 100, reps: 2 },
    'q:M01.U02:b1:5': { ivl: 9, due: 200, reps: 4 },
    'g:Ceticismo': { ivl: 1, due: 300, reps: 1 },
    'x:desconhecido': { ivl: 7, due: 400, reps: 1 }
  },
  un: { 'M01.U01': { conclusao: { data: '2000-01-02' }, revisoes: [] } },
  contrib: { 'M01.U01': [{ contribuicao: 'FICTICIO' }] }
});

test('converte IDs antigos preservando os valores e o resto do registro', () => {
  const a = antigo();
  const { estado, relatorio } = M.idsPermanentes(a, L, '2000-01-01T00:00:00Z');
  assert.deepEqual(a, antigo(), 'o objeto recebido não é alterado');
  assert.deepEqual(copia(estado.srs), {
    'x:desconhecido': { ivl: 7, due: 400, reps: 1 },
    'q:M01.U01:b1:p01': { ivl: 3, due: 100, reps: 2 },
    'q:M01.U02:b1:p06': { ivl: 9, due: 200, reps: 4 },
    'g:M01.U01:ceticismo': { ivl: 1, due: 300, reps: 1 }
  });
  assert.equal(relatorio.convertidos, 3);
  assert.equal(estado.esquema, 2);
  assert.deepEqual(copia(estado.un), a.un);
  assert.deepEqual(copia(estado.contrib), a.contrib);
  assert.equal(M.validarIds(a, estado, L).length, 0);
});

test('é idempotente: rodar de novo não muda nada', () => {
  const um = M.idsPermanentes(antigo(), L).estado;
  const dois = M.idsPermanentes(um, L).estado;
  assert.deepEqual(copia(dois.srs), copia(um.srs));
  assert.equal(M.pendentesIds(dois, L), 0);
  assert.equal(dois.migracoes.length, um.migracoes.length, 'sem registro de migração vazio repetido');
});

test('conflito: ID novo já tem progresso; nada é sobrescrito e o antigo fica guardado', () => {
  const a = antigo();
  a.esquema = 2;
  a.srs['q:M01.U01:b1:p01'] = { ivl: 30, due: 999, reps: 7 }; // progresso feito na versão nova
  const { estado, relatorio } = M.idsPermanentes(a, L);
  assert.deepEqual(copia(estado.srs['q:M01.U01:b1:p01']), { ivl: 30, due: 999, reps: 7 });
  const c = copia(estado.srsConflitos['q:M01.U01:b1:0']);
  assert.equal(c.length, 1);
  assert.deepEqual(c[0].valor, { ivl: 3, due: 100, reps: 2 });
  assert.equal(c[0].idNovo, 'q:M01.U01:b1:p01');
  assert.deepEqual(c[0].existenteNoIdNovo, { ivl: 30, due: 999, reps: 7 });
  assert.ok(c[0].em && c[0].origem);
  assert.equal(relatorio.conflitos, 1);
  assert.equal(M.validarIds(a, estado, L).length, 0);
});

test('validação acusa perda de cartão e campo alterado', () => {
  const a = antigo();
  const { estado } = M.idsPermanentes(a, L);
  delete estado.srs['q:M01.U01:b1:p01'];
  estado.un = {};
  const erros = M.validarIds(a, estado, L);
  assert.ok(erros.some(e => e.includes('q:M01.U01:b1:0')));
  assert.ok(erros.some(e => e.includes('campo alterado: un')));
});

test('registro sem cartões (unidade sem objetivos nem progresso) migra sem erro', () => {
  const { estado } = M.idsPermanentes({ un: {} }, L);
  assert.equal(estado.esquema, 2);
  assert.deepEqual(copia(estado.srs), {});
});

test('a tabela de IDs antigos é congelada e consistente', () => {
  const valores = Object.values(L.mapa);
  assert.equal(L.origem, '90aa013');
  assert.equal(new Set(valores).size, valores.length, 'sem dois IDs antigos para o mesmo novo');
  assert.equal(Object.keys(L.mapa).length, 66);
});

test('reversões sucessivas: conflitos diferentes do mesmo cartão são todos guardados, sem duplicar', () => {
  // ciclo 1: migra
  let e = M.idsPermanentes({ srs: { 'q:M01.U01:b1:0': { ivl: 1, due: 1, reps: 1 } } }, L, 't1').estado;
  const historico = [];
  // ciclos 2 a 4: a versão anterior grava de novo o ID antigo com valores diferentes; a nova migra outra vez
  const versoes = [{ ivl: 2, due: 2, reps: 2 }, { ivl: 3, due: 3, reps: 3 }, { ivl: 2, due: 2, reps: 2 }];
  versoes.forEach((v, i) => {
    const antes = copia(e); antes.srs['q:M01.U01:b1:0'] = v;
    const r = M.idsPermanentes(antes, L, 't' + (i + 2));
    assert.equal(M.validarIds(antes, r.estado, L).length, 0, 'validação inclui conflitos e histórico anteriores');
    historico.push(r.relatorio.conflitos);
    e = r.estado;
  });
  const lista = copia(e.srsConflitos['q:M01.U01:b1:0']);
  assert.deepEqual(lista.map(x => x.valor.reps), [2, 3], 'as duas versões diferentes ficaram; a repetida não duplicou');
  assert.deepEqual(lista.map(x => x.em), ['t2', 't3'], 'cada uma com a data da migração que a guardou');
  assert.deepEqual(historico, [1, 1, 0]);
  assert.deepEqual(copia(e.srs['q:M01.U01:b1:p01']), { ivl: 1, due: 1, reps: 1 }, 'o progresso no ID novo nunca foi sobrescrito');
  assert.equal(e.migracoes.length, 3, 'histórico de migrações preservado e acrescido');
});

test('validação acusa conflito anterior perdido e histórico de migrações alterado', () => {
  const antes = { srs: {}, srsConflitos: { 'q:M01.U01:b1:0': [{ valor: { reps: 9 }, idNovo: 'q:M01.U01:b1:p01', em: 't', origem: 'o' }] }, migracoes: [{ tipo: 'x' }] };
  const depois = { srs: {}, srsConflitos: {}, migracoes: [] };
  const erros = M.validarIds(antes, depois, L);
  assert.ok(erros.some(e => e.startsWith('conflito anterior perdido')));
  assert.ok(erros.includes('histórico de migrações alterado'));
});
