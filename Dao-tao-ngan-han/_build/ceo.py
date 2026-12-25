#!/usr/bin/env python3
"""Build the CEO MasterClass landing page (user, 2026-12-02).

  python3 Dao-tao-ngan-han/_build/ceo.py   ->  Dao-tao-ngan-han/CEO-MasterClass/index.html

Rebuild of pso.edu.vn/ceo-masterclass/ with the PSO design system's font, buttons and inputs,
keeping the source page's design and layout (dark sub-brand page, own landing header with anchor
nav, section order, centred heads, vertical curriculum tabs, 5-competency radar, testimonial slider,
fee cards + form, footer bar). Colours = the CEO MasterClass sub-brand palette (body.theme-masterclass,
documented in design-system/DESIGN.md "Sub-brand palettes").

Copy is verbatim from the source (em dashes -> "-", project rule). Testimonial full stories come from the
source page's "Xem chia sẻ" popups. Assets in Dao-tao-ngan-han/assets/ceo/ (ASCII names, resized).
Head CSS (fonts, tokens, type, buttons, tags) = the first block of Chinh-sach-bao-mat/index.html;
the PSO header/footer are NOT used - the source landing keeps its own sub-brand header and footer bar.
"""
import html, json, os, re, sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
sys.path.insert(0, os.path.join(ROOT, 'Chuong-trinh', '_build')); from phone_img import add_srcset   # 828px copies of large photos for phones
HERE = os.path.dirname(__file__)
rd = lambda p: open(os.path.join(ROOT, p), encoding='utf-8').read()
esc = html.escape
A = '../assets/ceo/'

# ---------- shared head CSS: @font-face + tokens + type + buttons + tags (stop before the PSO header block) ----------
SRC = rd('Chinh-sach-bao-mat/index.html')
def deeper(s):
    return re.sub(r'((?:href|src)=")\.\./', r'\1../../', s).replace('url("../', 'url("../../')
# main-site shell (user, 2026-12-02: "thay header này bằng header của mainsite"): full head CSS + Split Dock header,
# mega menu, mobile sheet and header/search scripts, same as the AI landings (Dao-tao-ngan-han/_build/build.py).
# Without body.hd-solid the header sits transparent over the video hero and morphs into the glass pill on scroll.
BASE_CSS = deeper(SRC[SRC.index('<style>') + 7:SRC.index('</style>')])
SHELL_TOP = deeper(SRC[SRC.index('<body class="hd-solid">') + len('<body class="hd-solid">'):SRC.index('<!-- ================= Chính sách bảo mật')])
SHELL_TOP = SHELL_TOP.replace(' aria-current="page"', '').replace('href="../../Dao-tao-ngan-han/CEO-MasterClass/index.html"', 'href="../../Dao-tao-ngan-han/CEO-MasterClass/index.html" aria-current="page"')
# main-site footer too (user, 2026-12-02: "Use main footer") - replaces the source CEO footer bar
SHELL_FOOT = deeper(SRC[SRC.index('<!-- ================= FOOTER (dark'):SRC.index('</footer>') + 9]).replace(' aria-current="page"', '')
SHELL_FOOT = SHELL_FOOT.replace('href="../../Dao-tao-ngan-han/CEO-MasterClass/index.html"', 'href="../../Dao-tao-ngan-han/CEO-MasterClass/index.html" aria-current="page"')
SHELL_JS = SRC[SRC.index('<script src="../assets/pattern/pso-pattern.js">'):SRC.index('</body>')]
SHELL_JS = deeper(re.sub(r"\n\s*/\* -+ HERO: headline \+ sub rise -+ \*/\n\s*var heroHead = .*?\n\s*requestAnimationFrame\(function \(\) \{ heroHead\.classList\.add\('in'\); \}\);", '', SHELL_JS))
assert 'heroHead' not in SHELL_JS
CSS = rd('Dao-tao-ngan-han/_build/ceo.css')
JS = rd('Dao-tao-ngan-han/_build/ceo.js')
STORIES = json.load(open(os.path.join(HERE, 'ceo-testimonials.json'), encoding='utf-8'))

