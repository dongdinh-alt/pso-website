#!/usr/bin/env python3
"""Program page template - builds Chuong-trinh/<PROGRAM>/index.html for PSO MBA, MBA Talent and PSO Global.

One template, three data sets, so every program page keeps the same layout:
  hero → program shell (sticky tab sidebar + 2 CTAs, one panel per tab, Back / Next cards) → 2-step form.

Edit the content in programs.py, the look in program.src.css, the behaviour in program.src.js, then run:
    python3 Chuong-trinh/_build/build.py
Shell pieces (header, footer, tokens, header JS) were copied from Vay-hoc-thac-si/index.html (2026-11-06).
Lecturers, stories and guides are read live from Giang-vien, Cau-chuyen-hoc-vien and Cam-nang so they stay in sync.
Copy rule: brief text verbatim, but "-" instead of an em dash (project rule).
"""
import json, os, re, html
from urllib.parse import quote
from programs import PROGRAMS, ICONS
from phone_img import add_srcset   # 828px copies of large photos for phones

HERE = os.path.dirname(os.path.abspath(__file__))
CT = os.path.dirname(HERE)              # Chuong-trinh/
ROOT = os.path.dirname(CT)              # project root
R = '../../'                            # page → project root
def rd(p): return open(os.path.join(HERE, p), encoding='utf-8').read()
def esc(s): return html.escape(s, quote=True)
ARROW = '<svg viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>'
BACK = '<svg viewBox="0 0 16 16" fill="none"><path d="M13 8H3M7 4 3 8l4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>'
CHECK = '<svg viewBox="0 0 16 16" fill="none"><path d="m3.5 8.5 3 3 6-7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
DL = '<svg class="lead-ic" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2.5v8M4.5 7 8 10.5 11.5 7M3 13.5h10"/></svg>'
def ic(name): return ICONS[name]
def btn_icon(): return f'<span class="btn-icon" aria-hidden="true">{ARROW}</span>'
PH = '<span class="ph">[Cần bổ sung dữ liệu thực tế]</span>'
TI = ' tabindex="-1"'
def ph(t=None): return f'<span class="ph">{esc(t)}</span>' if t else PH
def contact_links(s):
    """Hotline / email in plain text → tap to call / write."""
    s = s.replace('0902 893 823', '<a href="tel:0902893823">0902 893 823</a>')
    return s.replace('admission@pso.edu.vn', '<a href="mailto:admission@pso.edu.vn">admission@pso.edu.vn</a>')

def txt(s):
    """Brief text → HTML. [Cần bổ sung …] becomes a visible placeholder chip; ** marks bold."""
    if '<a ' not in s: s = esc(s)   # strings carrying a link are trusted markup from programs.py
    s = re.sub(r'\[([^\]]*)\]', lambda m: f'<span class="ph">[{m.group(1)}]</span>', s)
    s = re.sub(r'\*\*(.+?)\*\*', r'<b>\1</b>', s)
    return s

# ---------- shared data from other pages ----------
def js_array(path, var):
    s = open(os.path.join(ROOT, path), encoding='utf-8').read()
    i = s.index(var); a = s.index('[', i)
    depth = 0
    for k in range(a, len(s)):
        if s[k] == '[': depth += 1
        elif s[k] == ']':
            depth -= 1
            if depth == 0: return json.loads(s[a:k + 1])
PEOPLE = js_array('Giang-vien/index.html', 'var PEOPLE')
STORIES = js_array('Cau-chuyen-hoc-vien/data/list.js', 'window.PSO_STORIES')
GUIDES = js_array('Cam-nang/data/list.js', 'window.PSO_GUIDES')
EVENTS = js_array('Su-kien/data/list.js', 'window.PSO_EVENTS')

# ---------- block renderers ----------
def head(b, extra=''):
    if not b.get('title') and not b.get('eyebrow'): return ''
    eb = f'<span class="eyebrow">{esc(b["eyebrow"])}</span>' if b.get('eyebrow') else ''
    t = f'<h3 class="h3">{txt(b["title"])}</h3>' if b.get('title') else ''
    p = f'<p>{txt(b["lead"])}</p>' if b.get('lead') else ''
    return f'<div class="blk-head"><div class="fade">{eb}{t}{p}</div>{extra}</div>'

def more_link(b):
    m = b.get('more')
    if not m: return ''
    label, target = m
    if target.startswith('#') and not target.startswith('#dang-ky'):
        return f'<a class="link fade d2" href="{target}" data-go="{target[1:]}">{esc(label)}</a>'
    ext = ' target="_blank" rel="noopener"' if target.startswith('http') else ''
    return f'<a class="link fade d2" href="{target}"{ext}>{esc(label)}</a>'

def r_statband(b):
    cards = ''.join(f'<div class="stat fade{" d2" if i % 2 else ""}"><b data-count="{s["n"]}" data-dec="{s.get("dec",0)}" data-pre="{esc(s.get("pre",""))}" data-suf="{esc(s.get("suf",""))}">{esc(s["show"])}</b><span>{txt(s["lb"])}</span></div>' if 'n' in s else f'<div class="stat fade"><b>{esc(s["show"])}</b><span>{txt(s["lb"])}</span></div>' for i, s in enumerate(b['stats']))
    return (f'<div class="statband{" statband--plain" if b.get("plain") else ""}">'   # plain: no coloured frame (user, 2026-11-26)
            f'<span class="eyebrow">{esc(b["eyebrow"])}</span>' + (f'<h3 class="h3">{txt(b["title"])}</h3>' if b.get('title') else '') +
            f'<div class="stats{" stats--5" if len(b["stats"]) == 5 else ""}" style="--n:{len(b["stats"])}">{cards}</div></div>')

def r_feats(b):
    n = b.get('cols', len(b['items']))
    items = ''
    for i, it in enumerate(b['items']):
        num = f'<span class="feat-n">{i+1:02d}</span>' if b.get('numbered') else ''
        body = f'<p>{txt(it["p"])}</p>' if it.get('p') else ''
        items += (f'<div class="feat fade{" d2" if i % 3 == 1 else " d3" if i % 3 == 2 else ""}"><div class="feat-top"><span class="feat-ic" aria-hidden="true">{ic(it.get("ic","spark"))}</span>{num}</div>'
                  f'<h4>{txt(it["h"])}</h4>{body}</div>')
    return head(b, more_link(b)) + f'<div class="feats" style="--n:{n}">{items}</div>' + note(b)

def note(b): return f'<p class="note">{txt(b["note"])}</p>' if b.get('note') else ''

def r_phases(b):
    out, vert = '', b.get('layout') == 'vertical'
    for i, p in enumerate(b['items']):
        chips = ''.join(f'<span>{txt(c)}</span>' for c in p.get('chips', []))
        chips = f'<div class="chips">{chips}</div>' if chips else ''
        subj = ''.join(f'<li><span class="sj-ic" aria-hidden="true">{ic(s[0])}</span><span class="sj-t"><b>{txt(s[1])}</b>{"<small>" + txt(s[2]) + "</small>" if len(s) > 2 else ""}</span></li>' for s in p.get('subjects', []))
        subj = f'<ul class="subjects">{subj}</ul>' if subj else ''
        meta = f'<p class="meta">{txt(p["meta"])}</p>' if p.get('meta') else ''
        end = f'<div class="phase-end">{ic("flag")}<span>{txt(p["end"])}</span></div>' if p.get('end') else ''
        body = f'<p>{txt(p["p"])}</p>' if p.get('p') else ''
        line = ''   # dashed connector removed (user, 2026-11-06)
        ul = ('<ul class="dots">' + ''.join(f'<li>{txt(x)}</li>' for x in p['list']) + '</ul>') if p.get('list') else ''
        ul += ''.join(f'<p>{txt(x)}</p>' for x in p.get('after', []))   # lines that follow the list (Western MBA)
        cls = 'phase' + (' phase--alt' if p.get('alt') else '') + (' phase--accent' if p.get('accent') else '') + (f' phase--{p["tone"]}' if p.get('tone') else '')   # pastel fill per box (user, 2026-12-01)
        d = ' d2' if i == 1 else ' d3' if i == 2 else ''
        if vert:   # number in its own column, content beside it
            out += (f'<div class="{cls} fade{d}"><span class="phase-dot">{i+1}</span><div class="phase-main">'
                    f'<span class="eyebrow">{esc(p["eb"])}</span><h4>{txt(p["h"])}</h4>{body}{meta}{ul}{subj}{chips}{end}</div></div>')
        else:
            out += (f'<div class="{cls} fade{d}"><div class="phase-top"><span class="phase-dot">{i+1}</span><span class="eyebrow">{esc(p["eb"])}</span>{line}</div>'
                    f'<h4>{txt(p["h"])}</h4>{body}{meta}{ul}{subj}{chips}{end}</div>')
    return head(b, more_link(b)) + f'<div class="phases{" phases--v" if vert else ""}" style="--n:{len(b["items"])}">{out}</div>' + note(b)

def r_cards(b):
    n = b.get('cols', len(b['items']))
    out = ''
    for i, c in enumerate(b['items']):
        cls = 'card' + {'royal': ' card--royal', 'peri': ' card--royal card--peri', 'wash': ' card--wash'}.get(c.get('style', ''), '')
        pat = {'royal': '<pso-pattern class="pat-corner" flip reach="1" min-flute="28" base="#4E2A84" light="#A570E5" aria-hidden="true"></pso-pattern>',
               'peri': '<pso-pattern class="pat-corner" flip reach="1" min-flute="28" base="#7473C0" light="#DEE5FF" light-opacity="0.55" aria-hidden="true"></pso-pattern>'}.get(c.get('style'), '')
        img = f'<div class="card-img"><img src="{c["img"]}" alt="" loading="lazy"></div>' if c.get('img') else ''
        eb = f'<span class="eyebrow">{esc(c["eb"])}</span>' if c.get('eb') else ''
        num = ''   # numbers removed (user, 2026-11-06)
        h = f'<h4>{txt(c["h"])}</h4>' if c.get('h') else ''
        big = f'<p class="big">{txt(c["big"])}{"<small>" + txt(c["unit"]) + "</small>" if c.get("unit") else ""}</p>' if c.get('big') else ''
        ps = ''.join(f'<p>{txt(p)}</p>' for p in c.get('ps', []))
        ul = ('<ul class="dots">' + ''.join(f'<li>{txt(x)}</li>' for x in c['list']) + '</ul>') if c.get('list') else ''
        acts = ''
        for a in c.get('acts', []):
            label, target, kind = a[0], a[1], (a[2] if len(a) > 2 else 'secondary')
            go = f' data-go="{target[1:]}"' if target.startswith('#') and target != '#dang-ky' else ''
            ext = ' target="_blank" rel="noopener"' if target.startswith('http') else ''
            k = {'primary': 'btn-primary', 'light': 'btn-light', 'secondary': 'btn-secondary', 'glass': 'btn-secondary'}[kind]
            pre = DL if a[-1] == 'dl' else btn_icon()
            acts += f'<a class="btn btn-sm {k}" href="{target}"{go}{ext}>{pre}{esc(label)}</a>'
        acts = f'<div class="act">{acts}</div>' if acts else ''
        out += f'<div class="{cls} fade{" d2" if i % 2 else ""}">{pat}{num}{img}{eb}{h}{big}{ps}{ul}{acts}</div>'
    return head(b, more_link(b)) + f'<div class="duo" style="--n:{n}">{out}</div>' + note(b)

def r_plans(b):
    out = ''
    for i, p in enumerate(b['items']):
        feat = p.get('feat')
        pat = '<pso-pattern class="pat-corner" flip reach="1" min-flute="28" base="#4E2A84" light="#A570E5" aria-hidden="true"></pso-pattern>' if feat else ''
        out += (f'<div class="plan{" plan--feat" if feat else ""} fade{" d2" if i == 1 else " d3" if i == 2 else ""}">{pat}<p class="plan-lb"><b>{txt(p["h"])}</b>{txt(p.get("lb",""))}</p>'
                f'<p class="plan-val">{"<span>" + txt(p["pre"]) + "</span>" if p.get("pre") else ""}<b>{txt(p["val"])}</b><span>{txt(p["unit"])}</span></p></div>')
    return head(b, more_link(b)) + f'<div class="plans" style="--n:{len(b["items"])}">{out}</div>' + note(b)

