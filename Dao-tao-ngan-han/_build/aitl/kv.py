"""Key-visual pieces of the AI Transformation page (user, 2026-12-25): hero panels, pain drawings, star field, slider."""
from html import escape as esc

STAR_D = 'M12 0c1 7.2 4.8 11 12 12-7.2 1-11 4.8-12 12-1-7.2-4.8-11-12-12 7.2-1 11-4.8 12-12z'
# shared gradients, once per page
DEFS = ('<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>'
        '<linearGradient id="kvIc" gradientUnits="userSpaceOnUse" x1="2" y1="2" x2="22" y2="22"><stop stop-color="#7FD9FF"/><stop offset=".55" stop-color="#9C84FF"/><stop offset="1" stop-color="#FF62B0"/></linearGradient>'
        '<linearGradient id="kvPan" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#5A3BD0" stop-opacity=".38"/><stop offset="1" stop-color="#1B0748" stop-opacity=".5"/></linearGradient>'
        '<linearGradient id="kvPanD" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#120A3C" stop-opacity=".93"/><stop offset="1" stop-color="#2D1064" stop-opacity=".9"/></linearGradient>'
        '<linearGradient id="kvEdge" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#A9B4FF" stop-opacity=".9"/><stop offset=".5" stop-color="#7B5CE8" stop-opacity=".45"/><stop offset="1" stop-color="#C08BFF" stop-opacity=".85"/></linearGradient>'
        '<linearGradient id="kvArea" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#5B6BFF" stop-opacity=".85"/><stop offset="1" stop-color="#7A3BE8" stop-opacity=".35"/></linearGradient>'
        '<linearGradient id="kvStarA" x1=".9" y1="0" x2=".1" y2="1"><stop stop-color="#8E8BFF"/><stop offset=".45" stop-color="#C149B7"/><stop offset=".75" stop-color="#FF0D3A"/></linearGradient>'
        '<radialGradient id="kvStarB" cx=".58" cy=".42" r=".42"><stop stop-color="#72E3FF"/><stop offset=".45" stop-color="#7FBFFE" stop-opacity=".85"/><stop offset="1" stop-color="#8E8BFF" stop-opacity="0"/></radialGradient>'
        '</defs></svg>')
def star(cls=''):
    c = f' class="{cls}"' if cls else ''
    return f'<svg{c} viewBox="0 0 24 24" aria-hidden="true"><path d="{STAR_D}" fill="url(#kvStarA)"/><path d="{STAR_D}" fill="url(#kvStarB)"/></svg>'

# ---------- hero ----------
def _dots(x, y, n):
    return ''.join(f'<circle cx="{x + i * 10}" cy="{y}" r="2.6" fill="{"#7FD9FF" if i % 2 else "#A9A2FF"}"/>' for i in range(n))
def _pan(i, l, t, w, z, ry, vb, inner, solid=False, extra=''):
    W, H = vb
    return (f'<div class="k-pan{" solid" if solid else ""}" style="--i:{i};--l:{l}%;--t:{t}%;--w:{w}%;--z:{z};--ry:{ry}deg">'
            f'<svg viewBox="0 0 {W} {H}"><rect class="bg" x="1" y="1" width="{W - 2}" height="{H - 2}" rx="16"/>{inner}</svg>{extra}</div>')
def _donut():
    # KV "PERFORMANCE": five segments, cyan → violet
    segs, out, a = [(.245, '#62B8FF'), (.13, '#4A86FF'), (.215, '#5230B8'), (.13, '#7A35C8'), (.245, '#7E5CF5')], '', 0
    for i, (n, c) in enumerate(segs):
        out += f'<circle cx="98" cy="108" r="47" fill="none" stroke="{c}" stroke-width="19" pathLength="1" stroke-dasharray="{n:.3f} 1" stroke-dashoffset="{-a:.3f}" class="k-area" style="animation-delay:{1.4 + i * .16:.2f}s"/>'; a += n + .007
    return f'<g transform="rotate(-90 98 108)">{out}</g>'