# ---------- icons (24px grid, 1.5 stroke, bare - no tile) ----------
I = {
 'swap': '<path d="M4 8h14M14 4l4 4-4 4"/><path d="M20 16H6M10 12l-4 4 4 4"/>',
 'flow': '<rect x="3" y="3.5" width="7" height="5" rx="1.3"/><rect x="14" y="15.5" width="7" height="5" rx="1.3"/><path d="M6.5 8.5v4a2 2 0 0 0 2 2h9v1"/><circle cx="17.5" cy="6" r="2.5"/>',
 'compass': '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
 'network': '<circle cx="12" cy="5" r="2.2"/><circle cx="5" cy="18" r="2.2"/><circle cx="19" cy="18" r="2.2"/><circle cx="12" cy="12.5" r="1.6"/><path d="M12 7.2v3.7M10.7 13.5 6.6 16.6M13.3 13.5l4.1 3.1M7.2 18h9.6"/>',
 'gauge': '<path d="M4 17a8 8 0 1 1 16 0"/><path d="M12 17l4-5"/><path d="M7.5 13.5l.01 0M12 9l.01 0M16.5 9.8l.01 0"/><path d="M3 20h18"/>',
 'target': '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/><path d="m15.5 8.5 4-4M17 4.5h2.5V7"/>',
 'mentor': '<circle cx="7" cy="7.5" r="2.5"/><path d="M2.5 19c0-3 2-5 4.5-5s4.5 2 4.5 5"/><rect x="12.5" y="4" width="9" height="7" rx="1.2"/><path d="M15 13.5l2-2.5 2 2.5"/>',
 'search': '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/><path d="M8 10.5h5M10.5 8v5"/>',
 'circle': '<circle cx="12" cy="12" r="8.5" stroke-dasharray="2.5 3"/><circle cx="12" cy="3.5" r="1.8"/><circle cx="4.6" cy="16.3" r="1.8"/><circle cx="19.4" cy="16.3" r="1.8"/><circle cx="12" cy="12" r="2.2"/>',
 'board': '<circle cx="12" cy="5.5" r="2.2"/><circle cx="4.5" cy="9" r="1.8"/><circle cx="19.5" cy="9" r="1.8"/><path d="M3 15h18M5 15v5M19 15v5"/><path d="M8.5 12.5a3.5 3.5 0 0 1 7 0"/>',
 'bulb': '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"/>',
 'finance': '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6"/><path d="M12 11v7M14 12.5h-2.8a1.4 1.4 0 0 0 0 2.8h1.6a1.4 1.4 0 0 1 0 2.8H10"/>',
 'chip': '<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9.5" y="9.5" width="5" height="5" rx=".8"/><path d="M9 2.5V6M15 2.5V6M9 18v3.5M15 18v3.5M2.5 9H6M2.5 15H6M18 9h3.5M18 15h3.5"/>',
 'lead': '<circle cx="12" cy="7.5" r="3.5"/><path d="M5 20.5c0-3.9 3.1-6.5 7-6.5s7 2.6 7 6.5"/><path d="m12 14 1.3 2.6L12 20l-1.3-3.4z"/>',
 'growth': '<path d="M3 20.5h18"/><path d="M6 16.5v-3M10.5 16.5v-6M15 16.5v-8.5M19.5 16.5V5"/><path d="M4 10l5-4.5 3.5 2.5L18 3"/><path d="M15 3h3v3"/>',
 'place': '<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
 'monitor': '<rect x="2.5" y="4" width="19" height="13" rx="2"/><path d="M8 21h8M12 17v4"/><path d="m10.5 8.5 4 2-4 2z"/>',
 'school': '<path d="M3 21h18M5 21V10l7-5 7 5v11"/><path d="M9.5 21v-5h5v5M12 10.5v.01"/>',
 'phone': '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
 'mail': '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
 'calendar': '<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/><path d="M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01"/>',
 'clock': '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
 'scale': '<path d="M12 4v16M7 20h10M5 7h14"/><path d="M5 7 2.5 13a2.5 2.5 0 0 0 5 0z"/><path d="M19 7l-2.5 6a2.5 2.5 0 0 0 5 0z"/>',
 'check': '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
 'quote': '<path d="M9.5 7H6a2 2 0 0 0-2 2v3.5a2 2 0 0 0 2 2h2.5V16a2.5 2.5 0 0 1-2.5 2.5M20 7h-3.5a2 2 0 0 0-2 2v3.5a2 2 0 0 0 2 2H19V16a2.5 2.5 0 0 1-2.5 2.5"/>',
}
def svg(k, cls=''):
    c = f' class="{cls}"' if cls else ''
    return f'<svg{c} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{I[k]}</svg>'
def ic(k, cls='mc-ic'):
    # draw-on icon: every stroke gets pathLength=1 so CSS can animate dashoffset 1 -> 0 on reveal
    s = re.sub(r'<(path|circle|rect)\b', r'<\1 pathLength="1"', I[k]).replace(' stroke-dasharray="2.5 3"', '')
    return f'<span class="{cls}" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">{s}</svg></span>'
def svgfile(name):
    """Inline one of the user's icon files from assets/ceo/icons (supplied 2026-12-02, CEO MasterClass/Icon)."""
    t = open(os.path.join(ROOT, 'Dao-tao-ngan-han', 'assets', 'ceo', 'icons', name), encoding='utf-8').read().strip()
    t = re.sub(r'<svg width="\d+" height="\d+"', '<svg aria-hidden="true" focusable="false"', t, 1)
    t = t.replace('#6D69FF', 'currentColor')   # colour comes from CSS (ready icons white, user 2026-12-02)
    return t.replace('<path d=', '<path pathLength="1" d=')   # stroked paths draw on reveal (filled ones just show)
def lottie(name, cls):
    return f'<span class="{cls}" data-lottie="{A}lottie/{name}.json" aria-hidden="true"></span>'
# quote mark as a filled shape (user, 2026-12-02)
QUOTE = '<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M13.5 7.5c-5.2 1.3-9 5.6-9 11.3v4.4A2.8 2.8 0 0 0 7.3 26h4.4a2.8 2.8 0 0 0 2.8-2.8v-4.4a2.8 2.8 0 0 0-2.8-2.8H8.9c.5-2.9 2.5-5 5.3-5.9a1.3 1.3 0 0 0 .9-1.2v-.1a1.3 1.3 0 0 0-1.6-1.3zm14 0c-5.2 1.3-9 5.6-9 11.3v4.4a2.8 2.8 0 0 0 2.8 2.8h4.4a2.8 2.8 0 0 0 2.8-2.8v-4.4a2.8 2.8 0 0 0-2.8-2.8h-2.8c.5-2.9 2.5-5 5.3-5.9a1.3 1.3 0 0 0 .9-1.2v-.1a1.3 1.3 0 0 0-1.6-1.3z"/></svg>'
NEWTAG = '<span class="tag mc-new">New</span>'
ARROW = '<span class="btn-icon" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span>'
CHEV = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>'
def head(h2, cls='', hid=None):
    i = f' id="{hid}"' if hid else ''
    return f'<h2 class="mc-h2 {cls} rv"{i}>{h2}</h2>'

