"""Gera index.html do app Universidade Pessoal.

Uso, na pasta do repositório:  python3 fonte/build_app.py

Entrada:
  fonte/idiomas-base.html   motor de idiomas (antigo TriLingua, publicado até 09/12/2026), sem alterações
  fonte/estudos.css         estilos da área Universidade (herdados da área Estudos de teste)
  fonte/universidade.css    estilos novos (currículo, unidades)
  dados/curriculo.js        estrutura oficial do Documento 01 (gerada; não editar à mão)
  dados/complementos.js     materiais compartilhados, leitura extensiva e radicais
  dados/caderno.js          caderno virtual: resumos, mapas, autores e pontos de atenção por unidade
  dados/situacao.js         ponto de retomada
  dados/unidades/*.js       uma unidade por arquivo (ver dados/unidades/LEIA-ME.md)
  app/nucleo.js             gravação protegida dos dados do estudante (carregado antes de tudo)
  app/migracoes.js          migrações do registro da Universidade (IDs permanentes)
  dados/ids-legado.js       tabela congelada IDs antigos → permanentes
  dados/ids-publicados.json IDs já publicados (o build recusa ID removido ou repetido)
  app/universidade.js       lógica da área Universidade
Saída:
  index.html
"""
import hashlib
import json
import pathlib
import re

root = pathlib.Path(__file__).resolve().parent.parent
s = (root / 'fonte' / 'idiomas-base.html').read_text(encoding='utf-8')


def rep(old, new, count=1):
    global s
    assert s.count(old) == count, (old[:70], s.count(old))
    s = s.replace(old, new)


def versao(rel):
    return hashlib.sha256((root / rel).read_bytes()).hexdigest()[:10]


def script(rel):
    return f'  <script src="{rel}?v={versao(rel)}"></script>\n'


# ---------------------------------------------------------------- identidade
rep('<meta name="apple-mobile-web-app-title" content="TriLingua" />', '<meta name="apple-mobile-web-app-title" content="Universidade" />')
rep('<title>TriLingua — Português → Inglês → Mandarim</title>', '<title>Universidade Pessoal</title>')
rep('flex items-center justify-center font-bold text-sm shadow-sm">TL</div>', 'flex items-center justify-center font-bold text-sm shadow-sm">UP</div>')
rep('<h1 class="text-base font-bold text-slate-900 leading-tight">TriLingua</h1>', '<h1 id="app-title" class="text-base font-bold text-slate-900 leading-tight">Universidade Pessoal</h1>')
rep("a.download = 'trilingua-backup-' + today() + '.json';", "a.download = 'idiomas-backup-' + today() + '.json';")

# ---------------------------------------------------------------- progresso de idiomas: nova chave, copiada da antiga sem apagá-la
rep("const STORAGE_KEY = 'trilingua_state_v2';", "const STORAGE_KEY = 'up_idiomas_v2';\n    const TRILINGUA_KEY = 'trilingua_state_v2'; // chave do app TriLingua (mantida como cópia de segurança)")
# Leitura e gravação protegidas (app/nucleo.js, Fase 1): registro ilegível não é sobrescrito e falha de gravação gera aviso.
# Cópias das chaves antigas (TriLingua) também passam pelo núcleo: leitura protegida e gravação verificada.
rep("""        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) applySaved(JSON.parse(raw));
        else {
          const old = localStorage.getItem(OLD_KEY);
          if (old) { migrateOld(JSON.parse(old)); saveState(); }
        }""",
    """        const N = window.UPNucleo;
        const lido = N.ler(STORAGE_KEY);
        if (lido.estado === 'ok') applySaved(lido.valor);
        else if (lido.estado === 'vazio') {
          const tl = N.ler(TRILINGUA_KEY);
          if (tl.estado === 'ok') { applySaved(tl.valor); N.gravar(STORAGE_KEY, tl.valor); }
          else if (tl.estado === 'vazio') {
            const v1 = N.ler(OLD_KEY);
            if (v1.estado === 'ok') { migrateOld(v1.valor); saveState(); }
          }
        }""")
rep("    function saveState() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot())); } catch (e) {} }",
    "    function saveState() { return window.UPNucleo.gravar(STORAGE_KEY, snapshot()); }\n"
    "    function toastSalvo(ok, msg) { showToast(ok ? msg : 'Não foi salvo neste aparelho. Veja o aviso no topo da tela.'); }")
