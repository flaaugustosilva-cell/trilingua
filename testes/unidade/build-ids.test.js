// O build (fonte/build_app.py) precisa recusar ID faltando, repetido ou removido. Roda numa cópia temporária.
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const raiz = path.join(__dirname, '..', '..');
function copiaDoRepo() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'up-build-'));
  for (const p of ['fonte', 'dados', 'app', 'vendor', 'sw.js', 'index.html']) fs.cpSync(path.join(raiz, p), path.join(dir, p), { recursive: true });
  return dir;
}
const build = dir => spawnSync('python3', [path.join(dir, 'fonte', 'build_app.py')], { encoding: 'utf8' });
const editar = (dir, f, fn) => { const p = path.join(dir, f); fs.writeFileSync(p, fn(fs.readFileSync(p, 'utf8'))); };

test('build passa com os dados atuais', () => {
  const r = build(copiaDoRepo());
  assert.equal(r.status, 0, r.stderr + r.stdout);
});

test('reordenar perguntas é permitido', () => {
  const dir = copiaDoRepo();
  editar(dir, 'dados/unidades/M01.U01.js', s => {
    const a = s.indexOf('{\n        "id": "p01"'), b = s.indexOf('{\n        "id": "p02"');
    const c = s.indexOf('{\n        "id": "p03"');
    return s.slice(0, a) + s.slice(b, c) + s.slice(a, b) + s.slice(c);
  });
  const r = build(dir);
  assert.equal(r.status, 0, r.stderr + r.stdout);
});

test('ID removido de pergunta publicada é recusado', () => {
  const dir = copiaDoRepo();
  editar(dir, 'dados/unidades/M01.U01.js', s => s.replace('"id": "p03"', '"id": "p99"'));
  const r = build(dir);
  assert.notEqual(r.status, 0);
  assert.match(r.stderr + r.stdout, /IDs publicados removidos \['p03'\]/);
});

test('ID repetido e pergunta sem ID são recusados', () => {
  const dir = copiaDoRepo();
  editar(dir, 'dados/unidades/M01.U02.js', s => s.replace('"id": "p02"', '"id": "p01"').replace('"id": "x04",', ''));
  const r = build(dir);
  assert.notEqual(r.status, 0);
  assert.match(r.stderr + r.stdout, /id repetido p01/);
  assert.match(r.stderr + r.stdout, /praticas\[3\] sem id válido/);
});