# ---------- content (verbatim from pso.edu.vn/ceo-masterclass, 2026-12-02) ----------
NAV = [('tong-quan', 'Tổng quan'), ('nguoi-hoc', 'Nút thắt'), ('giang-vien', 'Giảng viên'), ('cau-truc-khoa-hoc', 'Cấu trúc khóa học'), ('hoc-phi', 'Học phí')]
# ---------- adjustment brief (user's xlsx "CEO MasterClass _ Điều chỉnh landing page", 2026-12-22) ----------
HERO_LEAD = 'Thị trường đổi chiều nhanh hơn kế hoạch năm của bạn. Tệp khách bão hòa, chi phí cao hơn, luật chơi đổi liên tục. Doanh nghiệp cần người lãnh đạo ra quyết định nhanh, đúng, và có hệ thống.'
HERO_INFO = [('calendar', 'Khai giảng', 'Tháng 3/2027'),
             ('clock', 'Thời lượng', '12 buổi\n6 chuyên đề'),
             ('monitor', 'Hình thức', '39 giờ trực tiếp\n19 giờ trực tuyến'),
             ('place', 'Địa điểm', 'PSO Hub\n05 Trương Quốc Dung,\nPhường Phú Nhuận, TP. HCM')]
# pain point stats: (number html, text) - number html may carry a data-count span
STATS = [('<span data-count="157">157</span>.000', 'doanh nghiệp rút khỏi thị trường trong 8 tháng đầu năm 2026'),
         ('<span data-count="60">60</span>,2%', 'cho rằng khách hàng ngày càng khó tìm'),
         ('6 - 8%', 'số ít doanh nghiệp linh hoạt trước những thay đổi về chính sách')]
KNOTS = [('target', 'Thị trường', 'Thị trường cũ chạm trần, khách khó tìm hơn', 'Đã đến lúc khai phá kênh mới và tối ưu chi phí để doanh thu bứt phá bền vững.'),
         ('gauge', 'Lợi nhuận', 'Chi phí tăng, giá bán khó bảo toàn', 'Cần cải tiến vận hành để giữ vững biên lợi nhuận và tạo ra giá trị vượt trội cho khách hàng.'),
         ('finance', 'Dòng tiền', 'Thách thức đến từ nguồn vốn', 'Hệ thống tài chính rõ ràng sẽ giúp bạn tự tin mở rộng quy mô và thuyết phục nhà đầu tư.'),
         ('scale', 'Luật chơi', 'Luật đổi, cần sự linh hoạt', 'Nắm bắt sớm các thay đổi về thuế và pháp lý để doanh nghiệp chủ động thích ứng.'),
         ('chip', 'Công nghệ', 'AI đổi cách cạnh tranh. Đối thủ làm nhanh hơn, rẻ hơn', 'Tận dụng công nghệ để tối ưu hiệu suất và tạo ra lợi thế cạnh tranh khác biệt.')]
# one highlighted question per module (same order as MODULES)
QUESTIONS = ['Khi thị trường cũ chạm trần, công ty nên tăng trưởng từ đâu?',
             'Chi phí tăng, lợi nhuận mỏng dần: tiền đang chảy đi đâu, rủi ro và thuế nằm ở đâu?',
             'Áp dụng AI vào use case nào trước để tạo lợi thế cạnh tranh, không chỉ chạy theo xu hướng?',
             'Làm sao để bộ máy đủ linh hoạt khi thị trường đổi chiều?',
             'Luật thay đổi liên tục: đâu là những rủi ro pháp lý người đứng đầu phải nắm?',
             'Làm sao giữ được người giỏi và đội ngũ vững khi công ty phải đổi hướng?']
# fee inclusions: (bold lead, rest)
INCLUDES = [('39 giờ huấn luyện trực tiếp', ' tại PSO Hub với 12 Executive Coach'),
            ('18 giờ học online', ' theo nhịp riêng: video bài giảng và bài tập thực hành'),
            ('The Catalyst Diagnostic', ': bóc tách điểm nghẽn doanh nghiệp bạn ngay trong lớp'),
            ('Strategy Session 1:1', ' với Executive Coach'),
            ('CEO Peer Advisory Board', ' phản biện đa chiều hoàn thiện Business Plan của bạn'),
            ('The Catalyst Circle', ': cộng đồng lãnh đạo, có CEO kỳ cựu đồng hành'),
            ('Chứng nhận đồng cấp', ' bởi Viện PSO, Viện ISB, Western Sydney Việt Nam')]
SPEAKERS = [('gv1.png', 'Dr. Lê Huỳnh Phương Thục', 'Chairwoman, PSO Institute; Former Managing Director, Guardian Vietnam'),
            ('gv2.png', 'Ms. Nguyễn Đặng Quỳnh Anh', 'Founder, ISL Education Board Advisor, California Wellness Group'),
            ('gv3.jpg', 'Mr. Tony Đặng Quốc Tuấn', 'Founder & CEO, Tony & Partners'),
            ('gv4.jpg', 'Mr. Nguyễn Thành Trung', 'CEO, Công ty Cổ phần Đầu tư FinSuccess'),
            ('gv5.png', 'Dr. Duy Đặng', 'Co-founder & CEO, NetIQ'),
            ('gv6.jpg', 'Mr. Nguyễn Trọng Tấn', 'CEO Chợ Tốt, Mudah.my'),
            ('gv7.jpg', 'Mr. Kim Lê Huy', 'General Director, Vice President Consumer Goods Division, DKSH Vietnam'),
            ('gv8.jpg', 'Ms. Phoebe Tran', 'Country Director, Crimson Education Vietnam'),
            ('gv9.png', 'Dr. Lê Minh Phiếu', 'Managing Lawyer, LMP Law LLC'),
            ('gv10.jpg', 'Ms. Trần Thị Lan Anh', 'Board Advisor, Vietnamese Corporations'),
            ('gv11.jpg', 'Dr. Phạm Minh Vũ', 'Academic Manager, PSO Institute'),
            ('gv12.jpg', 'Mr. Sumeet Wadhwa', 'CEO, Castrol Gogoro Mobility')]