# Mensagem de sucesso só quando a gravação funcionou.
rep("saveState(); renderMain(); showToast('Palavra removida.');", "const okS = saveState(); renderMain(); toastSalvo(okS, 'Palavra removida.');")
rep("saveState(); buildVocabQueue(); closeModal(); showToast('Progresso zerado.');", "const okS = saveState(); buildVocabQueue(); closeModal(); toastSalvo(okS, 'Progresso zerado.');")
rep("saveState(); closeModal(); buildVocabQueue(); showToast('“' + w.pt + '” adicionada!');", "const okS = saveState(); closeModal(); buildVocabQueue(); toastSalvo(okS, '“' + w.pt + '” adicionada!');")
rep("saveState(); buildVocabQueue(); closeModal(); showToast('Backup restaurado.');", "const okS = saveState(); buildVocabQueue(); closeModal(); toastSalvo(okS, 'Backup restaurado.');")

# ---------------------------------------------------------------- unidades do currículo viram aulas na área Idiomas
rep("    ];\n\n    // =========================================================================\n    // 2. ESTADO E SALVAMENTO",
    """    ];

    // Unidades da Universidade com vocabulário PT/EN/ZH (dados/unidades/*.js) entram como aulas de idiomas.
    (window.UP_UNIDADES_LISTA || []).slice().sort((a, b) => a.codigo.localeCompare(b.codigo)).forEach(u => {
      const id = (u.idiomas || {});
      const voc = Array.isArray(id.vocabulario) ? id.vocabulario : [];
      if (!voc.length) return;
      const doc = ((window.UP_CURRICULO || {}).modulos || []).flatMap(m => m.unidades).find(x => x.codigo === u.codigo);
      const titulo = doc ? doc.titulo : u.codigo;
      const ids = voc.filter(v => v && v.pt && v.en && v.zh).map((v, i) => {
        const vid = 'up-' + u.codigo + '-' + (v.id || i + 1);
        VOCAB[vid] = { pt: v.pt, en: v.en, zh: v.zh, pinyin: v.pinyin || '' };
        return vid;
      });
      const pref = p => Object.assign({}, p, { id: 'up-' + u.codigo + '-' + p.id });
      LESSONS.push({
        id: 'up-' + u.codigo, title: u.codigo + ' — ' + titulo, shortTitle: u.codigo + ': ' + titulo,
        description: 'Vocabulário e frases da unidade ' + u.codigo + ' da Universidade.',
        vocab: ids, grammarNotes: id.gramatica || [], tips: id.dicas || [],
        phrases: { en: ((id.frases || {}).en || []).map(pref), zh: ((id.frases || {}).zh || []).map(pref) }
      });
    });

    // =========================================================================
    // 2. ESTADO E SALVAMENTO""")

# ---------------------------------------------------------------- nomenclatura Mxx.Uyy nas aulas de idiomas (decisão de 10/12/2026)
for aid, cod, longo, curto in [('aula-001', 'M01.U01', 'Percepção, observação e interpretação da realidade', 'Percepção e interpretação'),
                               ('aula-002', 'M01.U02', 'Crença, verdade e conhecimento', 'Crença e conhecimento'),
                               ('aula-003', 'M01.U03', 'Lógica e argumentação', 'Lógica e argumentação')]:
    n = aid[-3:]
    velhos = re.findall(r"title: 'Aula " + n + r" — [^']*',\n\s*shortTitle: 'Aula " + n + r": [^']*'", s)
    assert len(velhos) == 1, (aid, velhos)
    s = s.replace(velhos[0], f"title: '{cod} — {longo}',\n        shortTitle: '{cod}: {curto}'")

# ---------------------------------------------------------------- moldura: alternância Universidade | Idiomas
rep('<p class="text-xs font-medium text-slate-500 whitespace-nowrap">PT → EN → 中文</p>',
    '<p id="app-sub" class="text-xs font-medium text-slate-500 whitespace-nowrap">PT → EN → 中文</p>')
rep('        <div class="flex items-center gap-1.5">\n          <div class="flex items-center gap-1 bg-amber-50',
    '        <div id="lang-controls" class="flex items-center gap-1.5">\n          <div class="flex items-center gap-1 bg-amber-50')
