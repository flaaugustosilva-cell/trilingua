"""Gera vendor/tracos.json: dados de ordem dos traços dos caracteres usados no app.

Fonte dos dados: pacote npm "hanzi-writer-data" (derivado do projeto Make Me a Hanzi; licença
Arphic Public License, cópia em vendor/LICENCA-dados-tracos-ARPHICPL.TXT).
Uso:  npm pack hanzi-writer-data && tar xzf hanzi-writer-data-*.tgz
      python3 fonte/gerar_tracos.py caminho/para/package
Inclui todos os caracteres do vocabulário/frases/notas (fonte/idiomas-base.html e dados/unidades)
e os exemplos do guia de escrita (EXEMPLOS).
"""
import json, pathlib, re, sys

EXEMPLOS = '一十人八口日国小水永三明问我大'
root = pathlib.Path(__file__).resolve().parent.parent
txt = (root / 'fonte' / 'idiomas-base.html').read_text(encoding='utf-8')
i = txt.index('const VOCAB = {'); j = txt.index('const LESSONS = ['); k = txt.index('\n    ];', j)
src = txt[i:k] + EXEMPLOS
for p in (root / 'dados' / 'unidades').glob('M*.js'):
    src += p.read_text(encoding='utf-8')
chars = sorted(set(re.findall(r'[一-鿿]', src)))
dados = pathlib.Path(sys.argv[1])
out, falta = {}, []
for c in chars:
    f = dados / f'{c}.json'
    if f.exists():
        out[c] = json.loads(f.read_text(encoding='utf-8'))
    else:
        falta.append(c)
(root / 'vendor' / 'tracos.json').write_text(json.dumps(out, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
print(len(out), 'caracteres', '· sem dados:', ''.join(falta) or 'nenhum')