# lecturer cards open the profile side panel (Giảng viên page) instead of linking away (user, 2026-12-04); panel built by program.src.js
POP = 'role="button" tabindex="0" aria-haspopup="dialog"'
GRP = {'gv': 'Giảng viên học thuật', 'cg': 'Chuyên gia thực chiến'}

def r_lecturers(b):
    tag = b['tag']
    ppl = [p for p in PEOPLE if tag in p.get('tags', [])][:b.get('max', 8)]
    cards = ''.join(f'<div class="lect lect--pop" {POP} data-g="{GRP.get(p.get("g"), "Giảng viên")}" data-tags="{esc("|".join(p.get("tags", [])))}"><div class="lect-img"><img src="{R}Giang-vien/{p["img"]}" alt="" loading="lazy"></div><div class="lect-txt"><b>{esc(p["n"])}</b><span class="lect-role">{esc(p["t"])}</span></div></div>' for p in ppl)
    ctl = (f'<div class="rail-ctl fade d2"><button class="round-btn" type="button" data-dir="-1" aria-label="Giảng viên trước">{BACK}</button>'
           f'<button class="round-btn" type="button" data-dir="1" aria-label="Giảng viên tiếp theo">{ARROW}</button></div>')
    return f'<div data-rail>{head(b, ctl)}<div class="rail fade">{cards}</div></div>' + f'<div class="more-c"><a class="btn btn-secondary" href="{R}Giang-vien/index.html">Xem tất cả giảng viên</a></div>'

def r_stories(b):
    by = {s['n']: s for s in STORIES}
    out = ''
    for i, name in enumerate(b['names']):
        s = by[name]
        out += (f'<a class="vstory fade{" d2" if i == 1 else " d3" if i == 2 else ""}" href="{R}Cau-chuyen-hoc-vien/chi-tiet.html?cau-chuyen={s["s"]}"><div class="vs-img"><img src="{s["img"] if s["img"].startswith("http") else R + "Cau-chuyen-hoc-vien/" + s["img"]}" alt="" loading="lazy">'
                f'<span class="vs-info"><b>{esc(s["n"])}</b><span>{esc(s["role"])}</span></span></div>'
                f'<div class="vs-meta"><span class="tag {b["tagcls"]}">{esc(b["tag"])}</span><span>{s.get("min", 5)} phút đọc</span></div><h4>“{esc(s["q"])}”</h4></a>')
    return head(b, more_link(b)) + f'<div class="stories" style="--n:{len(b["names"])}">{out}</div>'

def co_html(a):
    """Company line under an alumnus: the partner logo when programs.py gives one, else the name."""
    if a.get('logo'): return f'<span class="co co-logo"><img src="{R}{quote(a["logo"])}" alt="{esc(a["co"])}" loading="lazy"></span>'
    return f'<span class="co">{esc(a["co"])}</span>'

def r_alumni(b):
    out = ''.join(f'<div class="alum fade{" d2" if i % 2 else ""}"><div class="alum-img"><img src="../assets/talent/{a["img"]}" alt="" loading="lazy"></div><div class="alum-txt"><b>{esc(a["n"])}</b><span>{esc(a["role"])}</span>{co_html(a)}</div></div>' for i, a in enumerate(b['items']))
    return head(b, more_link(b)) + f'<div class="alumni">{out}</div>' + note(b)

def r_videos(b):
    out = ''
    for i, v in enumerate(b['items']):
        play = f'<span class="vid-play"><i>{ic("play")}</i>{"Xem video" if v.get("yt") else "Xem bài viết"}</span>'
        inner = f'<div class="vid-img"><img src="{v["img"]}" alt="" loading="lazy">{play}</div><div><h4>{txt(v["h"])}</h4><small>{esc(v["who"])}</small></div>'
        if v.get('yt'): out += f'<button class="vid fade{" d2" if i else ""}" type="button" data-yt="{v["yt"]}">{inner}</button>'
        else: out += f'<a class="vid fade{" d2" if i == 1 else " d3" if i == 2 else ""}" href="{v["url"]}" target="_blank" rel="noopener">{inner}</a>'
    return head(b, more_link(b)) + f'<div class="vids{" vids--wide" if b.get("wide") else ""}">{out}</div>'   # wide: one large video (ACEEP intro)

def r_intakes(b):
    rows_html = ''.join(f'<div><dt>{esc(k)}:</dt><dd>{txt(v)}</dd></div>' for k, v in b['rows'])
    # month labels sit outside the cards, joined by a line (timeline); each card holds "Kỳ n" + the dates
    per = b.get('per', {})   # optional per-intake rows {month: [(label, value)]}
    rows_for = lambda m: ''.join(f'<div><dt>{esc(k)}:</dt><dd>{txt(v)}</dd></div>' for k, v in per[m]) if m in per else rows_html
    # optional: 'labels' {month: 'Tháng 01/2027'}, 'start' {month: 'YYYY-MM-DD'} (program.js badges the next intake), 'kn': False hides "Kỳ n"
    labels, start, kn = b.get('labels', {}), b.get('start', {}), b.get('kn', True)
    out = ''.join(f'<div class="intake fade" data-m="{m}"' + (f' data-start="{start[m]}"' if m in start else '') + f'><div class="intake-t"><b>{esc(labels.get(m, f"Tháng {m}"))}</b></div>'
                  f'<div class="intake-c">' + (f'<span class="intake-m">Kỳ {k}</span>' if kn else '') + f'<dl>{rows_for(m)}</dl></div></div>' for k, m in enumerate(b.get('months', (1, 4, 7, 10)), 1))
    styles = b.get('fact_styles', [])
    rows = ''.join(f'<div class="card{" card--" + styles[i] if i < len(styles) else ""} fade"><span class="eyebrow">{esc(k)}</span><p>{txt(v)}</p></div>' for i, (k, v) in enumerate(b.get('facts', [])))
    rows = f'<div class="duo" style="--n:2;margin-top:12px">{rows}</div>' if rows else ''
    cols = b.get('cols', 4)   # 'cols': 3 → 3 per row (Western MBA, 6 intakes)
    return head(b, more_link(b)) + f'<div class="intakes{" intakes--" + str(cols) if cols != 4 else ""}">{out}</div>' + rows + note(b)

def r_steps(b):
    out = ''.join(f'<li class="step fade"><div><b>{txt(s[0])}</b>{"<p>" + txt(s[1]) + "</p>" if len(s) > 1 and s[1] else ""}</div></li>' for s in b['items'])
    side = ''
    if b.get('side'): side = r_cards({'items': b['side'], 'cols': 1})
    if side:
        return head(b, more_link(b)) + f'<div class="duo" style="--n:2;align-items:start"><ol class="steps">{out}</ol><div>{side}</div></div>' + note(b)
    return head(b, more_link(b)) + f'<ol class="steps" style="--c:{b.get("c",1)}">{out}</ol>' + note(b)

# Filled glyphs for step cards (user, 2026-11-26: "icon dạng fill")
FILLED = {
    'form': '<path d="M6 2h9l5 5v5.6l-2 2V8h-4V4H6v16h5.5l-.4 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z"/><path d="M20.3 13.6l1.1 1.1a1 1 0 0 1 0 1.4L15.6 22H13v-2.6l5.9-5.8a1 1 0 0 1 1.4 0z"/><path d="M8 10h7v2H8zM8 14h4v2H8z"/>',
    'review': '<path fill-rule="evenodd" d="M10 2a8 8 0 0 1 6.32 12.9l5.39 5.39-1.42 1.42-5.39-5.39A8 8 0 1 1 10 2zm0 3a5 5 0 1 0 0 10 5 5 0 0 0 0-10z"/>',
    'letter': '<path d="M3 4h18a1 1 0 0 1 1 1v.7l-10 6.3L2 5.7V5a1 1 0 0 1 1-1zM2 8.1l10 6.3 10-6.3V19a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1z"/>',
    'chat': '<path fill-rule="evenodd" d="M4 3h16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H9.3L4 22v-4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm4 7.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zm4 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zm4 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z"/>',
}
def r_hsteps(b):
    br = lambda h: h.replace(chr(10), '<br>')   # \n in a step title = forced line break
    # items: (title, text[, filled-icon name]); the icon sits top-right, opposite the step number
    fi = lambda s: f'<i class="hstep-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor">{FILLED[s[2]]}</svg></i>' if len(s) > 2 and s[2] else ''
    out = ''.join(f'<li class="hstep fade">{fi(s)}<b>{br(txt(s[0]))}</b>{"<p class=note style=margin:0>" + txt(s[1]) + "</p>" if len(s) > 1 and s[1] else ""}</li>' for s in b['items'])
    return head(b, more_link(b)) + f'<ol class="hsteps" style="--n:{len(b["items"])}">{out}</ol>' + note(b)

def r_checks(b, uid=[0]):
    uid[0] += 1
    out = ''.join(f'<label class="check"><input type="checkbox" name="c{uid[0]}-{i}"><span class="check-box" aria-hidden="true">{CHECK}</span><span>{txt(x)}</span></label>' for i, x in enumerate(b['items']))
    pr = '<button class="btn btn-sm btn-secondary" type="button" data-print><svg class="lead-ic" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M4.5 6V2.5h7V6M4.5 11.5h-2v-5h11v5h-2M4.5 9.5h7v4h-7z"/></svg>In danh sách</button>' if b.get('print') else ''
    return head(b, more_link(b)) + f'<div data-checks><div class="checks fade" style="--c:{b.get("c",2)}">{out}</div><div class="checks-foot"><span data-left-line>Cần hoàn thiện <b data-done></b> giấy tờ</span>{pr}</div></div>' + note(b)

def r_table(b):
    th = ''.join(f'<th scope="col">{c}</th>' for c in b['cols'])
    rows = ''
    for r in b['rows']:
        rows += '<tr>' + f'<th scope="row">{r[0] if r[0].startswith("<") else txt(r[0])}</th>' + ''.join(f'<td>{c if c.startswith("<") else txt(c)}</td>' for c in r[1:]) + '</tr>'
    cg = ('<colgroup>' + ''.join(f'<col style="width:{w}">' if w else '<col>' for w in b['widths']) + '</colgroup>') if b.get('widths') else ''   # optional column widths
    return head(b, more_link(b)) + f'<div class="tbl-wrap{" tbl-wrap--plain" if b.get("plain") else ""} fade"><table class="tbl{" " + b["cls"] if b.get("cls") else ""}">{cg}<thead><tr>{th}</tr></thead><tbody>{rows}</tbody></table></div>' + note(b)

def r_schol(b):
    """Scholarship table grouped by type: each group is a row that expands to its scholarships (user, 2026-12-01).
    Columns: Nhóm học bổng → Học bổng → Giá trị học bổng → Điều kiện."""
    hd = ''.join(f'<span>{esc(c)}</span>' for c in b['cols'])
    groups = ''
    for g in b['groups']:
        rows = ''.join(f'<div class="sch-r"><span class="sch-c0" aria-hidden="true"></span><b class="sch-name">{txt(r[0])}</b><span class="sch-val">{txt(r[1])}</span><p class="sch-cond">{txt(r[2])}</p></div>' for r in g['rows'])
        groups += (f'<div class="sch-g"><button class="sch-btn" type="button" aria-expanded="false"><span class="tag-tone {g["tone"]}">{esc(g["name"])}</span>'
                   f'<span class="sch-n">{len(g["rows"]):02d} học bổng</span><span class="toggle" aria-hidden="true"></span></button>'
                   f'<div class="sch-body"><div>{rows}</div></div></div>')
    return head(b, more_link(b)) + f'<div class="sch fade"><div class="sch-head" aria-hidden="true">{hd}</div>{groups}</div>' + note(b)