SPK_NOTE = 'Đội ngũ giảng viên của chương trình CEO Master Class được tuyển chọn kỹ lưỡng và có thể được điều chỉnh linh hoạt bởi Viện PSO nhằm đảm bảo chất lượng đào tạo và trải nghiệm học tập ở tiêu chuẩn cao nhất cho học viên.'
# (tab title, panel image, panel title, values, guides); a value starting with "+" is the NEW item (bold + tag)
MODULES = [
 ('Dẫn Dắt Tăng Trưởng bằng Chiến Lược & Đổi Mới', 'cd1.webp', 'Dẫn dắt tăng trưởng bằng chiến lược và đổi mới',
  ['Tư duy chiến lược & lợi thế cạnh tranh', 'Chiến lược tăng trưởng & mô hình kinh doanh', 'Đổi mới sáng tạo & chuyển đổi mô hình'],
  ['Dr. Lê Huỳnh Phương Thục', 'Ms. Nguyễn Đặng Quỳnh Anh']),
 ('Quản trị Tài chính Toàn diện trong Kỷ nguyên mới', 'cd2.webp', 'Quản trị tài chính toàn diện trong kỷ nguyên mới',
  ['Tư duy tài chính & phân tích báo cáo tài chính', 'Chiến lược tài chính, rủi ro & thuế trong doanh nghiệp', 'Tổ chức thông tin cho việc ra quyết định'],
  ['Mr. Đặng Quốc Tuấn (Tony)', 'Mr. Nguyễn Thành Trung']),
 ('Dẫn lối tương lai bằng công nghệ & AI', 'cd3.webp', 'Dẫn lối tương lai bằng công nghệ & AI',
  ['Chiến lược công nghệ & AI cho lãnh đạo', 'Xây dựng & triển khai lộ trình chuyển đổi số thực tiễn'],
  ['Dr. Duy Đặng', 'Mr. Nguyễn Trọng Tấn']),
 ('Tối ưu hoạt động & năng lực tổ chức', 'cd4.webp', 'Tối ưu hoạt động & năng lực tổ chức',
  ['Thiết kế hệ thống vận hành hiệu suất cao', 'Xây dựng cấu trúc tổ chức linh hoạt', 'Quản trị hiệu quả vận hành bằng dữ liệu (data & platform)'],
  ['Mr. Kim Lê Huy', 'Ms. Trần Mai Phương']),
 ('Nền tảng pháp lý trong quản trị hiện đại', 'cd5.webp', 'Nền tảng pháp lý trong quản trị hiện đại',
  ['Khung pháp lý trọng yếu trong quản trị doanh nghiệp hiện đại'],
  ['Dr. Lê Minh Phiếu']),
 ('Nâng tầm lãnh đạo & văn hoá tổ chức', 'cd6.webp', 'Nâng tầm lãnh đạo & văn hoá tổ chức',
  ['+Đổi mới sản phẩm & Tăng trưởng khởi nghiệp', 'Năng lực lãnh đạo dành cho CEO (leadership mastery)', 'Văn hoá tổ chức & đội ngũ hiệu suất cao', 'Chiến lược nhân tài & năng lực tổ chức'],
  ['Ms. Trần Thị Lan Anh', 'Dr. Phạm Minh Vũ', 'Mr. Sumeet Wadhwa']),
]
VALUES = [('val-1.png', 'Strategy Session 1:1', 'Phiên tư vấn chiến lược 1:1, giải quyết chuyên sâu vấn đề quản trị cùng Executive Coach', False),
          ('val-2.svg', 'The Catalyst Diagnostic', 'Bóc tách “điểm nghẽn” và tìm ra lời giải chiến lược cho chính doanh nghiệp mình ngay trong phiên học.', False),
          ('val-3.svg', 'The Catalyst Circle', 'Kết nối cộng đồng các nhà lãnh đạo với sự đồng hành cùng CEO kỳ cựu', False),
          ('val-4.png', 'CEO Peer Advisory Board', 'Biến lớp học thành hội đồng BOD, trực tiếp phản biện nhằm tối ưu hóa chiến lược', True)]
# radar order = source order; positions: tl, tr, bl, bc, br
CORE = [('core-1.svg', 'Sự nhạy bén chiến lược và đổi mới trong mô hình kinh doanh', 'tl'),
        ('core-2.svg', 'Năng lực ra quyết định điều hành và quản trị tài chính thực chiến', 'tr'),
        ('core-3.svg', 'Tư duy công nghệ và ứng dụng số hóa', 'bl'),
        ('core-4.svg', 'Vị thế ảnh hưởng và nghệ thuật lãnh đạo', 'bc'),
        ('core-5.svg', 'Tư duy phát triển (Growth Mindset) và Khả năng tự huấn luyện.', 'br')]
SCHOLAR = ['Học bổng 10% dành cho học viên được giới thiệu từ mạng lưới CEO MasterClass, gồm Executive Coach và các Catalyst (Học viên/Cựu học viên)',
           '10% cho học viên/cựu học viên ISB, WSU, PSO',
           '5% cho học viên đăng ký nhóm từ 2 người trở lên']

# ---------- sections ----------
def header():
    return SHELL_TOP.strip()