def _node(x, y, d):
    return f'<rect x="{x - 15}" y="{y - 15}" width="30" height="30" rx="5" fill="#4338B8"/><path d="{d}" transform="translate({x - 9} {y - 9}) scale(.75)" fill="none" stroke="#fff" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>'
def stage():
    line = 'M14 122 36 100 46 108 62 92 76 101 92 80 106 92 122 62 134 74 164 22'
    doc, mail = 'M6 3h9l4 4v14H6zM9 12h7M9 16h5', 'M3 5h18v14H3zM3 6l9 7 9-7'
    gear = 'M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zM12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1'
    brain = _pan(0, 9.8, 1.8, 31.6, 1.5, 8, (258, 242), '<text x="17" y="33" font-size="16" fill="#9FE3FF" style="fill:#9FE3FF">AI / ML</text>' + _dots(206, 25, 4) +
                 '<rect x="17" y="206" width="38" height="4" rx="2" fill="#6E8BFF"/><rect x="17" y="216" width="82" height="3" rx="1.5" fill="#5A48C8"/><rect x="17" y="225" width="82" height="3" rx="1.5" fill="#5A48C8"/>', extra='<span data-brain-slot></span>')
    chart = _pan(1, 2.6, 32.3, 22.3, 2.4, 10, (182, 158), '<text x="16" y="25" font-size="10">PREDICTIVE ANALYTICS</text><text x="16" y="56" font-size="22">+45%</text><text x="16" y="70" font-size="7.5" style="fill:#C9C2FF;font-weight:400">Growth Increase</text>'
                 f'<g transform="translate(2 18)"><path class="k-area" d="{line}V124H14z" fill="url(#kvArea)"/><path class="k-draw" pathLength="1" d="{line}" fill="none" stroke="#9FD0FF" stroke-width="2" stroke-linejoin="round"/><path class="k-area" d="m155 24 10-4-1 11z" fill="#9FD0FF"/></g>')
    wf = _pan(2, 5.4, 52.1, 23, 2, 9, (187, 160), '<text x="21" y="26" font-size="12">WORKFLOW</text>'
              '<g fill="none" stroke="#A9A2FF" stroke-width="1.3"><path class="k-dash" d="M78 57H48q-15 0-15 15v10M108 57h28q15 0 15 15v10M93 72v11M93 113v12"/><path class="k-dash" d="M48 98h30M108 98h28"/></g>'
              + _node(93, 57, 'M4 5h16v11H4zM8 20h8M8 11l3 2 5-4') + _node(33, 98, doc) + _node(93, 98, gear) + _node(151, 98, mail) + _node(93, 140, mail))
    bot = _pan(3, 74.5, 9, 23, 2.2, -10, (188, 182), _dots(28, 30, 2) + _dots(160, 25, 1) +
               '<g transform="translate(94 78)"><circle cy="-48" r="6" fill="#7FC4FF"/><path d="M0-42v12" stroke="#7FC4FF" stroke-width="3"/><rect x="-53" y="-12" width="12" height="28" rx="6" fill="#4F8DF0"/><rect x="41" y="-12" width="12" height="28" rx="6" fill="#4F8DF0"/>'
               '<rect x="-43" y="-31" width="86" height="64" rx="28" fill="#79BDFF"/><rect x="-36" y="-19" width="72" height="47" rx="20" fill="#152B8C"/><g class="k-eyes"><circle cx="-16" cy="-1" r="7" fill="#A8E4FF"/><circle cx="16" cy="-1" r="7" fill="#A8E4FF"/><path d="M-10 13q10 7 20 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g></g>'
               '<text x="94" y="150" font-size="20" text-anchor="middle" style="fill:#9FE3FF;font-weight:400">AI Mindset</text>')
    perf = _pan(4, 73.5, 66.5, 24, 3.2, -8, (197, 235), '<text x="22" y="36" font-size="14">PERFORMANCE</text>' + _dots(158, 31, 2) + '<g transform="translate(0 8)">' + _donut() +
                '<text x="98" y="118" font-size="28" text-anchor="middle">98%</text></g><text x="98" y="206" font-size="14" text-anchor="middle" style="font-weight:400">Efficiency Boost</text>', solid=True)
    return (f'<div class="k-stage"><div aria-hidden="true">{brain}{chart}{wf}{bot}</div>'
            f'<img class="k-who" src="../assets/aitl/trainer.webp" width="976" height="1012" alt="AI Trainer Tuấn M. Nguyễn" fetchpriority="high">'
            f'<div aria-hidden="true">{perf}</div></div>')