def faq_items(items):
    out = ''
    for q, a in items:
        out += (f'<div class="faq-item"><button class="faq-q" type="button" aria-expanded="false">{txt(q)}<span class="toggle" aria-hidden="true"></span></button>'
                f'<div class="faq-a"><div><p>{txt(a)}</p></div></div></div>')
    return f'<div class="faq fade">{out}</div>'

def r_faq(b):
    if b.get('groups'):
        g = ''.join(f'<div class="faq-group"><span class="eyebrow">{esc(name)}</span>{faq_items(items)}</div>' for name, items in b['groups'])
        return head(b, more_link(b)) + f'<div class="faq-groups">{g}</div>'
    return head(b, more_link(b)) + faq_items(b['items'])

def r_nets(b):
    out = ''
    for i, n in enumerate(b['items']):
        logo = f'<img src="{R}{n["logo"]}" alt="{esc(n["h"])}">' if n.get('logo') else f'<span class="wm">{esc(n["h"])}</span>'
        out += f'<a class="net fade{" d2" if i == 1 else " d3" if i == 2 else ""}" href="{n["href"]}"><span class="net-logo">{logo}</span><div><h4>{esc(n["h"])}</h4><p>{txt(n["p"])}</p></div></a>'
    return head(b, more_link(b)) + f'<div class="nets">{out}</div>'

def r_schools(b):
    out = ''
    for i, s in enumerate(b['items']):
        out += (f'<a class="school fade{" d2" if i == 1 else " d3" if i == 2 else ""}" href="#{s["go"]}" data-go="{s["go"]}"><div class="school-img"><img src="{s["img"]}" alt="" loading="lazy"><span class="tag tag-glass">{esc(s["country"])}</span></div>'
                f'<span class="school-logo"><img src="{R}{s["logo"]}" alt="{esc(s["name"])}"></span><div class="school-txt"><b>{esc(s["name"])}</b><span>{txt(s["p"])}</span></div></a>')
    return head(b, more_link(b)) + f'<div class="schools">{out}</div>' + note(b)

def r_route(b):
    a, c = b['from'], b['to']
    def side(p, k):
        pins = ''.join(f'<li>{ic("pin")}<span>{txt(x)}</span></li>' for x in p.get('pins', []))
        pins = f'<ul class="pins">{pins}</ul>' if pins else ''
        if p.get('campuses'):   # campus cards with a photo (brief 3.0 "kèm hình", 2026-11-25); None = photo still to come
            cards = ''.join(f'<li class="campus"><span class="campus-img">' + (f'<img src="{img}" alt="" loading="lazy">' if img else '<span class="ph">[Ảnh campus - cần bổ sung]</span>')
                            + f'</span><span class="campus-t"><b>{txt(name)}</b><span>{txt(addr)}</span></span></li>' for img, name, addr in p['campuses'])
            pins = f'<ul class="campuses">{cards}</ul>'
        return (f'<div class="phase{" phase--alt" if k else ""} fade{" d2" if k else ""}"><div class="phase-top"><span class="phase-dot">{k+1}</span><span class="eyebrow">{esc(p["eb"])}</span></div>'
                f'<h4>{txt(p["h"])}</h4>{"<p>" + txt(p["p"]) + "</p>" if p.get("p") else ""}{pins}{"<p class=meta>" + txt(p["meta"]) + "</p>" if p.get("meta") else ""}</div>')
    mid = f'<div class="route-mid" aria-hidden="true"><span>{ic("plane")}</span></div>'
    return head(b, more_link(b)) + f'<div class="route">{side(a,0)}{mid}{side(c,1)}</div>' + note(b)

def r_quick(b):
    out = ''.join(f'<div class="qf fade"><span class="lb">{esc(k)}</span><b>{txt(v)}</b></div>' for k, v in b['items'])
    return head(b, more_link(b)) + f'<div class="quick" style="--n:{b.get("cols", len(b["items"]))}">{out}</div>' + note(b)

def r_schoolhero(b):
    # photo only: logo and eyebrow removed (user, 2026-11-26)
    return (f'<div class="school-hero fade"><img class="bg" src="{b["img"]}" alt="{esc(b["name"])}" loading="lazy">'
            f'{"<p>" + txt(b["p"]) + "</p>" if b.get("p") else ""}</div>')

def r_calc(b):
    return (head(b, more_link(b)) + f'<div class="calc" data-calc="{b["fee"]}"><div class="calc-in fade"><div class="calc-row"><span class="lb">Học phí</span><output>{esc(b["fee_show"])}</output></div>'
            f'<div><div class="calc-row" style="margin-bottom:12px"><label class="lb" for="calc-r">Kỳ hạn trả góp</label><output data-months></output></div>'
            f'<input class="range" id="calc-r" type="range" min="{b["min"]}" max="{b["max"]}" step="1" value="{b["value"]}"><div class="ticks" aria-hidden="true"><span>{b["min"]} tháng</span><span>24 tháng</span><span>{b["max"]} tháng</span></div></div></div>'
            f'<div class="card card--royal calc-out fade d2"><pso-pattern class="pat-corner" flip reach="1" min-flute="28" base="#4E2A84" light="#A570E5" aria-hidden="true"></pso-pattern>'
            f'<span class="eyebrow">Mỗi tháng trả (minh họa, 0% lãi suất)</span><p class="big"><span data-monthly></span><small>đ/tháng</small></p>'
            f'<ul class="dots">{"".join("<li>" + txt(x) + "</li>" for x in b["facts"])}</ul></div></div>' + note(b))

def r_guides(b):
    by = {g['s']: g for g in GUIDES}
    out = ''
    for i, slug in enumerate(b['slugs']):
        g = by[slug]
        out += (f'<a class="hpost fade{" d2" if i % 2 else ""}" href="{R}Cam-nang/bai-viet.html?bai={slug}"><div class="hpost-img"><img src="{g["img"]}" alt="" loading="lazy"></div>'
                f'<div class="hpost-body"><div class="hpost-meta"><span class="tag tag-wash">{esc(g["src"])}</span><span>{esc(g["d"])}</span></div><h4>{esc(g["t"])}</h4></div></a>')
    return head(b, more_link(b)) + f'<div class="hposts" style="--n:{len(b["slugs"])}">{out}</div>'

def r_ptable(b):
    """Programme structure table (psomba.com layout): phase headers spanning their columns, a block header per column,
       then each column's line, subjects and notes. Cells are placed by grid row/column on desktop; the source order is
       the phone reading order (phase › its blocks' head + body)."""
    def cell(i, c):
        ul = '<ul class="dots">' + ''.join(f'<li>{txt(x)}</li>' for x in c.get('list', [])) + '</ul>' if c.get('list') else ''
        notes = ''.join(f'<p class="pt-note">{txt(x)}</p>' for x in c.get('notes', []))
        em = ('<ul class="pt-em">' + ''.join(f'<li>{txt(x)}</li>' for x in c['em']) + '</ul>') if c.get('em') else ''
        return (f'<div class="pt-head" style="--c:{i + 1}">{txt(c["h"])}</div>'
                f'<div class="pt-body" style="--c:{i + 1}"><p>{txt(c["p"])}</p>{ul}{notes}{em}</div>')
    out, col = '', 0
    for label, span in b['phases']:
        out += f'<div class="pt-phase" style="--c:{col + 1};--s:{span}">{esc(label)}</div>'
        out += ''.join(cell(i, b['cols'][i]) for i in range(col, col + span)); col += span
    return head(b, more_link(b)) + f'<div class="ptable fade" style="--n:{len(b["cols"])}">{out}</div>'

QMARK = '<svg class="mark" viewBox="0 0 40 40" fill="currentColor" aria-hidden="true"><path d="M17 10c-6.1 1.5-10 6.4-10 13v8h11V20h-6c.3-3.7 2.4-6.2 6.3-7.3zM34 10c-6.1 1.5-10 6.4-10 13v8h11V20h-6c.3-3.7 2.4-6.2 6.3-7.3z"/></svg>'
def r_message(b):
    """Leader message (Về PSO "team" look, user 2026-11-26): one dark quote card with the portrait inset on the left,
       then the mark, text, name + role."""
    ps = ''.join(f'<p>{txt(x)}</p>' for x in b['ps'])
    return (head(b, more_link(b)) + f'<figure class="msg-quote fade"><div class="msg-photo"><img src="{b["img"]}" alt="{esc(b["name"])}" loading="lazy"></div>'
            f'<div class="msg-txt">{QMARK}<blockquote>{ps}</blockquote>'
            f'<figcaption><b>{esc(b["name"])}</b><span>{esc(b["role"])}</span></figcaption></div></figure>')

def r_events(b):
    """Event cards (same card as the guides) from the Sự kiện data: the n most recent by start time, newest first."""
    evs = sorted(EVENTS, key=lambda e: e.get('at', ''), reverse=True)[:b.get('n', 3)]
    out = ''
    for i, e in enumerate(evs):
        d = e.get('at', '')[:10].split('-'); day = f'{d[2]}/{d[1]}/{d[0]}' if len(d) == 3 else ''
        out += (f'<a class="hpost fade{" d2" if i == 1 else " d3" if i == 2 else ""}" href="{R}Su-kien/chi-tiet.html?su-kien={e["id"]}"><div class="hpost-img"><img src="{e["img"]}" alt="" loading="lazy"></div>'
                f'<div class="hpost-body"><div class="hpost-meta"><span class="tag {"tag-s-webinar" if e.get("s", "").startswith("Webinar") else "tag-wash"}">{esc(e.get("s", "Sự kiện"))}</span><span>{day}</span></div><h4>{esc(e["t"])}</h4></div></a>')
    return head(b, more_link(b)) + f'<div class="hposts" style="--n:{len(evs)}">{out}</div>'