rep('      <div class="mt-2.5 flex items-center justify-between gap-2">\n        <select id="lesson-select"',
    '      <div id="mode-switch" class="es-mode" role="group" aria-label="Área do app">\n'
    '        <button type="button" data-mode="estudos">Universidade</button>\n'
    '        <button type="button" data-mode="idiomas">Idiomas</button>\n'
    '      </div>\n'
    '      <div id="lesson-row" class="mt-2.5 flex items-center justify-between gap-2">\n        <select id="lesson-select"')
rep('<nav class="fixed bottom-0', '<nav id="lang-nav" class="fixed bottom-0')

ES_NAV = '''
    <nav id="es-nav" style="display:none" class="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md z-40 bg-white/95 backdrop-blur border-t border-slate-200 px-2 pt-1.5 pb-[max(0.375rem,env(safe-area-inset-bottom))]" aria-label="Navegação da Universidade">
      <div class="grid grid-cols-4 gap-1">
        <button type="button" data-es-tab="caderno" class="es-nav-btn"><i data-lucide="notebook-pen" class="w-5 h-5 mb-0.5"></i><span>Caderno</span></button>
        <button type="button" data-es-tab="exercicios" class="es-nav-btn"><i data-lucide="pen-tool" class="w-5 h-5 mb-0.5"></i><span>Exercícios</span></button>
        <button type="button" data-es-tab="aulas" class="es-nav-btn"><i data-lucide="book-open" class="w-5 h-5 mb-0.5"></i><span>Aulas</span></button>
        <button type="button" data-es-tab="materiais" class="es-nav-btn"><i data-lucide="library" class="w-5 h-5 mb-0.5"></i><span>Biblioteca</span></button>
      </div>
    </nav>
'''
rep('\n    <div id="toast"', ES_NAV + '\n    <div id="toast"')
# Ícone do currículo (lucide "graduation-cap", licença ISC)
rep('const ICONS = {', 'const ICONS = {"notebook-pen": "<path d=\\"M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4\\" /> <path d=\\"M2 6h4\\" /> <path d=\\"M2 10h4\\" /> <path d=\\"M2 14h4\\" /> <path d=\\"M2 18h4\\" /> <path d=\\"M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z\\" />", "library": "<path d=\\"m16 6 4 14\\" /> <path d=\\"M12 6v14\\" /> <path d=\\"M8 8v12\\" /> <path d=\\"M4 4v16\\" />", ')
rep('const ICONS = {', 'const ICONS = {"graduation-cap": "<path d=\\"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z\\" /> <path d=\\"M22 10v6\\" /> <path d=\\"M6 12.5V16a6 3 0 0 0 12 0v-3.5\\" />", ')

# ---------------------------------------------------------------- treino de tons com vozes variadas (opção da área Idiomas)
rep("""        const v = pickVoice(lang);
        if (v) { utter.voice = v; utter.lang = v.lang; } else utter.lang = lang === 'zh' ? 'zh-CN' : 'en-US';""",
    """        const varied = lang === 'zh' && window.__esVozVariada;
        const zhVoices = varied ? (speechVoices.length ? speechVoices : (window.speechSynthesis.getVoices() || [])).filter(x => /^(zh|cmn)/i.test(x.lang || '')) : [];
        const v = varied && zhVoices.length ? zhVoices[Math.floor(Math.random() * zhVoices.length)] : pickVoice(lang);
        if (v) { utter.voice = v; utter.lang = v.lang; } else utter.lang = lang === 'zh' ? 'zh-CN' : 'en-US';
        if (varied) utter.pitch = 0.85 + Math.random() * 0.3;""")
rep("""      const r = (rate || 1) * (state.voiceRate || 1);
      if (state.audioEngine === 'online')""",
    """      const r = (rate || 1) * (state.voiceRate || 1);
      if (lang === 'zh' && window.__esVozVariada && state.audioEngine !== 'native' && navigator.onLine && Math.random() < 0.4) return playOnlineTTS(text, lang, r, () => playNativeTTS(text, lang, r, null));
      if (state.audioEngine === 'online')""")

rep('window.__trilingua = { checkAnswer, toneOptions, setTone, pyParse, nextSched, state };',
    'window.__trilingua = { checkAnswer, toneOptions, setTone, pyParse, nextSched, state, renderMain, hydrateIcons, '
    'VOCAB, LESSONS, lessonById, speakText, stopAllAudio, addXP, showToast, '
    'computeSimilarity, SpeechRecognitionAPI, getActiveLesson, rateCard, getSrs, isDue, saveState, newToday, levelOf, NEW_PER_DAY };')

