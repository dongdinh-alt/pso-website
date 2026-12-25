#!/usr/bin/env python3
"""Build the Marketing Leadership MasterClass landing page (user, 2026-12-02: "áp dụng tương tự" as CEO MasterClass).

  python3 Dao-tao-ngan-han/_build/mlmc.py   ->  Dao-tao-ngan-han/Marketing-Leadership-MasterClass/index.html

Rebuild of pso.edu.vn/marketing-leadership-masterclass/ on the PSO design system (font, type scale, buttons, inputs),
keeping the source design + layout (light page, aurora hero, typing overview, "đang tìm kiếm" cards, benefit GIFs,
USP cards, lecturer grid, staged curriculum tabs, 12/36 stack, CMO quotes with popup, certificate, fees + form).
Same decisions as the CEO page: PSO Split Dock header + PSO footer (tokens remapped on main only), no card strokes,
micro-interactions. Palette = body.theme-mlmc (DESIGN.md "Sub-brand palettes").
Copy verbatim from the source (em dashes -> "-"). Assets in Dao-tao-ngan-han/assets/mlmc/.
NOTE: hidden from menus, footers, search and the homepage list 2026-11-25, shown again 2026-12-25 (user)."""
import html, json, os, re, sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
sys.path.insert(0, os.path.join(ROOT, 'Chuong-trinh', '_build')); from phone_img import add_srcset   # 828px copies of large photos for phones
HERE = os.path.dirname(__file__)
rd = lambda p: open(os.path.join(ROOT, p), encoding='utf-8').read()
esc = html.escape
A = '../assets/mlmc/'
SLUG = 'Marketing-Leadership-MasterClass'

# ---------- PSO shell (same recipe as ceo.py) ----------
SRC = rd('Chinh-sach-bao-mat/index.html')
def deeper(s):
    return re.sub(r'((?:href|src)=")\.\./', r'\1../../', s).replace('url("../', 'url("../../')
BASE_CSS = deeper(SRC[SRC.index('<style>') + 7:SRC.index('</style>')])
SHELL_TOP = deeper(SRC[SRC.index('<body class="hd-solid">') + len('<body class="hd-solid">'):SRC.index('<!-- ================= Chính sách bảo mật')]).replace(' aria-current="page"', '')
SHELL_FOOT = deeper(SRC[SRC.index('<!-- ================= FOOTER (dark'):SRC.index('</footer>') + 9]).replace(' aria-current="page"', '')
CUR = f'href="../../Dao-tao-ngan-han/{SLUG}/index.html"'
SHELL_TOP, SHELL_FOOT = (s.replace(CUR, CUR + ' aria-current="page"') for s in (SHELL_TOP, SHELL_FOOT))
SHELL_JS = SRC[SRC.index('<script src="../assets/pattern/pso-pattern.js">'):SRC.index('</body>')]
SHELL_JS = deeper(re.sub(r"\n\s*/\* -+ HERO: headline \+ sub rise -+ \*/\n\s*var heroHead = .*?\n\s*requestAnimationFrame\(function \(\) \{ heroHead\.classList\.add\('in'\); \}\);", '', SHELL_JS))
assert 'heroHead' not in SHELL_JS
CSS = rd('Dao-tao-ngan-han/_build/mlmc.css')
JS = rd('Dao-tao-ngan-han/_build/mlmc.js')
STORIES = json.load(open(os.path.join(HERE, 'mlmc-testimonials.json'), encoding='utf-8'))