def r_band(b):
    """CTA band. variant (design-system "CTA Band" A-F, approved 2026-11-09):
       None = A Violet wash (style='royal' = Royal) · 'advisor' = B Light Blue + contact line · 'strip' = C ruled, no fill ·
       'center' = D Royal centred, mirrored pattern edges · 'photo' = E photo + text · 'topics' = F question + topic chips."""
    v = b.get('variant')
    acts = ''
    for a in b.get('acts', []):
        label, target, kind = a[0], a[1], a[2]
        go = f' data-go="{target[1:]}"' if target.startswith('#') and target != '#dang-ky' else ''
        ext = ' target="_blank" rel="noopener"' if target.startswith('http') else ''
        if kind == 'link':
            acts += f'<a class="link" href="{target}"{go}{ext}>{esc(label)}</a>'; continue
        k = {'primary': 'btn-primary', 'light': 'btn-light', 'secondary': 'btn-secondary', 'glass': 'btn-secondary', 'deep': 'btn-deep'}[kind]
        pre = DL if a[-1] == 'dl' else btn_icon()
        acts += f'<a class="btn{" btn-sm" if v == "strip" else ""} {k}" href="{target}"{go}{ext}>{pre}{esc(label)}</a>'
    eb = f'<span class="eyebrow">{esc(b["eyebrow"])}</span>' if b.get('eyebrow') else ''
    p = ''.join(f'<p>{txt(x)}</p>' for x in b.get('ps', []))
    if b.get('contact'):   # contact line with icons (user, 2026-11-26): optional name, then (icon, label, href) links
        c = b['contact']
        p += ('<div class="cb-contact">' + (f'<b>{txt(c["name"])}</b>' if c.get('name') else '')
              + ''.join(f'<a href="{href}">{ic(icn)}<span>{txt(label)}</span></a>' for icn, label, href in c['links']) + '</div>')
    h = f'<h3 class="h3">{txt(b["title"])}</h3>'
    if v == 'advisor':
        who = b.get('who')
        who = f'<p class="cb-who"><b>{txt(who[0])}</b><span>{contact_links(txt(who[1]))}</span></p>' if who else ''
        return f'<div class="cband cb-advisor fade"><div class="cband-txt">{eb}{h}{p}{who}</div><div class="acts">{acts}</div></div>'
    if v == 'strip':   # C1 Capsule; tone='deep' = C2 Fluted Deep (user, 2026-11-27)
        deep = b.get('tone') == 'deep'
        pat = '<pso-pattern class="cb-strip-pat" flip reach="1" min-flute="28" base="#260841" light="#A570E5" aria-hidden="true"></pso-pattern>' if deep else ''
        a2 = acts.replace('btn-primary', 'btn-light') if deep else acts
        return (f'<div class="cb-strip{" cb-strip--deep on-dark" if deep else ""} fade">{pat}<div class="cb-strip-q"><i aria-hidden="true">{ic(b.get("ic", "chat"))}</i><div>{h}{p}</div></div>'
                f'<div class="acts">{a2}</div></div>')
    if v == 'center':
        pats = ('<pso-pattern class="cb-edge l" min-flute="28" base="#4E2A84" light="#A570E5" aria-hidden="true"></pso-pattern>'
                '<pso-pattern class="cb-edge r" flip min-flute="28" base="#4E2A84" light="#A570E5" aria-hidden="true"></pso-pattern>')
        stats = ''.join(f'<div class="cb-stat"><b>{esc(f["v"])}</b><span>{esc(f["l"])}</span></div>' for f in b.get('figs', []))
        stats = f'<div class="cb-stats">{stats}</div>' if stats else ''   # figures merged into the band (user, 2026-11-26)
        return f'<div class="cband cb-center on-dark fade">{pats}{eb}{h}{p}{stats}<div class="acts">{acts}</div></div>'
    if v == 'photo':
        return (f'<div class="cband cb-photo fade"><div class="cb-photo-img"><img src="{b["img"]}" alt="" loading="lazy"></div>'
                f'<div class="cband-txt">{eb}{h}{p}<div class="acts">{acts}</div></div></div>')
    if v == 'topics':
        chips = ''.join(f'<a href="{href}">{esc(t)}{ARROW}</a>' for t, href in b['topics'])
        return (f'<div class="cband cb-topics fade"><div class="cb-topics-top"><div class="cband-txt">{eb}{h}{p}</div><div class="acts">{acts}</div></div>'
                f'<div class="cb-chips">{chips}</div></div>')
    if b.get('style') == 'global':   # PSO Global sub-brand band (user, 2026-11-26): red→royal gradient, white PSO Global logo, no PSO pattern
        logo = f'<img class="cb-logo" src="{R}assets/Logo/PSOGlobal.svg" alt="PSO Global">'
        return f'<div class="cband cband--global on-dark fade"><div class="cband-txt">{logo}{eb}{h}{p}</div><div class="acts">{acts}</div></div>'
    if b.get('style') == 'blue':   # Light Blue band, Periwinkle pattern light (DS roles) - user, 2026-11-26
        pat = '<pso-pattern class="pat-corner" flip reach="1" min-flute="28" base="#DEE5FF" light="#7473C0" light-opacity="0.55" aria-hidden="true"></pso-pattern>'
        return f'<div class="cband cband--blue fade">{pat}<div class="cband-txt">{eb}{h}{p}</div><div class="acts">{acts}</div></div>'
    royal = b.get('style') == 'royal'
    pat = ('<pso-pattern class="pat-corner" flip reach="1" min-flute="28" base="#4E2A84" light="#A570E5" aria-hidden="true"></pso-pattern>' if royal else   # design-system roles: CTA band · Royal / · Violet
           '<pso-pattern class="pat-corner" flip reach="1" min-flute="28" base="#EEE5F7" light="#A570E5" light-opacity="0.55" aria-hidden="true"></pso-pattern>')
    return f'<div class="cband{" cband--royal on-dark" if royal else ""} fade">{pat}<div class="cband-txt">{eb}{h}{p}</div><div class="acts">{acts}</div></div>'

# ---------- non-card layouts (2026-11-09): attributes, lists and sequences read better without boxes ----------
def acts_html(acts, cls='btn-sm'):
    out = ''
    for a in acts or []:
        label, target, kind = a[0], a[1], (a[2] if len(a) > 2 else 'secondary')
        go = f' data-go="{target[1:]}"' if target.startswith('#') and target != '#dang-ky' else ''
        ext = ' target="_blank" rel="noopener"' if target.startswith('http') else ''
        k = {'primary': 'btn-primary', 'light': 'btn-light', 'secondary': 'btn-secondary', 'glass': 'btn-secondary'}[kind]
        pre = DL if a[-1] == 'dl' else btn_icon()
        out += f'<a class="btn {cls} {k}" href="{target}"{go}{ext}>{pre}{esc(label)}</a>'
    return out

def r_points(b):
    """Reasons, conditions, perks as design-system Feature Cards (.feat): icon tile, h6 title, optional b2-bold sub line,
       b2 text, optional dotted list. The ruled feature row (.pts) was removed site-wide (user, 2026-11-27); 'cards' is ignored."""
    n = b.get('cols', len(b['items']))
    out = ''
    for i, it in enumerate(b['items']):
        sub = f'<span class="pt-sub">{txt(it["sub"]).replace(chr(10), "<br>")}</span>' if it.get('sub') else ''
        body = f'<p>{txt(it["p"])}</p>' if it.get('p') else ''
        out += (f'<div class="feat fade{" d2" if i % 3 == 1 else " d3" if i % 3 == 2 else ""}"><div class="feat-top"><span class="feat-ic" aria-hidden="true">{ic(it.get("ic", "spark"))}</span></div>'
                f'<div class="feat-txt"><h4>{txt(it["h"])}</h4>{sub}{body}{dots(it.get("list"))}</div></div>')
    return head(b, more_link(b)) + f'<div class="feats" style="--n:{n}">{out}</div>' + note(b)

def r_rows(b):
    """Key-value rows (label left, content right, hairline dividers): requirements, fees, formats, school details."""
    out = ''
    for r in b['items']:
        body = ''
        if r.get('big'): body += f'<p class="rw-big">{txt(r["big"])}{"<small>" + txt(r["unit"]) + "</small>" if r.get("unit") else ""}</p>'
        body += ''.join(f'<p>{txt(p)}</p>' for p in r.get('ps', []))
        if r.get('list'): body += '<ul class="dots">' + ''.join(f'<li>{txt(x)}</li>' for x in r['list']) + '</ul>'
        if r.get('acts'): body += f'<div class="rw-act">{acts_html(r["acts"])}</div>'
        sub = f'<span>{txt(r["sub"])}</span>' if r.get('sub') else ''
        pic = f'<img class="rw-img" src="{r["img"]}" alt="{esc(r["k"])}" loading="lazy">' if r.get('img') else ''   # optional portrait above the label
        out += f'<div class="rw fade"><div class="rw-k">{pic}<b>{txt(r["k"])}</b>{sub}</div><div class="rw-v">{body}</div></div>'
    vid = ''
    if b.get('video'):   # optional player under the rows (src, poster, label)
        src, poster, label = b['video']
        vid = (f'<div class="vplayer fade"><video controls preload="none" playsinline poster="{poster}" aria-label="{esc(label)}">'
               f'<source src="{src}" type="video/mp4"></video></div>')
    return head(b, more_link(b)) + f'<div class="rws">{out}</div>' + vid + note(b)

def r_curriculum(b):
    """Curriculum by phase. With photos (2026-11-09): one balanced row per phase - photo + phase heading on the left,
    the subjects in two ruled columns on the right (numbering restarts per phase). Without photos: plain columns."""
    if all(c.get('img') for c in b['items']):
        rows = ''
        for c in b['items']:
            lis = ''.join(f'<li><span class="cu-n">{n:02d}</span><span>{txt(x)}</span></li>' for n, x in enumerate(c['list'], 1))
            right = f'<ol class="cur-list">{lis}</ol>'
            if c.get('sub'):   # a sub-group inside the phase, numbering continues (PSO MBA projects in Giai đoạn 2, user 2026-12-01)
                sb = c['sub']; k = len(c['list'])
                slis = ''.join(f'<li><span class="cu-n">{n:02d}</span><span>{txt(x)}</span></li>' for n, x in enumerate(sb['list'], k + 1))
                right += (f'<div class="cur-sub"><span class="eyebrow">{esc(sb["eb"])}</span><h5>{txt(sb["h"])}</h5>'
                          f'{"<p>" + txt(sb["p"]) + "</p>" if sb.get("p") else ""}</div><ol class="cur-list">{slis}</ol>')
            if c.get('box'):   # soft explainer box under the list (Practice Component, user 2026-12-01)
                bx = c['box']; right += f'<div class="cur-box"><b>{txt(bx["h"])}</b><p>{txt(bx["p"])}</p></div>'
            rows += (f'<div class="cur fade"><div class="cur-l"><span class="eyebrow">{esc(c["eb"])}</span><h4>{txt(c["h"])}</h4>'
                     f'{"<p>" + txt(c["p"]) + "</p>" if c.get("p") else ""}<div class="cur-img"><img src="{c["img"]}" alt="" loading="lazy"></div></div>'   # heading first, photo under it (user, 2026-11-09)
                     f'<div class="cur-r">{right}</div></div>')
        return head(b, more_link(b)) + f'<div class="curs">{rows}</div>' + note(b)
    cols = ''
    for c in b['items']:
        lis = ''.join(f'<li><span class="cu-n">{n:02d}</span><span>{txt(x)}</span></li>' for n, x in enumerate(c['list'], 1))   # numbering restarts per column
        cols += (f'<div class="cu fade"><span class="eyebrow">{esc(c["eb"])}</span>{"<h4>" + txt(c["h"]) + "</h4>" if c.get("h") else ""}'
                 f'{"<p>" + txt(c["p"]) + "</p>" if c.get("p") else ""}<ol>{lis}</ol></div>')
    return head(b, more_link(b)) + f'<div class="cus" style="--n:{len(b["items"])}">{cols}</div>' + note(b)

def r_statement(b):
    """Big statement on the left, a ruled list of supporting items on the right (method, philosophy)."""
    items = ''.join(f'<li><span class="stm-ic" aria-hidden="true">{ic(it[2] if len(it) > 2 else "spark")}</span><div><b>{txt(it[0])}</b><p>{txt(it[1])}</p></div></li>'
                    for it in b['items'])   # icon slides in on hover; text size never changes
    return head(b, more_link(b)) + (f'<div class="stm fade"><div class="stm-l"><span class="eyebrow">{esc(b.get("kicker", ""))}</span>'
                                    f'<p class="stm-q">{txt(b["quote"])}</p>' + (f'<img class="stm-badge" src="{b["img"]}" alt="{esc(b.get("img_alt", ""))}" loading="lazy">' if b.get('img') else '') + f'</div><ul class="stm-r">{items}</ul></div>') + note(b)

def r_split(b):
    """Image + text rows, alternating sides (training model, programme parts)."""
    out = ''
    for i, it in enumerate(b['items']):
        ps = ''.join(f'<p>{txt(p)}</p>' for p in it.get('ps', []))
        out += (f'<div class="spl{" spl--rev" if i % 2 else ""} fade"><div class="spl-img"><img src="{it["img"]}" alt="" loading="lazy"></div>'
                f'<div class="spl-txt"><span class="eyebrow">{esc(it["eb"])}</span><h4>{txt(it["h"])}</h4>{ps}</div></div>')
    return head(b, more_link(b)) + f'<div class="spls">{out}</div>' + note(b)

def r_linkrows(b):
    """Link list rows: logo | title + line | arrow, on hairlines (community links)."""
    out = ''
    for n in b['items']:
        logo = f'<img src="{R}{n["logo"]}" alt="">' if n.get('logo') else f'<span class="wm">{esc(n.get("wm", n["h"]))}</span>'   # wm: wordmark text other than the title
        out += (f'<a class="lr fade" href="{n["href"]}"{ext_attr(n["href"])}><span class="lr-logo">{logo}</span><span class="lr-txt"><b>{esc(n["h"])}</b><span>{txt(n["p"])}</span></span>'
                f'<span class="lr-go" aria-hidden="true">{EXT if n["href"].startswith("http") else ARROW}</span></a>')
    return head(b, more_link(b)) + f'<div class="lrs">{out}</div>' + note(b)