# ---------------------------------------------------------------- Trilha de idiomas (app/trilha.js): aba nova e padrão da área Idiomas
rep('''      <div class="grid grid-cols-5 gap-1">
        <button type="button" data-tab="vocab" class="nav-btn">''',
    '''      <div class="grid gap-1 up-grid6">
        <button type="button" data-tab="trilha" class="nav-btn"><i data-lucide="route" class="w-5 h-5 mb-0.5"></i><span>Trilha</span></button>
        <button type="button" data-tab="vocab" class="nav-btn">''')
# Ouvir, Falar e Escrever passam para dentro da Trilha: as abas saem da navegação (o código do motor fica, sem uso)
rep('''        <button type="button" data-tab="listen" class="nav-btn"><i data-lucide="headphones" class="w-5 h-5 mb-0.5"></i><span>Ouvir</span></button>
        <button type="button" data-tab="speak" class="nav-btn"><i data-lucide="mic" class="w-5 h-5 mb-0.5"></i><span>Falar</span></button>
        <button type="button" data-tab="write" class="nav-btn"><i data-lucide="pen-tool" class="w-5 h-5 mb-0.5"></i><span>Escrever</span></button>
''', '')
rep('<div class="grid gap-1 up-grid6">', '<div class="grid grid-cols-3 gap-1">')
rep("      activeTab: 'vocab',", "      activeTab: 'trilha',")
rep("        if (state.activeTab === 'vocab') renderVocabView(main);",
    "        const libras = !!(window.__libras && window.__libras.ativo());\n"
    "        const lr = document.getElementById('lesson-row'); if (lr) lr.style.display = state.activeTab === 'vocab' && !libras ? '' : 'none';\n"
    "        if (libras) window.__libras.render(main);\n"
    "        else if (state.activeTab === 'trilha') { if (window.__trilha) window.__trilha.render(main); else main.innerHTML = ''; }\n"
    "        else if (state.activeTab === 'vocab' && window.__revisar) window.__revisar.render(main);\n"
    "        else if (state.activeTab === 'lessons' && window.__recom) window.__recom.render(main);\n"
    "        else if (state.activeTab === 'vocab') renderVocabView(main);")
rep('const ICONS = {', 'const ICONS = {"route": "<circle cx=\\"6\\" cy=\\"19\\" r=\\"3\\" /> <path d=\\"M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15\\" /> <circle cx=\\"18\\" cy=\\"5\\" r=\\"3\\" />", ')

# ---------------------------------------------------------------- estilos e scripts
css = (root / 'fonte' / 'estudos.css').read_text(encoding='utf-8') + (root / 'fonte' / 'universidade.css').read_text(encoding='utf-8') + (root / 'fonte' / 'trilha.css').read_text(encoding='utf-8')
rep('  </style>\n</head>', css + '  </style>\n</head>')

unidades = sorted(p for p in (root / 'dados' / 'unidades').glob('*.js') if re.fullmatch(r'M\d\d\.U\d\d\.js', p.name))


# ---------------------------------------------------------------- IDs permanentes (Fase 1)
def bloco_etapas(src):
    """Devolve o JSON de 'etapas: [...]' de um arquivo de unidade."""
    i = src.find('etapas: [')
    if i < 0:
        return []
    j = k = i + len('etapas: ')
    d, dentro, esc = 0, False, False
    while k < len(src):
        c = src[k]
        if dentro:
            if esc: esc = False
            elif c == '\\': esc = True
            elif c == '"': dentro = False
        elif c == '"': dentro = True
        elif c in '[{': d += 1
        elif c in ']}':
            d -= 1
            if d == 0:
                k += 1
                break
        k += 1
    try:
        return json.loads(src[j:k])
    except json.JSONDecodeError as e:
        raise SystemExit(f'O bloco "etapas" precisa ser JSON (aspas duplas, sem comentários): {e}')