def hero(dock):
    # copy = the banner's own text; trainer photo cut from the banner, sleeve restored from the same photo in assets/mlmc/gv3.png
    return (f'{DEFS}<section class="lp-hero k-hero" id="top" aria-labelledby="hero-title">\n  <!-- The banner rebuilt live: WebGL wave + brain, holographic panels, trainer cut-out, real text -->\n'
            '  <div class="k-frame"><canvas class="k-cv" data-scene="hero" aria-hidden="true"></canvas><div class="k-hero-in"><div class="k-hero-txt">'
            '<img class="k-logo" style="--i:0" src="../../assets/Logo/pso-ai-transformation-white.svg" width="212" height="26" alt="PSO AI Transformation for Business Leaders">'
            '<p class="k-head" style="--i:1"><em>Thiết lập AI&nbsp;Operating&nbsp;Model</em> ra kết quả thực trong&nbsp;90&nbsp;ngày</p>'
            '<div class="k-trainer" style="--i:2"><span class="eyebrow">AI Trainer</span><b>Tuấn M. Nguyễn</b><ul><li>AI &amp; Digital Transformation Trainer, NTUC LearningHub, Singapore</li><li>Cựu chuyên gia tại IBM trong 28 năm</li><li>Dẫn dắt +150 dự án chuyển đổi AI và Cloud</li></ul></div>'
            f'</div>{stage()}</div></div>\n  {dock}\n</section>')

# ---------- 88 / 6 out of 100 ----------
def hundred(n):
    return '<div class="k-hundred" aria-hidden="true">' + ''.join(f'<i{" class=on" if i < n else ""} style="--n:{i}"></i>' for i in range(100)) + '</div>'

# ---------- pains, drawn ----------
def _svg(inner):
    return f'<svg class="k-fig" viewBox="0 0 360 180" aria-hidden="true">{inner}</svg>'
def fig_cash():
    chips = ''.join(f'<rect x="20" y="{y - 13}" width="52" height="26" rx="6" fill="#33208F" stroke="#7B6BFF" stroke-opacity=".5"/><text x="46" y="{y + 4}" text-anchor="middle" style="fill:#fff">AI {i + 1}</text>'
                    f'<path class="k-dash" d="M74 {y}C120 {y} 118 90 158 90" fill="none" stroke="#7FA8FF" stroke-width="1.5"/>' for i, y in enumerate((30, 70, 110, 150)))
    outs = ''.join(f'<path d="M212 90C250 90 246 {y} 284 {y}" fill="none" stroke="#FF62B0" stroke-opacity=".55" stroke-width="1.5" stroke-dasharray="3 5"/><rect x="286" y="{y - 13}" width="52" height="26" rx="6" fill="none" stroke="#FF62B0" stroke-opacity=".5" stroke-dasharray="4 4"/><text x="312" y="{y + 4}" text-anchor="middle" style="fill:#FF9ACB">?</text>' for y in (46, 90, 134))
    return _svg(chips + outs + '<circle class="k-pulse" cx="185" cy="90" r="27" fill="none" stroke="#FF4FA8" stroke-width="1.5"/><circle cx="185" cy="90" r="27" fill="#5A1FA0" stroke="#FF4FA8" stroke-width="1.5"/><circle cx="185" cy="90" r="19" fill="none" stroke="#fff" stroke-opacity=".3"/><text x="185" y="99" text-anchor="middle" style="fill:#fff;font-size:24px;letter-spacing:0">$</text>')