def r_figs(b):
    """Figures in a ruled strip (no boxes): label above, big figure, optional line below."""
    # cards: True → each figure in its own card; item 'tone' = wash | blue | pink (user, 2026-11-26)
    out = ''.join(f'<div class="fg fade{" fg--" + f["tone"] if f.get("tone") else ""}"><h6 class="fg-l">{txt(f["l"])}</h6><b>{txt(f["v"])}{"<small>" + txt(f["unit"]) + "</small>" if f.get("unit") else ""}</b>'
                  f'{"<span class=fg-s>" + txt(f["s"]) + "</span>" if f.get("s") else ""}</div>' for f in b['items'])
    return head(b, more_link(b)) + f'<div class="fgs{" fgs--2" if b.get("cols") == 2 else ""}{" fgs--cards" if b.get("cards") else ""}" style="--n:{b.get("cols", len(b["items"]))}">{out}</div>' + note(b)

def r_html(b): return b['html']

def r_lects(b):
    """Lecture Card grid from a fixed list (name, role, optional photo); no photo → initials in the photo slot (user, 2026-11-26)."""
    def ini(n): return ''.join(w[0] for w in n.replace('Dr.', '').replace('TS.', '').split()[-2:]).upper()
    link = b.get('link', True)   # False: not in the Giảng viên directory → plain card, no hover (certificate pages)
    tg = ('div', f' {POP} data-g="{esc(b.get("group", "Giảng viên"))}"') if link else ('div', '')
    cards = ''.join(f'<{tg[0]} class="lect{" lect--pop" if link else " lect--static"} fade"{tg[1]}><div class="lect-img">'
                    + (f'<img src="{p["img"]}" alt="" loading="lazy">' if p.get('img') else f'<span class="lect-ini" aria-hidden="true">{esc(ini(p["n"]))}</span>')
                    + f'</div><div class="lect-txt"><b>{esc(p["n"])}</b>' + (f'<span class="lect-role">{esc(p["role"])}</span>' if p.get('role') else '') + dots(p.get('list'), 'dots lect-list') + (f'<span class="tags">' + ''.join(f'<span class="tag tag-wash">{esc(t)}</span>' for t in p['tags']) + '</span>' if p.get('tags') else '') + f'</div></{tg[0]}>' for p in b['items'])
    return head(b, more_link(b)) + f'<div class="lgrid" style="--n:{b.get("cols", 3)}">{cards}</div>' + note(b)

def r_text(b):
    """Eyebrow / title, then plain paragraphs (no row frame)."""
    cards = ''.join(f'<li class="ccard"><span class="ccard-img"><img src="{img}" alt="" loading="lazy"></span><span class="campus-t"><b>{txt(name)}</b><span>{txt(addr)}</span></span></li>'
                    for img, name, addr in b.get('campuses', []))   # optional campus photo cards (user, 2026-11-27)
    cards = f'<ul class="ccards fade">{cards}</ul>' if cards else ''
    return head(b, more_link(b)) + '<div class="txtblk fade">' + ''.join(f'<p>{txt(x)}</p>' for x in b['ps']) + '</div>' + cards + note(b)

# ---------- certificate components (PSO Professional Certificate pages, 2026-11-27) ----------
# The source pages show these as pictures (ACCA level infographic, CGMA pillar chart, CIM Level 4 structure, ACCA resource
# wheel); here they are rebuilt in HTML/CSS so the text is real, sharp at any size and follows the design-system tokens.
EXT = '<svg viewBox="0 0 16 16" fill="none"><path d="M5 11 11 5M6 4.5h5.5V10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>'
def go_tile(href):
    return f'<span class="go-tile" aria-hidden="true">{EXT if href.startswith("http") else ARROW}</span>'
def ext_attr(href): return ' target="_blank" rel="noopener"' if href.startswith('http') else ''
def dots(items, cls='dots'): return f'<ul class="{cls}">' + ''.join(f'<li>{txt(x)}</li>' for x in items) + '</ul>' if items else ''

def r_ladder(b):
    """Qualification ladder: levels rise left → right like stairs. Each column = entry note (fixed slot, so the stairs stay
       even) + level card standing on a common baseline; optional goal column and base band. cur = the level of this page."""
    steps, cur = b['steps'], b.get('cur')
    n, has_entry = len(steps), any(s.get('entry') for s in steps)
    out = ''
    for i, s in enumerate(steps):
        is_cur = s.get('key') == cur and cur
        tag = 'a' if s.get('href') and not is_cur else 'div'
        href = f' href="{s["href"]}"{ext_attr(s["href"])}' if tag == 'a' else ''
        grp = ''.join(f'<p class="lad-gl">{esc(g)}</p>{dots(xs)}' for g, xs in s.get('groups', []))
        slot = (f'<div class="lad-slot">' + (f'<p class="lad-entry">{txt(s["entry"])}</p>' if s.get('entry') else '') + '</div>') if has_entry else ''
        out += (f'<div class="lad-col fade" style="--c:{i + 1};--i:{i}">{slot}'
                f'<{tag} class="lad-step{" is-cur" if is_cur else ""}{" is-link" if tag == "a" else ""}"{href}>'
                f'<span class="lad-eb">{esc(s["eb"])}{"<span>" + txt(s["req"]) + "</span>" if s.get("req") else ""}</span>'
                f'<h4>{txt(s["h"])}</h4>{"<p class=lad-sub>" + txt(s["sub"]) + "</p>" if s.get("sub") else ""}{"<p>" + txt(s["p"]) + "</p>" if s.get("p") else ""}'
                f'{dots(s.get("list"))}{grp}{"<p class=lad-award>" + txt(s["award"]) + "</p>" if s.get("award") else ""}'
                + (f'<span class="lad-here">{esc(b.get("here", "Khóa học này"))}</span>' if is_cur else '')
                + (go_tile(s['href']) if tag == 'a' and not b.get('no_arrow') else '') + f'</{tag}></div>')   # no_arrow: the whole card is the link, no arrow tile (CIM, user 2026-12-08)
    # one row under the levels: requirement (5/12) + goal (7/12) showing the whole certificate (user, 2026-11-27)
    g, bs = b.get('goal'), b.get('base')
    goal = (f'<div class="lad-goal fade"><div class="lad-goal-txt"><span class="lad-goal-ic" aria-hidden="true">{ic("award")}</span><h4>{txt(g["h"])}</h4><p>{txt(g["p"])}</p></div>'
            + (f'<figure class="lad-cert"><img src="{g["img"]}" alt="{esc(g.get("img_alt", "Mẫu chứng nhận hội viên"))}" loading="lazy"></figure>' if g.get('img') else '') + '</div>') if g else ''
    base = (f'<div class="lad-base fade"><span class="lad-base-ic" aria-hidden="true">{ic(bs.get("ic", "calendar"))}</span><div><b>{txt(bs["h"])}</b><p>{txt(bs["p"])}</p></div></div>') if bs else ''
    row = f'<div class="lad-row{" lad-row--2" if (g and bs) else ""}">{base}{goal}</div>' if (g or bs) else ''
    return head(b, more_link(b)) + f'<div class="qladder{" qladder--stairs" if b.get("stairs") else ""}" style="--n:{n}"><div class="lad-grid">{out}{row}</div></div>' + note(b)

def r_pillars(b):
    """CGMA pathway (CIMA chart rebuilt in code): one band per level, read top (Strategic) → bottom (Certificate);
       each level stacks its award, case-study exam and the three pillar subjects; a rail on the right = lifelong learning."""
    tone = ['e', 'p', 'f']
    lv = ''
    for L in b['levels']:
        rows = ''
        for r in L['rows']:
            k = r[0]
            if k == 'award':
                rows += f'<div class="pil-award"><span class="pil-k">Award</span><b>{txt(r[1])}</b>{"<p>" + txt(r[2]) + "</p>" if len(r) > 2 else ""}</div>'
            elif k in ('per', 'case'):
                rows += f'<div class="pil-bar pil-{k}">{txt(r[1])}</div>'
            elif k == 'subj':
                rows += '<div class="pil-subj">' + ''.join(f'<div class="pil-s pil-s--{tone[j]}"><b>{esc(c)}</b><span>{txt(nm)}</span></div>' for j, (c, nm) in enumerate(r[1])) + '</div>'
            elif k == 'full':
                rows += f'<div class="pil-s pil-s--full"><b>{esc(r[1][0])}</b><span>{txt(r[1][1])}</span></div>'
            elif k == 'labels':
                rows += '<div class="pil-labels" aria-hidden="true">' + ''.join(f'<span>{esc(x)}</span>' for x in r[1]) + '</div>'
        lv += f'<div class="pil-lv fade"><div class="pil-name"><span class="eyebrow">{esc(L["eb"])}</span><b>{esc(L["name"])}</b></div><div class="pil-rows">{rows}</div></div>'
    rail = f'<div class="pil-rail" aria-hidden="true"><span>{esc(b["rail"])}</span></div>' if b.get('rail') else ''
    return head(b, more_link(b)) + f'<div class="pil">{rail}<div class="pil-lvs">{lv}</div></div>' + note(b)

def r_modmap(b):
    """Module map (CIM Level 4 structure): step label | module tiles; electives in a dashed group; '+' between steps, '=' result."""
    out = ''
    for i, s in enumerate(b['steps']):
        if i: out += '<div class="mm-join" aria-hidden="true"><span>+</span></div>'
        mods = ''.join(f'<div class="mm-mod"><b>{txt(nm)}</b><span>{txt(cr)}</span></div>' for nm, cr in s['mods'])
        out += (f'<div class="mm-row fade"><div class="mm-k"><b>{esc(s["k"])}</b><span>{esc(s["t"])}</span></div>'
                f'<div class="mm-mods{" mm-mods--el" if s.get("elective") else ""}" style="--n:{len(s["mods"])}">{mods}</div></div>')
    res = f'<div class="mm-join" aria-hidden="true"><span>=</span></div><div class="mm-row fade"><div class="mm-k"><b>{esc(b.get("res_k", "Kết quả"))}</b></div><div class="mm-res">{ic("award")}<b>{txt(b["result"])}</b></div></div>' if b.get('result') else ''
    return head(b, more_link(b)) + f'<div class="mm">{out}{res}</div>' + note(b)

def r_res(b):
    """Resource wheel (ACCA study support) as a donut + grouped lists; segment size = number of tools in the group."""
    gs = b['groups']; total = sum(len(g['items']) for g in gs)
    stops, at = [], 0.0
    for g in gs:
        a = at; at += len(g['items']) / total * 100
        stops.append(f'var(--{g["tone"]}) {a:.2f}% {at - .6:.2f}%, transparent {at - .6:.2f}% {at:.2f}%')
    donut = f'<div class="res-donut fade" style="--g:conic-gradient({", ".join(stops)})" role="img" aria-label="{total} công cụ hỗ trợ học tập, chia 3 nhóm"><div><b>{total}</b><span>{esc(b.get("unit", "công cụ hỗ trợ"))}</span></div></div>'
    cols = ''.join(f'<div class="res-g res-g--{g["tone"]} fade"><div class="res-gh"><i aria-hidden="true"></i><b>{txt(g["h"])}</b><span class="tag">{len(g["items"])}</span></div>{dots(g["items"], "dots res-list" + (" res-list--2" if len(g["items"]) > 6 else ""))}</div>' for g in gs)
    return head(b, more_link(b)) + f'<div class="res">{donut}<div class="res-gs">{cols}</div></div>' + note(b)

def mod_card(m):
    tags = ''.join(f'<span class="tag{" tag-wash" if j == 0 and m.get("open") else ""}">{esc(t)}</span>' for j, t in enumerate(m.get('tags', [])))
    meta = ''.join(f'<div><dt>{esc(k)}</dt><dd>{txt(v)}</dd></div>' for k, v in m.get('meta', []))
    meta = f'<dl class="mod-meta">{meta}</dl>' if meta else ''
    ps = ''.join(f'<p>{txt(p)}</p>' for p in m.get('ps', []))
    lst = (f'<div class="mod-lst">{"<p class=mod-lt>" + esc(m["lt"]) + "</p>" if m.get("lt") else ""}{dots(m["list"])}</div>') if m.get('list') else ''
    acts = f'<div class="mod-act">{acts_html(m["acts"])}</div>' if m.get('acts') else ''
    code = f'<span class="mod-code">{esc(m["code"])}</span>' if m.get('code') else ''
    top = f'<div class="mod-top">{code}{tags}</div>' if code or tags else ''
    cls = 'mod' + (' mod--feat' if m.get('feat') else '') + (f' mod--{m["tone"]}' if m.get('tone') else '')
    if m.get('feat'):
        return f'<article class="{cls} fade"><div class="mod-main">{top}<h4>{txt(m["h"])}</h4>{meta}{ps}{acts}</div>{lst}</article>'
    return f'<article class="{cls} fade">{top}<h4>{txt(m["h"])}</h4>{meta}{ps}{lst}{acts}</article>'