def conferir_ids():
    """Toda pergunta, exercício e termo precisa de 'id'; nenhum repetido; nenhum ID já publicado pode sumir."""
    erros, atuais = [], {}
    for p in unidades:
        cod = p.stem
        termos = set()
        for e in bloco_etapas(p.read_text(encoding='utf-8')):
            eid = e.get('id')
            for campo in ('perguntas', 'praticas', 'glossario'):
                vistos = set()
                for n, item in enumerate(e.get(campo) or []):
                    iid = item.get('id')
                    if not iid or not re.fullmatch(r'[a-z0-9][a-z0-9-]*', iid):
                        erros.append(f'{cod}:{eid} {campo}[{n}] sem id válido')
                        continue
                    alvo = termos if campo == 'glossario' else vistos
                    if iid in alvo:
                        erros.append(f'{cod}:{eid} {campo}: id repetido {iid}')
                    alvo.add(iid)
                    atuais.setdefault(cod, {}).setdefault(eid, {}).setdefault(campo, []).append(iid)
    reg_path = root / 'dados' / 'ids-publicados.json'
    reg = json.loads(reg_path.read_text(encoding='utf-8')) if reg_path.exists() else {}
    for cod, etapas in reg.items():
        for eid, campos in etapas.items():
            for campo, ids in campos.items():
                faltam = sorted(set(ids) - set(atuais.get(cod, {}).get(eid, {}).get(campo, [])))
                if faltam:
                    erros.append(f'{cod}:{eid} {campo}: IDs publicados removidos {faltam} (o progresso salvo depende deles)')
    legado = json.loads(re.search(r'window\.UP_IDS_LEGADO = (\{.*\});', (root / 'dados' / 'ids-legado.js').read_text(encoding='utf-8'), re.S).group(1))
    validos = {f'q:{c}:{e}:{i}' for c, es in atuais.items() for e, cs in es.items() for i in cs.get('perguntas', [])} | \
              {f'g:{c}:{i}' for c, es in atuais.items() for e, cs in es.items() for i in cs.get('glossario', [])}
    for velho, novo in legado['mapa'].items():
        if novo not in validos:
            erros.append(f'tabela de IDs antigos aponta para ID inexistente: {velho} → {novo}')
    if erros:
        raise SystemExit('IDs inválidos:\n  ' + '\n  '.join(erros))
    # Registro cumulativo: IDs novos entram; os antigos ficam para sempre.
    for cod, etapas in atuais.items():
        for eid, campos in etapas.items():
            for campo, ids in campos.items():
                antigos = reg.setdefault(cod, {}).setdefault(eid, {}).setdefault(campo, [])
                antigos.extend(i for i in ids if i not in antigos)
    reg_path.write_text(json.dumps(reg, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')


conferir_ids()
antes = (script('app/nucleo.js') + script('app/migracoes.js') + script('dados/ids-legado.js') + script('dados/curriculo.js') + script('dados/documentos.js') + script('dados/situacao.js') + script('dados/complementos.js') + script('dados/caderno.js') + script('dados/unidades/_registro.js')
         + ''.join(script(f'dados/unidades/{p.name}') for p in unidades))
rep('  <script>\n', antes + '  <script>\n')
rep('  </script>\n</body>',
    '  </script>\n' + script('vendor/hanzi-writer.min.js') + script('dados/pronuncia.js') + script('dados/recomendacoes.js') + script('app/pronuncia.js') + script('app/escrita.js') + script('app/trilha.js') + script('app/revisar.js') + script('app/recomendacoes.js') + script('app/libras.js') + script('app/universidade.js')
    + "  <script>window.__trilingua && window.__trilingua.hydrateIcons(document.getElementById('es-nav'));</script>\n</body>")

(root / 'index.html').write_text(s, encoding='utf-8')

# Lista de arquivos para o service worker guardar (uso sem internet)
assets = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './app/nucleo.js', './app/migracoes.js', './dados/ids-legado.js',
          './dados/curriculo.js', './dados/documentos.js', './dados/situacao.js', './dados/complementos.js', './dados/caderno.js', './dados/unidades/_registro.js', './dados/pronuncia.js', './dados/recomendacoes.js', './app/pronuncia.js', './app/trilha.js', './app/escrita.js', './vendor/hanzi-writer.min.js', './vendor/tracos.json', './app/revisar.js', './app/recomendacoes.js', './app/libras.js', './app/universidade.js'] \
         + [f'./dados/unidades/{p.name}' for p in unidades]
sw = (root / 'sw.js').read_text(encoding='utf-8')
sw = re.sub(r"const ASSETS = \[.*?\];", 'const ASSETS = ' + json.dumps(assets) + ';', sw, flags=re.S)
(root / 'sw.js').write_text(sw, encoding='utf-8')
print('ok index.html', len(s), 'bytes ·', len(unidades), 'unidades')