ARROW = '<span class="btn-icon" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span>'
CHEV = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>'
QUOTE = '<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M13.5 7.5c-5.2 1.3-9 5.6-9 11.3v4.4A2.8 2.8 0 0 0 7.3 26h4.4a2.8 2.8 0 0 0 2.8-2.8v-4.4a2.8 2.8 0 0 0-2.8-2.8H8.9c.5-2.9 2.5-5 5.3-5.9a1.3 1.3 0 0 0 .9-1.2v-.1a1.3 1.3 0 0 0-1.6-1.3zm14 0c-5.2 1.3-9 5.6-9 11.3v4.4a2.8 2.8 0 0 0 2.8 2.8h4.4a2.8 2.8 0 0 0 2.8-2.8v-4.4a2.8 2.8 0 0 0-2.8-2.8h-2.8c.5-2.9 2.5-5 5.3-5.9a1.3 1.3 0 0 0 .9-1.2v-.1a1.3 1.3 0 0 0-1.6-1.3z"/></svg>'
# source format icons (filled, Violet)
FI = {
 'pin': '<path d="M14 0C8.4 0 3.86 4.55 3.86 10.14c0 6.94 9.07 17.13 9.46 17.56.36.4 1 .4 1.36 0 .39-.43 9.46-10.62 9.46-17.56C24.14 4.55 19.59 0 14 0zm0 15.24a5.1 5.1 0 1 1 0-10.2 5.1 5.1 0 0 1 0 10.2z"/>',
 'video': '<path d="M5.25 5.24h17.59c.32 0 .63.04.94.12A2.6 2.6 0 0 0 21.27 3.5H6.73a2.6 2.6 0 0 0-2.52 1.87c.34-.09.69-.13 1.04-.13zM3.5 8.17h21c.35 0 .69.05 1.01.15a2.6 2.6 0 0 0-2.67-1.91H5.25a2.6 2.6 0 0 0-2.67 1.89c.3-.08.61-.13.92-.13zm21 1.16h-21a2.33 2.33 0 0 0-2.33 2.34v11.08a2.33 2.33 0 0 0 2.33 2.33h21a2.33 2.33 0 0 0 2.33-2.33V11.67a2.33 2.33 0 0 0-2.33-2.34zm-6.47 9.4-5.25 3.03a1.74 1.74 0 0 1-2.62-1.52v-6.06c0-.63.33-1.2.87-1.51a1.74 1.74 0 0 1 1.75 0l5.25 3.03a1.74 1.74 0 0 1 0 3.03z"/>',
 'fee': '<path d="M25.67 0h-9.7c-.64 0-1.54.37-1.99.82L.68 14.12a2.34 2.34 0 0 0 0 3.3l9.9 9.9a2.34 2.34 0 0 0 3.3 0l13.3-13.3c.45-.45.82-1.35.82-1.99v-9.7A2.34 2.34 0 0 0 25.67 0zM21 9.33a2.33 2.33 0 1 1 0-4.66 2.33 2.33 0 0 1 0 4.66z"/>',
}
def fi(k):
    return f'<span class="ml-fi" aria-hidden="true"><svg viewBox="0 0 28 28" fill="currentColor">{FI[k]}</svg></span>'
# leading icons for the form fields (source: 16px Haze glyphs)
FIELD_IC = {
 'name': '<circle cx="8" cy="5.3" r="3.3"/><path d="M2.7 14a5.3 5.3 0 0 1 10.6 0z"/>',
 'phone': '<path d="M3.3 2h2.6l1.3 3.3-1.6 1a7.3 7.3 0 0 0 3.4 3.4l1-1.7 3.3 1.4v2.6A1.3 1.3 0 0 1 12 13.3 10.7 10.7 0 0 1 2 3.3 1.3 1.3 0 0 1 3.3 2z"/>',
 'mail': '<rect x="1.5" y="3" width="13" height="10" rx="1.6"/><path d="m2 4.2 6 4.3 6-4.3" fill="none" stroke="#fff" stroke-width="1.2"/>',
 'org': '<path d="M2 14V4.5L8 2l6 2.5V14H9.5v-3h-3v3z"/>',
 'exp': '<circle cx="8" cy="8" r="6.3"/><path d="M8 4.6V8l2.2 1.4" fill="none" stroke="#fff" stroke-width="1.3" stroke-linecap="round"/>',
 'title': '<rect x="1.5" y="4.5" width="13" height="9" rx="1.6"/><path d="M5.6 4.5V3.2c0-.6.5-1 1-1h2.8c.6 0 1 .4 1 1v1.3" fill="none" stroke="currentColor" stroke-width="1.3"/>',
}