def r_mods(b):
    """Subject cards: code tag, name, optional meta (hours, fee, start), text, topic list, action. feat = full-width card.
       groups = one heading per level (CGMA)."""
    def grid(items, n): return f'<div class="mods" style="--n:{n}">' + ''.join(mod_card(m) for m in items) + '</div>'
    if b.get('groups'):
        g = ''.join(f'<div class="mgrp"><div class="mgrp-h fade"><span class="eyebrow">{esc(x["eb"])}</span><h4>{txt(x["h"])}</h4>{"<p>" + txt(x["p"]) + "</p>" if x.get("p") else ""}</div>{grid(x["items"], x.get("cols", b.get("cols", 2)))}</div>' for x in b['groups'])
        return head(b, more_link(b)) + f'<div class="mgrps">{g}</div>' + note(b)
    return head(b, more_link(b)) + grid(b['items'], b.get('cols', 3)) + note(b)

def r_profile(b):
    """One lecturer, shown large: portrait + name, role, credential chips, bio."""
    chips = ''.join(f'<li>{txt(c)}</li>' for c in b.get('chips', []))
    return head(b, more_link(b)) + (f'<figure class="prof fade"><div class="prof-img"><img src="{b["img"]}" alt="{esc(b["name"])}" loading="lazy"></div>'
            f'<figcaption class="prof-txt"><b>{esc(b["name"])}</b><span class="prof-role">{txt(b["role"])}</span>{"<ul class=prof-chips>" + chips + "</ul>" if chips else ""}'
            + ''.join(f'<p>{txt(p)}</p>' for p in b.get('ps', [])) + '</figcaption></figure>') + note(b)

def r_courses(b):
    """Course cards (certificate hub pages): photo, level tag, name, one line, key facts, arrow tile. The whole card is the link;
       courses without a page on this site link out to pso.edu.vn (↗)."""
    out = ''
    for i, c in enumerate(b['items']):
        meta = ''.join(f'<div><dt>{esc(k)}</dt><dd>{txt(v)}</dd></div>' for k, v in c.get('meta', []))
        tags = ''.join(f'<span class="tag{" tag-wash" if j == 0 else ""}">{esc(t)}</span>' for j, t in enumerate(c.get('tags', [])))
        foot = '' if c['href'].startswith('http') else f'<div class="oc-foot"><span class="btn btn-sm btn-secondary">{btn_icon()}{esc(c.get("go", "Xem khóa học"))}</span></div>'   # no button on cards that link out (user, 2026-11-27)
        out += (f'<a class="oc fade{" d2" if i % 3 == 1 else " d3" if i % 3 == 2 else ""}" href="{c["href"]}"{ext_attr(c["href"])}><div class="oc-img"><img src="{c["img"]}" alt="" loading="lazy" style="object-position:{c.get("pos", "50% 50%")}"></div>'
                f'<div class="oc-body"><div class="oc-tags">{tags}</div><h3>{txt(c["h"])}</h3>{"<p class=oc-sub>" + txt(c["sub"]) + "</p>" if c.get("sub") else ""}<p>{txt(c["p"])}</p>'
                f'{"<dl class=oc-meta>" + meta + "</dl>" if meta else ""}{foot}</div></a>')
    return head(b, more_link(b)) + f'<div class="ocs" style="--n:{len(b["items"])}">{out}</div>' + note(b)

def r_photolist(b):
    """Photo beside a short list of points (org pages)."""
    items = ''.join(f'<li><span class="pt-ic" aria-hidden="true">{ic(it.get("ic", "spark"))}</span><div><h4>{txt(it["h"])}</h4>{"<p>" + txt(it["p"]) + "</p>" if it.get("p") else ""}</div></li>' for it in b['items'])
    return (f'<div class="pl"><div class="pl-img fade"><img src="{b["img"]}" alt="" loading="lazy" style="object-position:{b.get("pos", "50% 50%")}"></div>'
            f'<div class="pl-txt fade d2"><span class="eyebrow">{esc(b["eyebrow"])}</span><h3 class="h3">{txt(b["title"])}</h3>{"<p class=pl-lead>" + txt(b["lead"]) + "</p>" if b.get("lead") else ""}<ul class="pl-items">{items}</ul></div></div>')

def r_about(b):
    """Org introduction: heading + logo tile left, text right, figures strip under both."""
    ps = ''.join(f'<p>{txt(p)}</p>' for p in b['ps'])
    figs = r_figs({'items': b['figs'], 'cols': len(b['figs'])}) if b.get('figs') else ''
    return (f'<div class="oab"><div class="oab-l fade"><span class="eyebrow">{esc(b["eyebrow"])}</span><h2 class="h2">{txt(b["title"])}</h2>'
            f'<div class="oab-logo"><img src="{b["logo"]}" alt="{esc(b["logo_alt"])}" style="height:{b.get("logo_h", 56)}px"></div></div>'
            f'<div class="oab-r fade d2">{ps}</div></div>' + (f'<div class="oab-figs">{figs}</div>' if figs else ''))

def r_acc(b):
    """Module accordion (FAQ accordion look): 'Module n' label-2 + h6 title; open = topics in 2 columns (b2 bold + b3 line)."""
    out = ''
    for i, m in enumerate(b['items']):
        tops = ''.join(f'<li><b>{txt(h)}</b><span>{txt(p)}</span></li>' for h, p in m['topics'])
        out += (f'<div class="faq-item acc-item"><button class="faq-q" type="button" aria-expanded="false"><span class="acc-t"><span class="acc-n">{esc(m["eb"])}</span>{txt(m["h"])}</span><span class="toggle" aria-hidden="true"></span></button>'
                f'<div class="faq-a"><div><ul class="acc-topics">{tops}</ul></div></div></div>')
    return head(b, more_link(b)) + f'<div class="faq acc fade">{out}</div>' + note(b)

def r_figure(b):
    """Text beside a full document image (certificate sample), the image shown whole as a sheet of paper."""
    ps = ''.join(f'<p>{txt(p)}</p>' for p in b.get('ps', []))
    return (f'<div class="cfig fade"><div class="cfig-txt"><span class="cfig-ic" aria-hidden="true">{ic(b.get("ic", "award"))}</span>'
            f'<h4>{txt(b["title"])}</h4>{ps}</div><figure class="cfig-img"><img src="{b["img"]}" alt="{esc(b.get("alt", ""))}" loading="lazy"></figure></div>')

RENDER_CERT = {'ladder': r_ladder, 'pillars': r_pillars, 'modmap': r_modmap, 'res': r_res, 'mods': r_mods, 'profile': r_profile,
               'courses': r_courses, 'photolist': r_photolist, 'about': r_about, 'acc': r_acc, 'figure': r_figure}

RENDER = {'statband': r_statband, 'feats': r_feats, 'phases': r_phases, 'cards': r_cards, 'plans': r_plans, 'lecturers': r_lecturers,
          'stories': r_stories, 'alumni': r_alumni, 'videos': r_videos, 'intakes': r_intakes, 'steps': r_steps, 'hsteps': r_hsteps,
          'checks': r_checks, 'table': r_table, 'schol': r_schol, 'ptable': r_ptable, 'message': r_message, 'lects': r_lects, 'text': r_text, 'faq': r_faq, 'nets': r_nets, 'schools': r_schools, 'route': r_route, 'quick': r_quick,
          'schoolhero': r_schoolhero, 'calc': r_calc, 'guides': r_guides, 'events': r_events, 'band': r_band, 'html': r_html,
          'points': r_points, 'rows': r_rows, 'curriculum': r_curriculum, 'statement': r_statement, 'split': r_split, 'linkrows': r_linkrows, 'figs': r_figs}
RENDER.update(RENDER_CERT)