def fig_loop():
    xs, hs, out = (28, 90, 152, 214, 276), (112, 92, 72, 52, 34), ''
    for i, (x, h) in enumerate(zip(xs, hs)):
        o = 1 - i * .17
        out += (f'<path class="k-line" pathLength="1" style="--n:{i}" d="M{x} 146C{x + 14} 146 {x + 16} {146 - h} {x + 26} {146 - h}S{x + 42} 146 {x + 60} 146" stroke="#FF62B0" stroke-opacity="{o:.2f}"/>'
                f'<circle cx="{x + 26}" cy="{146 - h}" r="4" fill="#FF9ACB" fill-opacity="{o:.2f}"/>')
    return _svg('<text x="24" y="24">PILOT</text>' + out + '<path class="k-line" pathLength="1" style="--n:3" d="M20 146H340" stroke="#7FA8FF"/><text x="340" y="166" text-anchor="end" style="fill:#9FC4FF">CÁCH LÀM CŨ</text>')
def fig_flat():
    up, fl = 'M24 140C90 134 120 112 170 92S270 44 336 30', 'M24 144C70 138 100 148 150 142S250 146 336 138'
    return _svg('<g stroke="#fff" stroke-opacity=".08"><path d="M24 40H336M24 75H336M24 110H336"/></g>'
                f'<path d="{up}V144H24z" fill="#FF4FA8" fill-opacity=".12"/><path class="k-line" pathLength="1" d="{up}" stroke="#FF62B0"/><path class="k-line" pathLength="1" style="--n:2" d="{fl}" stroke="#7FD9FF"/>'
                '<circle cx="336" cy="30" r="4" fill="#FF9ACB"/><circle cx="336" cy="138" r="4" fill="#9FE3FF"/><text x="24" y="24" style="fill:#FF9ACB">NGÂN SÁCH</text><text x="336" y="166" text-anchor="end" style="fill:#9FE3FF">HIỆU SUẤT</text>')

# ---------- community slider ----------
# real PSO class photos already in the project (Chuong-trinh/assets, Dao-tao-ngan-han/assets/ceo); replace with AI Transformation class photos when there are some
SHOTS = [('cd-01', '3/2', 'Lớp học tại cơ sở Trương Quốc Dung của Viện PSO'), ('cd-02', '1', 'Học viên trao đổi trong lớp học'), ('cd-03', '3/2', 'Buổi học mô phỏng với giảng viên và học viên theo nhóm'),
         ('cd-04', '1', 'Học viên trình bày bên bảng'), ('cd-05', '4/5', 'Giảng viên và học viên thảo luận trong lớp'), ('cd-06', '3/2', 'Học viên trong một buổi chia sẻ tại PSO'),
         ('cd-07', '1', 'Học viên phát biểu trong lớp học'), ('cd-08', '3/2', 'Học viên làm việc nhóm quanh bàn mô phỏng'), ('cd-09', '1', 'Học viên lắng nghe trong lớp học'), ('cd-10', '3/2', 'Giảng viên đứng lớp tại giảng đường')]
def slider(head):
    A = '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{}"/></svg>'
    s = ''.join(f'<figure class="k-slide" style="--r:{r}"><img src="../assets/aitl/{f}.webp" alt="{esc(a)}" loading="lazy" draggable="false"></figure>' for f, r, a in SHOTS)
    return (f'<div class="k-slider" role="region" aria-roledescription="carousel" aria-label="Hình ảnh cộng đồng học viên PSO"><div class="wrap"><div class="k-shead rv">{head}<div class="k-nav">'
            f'<button class="k-prev" type="button" aria-label="Hình trước">{A.format("M12 4 6 10l6 6")}</button><button class="k-next" type="button" aria-label="Hình tiếp theo">{A.format("m8 4 6 6-6 6")}</button></div></div></div>'
            f'<div class="k-track" tabindex="0" aria-label="Kéo hoặc dùng phím mũi tên để xem hình">{s}</div><div class="wrap"><div class="k-prog" aria-hidden="true"><i></i></div></div></div>')
