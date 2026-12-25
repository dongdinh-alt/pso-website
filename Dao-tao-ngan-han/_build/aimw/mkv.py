"""Key-visual pieces of the AI Mastery for Work page (user, 2026-12-25): hero with the AI chip, four card drawings, skills beside the chip layers."""
import json
from html import escape as esc

T = '../assets/tools/'
DEFS = ('<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="mIc" gradientUnits="userSpaceOnUse" x1="2" y1="4" x2="22" y2="20"><stop stop-color="#4E2A84"/><stop offset=".55" stop-color="#B8285F"/><stop offset="1" stop-color="#F7323F"/></linearGradient></defs></svg>')

# ---------- hero ----------
def hero(dock, tools):
    # copy = the banner's own text; trainer photo cut from the banner; the chip + the circling tools are three.js
    orbit = esc(json.dumps([[n, T + f] for n, f in tools], ensure_ascii=False), quote=True)
    return (f'{DEFS}<section class="lp-hero m-hero" id="top" aria-labelledby="hero-title">\n  <!-- The banner rebuilt live: 3D AI chip, the 11 real tools circling it, trainer cut-out, real text -->\n'
            '  <div class="m-frame"><canvas class="m-cv" data-scene="hero" aria-hidden="true"></canvas><span class="m-tip" aria-hidden="true"></span><div class="m-hero-in"><div class="m-hero-txt">'
            '<img class="m-logo" style="--i:0" src="../../assets/Logo/pso-ai-mastery.svg" width="188" height="29" alt="PSO AI Mastery for Work">'
            '<p class="m-head" style="--i:1"><span class="m-grad">Tối ưu quy&nbsp;trình công&nbsp;việc với bộ&nbsp;kỹ&nbsp;năng&nbsp;AI</span></p>'
            '<ul class="m-tags" style="--i:2"><li>AI Fluency</li><li>Workflow Automation</li><li>AI Custom Integrations</li></ul></div>'
            f'<div class="m-stage"><div class="m-orbit" data-orbit="{orbit}"></div>'
            '<img class="m-who" src="../assets/aimw/trainer.webp" width="492" height="730" alt="AI Trainer Lù Duy Nguyên" fetchpriority="high">'
            '<div class="m-name"><span class="eyebrow">AI Trainer</span><b>Lù Duy Nguyên</b><span>Giám đốc Trung tâm Ngân hàng số OCB</span></div></div></div></div>'
            f'\n  {dock}\n</section>')

# ---------- card drawings: every label comes from the course copy ----------
def _wire(vb, paths):
    return (f'<svg class="m-wire" viewBox="0 0 {vb[0]} {vb[1]}" preserveAspectRatio="none" aria-hidden="true">' +
            ''.join(f'<path d="{d}"/><path class="go" style="--n:{i}" d="{d}"/>' for i, d in enumerate(paths)) + '</svg>')
def _node(x, y, inner, label='', cls='', n=0):
    return f'<div class="m-node{" " + cls if cls else ""}" style="--x:{x}%;--y:{y}%;--n:{n}"><i>{inner}</i>{"<span>" + label + "</span>" if label else ""}</div>'
def _logo(f): return f'<img src="{T}{f}" alt="" width="28" height="28" loading="lazy">'

def art_flow():
    outs = [('claude.svg', 'Báo cáo'), ('gamma.svg', 'Thuyết trình'), ('nanobanana.svg', 'Thiết kế'), ('veo.svg', 'Video'), ('suno.svg', 'Âm thanh')]
    xs = [10, 30, 50, 70, 90]
    paths = [f'M50 26C50 48 {x} 36 {x} 62' for x in xs]
    return '<div class="m-art m-art--flow" aria-hidden="true">' + _wire((100, 100), paths) + _node(50, 19, _logo('n8n.svg'), '', 'big') + ''.join(_node(x, 72, _logo(f), t, '', i) for i, (x, (f, t)) in enumerate(zip(xs, outs))) + '</div>'
def art_daily(svg):
    apps = [(14, 22, 'mail', 'Gmail'), (86, 22, 'report', 'Docs'), (14, 74, 'sheet', 'Sheets'), (86, 74, 'note', 'Notion')]
    paths = ['M14 22H36Q42 22 42 32V40', 'M86 22H64Q58 22 58 32V40', 'M14 74H36Q42 74 42 64V56', 'M86 74H64Q58 74 58 64V56']
    return '<div class="m-art m-art--daily" aria-hidden="true">' + _wire((100, 100), paths) + '<div class="m-chip"><b>AI</b></div>' + ''.join(_node(x, y, svg(k), t, '', i) for i, (x, y, k, t) in enumerate(apps)) + '</div>'
def art_agent(svg):
    # the agent anatomy from Level 2, module 1: Trigger → Reason → Act → Memory → Feedback
    st = [(50, 14, 'spark', 'Trigger'), (80, 37, 'bulb', 'Reason'), (70, 81, 'wand', 'Act'), (30, 81, 'data', 'Memory'), (20, 37, 'loop', 'Feedback')]
    return ('<div class="m-art m-art--agent" aria-hidden="true"><svg class="m-wire" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M50 14A32 36 0 0 1 50 86A32 36 0 0 1 50 14"/><path class="go" d="M50 14A32 36 0 0 1 50 86A32 36 0 0 1 50 14"/></svg><div class="m-core">' + svg('bot') + '</div>'
            + ''.join(_node(x, y, svg(k), t, '', i) for i, (x, y, k, t) in enumerate(st)) + '</div>')
def art_case():
    # the four industries of the Level 2 case study
    bars = ''.join(f'<rect x="{12 + i * 18}" y="{66 - h}" width="10" height="{h}" rx="2" style="--n:{i}"/>' for i, h in enumerate([18, 30, 24, 40, 50]))
    fig = {'Finance': f'<g class="bars">{bars}</g>',
           'Marketing': '<path class="ln" pathLength="1" d="M10 60C28 58 32 34 48 38S68 26 92 14"/><circle cx="92" cy="14" r="4"/>',
           'HR': '<g class="ppl"><circle cx="28" cy="28" r="8"/><path d="M14 62a14 14 0 0 1 28 0"/><circle cx="72" cy="28" r="8"/><path d="M58 62a14 14 0 0 1 28 0"/></g><path class="ln" pathLength="1" d="M42 40h16"/>',
           'Sales': '<path class="fn" style="--n:0" d="M12 16H88L78 30H22z"/><path class="fn" style="--n:1" d="M25 35H75L66 49H34z"/><path class="fn" style="--n:2" d="M37 54H63L58 66H42z"/>'}
    return '<div class="m-art m-art--case" aria-hidden="true">' + ''.join(f'<div class="m-mini" style="--n:{i}"><span>{k}</span><svg viewBox="0 0 100 76">{v}</svg></div>' for i, (k, v) in enumerate(fig.items())) + '</div>'

# ---------- skills beside the chip layers ----------
def skills(items, svg):
    c = ''.join(f'<article class="m-skill rv" style="--i:{i % 2}" data-i="{i}"><span class="lp-ic" aria-hidden="true">{svg(k)}</span><h3>{t}</h3><p>{p}</p></article>' for i, (k, t, p) in enumerate(items))
    return f'<div class="m-skills"><div class="m-layers" aria-hidden="true"><canvas class="m-cv" data-scene="layers"></canvas></div><div class="m-skill-list">{c}</div></div>'