# ---------- page ----------
def page(P):
    tabs = P['tabs']
    c2ic = DL if P['cta2'][0].startswith('Tải') else ''   # download icon only on download buttons (Western MBA's is "Ứng tuyển")
    # One long page (user, 2026-11-09): every tab becomes a section in reading order. Consecutive tabs that share a
    # 'group' (PSO Global's 3 universities) merge into one section that keeps real tabs inside it.
    secs = []
    for t in tabs:
        g = t.get('group')
        if g and secs and secs[-1].get('gkey') == g: secs[-1]['items'].append(t)
        elif g: secs.append(dict(P['groups'][g], gkey=g, slug=g, items=[t]))
        else: secs.append(t)
    # sidebar: section menu with scroll-spy (program.js marks the section in view with .is-current)
    crest = lambda sc: f'<img class="tab-crest" src="{sc["crest"]}" alt="">' if sc.get('crest') else ''
    snav = ''.join(f'<a class="tab{" is-current" if i == 0 else ""}" href="#{sc["slug"]}"{" aria-current=" + chr(34) + "true" + chr(34) if i == 0 else ""}>{crest(sc)}{esc(sc["label"])}</a>' for i, sc in enumerate(secs))
    FACT_IC = {'Bằng cấp': 'cap', 'Thời gian học': 'calendar', 'Hình thức': 'layers',
               'Cấp độ': 'book', 'Chứng nhận': 'cap', 'Chứng chỉ': 'cap', 'Khai giảng': 'calendar', 'Đối tượng': 'people'}   # last row: certificate courses
    facts = ''.join(f'<li><span class="pf-ic" aria-hidden="true">{ic(FACT_IC.get(k, "spark"))}</span><span><span class="pf-k">{esc(k)}:</span> {txt(v).replace(chr(10), "<br>")}</span></li>' for k, v in P['side_facts'])
    side = (f'<aside class="pside" aria-label="Điều hướng {esc(P["name"])}">'
            f'<div class="pside-head"><img class="pside-logo" src="{R}{P["logo"]}" alt="{esc(P.get("logo_alt", P["name"]))}"' + (f' style="--lh:{P["logo_h"]}px"' if P.get('logo_h') else '') + '>'
            f'<ul class="pside-facts">{facts}</ul>'
            f'<button class="pside-menu" type="button" aria-expanded="false" aria-controls="snav"><span class="pm-cur">{esc(secs[0]["label"])}</span>'
            f'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path class="l1" d="M3 6h14"/><path class="l2" d="M3 10h14"/><path class="l3" d="M3 14h14"/></svg>'
            f'<span class="sr-only">Mở mục lục</span></button>'
            f'</div>'
            f'<nav class="stabs" id="snav" data-tab-ind aria-label="Mục lục {esc(P["name"])}">{snav}</nav>'
            f'<div class="pside-cta">'
            f'<a class="btn btn-primary" href="#dang-ky">{btn_icon()}Đăng ký tư vấn</a>'
            f'<a class="btn btn-secondary" href="{P["cta2"][1]}"{ext_attr(P["cta2"][1])}>{c2ic}{esc(P["cta2"][0])}</a></div></aside>')
    def blocks_of(t):
        out = ''
        for b in t['blocks']:
            c = f'\n      <!-- {b["comment"]} -->' if b.get('comment') else ''
            aid = f' id="{b["anchor"]}"' if b.get('anchor') else ''
            out += f'{c}\n      <div class="blk"{aid}>{RENDER[b["type"]](b)}</div>'
        return out
    panels = ''
    for i, sc in enumerate(secs):
        if sc.get('gkey'):
            # grouped section: Underline Tabs inside, one university at a time (#<school-slug> opens its tab)
            its = sc['items']
            gt = ''.join(f'<button class="tab" type="button" role="tab" id="tab-{t["slug"]}" aria-controls="{t["slug"]}" aria-selected="{"true" if j == 0 else "false"}"{TI if j else ""}>{esc(t["label"])}</button>' for j, t in enumerate(its))
            gp = ''
            for j, t in enumerate(its):
                hd = f'<header class="gpanel-head"><h3 class="h3">{txt(t["h2"])}</h3>{"<p>" + txt(t["sub"]) + "</p>" if t.get("sub") else ""}</header>' if t.get('h2') else ''
                gp += (f'\n      <!-- {t["comment"]} -->' if t.get('comment') else '') + (
                      f'\n      <div class="gpanel" id="{t["slug"]}" role="tabpanel" aria-labelledby="tab-{t["slug"]}" data-school="{esc(t["label"])}" tabindex="-1"{" hidden" if j else ""}>{hd}{blocks_of(t)}\n      </div>')
            body = f'\n      <div class="ptabs gtabs" role="tablist" aria-label="{esc(sc["label"])}">{gt}</div>{gp}'
            h2 = f'<h2 class="h2" id="h-{sc["slug"]}">{txt(sc["h2"])}</h2>'
            sub = f'<p>{txt(sc["sub"])}</p>' if sc.get('sub') else ''
        else:
            body = blocks_of(sc)
            if sc.get('subnav'):   # sticky sub-tabs: one per main heading, click jumps to it, scroll marks the current one (PSO Global Tổng quan, user 2026-12-01)
                sn = ''.join(f'<button class="tab" type="button" data-jump="{b["anchor"]}">{esc(b.get("nav") or b.get("eyebrow"))}</button>' for b in sc['blocks'] if b.get('anchor'))
                body = f'\n      <nav class="subnav" data-tab-ind data-subnav aria-label="Các phần trong {esc(sc["label"])}">{sn}</nav>' + body
            # no headline (Tổng quan) → the tab name is the visible panel title, no eyebrow (user, 2026-11-27: option 02 of design-system/eyebrow-options.html)
            h2 = f'<h2 class="h2" id="h-{sc["slug"]}">{txt(sc["h2"])}</h2>' if sc.get('h2') else f'<h2 class="h2" id="h-{sc["slug"]}">{esc(sc["label"])}</h2>'
            sub = f'<p>{txt(sc["sub"])}</p>' if sc.get('sub') else ''
        panels += (f'\n    <!-- ================= {i+1:02d} · {sc["label"].upper()} (#{sc["slug"]}) ================= -->'
                   f'{chr(10) + "    <!-- " + sc["comment"] + " -->" if sc.get("comment") else ""}'
                   f'\n    <section class="ppanel" id="{sc["slug"]}" aria-labelledby="h-{sc["slug"]}"' + (f' data-school="{esc(sc["label"])}"' if sc.get('school') else '') + '>'
                   f'\n      <header class="ppanel-head">{"<span class=" + chr(34) + "eyebrow" + chr(34) + ">" + esc(sc["label"]) + "</span>" if sc.get("h2") else ""}{h2}{sub}</header>'
                   + (f'<figure class="psec-img fade"><img src="{sc["img"][0]}" alt="" loading="lazy" style="object-position:{sc["img"][1]}"></figure>' if sc.get('img') else '')
                   + f'{body}\n    </section>')
    hero = hero_html(P, c2ic)
    form = form_html(P)
    # schema: FAQPage from answered questions only
    qa = []
    for t in tabs:
        for b in t['blocks']:
            if b['type'] == 'faq':
                its = b.get('items') or [x for g in b.get('groups', []) for x in g[1]]
                for q, a in its:
                    if '[' not in a and q not in [x['name'] for x in qa]:
                        qa.append({'@type': 'Question', 'name': q, 'acceptedAnswer': {'@type': 'Answer', 'text': a}})
    schema = json.dumps({'@context': 'https://schema.org', '@graph': [
        {'@type': 'EducationalOccupationalProgram', 'name': P['name'], 'description': P['desc'], 'provider': {'@type': 'EducationalOrganization', 'name': 'Viện Khoa học Ứng dụng PSO', 'url': 'https://pso.edu.vn/'}},
        {'@type': 'FAQPage', 'mainEntity': qa}]}, ensure_ascii=False)
    main = f'''  <!-- ================= PROGRAM SHELL: one long page - sticky section menu with scroll-spy (2 CTAs) + the sections in reading order ================= -->
  <div class="wrap prog" id="chuong-trinh" data-prog="{P["slug"]}">
    {side}
    <div class="ppanels">{panels}
    </div>
  </div>'''
    return doc_html(P, hero, main, form, schema, c2ic, gen=P.get('gen', 'programs.py'))

# ---------- certificate hub page (ACCA · CIMA · CIM, 2026-11-27) ----------
def org_page(O):
    """Editorial landing for an awarding body: hero → full-width sections on the canvas (about, why, ladder, PSO courses,
       membership, a Royal brand band for UEH.ISB / Western Sydney students, audience & cost) → the shared form.
       Same hero, blocks and form as the programme pages; no sidebar, because the page is short and its job is to route
       to the course pages."""
    secs = ''
    for i, S in enumerate(O['sections']):
        blocks = ''.join(f'\n      <div class="blk">{RENDER[b["type"]](b)}</div>' for b in S.get('blocks', []))
        cm = f'\n<!-- {S["comment"]} -->' if S.get('comment') else ''
        hd = ''
        if S.get('h2'):
            hd = (f'<header class="ohead"><div class="fade"><span class="eyebrow">{esc(S["eyebrow"])}</span><h2 class="h2" id="h-{S["slug"]}">{txt(S["h2"])}</h2></div>'
                  + (f'<p class="fade d2">{txt(S["lead"])}</p>' if S.get('lead') else '')
                  + ('<div class="ohead-aside fade d2">' + ''.join(f'<div><h3>{txt(a["h"])}</h3><p>{txt(a["p"])}</p></div>' for a in S['aside']) + '</div>' if S.get('aside') else '') + '</header>')
            if S.get('aside'): hd = hd.replace('class="ohead"', 'class="ohead ohead--aside"', 1)
        lab = f' aria-labelledby="h-{S["slug"]}"' if S.get('h2') else f' aria-label="{esc(S.get("label", S["slug"]))}"'
        if S.get('kind') == 'brand':   # student advantages: soft panel, text + 3 rows left, photo right (user, 2026-11-27: no fluted-pattern band)
            items = ''.join(f'<li class="fade{" d2" if j == 1 else " d3" if j == 2 else ""}"><span class="pt-ic" aria-hidden="true">{ic(it.get("ic", "spark"))}</span><div><h3>{txt(it["h"])}</h3><p>{txt(it["p"])}</p></div></li>' for j, it in enumerate(S['items']))
            secs += (f'{cm}\n<section class="osec" id="{S["slug"]}"{lab}><div class="wrap"><div class="oadv"><div class="oadv-txt"><div class="fade"><span class="eyebrow">{esc(S["eyebrow"])}</span>'
                     f'<h2 class="h2" id="h-{S["slug"]}">{txt(S["h2"])}</h2></div><ul class="oadv-list">{items}</ul></div>'
                     f'<figure class="oadv-img fade d2"><img src="{S["img"]}" alt="" loading="lazy" style="object-position:{S.get("pos", "50% 50%")}"></figure></div></div></section>')
        else:
            if S.get('layout') == 'side': hd, blocks = f'<div class="oside">{hd}', f'<div>{blocks}</div></div>'   # title + lead left, blocks right
            secs += f'{cm}\n<section class="osec" id="{S["slug"]}"{lab}><div class="wrap">{hd}{blocks}\n</div></section>'
    main = f'  <!-- ================= CERTIFICATE HUB: sections on the canvas ================= -->\n  <div class="org" id="chuong-trinh" data-prog="{O["slug"]}">{secs}\n  </div>'
    courses = [c for S in O['sections'] for b in S.get('blocks', []) if b['type'] == 'courses' for c in b['items']]
    schema = json.dumps({'@context': 'https://schema.org', '@graph': [
        {'@type': 'EducationalOccupationalCredential', 'name': O['name'], 'description': O['desc'], 'recognizedBy': {'@type': 'Organization', 'name': O['body']}},
        {'@type': 'ItemList', 'itemListElement': [{'@type': 'ListItem', 'position': k + 1, 'item': {'@type': 'Course', 'name': re.sub('<[^>]+>', '', c['h']), 'description': c['p'],
            'provider': {'@type': 'EducationalOrganization', 'name': 'Viện Khoa học Ứng dụng PSO', 'url': 'https://pso.edu.vn/'}}} for k, c in enumerate(courses)]}]}, ensure_ascii=False)
    return doc_html(O, hero_html(O, ''), main, form_html(O), schema, '', gen='certs.py')

def loc_of(P):
    """Output folder (relative to the project root) and the path from the page to Chuong-trinh/ (program.css, programme links).
       Programme pages live in Chuong-trinh/<folder>/; certificate pages (2026-11-27) in Chung-chi/<folder>/ - same depth, so R stays ../../"""
    loc = P.get('out', 'Chuong-trinh/' + P.get('folder', ''))
    return loc, ('../' if loc.startswith('Chuong-trinh/') else R + 'Chuong-trinh/')

def hero_html(P, c2ic):
    H = P['hero']
    if H.get('video'):
        media = f'<video class="ahero-bg" autoplay muted loop playsinline preload="metadata" poster="{H["poster"]}" aria-hidden="true"><source src="{H["video"]}" type="video/mp4"></video>'
    else:
        # LCP image: high fetch priority + an 828px copy for phones (-828.webp next to the source, made by the image optimiser; 2026-12-07)
        img = H["img"]; loc = loc_of(P)[0]; stem = os.path.splitext(img)[0]
        small = stem + '-828.webp' if os.path.exists(os.path.normpath(os.path.join(ROOT, loc, stem + '-828.webp'))) else ''
        ss = f' srcset="{small} 828w, {img} 1920w" sizes="100vw"' if small else ''
        media = f'<img class="ahero-bg" src="{img}"{ss} alt="" fetchpriority="high" decoding="async" style="--bgpos:{H.get("pos","60% 50%")}">'
    def fact(k, v):   # value may be a list of (logo path, name): white partner logos instead of text (PSO Global, user 2026-12-01)
        if isinstance(v, list):
            imgs = ''.join(f'<img src="{R}{src}" alt="{esc(nm)}">' for src, nm in v)
            return f'<li class="perk perk--logos"><span class="lb">{esc(k)}</span><span class="perk-logos">{imgs}</span></li>'
        return f'<li class="perk"><span class="lb">{esc(k)}</span><b>{txt(v)}</b></li>'
    facts = ''.join(fact(k, v) for k, v in H['facts'])
    return (f'<section class="ahero on-dark" id="top" aria-labelledby="hero-title">\n  <!-- {H["comment"]} -->\n  {media}\n  <div class="ahero-scrim" aria-hidden="true"></div>' + (f'\n  <img class="ahero-art" src="{H["art"]}" alt="" aria-hidden="true">' if H.get('art') else '')
            + f'\n  <div class="ahero-head' + (' ahero-head--half' if H.get('half') else '') + '" id="heroHead">' + (f'<img class="ahero-logo" src="{R}{P["logo"]}" alt="{esc(P["name"])}">' if H.get('logo') else '') + (f'<span class="eyebrow ahero-eyebrow">{esc(H["eyebrow"])}</span>' if H.get('eyebrow') else '') + f'<h1 id="hero-title"'+(' class="h1-sm"' if H.get('h1_sm') else '')+f'><span>{txt(H["h1"]).replace(chr(10), "<br>")}</span></h1><p class="ahero-sub">{txt(H["sub"])}</p>'
            f'<div class="hero-ctas"><a class="btn btn-light" href="#dang-ky">{btn_icon()}Đăng ký tư vấn</a><a class="btn btn-secondary" href="{P["cta2"][1]}"{ext_attr(P["cta2"][1])}>{c2ic}{esc(P["cta2"][0])}</a></div></div>'
            f'\n  <ul class="perks" id="perks" style="--n:{len(H["facts"])}" aria-label="Thông tin nhanh">{facts}</ul>\n</section>')