def hero():
    info = ''.join(f'<li>{ic(k, "mc-ic")}<div><span class="mc-hero-k">{esc(a)}</span><b>{esc(b).replace(chr(10), "<br>")}</b></div></li>' for k, a, b in HERO_INFO)
    return f'''<section class="mc-hero" id="top" style="--hm-h:420px;--hm-pos:50% 12%" aria-labelledby="hero-title">
  <!-- Looping course video (desktop) over the poster frame; scrims fade into Midnight.
       Chosen 2026-12-22 (marcom pick, Option B): "Financial Analysis" clip (user file, 4K -> 1280x720 H.264 1.2 Mbps, no audio). Phone framing via --hm-h / --hm-pos on the section. -->
  <div class="mc-hero-media" aria-hidden="true">
    <img src="{A}hero-fin-poster.webp" alt="" fetchpriority="high">
    <video class="mc-hero-video" muted loop playsinline preload="metadata" poster="{A}hero-fin-poster.webp" data-src="{A}hero-fin.mp4"></video>
  </div>
  <div class="mc-hero-txt">
    <span class="eyebrow mc-hero-eb"><span>CEO MasterClass</span></span>
    <h1 id="hero-title"><span class="ln"><span>Tăng trưởng bền vững</span></span><span class="ln strong"><span>giữa thị trường biến động</span></span></h1>
    <p class="mc-hero-lead">{esc(HERO_LEAD)}</p>
    <a class="btn btn-primary mc-hero-cta" href="#dang-ky">{ARROW}<span>Nhận tư vấn</span></a>
  </div>
  <div class="wrap mc-hero-bar-wrap">
    <ul class="mc-hero-bar glass" aria-label="Thông tin khóa học">{info}</ul>
  </div>
</section>'''

def ready():
    # pain point (brief row 3): three market figures, big number + line, glass cards
    cards = ''.join(f'<div class="mc-stat rv" style="--i:{i}"><b class="mc-stat-n">{n}</b><p>{esc(t)}</p></div>' for i, (n, t) in enumerate(STATS))
    return f'''<section class="mc-sec mc-ready" id="tong-quan" aria-labelledby="tq-t">
  <div class="wrap">
    {head('Một năm thị trường<br>sàng lọc doanh nghiệp', 'center', 'tq-t')}
    <div class="mc-stat-grid">{cards}</div>
    <div class="mc-video rv" data-yt="30JS5fubFP0">
      <img src="{A}intro-thumb.webp" alt="Video giới thiệu CEO MasterClass" loading="lazy">
      <button class="mc-play" type="button" aria-label="Phát video giới thiệu CEO MasterClass"><span class="mc-play-ring" aria-hidden="true"></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/></svg></button>
    </div>
  </div>
</section>'''

def audience():
    # who it is for + the five knots (brief row 4; replaces "Học viên CEO MasterClass là ai?" and "Giá trị nhận được")
    cards = ''.join(f'<article class="mc-knot glass rv" style="--i:{i}"><span class="mc-ic" aria-hidden="true"><img src="{A}knot-{i+1:02d}-still.webp" data-anim="{A}knot-{i+1:02d}.webp" alt="" width="104" height="104" loading="lazy"></span><span class="eyebrow mc-knot-k">{i+1:02d} · {esc(lab)}</span><h3>{esc(t)}</h3><p>{esc(d)}</p></article>'
                    for i, (k, lab, t, d) in enumerate(KNOTS))
    return f'''<section class="mc-sec mc-aud" id="nguoi-hoc" aria-labelledby="nh-t">
  <div class="wrap">
    <div class="mc-aud-head">
      <span class="eyebrow mc-eb rv">Khóa học dành cho Founder &amp;<br class="br-m"> Lãnh đạo bộ phận tại SMEs</span>
      <h2 class="mc-h2 rv" style="--i:1" id="nh-t">Cách làm từng giúp công ty bạn đi lên, năm nay có thể không còn phù hợp</h2>
      <p class="mc-lead rv" style="--i:2">Mỗi quyết định sai đắt hơn, và thời gian để sửa ngắn hơn, bạn có đang gặp phải những nút thắt này:</p>
    </div>
    <div class="mc-knot-grid">{cards}</div>
  </div>
</section>'''

def speakers():
    cards = ''.join(f'<article class="mc-spk rv" style="--i:{i % 6}"><div class="mc-spk-img"><img src="{A}{f}" alt="{esc(n)}" loading="lazy"></div><h3>{esc(n)}</h3><p>{esc(r)}</p></article>' for i, (f, n, r) in enumerate(SPEAKERS))
    return f'''<section class="mc-sec mc-spks" id="giang-vien" aria-labelledby="gv-t">
  <div class="wrap">
    {head('Học dẫn dắt<br>từ người từng dẫn dắt', 'center', 'gv-t')}
    <div class="mc-spk-grid">{cards}</div>
    <p class="mc-note rv">{esc(SPK_NOTE)}</p>
  </div>
</section>'''