# ---------- content (verbatim, pso.edu.vn/marketing-leadership-masterclass, 2026-12-02) ----------
FEATURED = [
 ('violet', 'featured-1.webp', 'Trưởng bộ phận các vị trí chuyên môn', '(Brand Manager, Perfomances Manager,...)',
  ['Cần "ngôn ngữ C-suite" để thuyết phục CEO/CFO, bảo vệ chiến lược Marketing',
   'Cần tích hợp sâu AI và MarTech trong việc quản lý đội ngũ và thực thi chiến dịch Marketing',
   'Đang chuyên môn một mảng (brand, digital hay trade), cần hệ thống hóa Marketing toàn diện để thăng tiến lên vị trí quản trị',
   'Cảm thấy đang lệch mục tiêu, dữ liệu giữa Marketing và đội ngũ bán hàng']),
 ('salmon', 'featured-2.webp', 'Trưởng các bộ phận chiến lược tại Agency', 'Account Manager, Strategic Planner',
  ['Cần hiểu sâu về góc nhìn của phía Brand: Mong muốn nâng cao tư duy chiến lược để tự tin tư vấn, đàm phán trực tiếp với Client thay vì chỉ dừng lại ở vai trò thực thi brief',
   'Dự định dịch chuyển từ Agency sang Client side: Mong muốn hoàn thiện góc nhìn toàn cảnh về vận hành Marketing (In-house Marketing System) - từ chiến lược, ngân sách đến quy trình liên phòng ban']),
]
BENEFITS = [('benefit-1.webp', 'Business Simulation Game', 'Luyện phản xạ ra quyết định Marketing trong thử thách thị trường và đổi thủ'),
            ('benefit-2.gif', 'Case Study', 'Thực hành tư duy problem-solving ngay trên bài toán Marketing của doanh nghiệp bạn'),
            ('benefit-3.webp', 'Marketing Leadership Playbook', 'Bộ framework lập kế hoạch, theo dõi, báo cáo và ra quyết định Marketing')]
USP = [('usp-1.svg', 'Định vị lại vai trò<br>Marketing Leadership', 'Từ người làm Marketing thành nhà lãnh đạo kiến tạo tăng trưởng'),
       ('usp-2.svg', 'Hoạch định chiến lược<br>Marketing toàn diện', 'Gắn từng hoạt động với mô hình kinh doanh, P&amp;L và Customer Lifetime Value'),
       ('usp-3.svg', 'Quản trị ngân sách và<br>chứng minh ROI bằng<br>ngôn ngữ tài chính', 'Bảo vệ ngân sách Marketing trước CEO và CFO'),
       ('usp-4.svg', 'Dẫn dắt đội ngũ ứng<br>dụng AI', 'Xây dựng AI Workflow, đi sâu vào từng tác vụ cụ thể, giải quyết bài toán "quá tải công việc" cho nhân sự Marketing')]
LECTURERS = [('gv1.png', 'Ms. Nhàn Lý', ['Group Brand Manager, Sanofi']),
             ('gv2.png', 'Ms. Uyên Phạm', ['Managing Director, Puratos Grand, Place Indochina']),
             ('gv3.webp', 'Mr. Tuấn M.Nguyễn', ['CEO & Digital Transformation Leader']),
             ('gv4.webp', 'Ms. Diệp Nguyễn', ['CBEC Expert | Ex Lazada Training;', 'Quality Assurance Senior Manager']),
             ('gv5.png', 'Ms. Giang Phùng', ['CMI Country Lead, FMCG Market']),
             ('gv6.webp', 'Dr. Đinh Mộng Kha', ['Book author & MarTech Expert', 'Vice President of Innovation & Technology, Napoli Coffee', 'Executive Committee, Vietnam Marketing Association'])]
STAGES = [('Giai đoạn 1: Strategic Marketing Leadership', [0, 1, 2]),
          ('Giai đoạn 2: Customer & Brand Leadership', [3, 4]),
          ('Giai đoạn 3: Commercial & Growth Execution', [5])]
