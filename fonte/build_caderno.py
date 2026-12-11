"""Gera caderno/index.html (Caderno de Estudos, versão web) a partir de fonte/caderno/*.md.

Uso, na pasta do repositório:  python3 fonte/build_caderno.py
O glossário e os materiais vêm de dados/unidades/*.js e dados/complementos.js (os mesmos dados do app).
Uma aba por módulo (fonte/caderno/m01.md, m02.md...), com uma seção por unidade (id mxx-uyy).
"""
import datetime, html, json, pathlib, shutil, subprocess
import markdown

root = pathlib.Path(__file__).resolve().parent.parent
src = root / 'fonte' / 'caderno'
out = root / 'caderno'
out.mkdir(exist_ok=True)

# Dados do app (glossário, materiais) lidos com node
LER = """
global.window = {}; const path = require('path'), fs = require('fs'), d = process.argv[1];
require(path.join(d, 'complementos.js')); require(path.join(d, 'unidades', '_registro.js'));
global.UP = window.UP;
fs.readdirSync(path.join(d, 'unidades')).filter(f => /^M\\d\\d\\.U\\d\\d\\.js$/.test(f)).sort().forEach(f => require(path.join(d, 'unidades', f)));
const glossario = [], blocos = {};
window.UP_UNIDADES_LISTA.forEach(u => (u.etapas || []).forEach(e => { const id = u.codigo + ':' + e.id; blocos[id] = u.codigo;
  (e.glossario || []).forEach(g => glossario.push({ t: g.t, d: g.d, e: id })); }));
glossario.sort((a, b) => a.t.localeCompare(b.t, 'pt'));
process.stdout.write(JSON.stringify({ glossario, materiais: window.UP_COMPLEMENTOS.materiais, blocos }));
"""
dados = json.loads(subprocess.run(['node', '-e', LER, str(root / 'dados')], capture_output=True, text=True, check=True).stdout)
etapa = dados['blocos']

md = lambda t: markdown.markdown(t, extensions=['tables', 'md_in_html', 'sane_lists'])
read = lambda n: (src / n).read_text(encoding='utf-8')

def glossario():
    linhas = ''.join(
        f'<li data-busca="{html.escape((g["t"] + " " + g["d"]).lower())}"><b>{html.escape(g["t"])}</b>'
        f'<span>{html.escape(g["d"])}</span><small>{html.escape(etapa.get(g["e"], ""))}</small></li>'
        for g in dados['glossario'])
    return (f'<p>Todos os termos do curso, em ordem alfabética ({len(dados["glossario"])} termos).</p>'
            '<input id="busca" type="search" placeholder="Procurar termo ou palavra..." aria-label="Procurar no glossário">'
            f'<ul class="glos">{linhas}</ul><p id="nada" hidden>Nenhum termo encontrado.</p>')

def materiais():
    grupos = {}
    for m in dados['materiais']:
        grupos.setdefault(m['tipo'], []).append(m)
    ordem = ['Vídeo', 'Texto', 'Enciclopédia', 'Artigo', 'Livro', 'Filme', 'Atividade']
    partes = ['<p>Vídeo-aulas, textos, artigos, filmes e atividades sobre o que você está estudando. Os mesmos do app: só fontes grátis e não em inglês (exceção: 3 interativos visuais). Ficção contextualiza, mas não é evidência.</p>']
    for t in ordem:
        if t not in grupos: continue
        partes.append(f'<h3>{ {"Enciclopédia": "Enciclopédias", "Atividade": "Atividades"}.get(t, t + "s") }</h3><ul class="mats">')
        for m in grupos[t]:
            meta = ' · '.join(x for x in [m.get('autor'), m.get('ano'), m.get('idioma'), 'acesso livre' if m.get('gratis') else 'pago'] if x)
            et = ' · '.join(dict.fromkeys(etapa.get(e, '') for e in m.get('etapas', [])))
            link = f'<a href="{html.escape(m["url"])}" target="_blank" rel="noopener">{"Buscar" if m.get("busca") else "Abrir"}</a>' if m.get('url') else ''
            partes.append(f'<li><div><b>{html.escape(m["titulo"])}</b><small>{html.escape(meta)} — {html.escape(et)}</small>'
                          f'<span>{html.escape(m.get("porque", ""))}</span></div>{link}</li>')
        partes.append('</ul>')
    return ''.join(partes)

abas = [
    ('inicio', 'Início', md(read('inicio.md'))),
    ('m01', 'M01', md(read('m01.md'))),
    ('glossario', 'Glossário', glossario()),
    ('materiais', 'Materiais', materiais()),
    ('estudiosos', 'Estudiosos', md(read('estudiosos.md'))),
]
agora = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=-3))).strftime('%d/%m/%Y %H:%M')
nav = ''.join(f'<a href="#{i}" data-aba="{i}">{n}</a>' for i, n, _ in abas)
secs = ''.join(f'<section id="{i}" data-aba="{i}"><h1 class="ttl">{n}</h1>{h}</section>' for i, n, h in abas)

