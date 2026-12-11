// Teste manual de reversão da migração de IDs: uso  node testes/manual/reversao-ids.js <pasta com a versão anterior>
// Prepare a pasta com, por exemplo:  mkdir /tmp/antigo && git archive origin/main | tar -x -C /tmp/antigo
// Registro antigo → código novo (migra) → código anterior (usa e grava) → código novo de novo. Confere que nada se perde.
const path = require('node:path');
const { chromium } = require('playwright');
const { servidor } = require('../navegador/apoio.js');
(async () => {
  const novo = await servidor(path.join(__dirname, '..', '..')), velho = await servidor(process.argv[2]);
  const b = await chromium.launch(), ctx = await b.newContext(), p = await ctx.newPage();
  let alvo = novo.url;
  await p.route('http://app.teste/**', async r => { const u = new URL(r.request().url()); const res = await fetch(alvo + u.pathname.slice(1)); r.fulfill({ status: res.status, headers: { 'content-type': res.headers.get('content-type') || 'text/plain' }, body: Buffer.from(await res.arrayBuffer()) }); });
  const ler = () => p.evaluate(() => JSON.parse(localStorage.getItem('up_universidade_v1')));
  await p.goto('http://app.teste/');
  await p.evaluate(() => { localStorage.clear(); localStorage.setItem('up_universidade_v1', JSON.stringify({ srs: { 'q:M01.U01:b1:0': { ivl: 3, due: 1, reps: 2 } }, contrib: { 'M01.U01': [{ contribuicao: 'FICTICIO' }] } })); });
  await p.reload(); await p.waitForTimeout(1200);
  const out = { novo: (await ler()).srs };
  alvo = velho.url; await p.reload(); await p.waitForTimeout(1200);
  await p.evaluate(() => { const U = window.__universidade; U.S.srs['q:M01.U01:b1:1'] = { ivl: 4, due: 3, reps: 3 }; localStorage.setItem('up_universidade_v1', JSON.stringify(U.S)); });
  out.anterior = (await ler()).srs;
  alvo = novo.url; await p.reload(); await p.waitForTimeout(1200);
  const fim = await ler();
  out.novoDeNovo = fim.srs; out.contrib = fim.contrib;
  console.log(JSON.stringify(out, null, 1));
  await b.close(); await novo.fechar(); await velho.fechar();
})();
