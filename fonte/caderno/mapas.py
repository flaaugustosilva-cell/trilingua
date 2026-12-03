"""Gera os mapas conceituais (SVG verticais, legíveis no celular, modo claro e escuro).

Uso, na pasta do repositório:  python3 fonte/caderno/mapas.py
Cada mapa vira fonte/caderno/<nome>.svg. O build do caderno copia todos para caderno/.
"""
import html, pathlib

AQUI = pathlib.Path(__file__).resolve().parent
W = 400
CSS = """
  .bg{fill:#ffffff}.t{fill:#0f172a;font-weight:700}.n{fill:#0f172a;font-weight:700;font-size:15px}.s{fill:#475569;font-size:13px}.l{fill:#64748b;font-size:12.5px}
  .bx{fill:#f8fafc;stroke:#94a3b8;stroke-width:1.25}.ac{fill:#eef2ff;stroke:#4f46e5;stroke-width:2}.wn{fill:#fffbeb;stroke:#d97706;stroke-width:1.25;stroke-dasharray:5 4}
  .ln{fill:none;stroke:#64748b;stroke-width:1.5}.dl{fill:none;stroke:#94a3b8;stroke-width:1.25;stroke-dasharray:4 4}.hd{fill:#64748b}
  @media (prefers-color-scheme: dark){
    .bg{fill:#0f172a}.t,.n{fill:#f1f5f9}.s{fill:#cbd5e1}.l{fill:#94a3b8}
    .bx{fill:#1e293b;stroke:#64748b}.ac{fill:#312e81;stroke:#a5b4fc}.wn{fill:#422006;stroke:#f59e0b}
    .ln{stroke:#94a3b8}.dl{stroke:#64748b}.hd{fill:#94a3b8}}
"""
e = html.escape


def box(x, y, w, h, nome, subs=(), cls='bx'):
    cx = x + w / 2
    out = [f'<rect class="{cls}" x="{x}" y="{y}" width="{w}" height="{h}" rx="10"/>',
           f'<text class="n" x="{cx}" y="{y + 25}" text-anchor="middle">{e(nome)}</text>']
    for i, s in enumerate(subs):
        out.append(f'<text class="s" x="{cx}" y="{y + 45 + 17 * i}" text-anchor="middle">{e(s)}</text>')
    return ''.join(out)


def seta(d):
    return f'<path class="ln" d="{d}" marker-end="url(#h)"/>'


def rot(x, y, txt, anchor='start', cls='l', extra=''):
    return f'<text class="{cls}" x="{x}" y="{y}" text-anchor="{anchor}" {extra}>{e(txt)}</text>'


def svg(nome, altura, titulo, corpo, aria, desloc=0):
    altura += desloc
    corpo = f'<g transform="translate(0,{desloc})">{corpo}</g>'
    linhas = ''.join(f'<text class="t" x="{W / 2}" y="{30 + 21 * i}" text-anchor="middle" font-size="16">{e(t)}</text>' for i, t in enumerate(titulo))
    doc = (f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{altura}" viewBox="0 0 {W} {altura}" font-family="-apple-system, Segoe UI, Roboto, Noto Sans, sans-serif" role="img" aria-label="{e(aria)}">'
           f'<style>{CSS}</style><defs><marker id="h" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">'
           f'<path class="hd" d="M0 0L10 5L0 10z"/></marker></defs><rect class="bg" width="{W}" height="{altura}" rx="14"/>{linhas}{corpo}</svg>')
    (AQUI / f'{nome}.svg').write_text(doc, encoding='utf-8')
    print('ok', nome)


# ---------------------------------------------------------------- Aula 001 · Etapa 1
c = []
c.append(box(40, 72, 320, 80, 'Realidade', ['o que existe, mesmo sem ninguém ver', 'ex.: a Terra gira (rotação)']))
c.append(seta('M200 152V186')); c.append(rot(212, 174, 'os sentidos captam'))
c.append(box(40, 188, 320, 80, 'Percepção', ['o que os sentidos captam e organizam', 'ex.: o Sol parece descer no horizonte']))
c.append(seta('M200 268V302')); c.append(rot(212, 290, 'damos um sentido'))
c.append(box(40, 304, 320, 80, 'Interpretação', ['o significado que damos ao que vemos', 'ex.: "o Sol gira em volta da Terra"']))
c.append(seta('M200 384V418')); c.append(rot(212, 406, 'confronto com evidências'))
c.append(box(40, 420, 320, 80, 'Nova evidência', ['ex.: acender a luz e ver que', 'era um casaco, não um animal'], 'wn'))
c.append(seta('M360 460H382V344H362')); c.append(rot(394, 402, 'se falhar, corrige', 'middle', 'l', 'transform="rotate(-90 394 402)"'))
c.append(seta('M200 500V534')); c.append(rot(212, 522, 'se resistir'))
c.append(box(40, 536, 320, 64, 'Conhecimento confiável', ['interpretação que resistiu às evidências'], 'ac'))
c.append('<path class="dl" d="M200 600V624"/>')
c.append(box(40, 624, 320, 80, 'Ciência', ['faz esse confronto de forma organizada:', 'transparência · crítica · revisabilidade']))
svg('mapa-u001-e1', 724, ['O que percebemos não é', 'necessariamente o que existe'], ''.join(c),
    'Mapa da Etapa 1: realidade, percepção, interpretação, nova evidência que corrige a interpretação, conhecimento confiável e ciência')