def form_html(P):
    F = P['form']
    step2 = ''
    for f in F['step2']:
        fid = 'f-' + f['id']
        if f.get('options'):
            o = ''.join(f'<option value="{esc(x)}"{" selected disabled" if j == 0 else ""}>{esc(x)}</option>' for j, x in enumerate(['Chọn…'] + f['options']))
            step2 += f'<div class="field"><label for="{fid}">{esc(f["label"])}</label><select class="input" id="{fid}" name="{f["id"]}">{o}</select></div>'
        else:
            step2 += f'<div class="field"><label for="{fid}">{esc(f["label"])}</label><textarea class="input" id="{fid}" name="{f["id"]}" rows="2" placeholder="{esc("Nhập " + f["label"][:1].lower() + f["label"][1:])}"></textarea></div>'
    form = (f'<section class="fsec" id="dang-ky" aria-labelledby="dk-title">\n    <div class="fstage"><div class="wrap"><div class="frame" id="frame">'
            f'<img class="frame-img" src="{F["img"]}" alt=""><div class="frame-scrim"></div><div class="frame-in">'
            f'\n      <div class="finfo"><span class="eyebrow">Đăng ký tư vấn · {esc(P["name"])}</span><h2 class="h2" id="dk-title">{txt(F["h2"]).replace(", PSO ", ",<br>PSO ", 1)}</h2>'
            f'<p class="fnote">{txt(F["note"])}</p><div class="coop-contact"><a href="tel:0902893823">{ic("phone")}Hotline: 0902 893 823</a><a href="mailto:admission@pso.edu.vn">{ic("mail")}Email: admission@pso.edu.vn</a></div></div>'
            f'\n      <!-- 2-step form (Blueprint 3.2): step 1 = brief fields with the programme pre-filled, step 2 = programme-specific questions (optional). Front-end check only - TODO Tech: send to CRM. -->'
            f'\n      <form class="form" id="progForm" novalidate><div class="form-fields">'
            f'<div class="fsteps" aria-hidden="true"><span class="on"><i>1</i>Thông tin liên hệ</span><em></em><span><i>2</i>Mục tiêu của bạn</span></div>'
            f'<div class="fstep" data-step="1">'
            f'<div class="field"><label for="f-name">Họ và tên <span class="req">*</span></label><input class="input" id="f-name" placeholder="Nhập họ và tên" name="full-name" autocomplete="name" required></div>'
            f'<div class="field"><label for="f-phone">Số điện thoại <span class="req">*</span></label><input class="input" id="f-phone" placeholder="Nhập số điện thoại" name="phone" type="tel" autocomplete="tel" required></div>'
            f'<div class="field"><label for="f-email">Email <span class="req">*</span></label><input class="input" id="f-email" placeholder="Nhập email" name="email" type="email" autocomplete="email" required></div>'
            f'<input type="hidden" name="program" value="{esc(P["name"])}">'   # programme select removed (user, 2026-11-13): the page already says which programme
            f'<button class="btn btn-primary" type="button" data-next>Tiếp tục</button></div>'
            f'<div class="fstep" data-step="2" hidden><p class="hint">Thêm vài thông tin để tư vấn viên chuẩn bị đúng lộ trình cho bạn (không bắt buộc).</p>{step2}'
            f'<div class="btn-row"><button class="btn btn-secondary" type="button" data-back aria-label="Quay lại bước 1">{BACK}</button><button class="btn btn-primary" type="submit">Gửi đăng ký</button></div></div></div>'
            f'<div class="form-done" role="status"><h3>Cảm ơn bạn!</h3><p>Tư vấn viên PSO sẽ liên hệ với bạn trong 24h.</p></div></form>'
            f'\n    </div></div></div></div>\n  </section>')
    return form

def doc_html(P, hero, main, form, schema, c2ic, gen='programs.py'):
    """Shared document: header + hero + main + form + mobile CTA bar + lightbox + footer + scripts."""
    loc, up = loc_of(P)
    hdr = rd('shell-header.html')
    hdr = hdr.replace('href="../', f'href="{R}').replace('src="../', f'src="{R}')
    hdr = re.sub(r'href="index\.html" aria-current="page"', f'href="{R}Vay-hoc-thac-si/index.html"', hdr)
    ftr = rd('shell-footer.html').replace('href="../', f'href="{R}').replace('src="../', f'src="{R}')
    ftr = re.sub(r'href="index\.html" aria-current="page"', f'href="{R}Vay-hoc-thac-si/index.html"', ftr)
    for nm, folder, ext in [('MBA Talent', 'MBA-Talent', 'https://mbatalent.edu.vn/'), ('PSO MBA', 'PSO-MBA', 'https://psomba.com/'), ('PSO Global', 'PSO-Global', 'https://pso-global.com/'), ('Western MBA', 'Western-MBA', '#')]:
        cur = ' aria-current="page"' if nm == P['name'] else ''
        hdr = hdr.replace(f'<a href="{ext}">{nm}</a>', f'<a href="{up}{folder}/index.html"{cur}>{nm}</a>').replace(f'<a class="big" href="{ext}" data-title="{nm}"', f'<a class="big" href="{up}{folder}/index.html"{cur} data-title="{nm}"')
        ftr = ftr.replace(f'<a href="{ext}">{nm}</a>', f'<a href="{up}{folder}/index.html"{cur}>{nm}</a>')
    if not loc.startswith('Chuong-trinh/'):   # certificate pages: mark their own links in the menus as the current page
        me = f'href="{R}{loc}/index.html"'
        hdr = hdr.replace(me + '>', me + ' aria-current="page">'); ftr = ftr.replace(me + '>', me + ' aria-current="page">')
    hdr = hdr.replace(f'href="{R}Trang-chu/index.html#tu-van"', 'href="#dang-ky"')
    pbar = (f'<div class="pbar" id="pbar"><a class="btn btn-secondary" href="{P["cta2"][1]}"{ext_attr(P["cta2"][1])}>{c2ic}{esc(P["cta2"][0])}</a>'
            f'<a class="btn btn-primary" href="#dang-ky">Đăng ký tư vấn</a></div>')
    lbox = (f'<div class="lbox" id="lbox" role="dialog" aria-modal="true" aria-label="Video" aria-hidden="true"><button class="lbox-x" type="button" aria-label="Đóng video">'
            f'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="m3 3 10 10M13 3 3 13"/></svg></button><div class="lbox-in"></div></div>')
    src = P.get('brief_tab')
    note = f'Brief: PSO_Website_Content_Brief.xlsx tab "{src}".' if gen == 'programs.py' else f'Source: {src}.'
    return f'''<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{esc(P.get("title", P["name"]))} · Viện Khoa học Ứng dụng PSO</title>
<meta name="description" content="{esc(P["desc"])}">
<!-- GENERATED by Chuong-trinh/_build/build.py from {gen} - edit there and rebuild, not here. {note} -->
<link rel="stylesheet" href="{up}program.css">
<script type="application/ld+json">{schema}</script>
</head>
<body{{body_cls}}>
{hdr}
<!-- ================= HERO ================= -->
{hero}

<main id="main">
{main}

  <!-- ================= ĐĂNG KÝ TƯ VẤN (homepage option 2 framed reveal, Royal Purple scrim) ================= -->
  {form}
</main>
{pbar}
{lbox}
{ftr}
<script src="{R}assets/pattern/pso-pattern.js"></script>
<script src="{up}program.js"></script>
<script src="{R}assets/shared/tabs.js"></script>
<!-- Header search panel (shared): assets/search/search.js + assets/search/index.js -->
<script src="{R}assets/shared/form-scroll.js" defer></script>
<script src="{R}assets/search/search.js" defer></script>
<script src="{R}assets/shared/mega-images.js" defer></script>
</body>
</html>
'''

def build():
    for f in ('shell-base.css', 'shell-hero.css', 'shell-form.css', 'program.src.css', 'cert.src.css', 'themes.css', 'icons.src.css'):   # unbalanced braces silently drop the next rule
        t = re.sub(r'/\*.*?\*/', '', rd(f), flags=re.S); d = 0
        for ch in t:
            d += (ch == '{') - (ch == '}')
            if d < 0: break
        if d != 0: raise SystemExit(f'CSS brace mismatch in {f} (depth {d})')
    css = '/* GENERATED by _build/build.py - shell from Vay-hoc-thac-si (base, hero, form) + program.src.css */\n' + rd('shell-base.css') + rd('shell-hero.css') + rd('shell-form.css') + rd('program.src.css') + rd('cert.src.css') + rd('themes.css') + rd('icons.src.css')
    open(os.path.join(CT, 'program.css'), 'w', encoding='utf-8').write(css)
    js = rd('shell-header.js') + rd('shell-frame.js') + rd('program.src.js') + '''
  /* steps light up as they enter */
  var sio = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); sio.unobserve(e.target); } }); }, { rootMargin: '0px 0px -30% 0px' });
  document.querySelectorAll('.step').forEach(function (el) { sio.observe(el); });

  function onScroll() { headerState(); formState(); barState(); }
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();
})();
'''
    js = '/* GENERATED by _build/build.py - shell from Vay-hoc-thac-si (header, mega, sheet, fade, framed reveal) + program.src.js */\n' + js
    open(os.path.join(CT, 'program.js'), 'w', encoding='utf-8').write(js)
    for P in PROGRAMS:
        d = os.path.join(CT, P['folder']); os.makedirs(d, exist_ok=True)
        out = add_srcset(theme(P, page(P).replace('—', '-')), 'Chuong-trinh/' + P['folder'])
        open(os.path.join(d, 'index.html'), 'w', encoding='utf-8').write(out)
        print('built', P['folder'], len(out))
    # certificate pages (2026-11-27): course pages on the programme template, hub pages on org_page()
    from certs import COURSES, ORGS
    for P, fn in [(c, page) for c in COURSES] + [(o, org_page) for o in ORGS]:
        loc = loc_of(P)[0]; d = os.path.join(ROOT, loc); os.makedirs(d, exist_ok=True)
        out = fn(P).replace('—', '-').replace('<body{body_cls}>', f'<body class="theme-{P["theme"]}">' if P.get('theme') else '<body>')   # theme-acca: ACCA red accent (user, 2026-11-27)
        out = add_srcset(out, loc)
        open(os.path.join(d, 'index.html'), 'w', encoding='utf-8').write(out)
        print('built', loc, len(out))

# ---------- sub-brand themes (2026-11-13): body class + pattern colours inside the programme content ----------
THEMES = {
    # MBA Talent: Talent brand guide. No PSO fluted pattern - every pso-pattern in the content becomes the Talent chevron pattern.
    'mba-talent': ('talent', {}, 'talent'),
    'pso-global': ('global', {}, 'none'),   # gradient Electric Red -> Royal Purple; no PSO pattern in the content (user, 2026-11-13)
    'western-mba': ('western', {}, 'none'),   # Western palette from assets/Logo/WMBA.svg (maroon #990033 primary + purple #4E2D83); no PSO pattern in the content (user, 2026-11-13)
}
def theme(P, out):
    t = THEMES.get(P['slug'])
    if not t: return out.replace('<body{body_cls}>', '<body>')
    name, pats, own = t
    out = out.replace('<body{body_cls}>', f'<body class="theme-{name}">')
    a, b = out.index('<!-- ================= HERO'), out.index('</main>')   # header + footer keep the PSO master palette + pattern
    mid = out[a:b]
    for k, v in pats.items(): mid = mid.replace(k, v)
    if own == 'talent':
        mid, n = re.subn(r'<pso-pattern class="([^"]*)"[^>]*></pso-pattern>', r'<talent-pattern class="\1" aria-hidden="true"></talent-pattern>', mid)
        out = out.replace('<script src="../../assets/pattern/pso-pattern.js"></script>', '<script src="../../assets/pattern/pso-pattern.js"></script>\n<script src="../../assets/pattern/talent-pattern.js"></script>')
    if own == 'none':
        mid = re.sub(r'<pso-pattern [^>]*></pso-pattern>', '', mid)
    return out[:a] + mid + out[b:]

if __name__ == '__main__':
    build()