def curriculum():
    tabs, panels = '', ''
    for i, (t, img, pt, vals, guides) in enumerate(MODULES):
        on = i == 0
        tabs += (f'<button class="mc-tab" type="button" role="tab" id="cd-tab-{i+1}" aria-controls="cd-{i+1}" aria-selected="{str(on).lower()}" tabindex="{0 if on else -1}">'
                 f'<span class="mc-tab-n">Chuyên đề {i+1}</span><span class="mc-tab-t">{esc(t)}</span></button>')
        vl = ''.join(f'<li class="is-new"><b>{esc(v[1:])}</b><span class="tag mc-new">New</span></li>' if v.startswith('+') else f'<li>{esc(v)}</li>' for v in vals)
        gl = ''.join(f'<li>{esc(g)}</li>' for g in guides)
        panels += (f'<div class="mc-panel{" on" if on else ""}" role="tabpanel" id="cd-{i+1}" aria-labelledby="cd-tab-{i+1}"{"" if on else " hidden"}>'
                   f'<div class="mc-panel-img"><img src="{A}{img}" alt="Chuyên đề {i+1}: {esc(pt)}" loading="lazy"></div>'
                   f'<h3>{esc(pt)}</h3><p class="mc-panel-q">“{esc(QUESTIONS[i])}”</p><p class="mc-panel-k">Giá trị nhận được:</p><ul class="mc-dots">{vl}</ul>'
                   f'<p class="mc-panel-k">Người hướng dẫn:</p><ul class="mc-dots">{gl}</ul></div>')
    acc = ''.join(f'<div class="mc-acc-item glass{" open" if i == 0 else ""}" data-panel="cd-{i+1}">'
                  f'<button class="mc-acc-btn" type="button" aria-expanded="{str(i == 0).lower()}" aria-controls="acc-{i+1}">'
                  f'<span class="mc-acc-k">Chuyên đề {i+1}</span><b>{esc(t)}</b><svg class="mc-acc-chev" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m6 9 6 6 6-6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button>'
                  f'<div class="mc-acc-body" id="acc-{i+1}"><div></div></div></div>' for i, (t, *_r) in enumerate(MODULES))
    return f'''<section class="mc-sec mc-cur" id="cau-truc-khoa-hoc" aria-labelledby="ct-t">
  <div class="wrap mc-cur-row">
    <!-- ≤767: tabs + card are hidden; ceo.js moves each panel into the accordion below (same panel markup, no copy) -->
    <div class="mc-cur-card glass rv">{panels}</div>
    <div class="mc-cur-list">
      {head('Mỗi chuyên đề trả lời một câu hỏi bạn đang phải giải quyết', '', 'ct-t')}
      <div class="mc-tabs rv" style="--i:1" role="tablist" aria-label="Chuyên đề" aria-orientation="vertical"><span class="mc-tabs-ind" aria-hidden="true"></span>{tabs}</div>
      <div class="mc-acc">{acc}</div>
    </div>
  </div>
</section>'''

def training():
    def flo(pos, extra=''):
        img = 'training.png' if pos == 'tl' else 'training-2.jpg'   # photo 2 supplied by the user, 2026-12-02
        return f'<span class="mc-float {pos}{extra}" aria-hidden="true"><span class="mc-float-in"><img src="{A}{img}" alt="" loading="lazy"></span></span>'
    def stat(n, a, b, cls, i, f):
        return (f'<article class="mc-tcard-s {cls} rv" style="--i:{i}">{f}'
                f'<b class="mc-num" data-count="{int(n)}" data-pad="{len(n)}">{n}</b><span>{a}<br>{b}</span></article>')
    return f'''<section class="mc-sec mc-train" aria-label="Lịch học và hình thức">
  <!-- Source layout (≥1200px): card A and B overlap card C; two photos float in front of A / behind B and drift in
       opposite directions while scrolling (source: GSAP scrub on .pso-training__float). Below 1200px: A + B side by side, C full width. -->
  <div class="wrap">
    <div class="mc-stack">
      {flo('tl', ' wide')}{flo('bc', ' wide')}
      {stat('12', 'buổi học', 'cô đọng', 'a', 0, flo('tl', ' narrow'))}
      {stat('06', 'chuyên đề', 'tinh túy', 'b', 1, flo('bc', ' narrow'))}
      <article class="mc-tcard-s c rv" style="--i:2">
        <span class="eyebrow">Ngày khai giảng: 6/3/2027</span>
        <h3>Huấn luyện kết hợp Online &amp; Offline</h3>
        <ul>
          <li>{ic('place')}<div><b>39 giờ Huấn luyện trực tiếp</b><span>Tại PSO Hub - 05 Trương Quốc Dung, P. Phú Nhuận, TP.HCM</span></div></li>
          <li>{ic('monitor')}<div><b>18 giờ Học tập trực tuyến</b><span>Video bài giảng kết hợp bài tập thực hành được thiết kế theo mô hình Self-Paced Learning. Học viên chủ động hoàn thành mục tiêu theo tốc độ cá nhân</span></div></li>
        </ul>
      </article>
    </div>
  </div>
</section>'''

def values():
    vs = ''.join(f'<div class="mc-val rv" style="--i:{i}">{NEWTAG if new else ""}<span class="mc-val-ic" aria-hidden="true"><img src="{A}icons/{k}" alt="" width="40" height="40" loading="lazy"></span><h3>{esc(t)}</h3><p>{esc(d)}</p></div>' for i, (k, t, d, new) in enumerate(VALUES))
    core = ''.join(f'<div class="mc-core-item {pos} rv" style="--i:{i + 1}"><img class="mc-core-ic" src="{A}icons/{k}" alt="" width="64" height="64" loading="lazy"><p>{esc(t)}</p></div>' for i, (k, t, pos) in enumerate(CORE))
    return f'''<section class="mc-sec mc-vals" aria-labelledby="gt-t">
  <div class="wrap">
    <div class="mc-vals-head">
      <h2 class="mc-h2 center rv" id="gt-t">Bạn sẽ giải bài toán<br>của chính doanh nghiệp mình</h2>
      <p class="mc-lead center rv" style="--i:1">Bốn cách làm giúp mỗi buổi học, bạn sẽ ra được quyết định cho công ty, không chỉ là thêm kiến thức.</p>
    </div>
    <div class="mc-val-grid">{vs}</div>
    <div class="mc-outcome glass rv">
      <div class="mc-outcome-main">
        <span class="eyebrow">Đầu ra của khóa</span>
        <h3><span class="mc-grad">Business Plan thật</span> cho doanh nghiệp của bạn</h3>
      </div>
      <div class="mc-outcome-side">
        <b class="mc-outcome-n" data-count="12">12</b>
        <p>chuyên gia và các học viên khác phản biện như một hội đồng quản trị</p>
      </div>
    </div>
    <!-- 5 core competencies: title in the centre, items around it. The user's wave.lottie ripples out from the "5",
         with a glow behind the number (user, 2026-12-02; replaces the CSS rings) -->
    <div class="mc-core">
      <h2 class="mc-core-t rv">Đào tạo <b class="mc-core-n"><span class="mc-glow" aria-hidden="true"></span>{lottie('wave', 'mc-wave')}<span class="mc-core-5" data-count="5">5</span></b> năng lực cốt lõi<br>cấp điều hành</h2>
      {core}
    </div>
  </div>
</section>'''