MODULES = [
 ('Định Hình Năng Lực Lãnh Đạo Marketing Tương Lai', 'cd1.webp',
  ['Thấu hiểu cách AI và sự thay đổi hành vi người tiêu dùng tái định hình vai trò CMO', 'Đánh giá lỗ hổng năng lực của tổ chức để chuẩn bị cho các làn sóng công nghệ mới', 'Tự thiết kế lộ trình nâng cao năng lực lãnh đạo và quản trị cá nhân thực tế'],
  ['Dr. Đinh Mộng Kha']),
 ('Chiến Lược Marketing & Tăng Trưởng Kinh Doanh', 'cd2.webp',
  ['Kết nối mục tiêu Marketing với chiến lược tăng trưởng và lợi nhuận của công ty', 'Ứng dụng mô hình Where to Play / How to Win để giải quyết thách thức thị trường', 'Xây dựng ngân sách Marketing liên kết P&L và Customer Lifetime Value (CLV)'],
  ['Ms. Uyên Phạm']),
 ('Năng Lực Ứng Dụng AI & Dữ Liệu Cho Lãnh Đạo Marketing', 'cd3.webp',
  ['Hiểu LLMs, Generative AI và Agentic AI từ góc độ lãnh đạo Marketing', 'Thiết lập bộ nguyên tắc vận hành và bảo mật dữ liệu khi ứng dụng AI vào đội ngũ', 'Thiết kế hệ thống AI và MarTech vừa vặn quy mô doanh nghiệp, tránh "đốt tiền" vào công cụ', 'Đo lường và tối ưu hiệu quả Marketing bằng Attribution Models và Marketing Mix Modelling (MMM)'],
  ['Mr. Tuấn M. Nguyễn']),
 ('Tâm Lý Học & Hành Vi Người Tiêu Dùng', 'cd4.webp',
  ['Áp dụng Consumer Behaviour Frameworks giải mã động cơ ẩn sau hành vi khách hàng thay vì chỉ nhìn vào số liệu nhân khẩu học bề nổi.', 'Phân tích các yếu tố tâm lý, xã hội và văn hóa trực tiếp tác động đến quyết định mua hàng', 'Ứng dụng đòn bẩy tâm lý hành vi để giải quyết các bài toán tiếp thị phức tạp', 'Thiết kế chiến lược Marketing tác động vào thái độ, nhận thức và hành động của khách hàng'],
  ['Ms. Diệp Nguyễn']),
 ('Chiến Lược Phát Triển Thương Hiệu Bền Vững', 'cd5.webp',
  ['Hiểu các drivers chính của Brand Equity và giá trị thương hiệu dài hạn', 'Phát triển chiến lược tăng cường Brand Consistency và Customer Trust đa kênh', 'Khám phá cách duy trì tăng trưởng thương hiệu trong điều kiện thị trường biến đổi'],
  ['Ms. Nhàn Lý', 'Ms. Giang Phùng']),
 ('Tiếp Thị Tại Điểm Bán, Hợp Tác Thương Mại & Chiến Lược B2B', 'cd6.webp',
  ['Xây dựng chiến lược Trade Marketing dựa trên Shopper Insights và Channel Behaviour', 'Xây dựng quy trình phối hợp nhịp nhàng giữa Marketing và Sales để tối ưu hóa thực thi', 'Áp dụng B2B Marketing và Account-Based Marketing (ABM) để chốt các thương vụ lớn'],
  ['Mr. Kiệt Phan']),
]

def head(h2, cls='', hid=None, i=0):
    a = f' id="{hid}"' if hid else ''
    s = f' style="--i:{i}"' if i else ''
    return f'<h2 class="ml-h2 {cls} rv"{a}{s}>{h2}</h2>'

def hero():
    return f'''<section class="ml-hero" id="top" aria-labelledby="hero-title">
  <!-- Source hero: office video under the MLMC aurora (coral · lilac · baby blue · periwinkle over Violet), fading to white -->
  <div class="ml-hero-media" aria-hidden="true"><video class="ml-hero-video" muted loop playsinline preload="none" data-src="{A}hero-720.mp4"></video></div>
  <div class="ml-hero-aurora" aria-hidden="true"></div>
  <div class="ml-hero-txt">
    <span class="eyebrow ml-hero-eb"><span>Đào tạo ngắn hạn</span></span>
    <img class="ml-hero-logo" src="{A}logo.png" alt="Marketing Leadership MasterClass - Hosted by PSO Institute" width="778" height="280">
    <h1 id="hero-title"><span class="ln"><span>Dẫn dắt Marketing <b>tạo ảnh hưởng</b> và</span></span><span class="ln"><span><b>tăng trưởng bền vững</b></span></span></h1>
  </div>
</section>'''