pagina = f'''<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#4f46e5">
<title>Caderno de Estudos — Flavio</title>
<link rel="icon" type="image/png" href="../icon-192.png">
<link rel="apple-touch-icon" href="../icon-192.png">
<style>
:root{{--bg:#f1f5f9;--card:#fff;--ink:#0f172a;--txt:#334155;--muted:#64748b;--line:#e2e8f0;--soft:#f8fafc;--acc:#4f46e5;--accs:#eef2ff}}
@media (prefers-color-scheme:dark){{:root{{--bg:#0b1120;--card:#111827;--ink:#f1f5f9;--txt:#cbd5e1;--muted:#94a3b8;--line:#1f2937;--soft:#0f172a;--acc:#818cf8;--accs:#1e1b4b}}}}
*{{box-sizing:border-box}}
body{{margin:0;background:var(--bg);color:var(--txt);font:16px/1.6 -apple-system,"Segoe UI",Roboto,"Noto Sans",sans-serif}}
header{{position:sticky;top:0;z-index:5;background:var(--card);border-bottom:1px solid var(--line)}}
.top{{max-width:820px;margin:0 auto;padding:12px 16px 0;display:flex;justify-content:space-between;align-items:baseline;gap:8px;flex-wrap:wrap}}
.top b{{color:var(--ink);font-size:17px}} .top small{{color:var(--muted);font-size:12px}}
nav{{max-width:820px;margin:0 auto;display:flex;gap:4px;overflow-x:auto;padding:8px 12px}}
nav a{{flex:none;padding:8px 14px;border-radius:999px;color:var(--muted);text-decoration:none;font-weight:600;font-size:14px}}
nav a.on{{background:var(--acc);color:#fff}}
main{{max-width:820px;margin:0 auto;padding:16px}}
section{{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:8px 20px 20px;margin-bottom:16px}}
body.js section{{display:none}} body.js section.on{{display:block}}
h1,h2,h3{{color:var(--ink);line-height:1.3}} h1.ttl{{font-size:22px;margin:16px 0 4px}}
h1{{font-size:21px}} h2{{font-size:19px;margin-top:32px;padding-top:12px;border-top:1px solid var(--line)}} h3{{font-size:16px;margin-top:22px}}
a{{color:var(--acc)}}
table{{border-collapse:collapse;width:100%;font-size:14px;display:block;overflow-x:auto}}
th,td{{border:1px solid var(--line);padding:8px 10px;text-align:left;vertical-align:top}} th{{background:var(--soft);color:var(--ink)}}
li{{margin:4px 0}}
.formula{{text-align:center;font-size:20px;font-weight:700;color:var(--ink);background:var(--accs);border-radius:12px;padding:12px}}
figure.mapa{{margin:12px 0}} figure.mapa figcaption{{font-size:12px;color:var(--muted);text-align:center}} figure.mapa img{{display:block;width:100%;max-width:440px;height:auto;margin:0 auto;border-radius:14px;border:1px solid var(--line)}}
.rev details{{border:1px solid var(--line);border-radius:12px;padding:10px 14px;margin:8px 0;background:var(--soft)}}
.rev summary{{cursor:pointer;font-weight:600;color:var(--ink)}} .rev details[open] summary{{margin-bottom:6px}}
#busca{{width:100%;padding:12px;border:1px solid var(--line);border-radius:12px;font-size:16px;background:var(--soft);color:var(--ink)}}
.glos,.mats{{list-style:none;padding:0;margin:8px 0}}
.glos li{{display:flex;flex-direction:column;padding:10px 0;border-top:1px solid var(--line)}}
.glos b{{color:var(--ink)}} .glos small,.mats small{{color:var(--muted);font-size:12px}}
.mats li{{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;padding:12px 0;border-top:1px solid var(--line)}}
.mats li div{{display:flex;flex-direction:column;gap:2px}} .mats b{{color:var(--ink)}} .mats span{{font-size:14px}}
.mats a{{flex:none;background:var(--acc);color:#fff;text-decoration:none;font-weight:700;font-size:14px;padding:8px 14px;border-radius:10px}}
footer{{max-width:820px;margin:0 auto;padding:0 16px 32px;color:var(--muted);font-size:13px;text-align:center}}
@media print{{header,footer{{display:none}} body.js section{{display:block}} section{{border:0;page-break-before:always}}}}
</style>
</head>
<body>
<header><div class="top"><b>Caderno de Estudos — Flavio</b><small>Atualizado em {agora}</small></div><nav>{nav}</nav></header>
<main>{secs}</main>
<footer>Universidade Pessoal · <a href="../">App Universidade Pessoal</a></footer>
<script>
(function(){{
  document.body.classList.add('js');
  var abas=[].slice.call(document.querySelectorAll('section')), links=[].slice.call(document.querySelectorAll('nav a'));
  function abrir(){{
    var h=(location.hash||'#inicio').slice(1), alvo=document.getElementById(h), sec=alvo?alvo.closest('section'):null;
    if(!sec) sec=abas[0];
    abas.forEach(function(s){{s.classList.toggle('on',s===sec)}});
    links.forEach(function(a){{a.classList.toggle('on',a.dataset.aba===sec.id)}});
    if(alvo&&alvo!==sec) setTimeout(function(){{alvo.scrollIntoView()}},0); else window.scrollTo(0,0);
  }}
  window.addEventListener('hashchange',abrir); abrir();
  var b=document.getElementById('busca');
  if(b) b.addEventListener('input',function(){{
    var q=b.value.trim().toLowerCase(),n=0;
    document.querySelectorAll('.glos li').forEach(function(li){{var ok=!q||li.dataset.busca.indexOf(q)>=0;li.hidden=!ok;if(ok)n++}});
    document.getElementById('nada').hidden=n>0;
  }});
}})();
</script>
</body>
</html>
'''
(out / 'index.html').write_text(pagina, encoding='utf-8')
for f in out.glob('*.svg'): f.unlink()
for f in src.glob('*.svg'): shutil.copy(f, out / f.name)
print('ok caderno/index.html', len(pagina), 'bytes; atualizado em', agora)
