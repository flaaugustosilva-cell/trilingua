// Teste manual de reversão (rollback): uso  node testes/manual/reversao.js <pasta com a versão anterior>
// Prepare a pasta com:  mkdir /tmp/antigo && git archive 90aa013 | tar -x -C /tmp/antigo
// Abre o código novo com um registro ilegível, volta ao código anterior e retorna ao novo, conferindo a quarentena e as outras áreas.
const { chromium } = require('playwright');
const { servidor, FICTICIOS, MARCAS } = require('../navegador/apoio.js');
(async () => {
  const novo = await servidor(require('node:path').join(__dirname, '..', '..')), velho = await servidor(process.argv[2]);
  const b = await chromium.launch(); const out = {};
  // mesma origem é necessária para o mesmo localStorage: usamos um contexto com rotas que trocam de pasta.
  const ctx = await b.newContext(); const p = await ctx.newPage();
  let alvo = novo.url;
  await p.route('http://app.teste/**', async r => { const u = new URL(r.request().url()); const res = await fetch(alvo + u.pathname.slice(1)); const body = Buffer.from(await res.arrayBuffer()); r.fulfill({ status: res.status, headers: { 'content-type': res.headers.get('content-type') || 'text/plain' }, body }); });
  await p.goto('http://app.teste/'); await p.waitForTimeout(500);
  const bruto = '{"FICTICIO":3, QUEBRADO';
  await p.evaluate(([f, bruto]) => { localStorage.clear(); for (const [k, v] of Object.entries(f)) localStorage.setItem(k, JSON.stringify(v)); localStorage.setItem('up_universidade_v1', bruto); }, [FICTICIOS, bruto]);
  await p.reload(); await p.waitForTimeout(1200);
  let st = await p.evaluate(() => Object.fromEntries(Object.keys(localStorage).map(k => [k, localStorage.getItem(k)])));
  out.novo_quarentena = Object.keys(st).filter(k => k.startsWith('up_quarentena:'));
  // rollback: código antigo
  alvo = velho.url; await p.reload(); await p.waitForTimeout(1200);
  st = await p.evaluate(() => Object.fromEntries(Object.keys(localStorage).map(k => [k, localStorage.getItem(k)])));
  out.velho_quarentena_intacta = out.novo_quarentena.every(k => st[k] === bruto);
  out.velho_outras_areas = Object.keys(MARCAS).filter(k => k !== 'up_universidade_v1').map(k => [k, MARCAS[k](JSON.parse(st[k]))]);
  out.velho_abre_sem_erro = await p.evaluate(() => !!window.__universidade);
  // volta ao código novo
  alvo = novo.url; await p.reload(); await p.waitForTimeout(1200);
  st = await p.evaluate(() => Object.fromEntries(Object.keys(localStorage).map(k => [k, localStorage.getItem(k)])));
  out.volta_quarentena_intacta = out.novo_quarentena.every(k => st[k] === bruto);
  out.volta_quarentenas = Object.keys(st).filter(k => k.startsWith('up_quarentena:')).length;
  out.volta_outras_areas = Object.keys(MARCAS).filter(k => k !== 'up_universidade_v1').every(k => MARCAS[k](JSON.parse(st[k])));
  console.log(JSON.stringify(out, null, 1));
  await b.close(); await novo.fechar(); await velho.fechar();
})();