def overview():
    return f'''<section class="ml-ov" id="tong-quan" aria-label="Tổng quan">
  <div class="ml-ov-grid" aria-hidden="true"></div>
  <div class="wrap ml-ov-row">
    <div class="ml-ov-copy ml-slide l">
      <p>Khi xem Marketing là chi phí, chúng ta đang phòng thủ</p>
      <p>Khi dẫn dắt tăng trưởng bằng tư duy Marketing chiến lược ,<br>chúng ta là</p>
      <p class="ml-type" aria-label="NHÀ KINH DOANH"><span class="ml-type-t" data-text="NHÀ KINH DOANH" aria-hidden="true"></span><span class="ml-caret" aria-hidden="true"></span></p>
    </div>
    <figure class="ml-ov-img ml-slide r"><img src="{A}overview.webp" alt="Học viên Marketing Leadership MasterClass trong buổi học" loading="lazy" width="1300" height="895"></figure>
  </div>
</section>'''

def featured():
    cards = ''
    for i, (tone, img, name, pos, items) in enumerate(FEATURED):
        li = ''.join(f'<li>{esc(t)}</li>' for t in items)
        cards += (f'<article class="ml-fcard {tone} rv" style="--i:{i}">'
                  f'<div class="ml-fstage"><img class="ml-fbg" src="{A}featured-bg.webp" alt="" aria-hidden="true" loading="lazy">'
                  f'<img class="ml-fperson p{i}" src="{A}{img}" alt="" aria-hidden="true" loading="lazy"></div>'
                  f'<div class="ml-fbody"><h3>{esc(name)}</h3><p class="ml-fpos">{esc(pos)}</p><ul class="ml-dots">{li}</ul></div></article>')
    return f'''<section class="ml-sec ml-feat" id="nguoi-hoc" aria-labelledby="nh-t">
  <div class="wrap">
    <div class="ml-feat-head">
      {head('Marketing Leadership Masterclass<br>đang tìm kiếm', 'center', 'nh-t')}
      <p class="ml-feat-note rv" style="--i:1">Ưu tiên học viên có trên 3 năm kinh nghiệm quản lý.<br>Quy mô lớp giới hạn để đảm bảo chiều sâu trao đổi.</p>
    </div>
    <div class="ml-feat-grid">{cards}</div>
  </div>
</section>'''

def benefits():
    items = ''.join(f'<div class="ml-ben rv" style="--i:{i}"><span class="ml-ben-ic"><i aria-hidden="true"></i><img src="{A}{g}" alt="" aria-hidden="true" loading="lazy" width="90" height="90"></span><h3>{esc(t)}</h3><p>{esc(d)}</p></div>' for i, (g, t, d) in enumerate(BENEFITS))
    usp = ''.join(f'<div class="ml-usp rv" style="--i:{i}"><img class="ml-usp-ic" src="{A}{ic}" alt="" aria-hidden="true" loading="lazy" width="40" height="48"><h3>{t}</h3><p>{d}</p></div>' for i, (ic, t, d) in enumerate(USP))
    return f'''<section class="ml-sec ml-bens" aria-labelledby="kb-t">
  <div class="wrap">
    {head('Khác biệt của khóa học', 'center', 'kb-t')}
    <div class="ml-ben-grid">{items}</div>
  </div>
</section>
<section class="ml-sec ml-usps" aria-labelledby="gt-t">
  <div class="wrap">
    {head('Giá trị nhận được sau<br>khóa học', 'center', 'gt-t')}
    <div class="ml-usp-grid">{usp}</div>
  </div>
</section>'''

def lecturers():
    cards = ''.join(f'<article class="ml-lec rv" style="--i:{i % 3}"><div class="ml-lec-vis"><img src="{A}{f}" alt="{esc(n)}" loading="lazy"></div><h3>{esc(n)}</h3><p>{"<br>".join(esc(x) for x in r)}</p></article>' for i, (f, n, r) in enumerate(LECTURERS))
    return f'''<section class="ml-sec ml-lecs" id="giang-vien" aria-labelledby="gv-t">
  <div class="wrap">
    {head('Học dẫn dắt<br>từ người từng dẫn dắt', 'center', 'gv-t')}
    <div class="ml-lec-grid">{cards}</div>
  </div>
</section>'''