def testimonials():
    cards, data = '', []
    for i, s in enumerate(STORIES):
        img = 'hv-' + s['img'].rsplit('/', 1)[1].rsplit('.', 1)[0] + '.jpg'
        meta = ' - '.join(x for x in (s['pos'], s['comp']) if x)
        cards += (f'<button class="mc-tcard glass" type="button" data-i="{i}" aria-haspopup="dialog" aria-label="Đọc chia sẻ của {esc(s["n"])}">'
                  f'<span class="mc-tcard-img"><img src="{A}{img}" alt="" loading="lazy"></span>'
                  f'<span class="mc-tcard-qm" aria-hidden="true">{QUOTE}</span>'
                  f'<span class="mc-tcard-q">{esc(s["q"])}</span><span class="mc-tcard-n">{esc(s["n"])}</span><span class="mc-tcard-m">{esc(meta)}</span>'
                  f'<span class="link mc-tcard-more">Xem chia sẻ</span></button>')
        data.append({'n': s['n'], 'm': meta, 'img': A + img, 'p': [p.replace('—', '-') for p in s['full']]})
    sj = json.dumps(data, ensure_ascii=False).replace('</', '<\\/')
    dots = ''.join(f'<button type="button" aria-label="Tới nhóm chia sẻ {i+1}"></button>' for i in range(len(STORIES)))
    return f'''<section class="mc-sec mc-test" aria-labelledby="hv-t">
  <div class="wrap">
    {head('Học viên nói gì về CEO MasterClass?', 'center', 'hv-t')}
    <!-- Slider: scroll-snap track (swipe / drag / arrows / dots). The whole card opens the story popup;
         the source "Xem chia sẻ" label is kept at the bottom right (user, 2026-12-02). -->
    <div class="mc-slider rv" style="--i:1">
      <button class="mc-arrow prev" type="button" aria-label="Chia sẻ trước">{CHEV}</button>
      <div class="mc-track" tabindex="0" aria-label="Chia sẻ của học viên">{cards}</div>
      <button class="mc-arrow next" type="button" aria-label="Chia sẻ sau">{CHEV}</button>
    </div>
    <div class="mc-dotsnav" role="group" aria-label="Chọn nhóm chia sẻ">{dots}</div>
  </div>
  <div class="mc-modal" id="mc-modal" role="dialog" aria-modal="true" aria-labelledby="mc-modal-n" hidden>
    <div class="mc-modal-bg" data-close></div>
    <div class="mc-modal-box">
      <button class="mc-modal-x" type="button" data-close aria-label="Đóng"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
      <figure class="mc-modal-img"><img alt=""></figure>
      <div class="mc-modal-txt"><h3 id="mc-modal-n"></h3><p class="mc-modal-m"></p><div class="mc-modal-body"></div></div>
    </div>
  </div>
  <script type="application/json" id="mc-stories">{sj}</script>
</section>'''

def cert():
    return f'''<section class="mc-sec mc-cert" aria-labelledby="cn-t">
  <div class="wrap mc-cert-row">
    <div class="mc-cert-card glass rv">
      <h2 id="cn-t"><span class="mc-cert-k">Chứng nhận đồng cấp bởi</span>Viện Khoa học Ứng dụng PSO,<br>Viện Đào tạo quốc tế ISB,<br>Western Sydney Việt Nam</h2>
      <div class="mc-cert-figs"><p><b data-count="800">800</b><b>+</b> học viên</p><p><b data-count="50">50</b><b>+</b> doanh nghiệp</p></div>
    </div>
    <div class="mc-cert-img rv" style="--i:1"><div class="mc-tilt"><img src="{A}certificate.webp" alt="Mẫu chứng nhận CEO MasterClass" loading="lazy" width="1400" height="1014"><span class="mc-glare" aria-hidden="true"></span></div></div>
  </div>
</section>'''

