import json, re, subprocess, pathlib
root = pathlib.Path('/home/claude/tri')
src = (root / 'src.html').read_text()
names = sorted(set(re.findall(r'data-lucide="([a-z0-9-]+)"', src)) | set(re.findall(r"data-lucide=\"\$\{[^}]*?'([a-z0-9-]+)'\s*:\s*'([a-z0-9-]+)'", src) and []))
# also catch names inside ternaries like data-lucide="${x ? 'square' : 'mic'}"
for a, b in re.findall(r"\?\s*'([a-z0-9-]+)'\s*:\s*'([a-z0-9-]+)'\}\"", src):
    names += [a, b]
names = sorted(set(names))
icons = {}
for n in names:
    p = root / 'build/node_modules/lucide-static/icons' / f'{n}.svg'
    if not p.exists():
        print('MISSING ICON', n); continue
    svg = p.read_text()
    inner = re.search(r'<svg[^>]*>(.*)</svg>', svg, re.S).group(1)
    icons[n] = re.sub(r'\s+', ' ', inner).strip()
print('icons:', names)
(root / 'build/input.css').write_text('@tailwind base;\n@tailwind components;\n@tailwind utilities;\n')
(root / 'build/tailwind.config.js').write_text("module.exports={content:['/home/claude/tri/src.html'],theme:{extend:{}},plugins:[]};\n")
subprocess.run(['npx', 'tailwindcss', '-c', 'tailwind.config.js', '-i', 'input.css', '-o', 'out.css', '--minify'], cwd=root / 'build', check=True, capture_output=True)
css = (root / 'build/out.css').read_text()
out = src.replace('/*__TAILWIND__*/', css).replace('/*__ICONS__*/{}', json.dumps(icons, ensure_ascii=False))
(root / 'TriLingua.html').write_text(out)
(root / 'site').mkdir(exist_ok=True)
(root / 'site/index.html').write_text(out)
print('css bytes', len(css), 'total', len(out))