def curriculum():
    panels, groups = '', ''
    for i, (t, img, vals, guides) in enumerate(MODULES):
        on = i == 0
        vl = ''.join(f'<li>{esc(v)}</li>' for v in vals)
        gl = ''.join(f'<li>{esc(g)}</li>' for g in guides)
        panels += (f'<div class="ml-panel{" on" if on else ""}" role="tabpanel" id="cd-{i+1}" aria-labelledby="cd-tab-{i+1}"{"" if on else " hidden"}>'
                   f'<div class="ml-panel-img"><img src="{A}{img}" alt="Chuyên đề {i+1}: {esc(t)}" loading="lazy"></div>'
                   f'<h3>{esc(t)}</h3><div class="ml-panel-b"><p class="ml-panel-k">Giá trị nhận được:</p><ul class="ml-dots">{vl}</ul></div>'
                   f'<div class="ml-panel-b"><p class="ml-panel-k">Người hướng dẫn:</p><ul class="ml-dots">{gl}</ul></div></div>')
    for s, idx in STAGES:
        btns = ''.join(f'<button class="ml-tab" type="button" role="tab" id="cd-tab-{i+1}" aria-controls="cd-{i+1}" aria-selected="{str(i == 0).lower()}" tabindex="{0 if i == 0 else -1}">'
                       f'<span class="ml-tab-n">Chuyên đề {i+1}</span><span class="ml-tab-t">{esc(MODULES[i][0])}</span></button>' for i in idx)
        groups += f'<div class="ml-stage"><p class="ml-stage-t">{esc(s)}</p>{btns}</div>'
    return f'''<section class="ml-sec ml-cur" id="cau-truc-khoa-hoc" aria-labelledby="ct-t">
  <div class="wrap ml-cur-row">
    <div class="ml-cur-card rv">{panels}</div>
    <div class="ml-cur-list">
      {head('Cấu trúc khóa học', '', 'ct-t')}
      <p class="ml-cur-intro rv" style="--i:1">Thiết kế theo 3 giai đoạn năng lực, đi từ strategic leadership đến growth execution.</p>
      <div class="ml-tabs rv" style="--i:2" role="tablist" aria-label="Chuyên đề" aria-orientation="vertical"><span class="ml-tabs-ind" aria-hidden="true"></span>{groups}</div>
    </div>
  </div>
</section>'''

def fmt():
    def flo(pos, img, extra):
        return f'<span class="ml-float {pos}{extra}" aria-hidden="true"><span class="ml-float-in"><img src="{A}{img}" alt="" loading="lazy"></span></span>'
    def stat(n, a, b, cls, i, f):
        return f'<article class="ml-st {cls} rv" style="--i:{i}">{f}<b class="ml-num" data-count="{int(n)}">{n}</b><span>{a}<br>{b}</span></article>'
    return f'''<section class="ml-sec ml-fmt" id="hoc-phi-hinh-thuc" aria-label="Hình thức và học phí">
  <!-- Source stack (12 / 36 cards overlapping the format card); the two photos snap to opposite ends as the stack
       reaches mid-screen and levitate (same behaviour as the CEO MasterClass page). -->
  <div class="wrap">
    <div class="ml-stack">
      {flo('tl', 'float-1.png', ' wide')}{flo('bc', 'float-2.png', ' wide')}
      {stat('12', 'buổi học', 'cô đọng', 'a', 0, flo('tl', 'float-1.png', ' narrow'))}
      {stat('36', 'giờ học', 'thực chiến', 'b', 1, flo('bc', 'float-2.png', ' narrow'))}
      <article class="ml-st c rv" style="--i:2">
        <span class="eyebrow">Kết hợp huấn luyện</span>
        <h3>Online &amp; Offline</h3>
        <ul>
          <li>{fi('pin')}<div><b>Huấn luyện trực tiếp</b><span>Tại PSO Hub - 05 Trương Quốc Dung, P. Phú Nhuận, TP.HCM</span></div></li>
          <li>{fi('video')}<div><b>Huấn luyện trực tuyến</b><span>Video bài giảng kết hợp bài tập thực hành ứng dụng vào doanh nghiệp</span></div></li>
          <li>{fi('fee')}<div><b>Học phí: 42 triệu đồng</b></div></li>
        </ul>
      </article>
    </div>
  </div>
</section>'''