# ---------------------------------------------------------------- Aula 001 · Etapa 2
c = []
c.append(box(40, 52, 320, 80, 'Evidência', ['qualidade · relevância · independência', 'replicabilidade · limitações']))
c.append(seta('M330 132V178')); c.append(rot(320, 160, 'sustenta', 'end'))
c.append(box(12, 180, 116, 80, 'Crença', ['(C) o que a', 'pessoa aceita']))
c.append(box(142, 180, 116, 80, 'Verdade', ['(V) corresponde', 'aos fatos']))
c.append(box(272, 180, 116, 80, 'Justificação', ['(J) boas razões', 'para crer']))
c.append(seta('M70 260V282H160V304')); c.append(seta('M200 260V304')); c.append(seta('M330 260V282H240V304'))
c.append(box(80, 306, 240, 64, 'Conhecimento', ['C ∧ V ∧ J: as três juntas'], 'ac'))
c.append('<path class="dl" d="M200 370V388H100V406M200 388H300V406"/>')
c.append(box(12, 406, 176, 98, 'Sem J', ['opinião (doxa):', 'acertar por sorte', 'não é saber'], 'wn'))
c.append(box(212, 406, 176, 98, 'Gettier (1963)', ['C ∧ V ∧ J com acerto', 'por sorte: ainda não', 'parece conhecimento'], 'wn'))
svg('mapa-u001-e2', 524, ['Acreditar não basta', 'para conhecer'], ''.join(c),
    'Mapa da Etapa 2: evidência sustenta a justificação; crença, verdade e justificação juntas formam o conhecimento; sem justificação é opinião; Gettier mostra casos em que as três não bastam', 18)

# ---------------------------------------------------------------- Aula 001 · Etapa 3
c = []
c.append(box(40, 56, 320, 64, 'Afirmação', ['o que exatamente está sendo afirmado?']))
c.append(seta('M200 120V146'))
c.append(box(80, 148, 240, 44, 'Que tipo de pergunta?', []))
c.append(seta('M200 192V208H70V228')); c.append(seta('M200 192V228')); c.append(seta('M200 208H330V228'))
c.append(box(12, 230, 116, 64, 'Estética', ['gosto, beleza']))
c.append(box(142, 230, 116, 64, 'Empírica', ['as ciências'], 'ac'))
c.append(box(272, 230, 116, 64, 'Metafísica', ['argumentação']))
c.append(seta('M200 294V324'))
c.append(box(40, 326, 320, 80, 'Hipótese falseável (Popper)', ['precisa existir uma observação', 'que possa contradizê-la']))
c.append(seta('M200 406V436'))
c.append(box(40, 438, 320, 80, 'Teste', ['muda só uma variável', 'e controla as outras']))
c.append(seta('M200 518V534H100V552')); c.append(seta('M200 534H300V552'))
c.append(box(12, 554, 176, 80, 'Confirmação', ['favorece a hipótese,', 'mas não prova']))
c.append(box(212, 554, 176, 80, 'Refutação', ['contradiz: a hipótese', 'é revista']))
c.append('<path class="ln" d="M100 634V650H300V634"/>'); c.append(seta('M200 650V670'))
c.append(box(40, 672, 320, 64, 'Conclusão proporcional', ['afirmar só o que as evidências permitem'], 'ac'))
c.append('<path class="dl" d="M200 736V760"/>')
c.append(box(40, 760, 320, 80, 'Kuhn (1962)', ['às vezes muda o paradigma inteiro:', 'geocêntrico → heliocêntrico'], 'wn'))
svg('mapa-u001-e3', 860, ['Hipóteses precisam', 'poder falhar'], ''.join(c),
    'Mapa da Etapa 3: afirmação, tipo de pergunta (estética, empírica, metafísica), hipótese falseável, teste, confirmação ou refutação, conclusão proporcional e mudança de paradigma segundo Kuhn', 14)
