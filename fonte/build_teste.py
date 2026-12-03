"""Gera teste/index.html (TriLingua + módulo Estudos) a partir do index.html publicado.

Uso, na pasta do repositório:  python3 fonte/build_teste.py
O app principal (index.html) não é alterado.
"""
import pathlib

root = pathlib.Path(__file__).resolve().parent.parent
s = (root / 'index.html').read_text(encoding='utf-8')


def rep(old, new, count=1):
    global s
    assert s.count(old) == count, (old[:60], s.count(old))
    s = s.replace(old, new)


# Página de teste: título, ícones e manifesto da pasta de cima; progresso separado do app real
rep('<title>TriLingua — Português → Inglês → Mandarim</title>', '<title>TriLingua (teste) — Idiomas e Estudos</title>')
rep('href="manifest.webmanifest"', 'href="../manifest.webmanifest"')
rep('href="icon-192.png" />\n  <link rel="apple-touch-icon" href="icon-192.png" />',
    'href="../icon-192.png" />\n  <link rel="apple-touch-icon" href="../icon-192.png" />')
rep("const STORAGE_KEY = 'trilingua_state_v2';", "const STORAGE_KEY = 'trilingua_teste_state_v2';")
rep("const OLD_KEY = 'trilingua_state_v1';", "const OLD_KEY = 'trilingua_teste_state_v1';")
rep("navigator.serviceWorker.register('./sw.js').catch(() => {});", "/* teste: sem service worker próprio */")

# Marcadores para o módulo Estudos esconder/mostrar partes do app
rep('<p class="text-xs font-medium text-slate-500 whitespace-nowrap">PT → EN → 中文</p>',
    '<p id="app-sub" class="text-xs font-medium text-slate-500 whitespace-nowrap">PT → EN → 中文</p>')
rep('        <div class="flex items-center gap-1.5">\n          <div class="flex items-center gap-1 bg-amber-50',
    '        <div id="lang-controls" class="flex items-center gap-1.5">\n          <div class="flex items-center gap-1 bg-amber-50')
rep('      <div class="mt-2.5 flex items-center justify-between gap-2">\n        <select id="lesson-select"',
    '      <div id="mode-switch" class="es-mode" role="group" aria-label="Área do app">\n'
    '        <button type="button" data-mode="idiomas">Idiomas</button>\n'
    '        <button type="button" data-mode="estudos">Estudos</button>\n'
    '      </div>\n'
    '      <div id="lesson-row" class="mt-2.5 flex items-center justify-between gap-2">\n        <select id="lesson-select"')
rep('<nav class="fixed bottom-0', '<nav id="lang-nav" class="fixed bottom-0')

ES_NAV = '''
    <nav id="es-nav" style="display:none" class="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md z-40 bg-white/95 backdrop-blur border-t border-slate-200 px-2 pt-1.5 pb-[max(0.375rem,env(safe-area-inset-bottom))]">
      <div class="grid grid-cols-4 gap-1">
        <button type="button" data-es-tab="revisar" class="es-nav-btn"><i data-lucide="layers" class="w-5 h-5 mb-0.5"></i><span>Revisar</span></button>
        <button type="button" data-es-tab="aulas" class="es-nav-btn"><i data-lucide="book-open" class="w-5 h-5 mb-0.5"></i><span>Aulas</span></button>
        <button type="button" data-es-tab="biblioteca" class="es-nav-btn"><i data-lucide="list" class="w-5 h-5 mb-0.5"></i><span>Biblioteca</span></button>
        <button type="button" data-es-tab="atividades" class="es-nav-btn"><i data-lucide="calendar-check" class="w-5 h-5 mb-0.5"></i><span>Atividades</span></button>
      </div>
    </nav>
'''
rep('\n    <div id="toast"', ES_NAV + '\n    <div id="toast"')

# Expor renderização para o módulo Estudos
rep('window.__trilingua = { checkAnswer, toneOptions, setTone, pyParse, nextSched, state };',
    'window.__trilingua = { checkAnswer, toneOptions, setTone, pyParse, nextSched, state, renderMain, hydrateIcons };')

CSS = (root / 'fonte' / 'estudos.css').read_text(encoding='utf-8')
rep('  </style>\n</head>', CSS + '  </style>\n</head>')
rep('  </script>\n</body>',
    '  </script>\n  <script src="estudos-dados.js"></script>\n  <script src="estudos.js"></script>\n'
    '  <script>window.__trilingua && window.__trilingua.hydrateIcons(document.getElementById(\'es-nav\'));</script>\n</body>')

(root / 'teste').mkdir(exist_ok=True)
(root / 'teste' / 'index.html').write_text(s, encoding='utf-8')
print('ok teste/index.html', len(s))