def testimonials():
    cards, data = '', []
    for i, s in enumerate(STORIES):
        cards += (f'<button class="ml-tcard rv" type="button" style="--i:{i}" data-i="{i}" aria-haspopup="dialog" aria-label="Đọc chia sẻ của {esc(s["n"])}">'
                  f'<span class="ml-tcard-img"><img src="{A}{s["img"].replace(".png", ".jpg")}" alt="" loading="lazy"></span>'
                  f'<span class="ml-tcard-qm" aria-hidden="true">{QUOTE}</span>'
                  f'<span class="ml-tcard-q">{esc(s["q"])}</span><span class="ml-tcard-n">{esc(s["n"])}</span><span class="ml-tcard-m">{esc(s["pos"])}</span>'
                  f'<span class="link ml-tcard-more">Xem chia sẻ</span></button>')
        data.append({'n': s['n'], 'm': s['pos'], 'img': A + s['img'].replace('.png', '.jpg'), 'p': s['full']})
    sj = json.dumps(data, ensure_ascii=False).replace('</', '<\\/')
    return f'''<section class="ml-sec ml-test" aria-labelledby="cmo-t">
  <div class="wrap">
    {head('Thị trường đang tìm kiếm điều gì ở<br>một CMO?', 'center', 'cmo-t')}
    <!-- 3 quotes: a row on desktop (the source carousel showed all three at once), swipe on phones. The whole card opens the popup. -->
    <div class="ml-tgrid">{cards}</div>
  </div>
  <div class="ml-modal" id="ml-modal" role="dialog" aria-modal="true" aria-labelledby="ml-modal-n" hidden>
    <div class="ml-modal-bg" data-close></div>
    <div class="ml-modal-box">
      <button class="ml-modal-x" type="button" data-close aria-label="Đóng"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
      <figure class="ml-modal-img"><img alt=""></figure>
      <div class="ml-modal-txt"><h3 id="ml-modal-n"></h3><p class="ml-modal-m"></p><div class="ml-modal-body"></div></div>
    </div>
  </div>
  <script type="application/json" id="ml-stories">{sj}</script>
</section>'''

def cert():
    return f'''<section class="ml-sec ml-cert" aria-labelledby="cn-t">
  <div class="wrap ml-cert-row">
    <div class="ml-cert-card rv">
      <h2 id="cn-t">Chứng nhận đồng cấp bởi<br>Viện Khoa học Ứng dụng PSO,<br>Viện Đào tạo quốc tế ISB,<br>Western Sydney Việt Nam</h2>
      <div class="ml-cert-figs"><p><b><span data-count="800">800</span>+</b> học viên</p><p><b><span data-count="50">50</span>+</b> doanh nghiệp</p></div>
    </div>
    <div class="ml-cert-img rv" style="--i:1"><div class="ml-tilt"><img src="{A}certificate.webp" alt="Mẫu chứng nhận Marketing Leadership MasterClass" loading="lazy" width="1400" height="1014"><span class="ml-glare" aria-hidden="true"></span></div></div>
  </div>
</section>'''

def field(fid, name, label, ic, typ='text', ac='', req=True, full=False, extra='', ph=''):
    t = f' type="{typ}"' if typ != 'text' else ''
    a = f' autocomplete="{ac}"' if ac else ''
    r = ' required' if req else ''
    star = ' <span class="req">*</span>' if req else ''
    return (f'<div class="ml-field{" full" if full else ""}"><label for="{fid}">{label}{star}</label>'
            f'<span class="ml-in"><svg class="ml-in-ic" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">{FIELD_IC[ic]}</svg>'
            f'<input class="ml-input" id="{fid}" name="{name}" placeholder="{esc(ph)}"{t}{a}{r}{extra}></span></div>')