def register():
    sl = ''.join(f'<li>+ {esc(s)}</li>' for s in SCHOLAR)
    inc = ''.join(f'<li>{svg("check")}<span><b>{esc(a)}</b>{esc(b)}</span></li>' for a, b in INCLUDES)
    return f'''<section class="mc-sec mc-reg" id="hoc-phi" aria-labelledby="hp-t">
  <div class="wrap mc-reg-row">
    <div class="mc-fee">
      <h2 class="sr-only" id="hp-t">Học phí và học bổng</h2>
      <div class="mc-fee-cards">
        <div class="mc-fee-card fee rv"><span class="mc-fee-k">Học phí khóa học</span><p><b data-count="54">54</b><span>Triệu đồng</span></p></div>
        <div class="mc-fee-card sch rv" style="--i:1"><span class="mc-fee-k">Học bổng lên tới</span><p><b data-count="15">15</b><span>%</span></p></div>
      </div>
      <div class="mc-fee-txt rv" style="--i:2">
        <p class="mc-fee-h">Điều kiện học bổng:</p>
        <ul>{sl}</ul>
        <p class="mc-fee-note">Lưu ý: Ưu đãi nhóm được áp dụng đồng thời với các ưu đãi khác và tối đa 15%</p>
      </div>
      <div class="mc-inc rv" style="--i:3">
        <p class="mc-fee-h">Bạn sẽ nhận được:</p>
        <ul>{inc}</ul>
      </div>
    </div>
    <div class="mc-form-col" id="dang-ky">
      <!-- Form: DS inputs on a white panel. Front-end check only - TODO Tech: submit to CRM. Labels are the source placeholders. -->
      <form class="mc-form rv" style="--i:1" novalidate aria-labelledby="dk-t">
        <h2 id="dk-t">Đăng ký tư vấn</h2>
        <div class="mc-fields">
          <div class="mc-field full"><label for="f-name">Họ và tên <span class="req">*</span></label><input class="mc-input" id="f-name" placeholder="Nhập họ và tên" name="full-name" autocomplete="name" required></div>
          <div class="mc-field"><label for="f-phone">Điện thoại <span class="req">*</span></label><input class="mc-input" id="f-phone" placeholder="Nhập điện thoại" name="phone" type="tel" autocomplete="tel" inputmode="tel" required></div>
          <div class="mc-field"><label for="f-email">Email <span class="req">*</span></label><input class="mc-input" id="f-email" placeholder="Nhập email" name="email" type="email" autocomplete="email" required></div>
          <div class="mc-field"><label for="f-org">Nơi công tác/học tập</label><input class="mc-input" id="f-org" placeholder="Nhập nơi công tác/học tập" name="organization" autocomplete="organization"></div>
          <div class="mc-field"><label for="f-title">Chức vụ hiện tại</label><input class="mc-input" id="f-title" placeholder="Nhập chức vụ hiện tại" name="job-title" autocomplete="organization-title"></div>
          <div class="mc-field full"><label for="f-exp">Kinh nghiệm làm việc <span class="req">*</span></label><select class="mc-input" id="f-exp" name="experience" required><option value="" selected disabled>Chọn kinh nghiệm làm việc</option><option>Dưới 5 năm</option><option>Từ 5 năm đến 10 năm</option><option>Trên 10 năm</option></select></div>
        </div>
        <label class="mc-check"><input type="checkbox" name="privacy-consent" required><span class="mc-box" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none"><path d="m3.5 8.5 3 3 6-7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" pathLength="1"/></svg></span><span>Bằng việc đăng ký, bạn xác nhận đã đọc và đồng ý với <a href="../../Chinh-sach-bao-mat/index.html">Chính sách bảo mật</a>, <a href="../../Dieu-khoan-su-dung/index.html">Điều khoản sử dụng dữ liệu</a> của chúng tôi và đối tác tuyển sinh. Cho phép sử dụng dữ liệu nhằm mục đích tư vấn và hỗ trợ học tập.</span></label>
        <button class="btn btn-primary mc-submit" type="submit">{ARROW}<span class="mc-submit-t">Đăng ký học</span><span class="mc-spin" aria-hidden="true"></span></button>
        <div class="mc-done" role="status"><span class="mc-done-ic" aria-hidden="true"><svg viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="21" stroke="currentColor" stroke-width="2" pathLength="1"/><path d="m15 24.5 6 6 12-13" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" pathLength="1"/></svg></span><h3>Cảm ơn bạn đã đăng ký!</h3><p>Viện PSO sẽ liên hệ với bạn qua số điện thoại hoặc email trong thời gian sớm nhất.</p></div>
      </form>
    </div>
  </div>
</section>'''

def footer():
    return SHELL_FOOT

def page():
    body = '\n'.join([hero(), ready(), audience(), speakers(), curriculum(), training(), values(), testimonials(), cert(), register()])
    out = f'''<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>CEO MasterClass - Tăng trưởng bền vững giữa thị trường biến động · Viện Khoa học Ứng dụng PSO</title>
<meta name="description" content="CEO MasterClass - khóa học dành cho Founder &amp; Lãnh đạo bộ phận tại SMEs: ra quyết định nhanh, đúng và có hệ thống giữa thị trường biến động. Khai giảng tháng 3/2027 tại PSO Hub.">
<meta name="theme-color" content="#0A0621">
<!-- GENERATED by Dao-tao-ngan-han/_build/ceo.py - edit the build files, not this page. -->
<link rel="preload" as="image" href="{A}hero-fin-poster.webp">
<style>{BASE_CSS}
{CSS}</style>
</head>
<body class="theme-masterclass">
{header()}
<main id="main">
{body}
</main>
{footer()}
{SHELL_JS}<script src="{A}lottie/lottie_light.min.js" defer></script>
<script>
{JS}</script>
<script src="../../assets/shared/form-scroll.js" defer></script>
</body>
</html>
'''
    return out.replace('—', '-')   # project rule: no em dash

out = os.path.join(ROOT, 'Dao-tao-ngan-han', 'CEO-MasterClass')
os.makedirs(out, exist_ok=True)
s = add_srcset(page(), 'Dao-tao-ngan-han/CEO-MasterClass')
open(os.path.join(out, 'index.html'), 'w', encoding='utf-8').write(s)
print('built CEO-MasterClass', len(s))