def register():
    exp = ('<div class="ml-field"><label for="f-exp">Số năm kinh nghiệm <span class="req">*</span></label><span class="ml-in">'
           f'<svg class="ml-in-ic" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">{FIELD_IC["exp"]}</svg>'
           '<select class="ml-input" id="f-exp" name="experience-years" required><option value="" selected disabled>Chọn số năm kinh nghiệm</option><option>Dưới 5 năm</option><option>Từ 5 năm đến 10 năm</option><option>Trên 10 năm</option></select></span></div>')
    return f'''<section class="ml-sec ml-reg" id="hoc-phi" aria-labelledby="hp-t">
  <div class="wrap ml-reg-row">
    <div class="ml-fee">
      <h2 class="sr-only" id="hp-t">Học phí và học bổng</h2>
      <div class="ml-fee-cards">
        <div class="ml-fee-card rv"><span class="ml-fee-k">Học phí khóa học</span><p><b data-count="42">42</b><span>Triệu đồng</span></p></div>
        <div class="ml-fee-card rv" style="--i:1"><span class="ml-fee-k">Học bổng lên đến</span><p><b><span data-count="15">15</span>%</b></p></div>
      </div>
      <div class="ml-fee-txt rv" style="--i:2"><p class="ml-fee-h">Điều kiện áp dụng học bổng:</p><p>Áp dụng cho học viên/cựu học viên ISB, WSU, PSO</p></div>
    </div>
    <div class="ml-form-col" id="dang-ky">
      <!-- Form: DS inputs (Depth fill, 8px radius) with the source's leading field icons. Front-end check only - TODO Tech: submit to CRM. -->
      <form class="ml-form rv" style="--i:1" novalidate aria-labelledby="dk-t">
        <h2 id="dk-t">Đăng ký khóa học</h2>
        <div class="ml-fields">
          {field('f-name', 'full-name', 'Họ và tên', 'name', ac='name', full=True, ph='Nhập họ và tên')}
          {field('f-phone', 'phone', 'Số điện thoại', 'phone', 'tel', 'tel', extra=' inputmode="tel"', ph='Nhập số điện thoại')}
          {field('f-email', 'email', 'Email', 'mail', 'email', 'email', ph='Nhập email')}
          {field('f-org', 'organization', 'Nơi công tác', 'org', ac='organization', ph='Nhập nơi công tác')}
          {exp}
          {field('f-title', 'job-title', 'Chức vụ', 'title', ac='organization-title', full=True, ph='Nhập chức vụ')}
        </div>
        <label class="ml-check"><input type="checkbox" name="privacy-consent" required><span class="ml-box" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none"><path d="m3.5 8.5 3 3 6-7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" pathLength="1"/></svg></span><span>Bằng việc đăng ký, bạn xác nhận đã đọc và đồng ý với <a href="../../Chinh-sach-bao-mat/index.html">Chính sách bảo mật</a> và <a href="../../Dieu-khoan-su-dung/index.html">Điều khoản sử dụng</a> của chúng tôi.</span></label>
        <button class="btn btn-primary ml-submit" type="submit">{ARROW}<span class="ml-submit-t">Đăng ký ngay</span><span class="ml-spin" aria-hidden="true"></span></button>
        <div class="ml-done" role="status"><span class="ml-done-ic" aria-hidden="true"><svg viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="21" stroke="currentColor" stroke-width="2" pathLength="1"/><path d="m15 24.5 6 6 12-13" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" pathLength="1"/></svg></span><h3>Cảm ơn bạn đã đăng ký!</h3><p>Viện PSO sẽ liên hệ với bạn qua số điện thoại hoặc email trong thời gian sớm nhất.</p></div>
      </form>
    </div>
  </div>
</section>'''

def page():
    body = '\n'.join([hero(), overview(), featured(), benefits(), lecturers(), curriculum(), fmt(), testimonials(), cert(), register()])
    out = f'''<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Marketing Leadership MasterClass - Dẫn dắt Marketing tạo ảnh hưởng và tăng trưởng bền vững · Viện Khoa học Ứng dụng PSO</title>
<meta name="description" content="Marketing Leadership MasterClass: dẫn dắt Marketing tạo ảnh hưởng và tăng trưởng bền vững. 12 buổi, 36 giờ học thực chiến Online &amp; Offline tại Viện PSO.">
<!-- GENERATED by Dao-tao-ngan-han/_build/mlmc.py - edit the build files, not this page. -->
<style>{BASE_CSS}
{CSS}</style>
</head>
<body class="theme-mlmc">
{SHELL_TOP.strip()}
<main id="main">
{body}
</main>
{SHELL_FOOT}

{SHELL_JS}<script>
{JS}</script>
<script src="../../assets/shared/form-scroll.js" defer></script>
</body>
</html>
'''
    return out.replace('—', '-')

out = os.path.join(ROOT, 'Dao-tao-ngan-han', SLUG)
os.makedirs(out, exist_ok=True)
s = add_srcset(page(), 'Dao-tao-ngan-han/' + SLUG)
open(os.path.join(out, 'index.html'), 'w', encoding='utf-8').write(s)
print('built', SLUG, len(s))
