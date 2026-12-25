#!/usr/bin/env python3
"""Build the two AI course landing pages (user, 2026-11-30).

  python3 Dao-tao-ngan-han/_build/build.py

Shell (head CSS, header, mobile sheet, footer, header script) is copied from Chinh-sach-bao-mat/index.html
(a light page: docked header, body.hd-solid) with paths moved one folder deeper. Page CSS = landing.css,
page JS = landing.js, content = the AITL / AIMW dicts below.

Copy: pso.edu.vn/ai-transformation-for-business-leaders/ and pso.edu.vn/khoa-hoc-ai-mastery-for-work/
(verbatim wording; ALL-CAPS headings set in sentence case; em dashes → "-" per project rule).
Lines marked "Claude's" in the HTML comments are not from the source.
"""
import html, os, re, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), 'aitl'))
import kv   # AI Transformation key-visual pieces
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), 'aimw'))
import mkv   # AI Mastery key-visual pieces

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
sys.path.insert(0, os.path.join(ROOT, 'Chuong-trinh', '_build')); from phone_img import add_srcset   # 828px copies of large photos for phones
HERE = os.path.dirname(__file__)
rd = lambda p: open(os.path.join(ROOT, p), encoding='utf-8').read()
esc = html.escape

# ---------- shell ----------
SRC = rd('Chinh-sach-bao-mat/index.html')
def deeper(s):
    return re.sub(r'((?:href|src)=")\.\./', r'\1../../', s).replace('url("../', 'url("../../')
HEAD_CSS = SRC[SRC.index('<style>') + 7:SRC.index('</style>')]
BODY_TOP = SRC[SRC.index('<body class="hd-solid">'):SRC.index('<!-- ================= Chính sách bảo mật')]
FOOTER = SRC[SRC.index('<!-- ================= FOOTER (dark'):SRC.index('</footer>') + 9]
SCRIPTS = SRC[SRC.index('<script src="../assets/pattern/pso-pattern.js">'):SRC.index('</body>')]
SCRIPTS = re.sub(r"\n\s*/\* -+ HERO: headline \+ sub rise -+ \*/\n\s*var heroHead = .*?\n\s*requestAnimationFrame\(function \(\) \{ heroHead\.classList\.add\('in'\); \}\);", '', SCRIPTS)
assert 'heroHead' not in SCRIPTS
CSS = rd('Dao-tao-ngan-han/_build/landing.css')
JS = rd('Dao-tao-ngan-han/_build/landing.js')
KV_CSS = rd('Dao-tao-ngan-han/_build/aitl/aitl.css')
KV_JS = rd('Dao-tao-ngan-han/_build/aitl/aitl.js')
M_CSS = rd('Dao-tao-ngan-han/_build/aimw/aimw.css')
M_JS = rd('Dao-tao-ngan-han/_build/aimw/aimw.js')

# ---------- icons (24px grid, 1.5 stroke, bare) ----------
I = {
 'cash': '<rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 9.5v5M18 9.5v5"/>',
 'loop': '<path d="M4 12a8 8 0 0 1 13.7-5.6L20 8.7"/><path d="M20 4v4.7h-4.7"/><path d="M20 12a8 8 0 0 1-13.7 5.6L4 15.3"/><path d="M4 20v-4.7h4.7"/>',
 'flat': '<path d="M3 20h18"/><path d="M4 15l4-3 4 2 4-4 4 1"/><path d="M16 6h4v4"/>',
 'expert': '<circle cx="10" cy="8" r="3.5"/><path d="M3.5 20a6.5 6.5 0 0 1 11.6-4"/><path d="m15 18 2 2 4-4.5"/>',
 'layers': '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
 'grid': '<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><path d="M17 13.5v7M13.5 17h7"/>',
 'data': '<ellipse cx="12" cy="5.5" rx="7.5" ry="2.5"/><path d="M4.5 5.5v6c0 1.4 3.4 2.5 7.5 2.5s7.5-1.1 7.5-2.5v-6"/><path d="M4.5 11.5v6c0 1.4 3.4 2.5 7.5 2.5s7.5-1.1 7.5-2.5v-6"/>',
 'pulse': '<path d="M3 12h4l2.5-6 4 12 2.5-6H21"/>',
 'shield': '<path d="M12 3 5 6v5.5c0 4.4 3 8 7 9.5 4-1.5 7-5.1 7-9.5V6z"/><path d="M12 8.5v4M12 15.5v.5"/>',
 'flag': '<path d="M5 21V4"/><path d="M5 4h11l-2 4 2 4H5"/>',
 'map': '<path d="m9 4-6 2.5v13.5l6-2.5 6 2.5 6-2.5V4l-6 2.5z"/><path d="M9 4v13.5M15 6.5V20"/>',
 'chart': '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
 'branch': '<circle cx="6" cy="5.5" r="2"/><circle cx="6" cy="18.5" r="2"/><circle cx="18" cy="8" r="2"/><path d="M6 7.5v9M18 10c0 4-6 3-11.2 7.3"/>',
 'book': '<path d="M4 5a2 2 0 0 1 2-2h13v15H6a2 2 0 0 0-2 2z"/><path d="M4 20a2 2 0 0 0 2 2h13v-4"/><path d="M8 7h7"/>',
 'brief': '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 12.5h18"/>',
 'spark': '<path d="M12 3c.6 4.2 2.6 6.4 7 7-4.4.6-6.4 2.8-7 7-.6-4.2-2.6-6.4-7-7 4.4-.6 6.4-2.8 7-7z"/><path d="M19 17.5c.2 1.4.9 2.1 2.3 2.3-1.4.2-2.1.9-2.3 2.3-.2-1.4-.9-2.1-2.3-2.3 1.4-.2 2.1-.9 2.3-2.3z"/>',
 'flow': '<rect x="3" y="3.5" width="7" height="5" rx="1.3"/><rect x="14" y="15.5" width="7" height="5" rx="1.3"/><path d="M6.5 8.5v4a2 2 0 0 0 2 2h9v1"/><circle cx="17.5" cy="6" r="2.5"/>',
 'mail': '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
 'bot': '<rect x="4" y="8" width="16" height="11" rx="3"/><path d="M12 4v4M9 13v1M15 13v1M2 13v2M22 13v2"/><circle cx="12" cy="3.5" r="1"/>',
 'case': '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>',
 'wand': '<path d="m4 20 11-11M14 4l1 2 2 1-2 1-1 2-1-2-2-1 2-1zM19 10l.6 1.2 1.4.8-1.4.8L19 14l-.6-1.2-1.4-.8 1.4-.8z"/>',
 'plug': '<path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0z"/><path d="M12 17v4"/>',
 'repeat': '<path d="M17 2l4 4-4 4"/><path d="M3 11V9a3 3 0 0 1 3-3h15"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v2a3 3 0 0 1-3 3H3"/>',
 'image': '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="9.5" r="2"/><path d="m21 16-5-5-9 9"/>',
 'report': '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 18v-3M12 18v-6M16 18v-4"/>',
 'crown': '<path d="m3 8 4.5 4L12 5l4.5 7L21 8l-2 11H5z"/>',
 'users': '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M21.5 20a6.5 6.5 0 0 0-4-6"/>',
 'calendar': '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
 'monitor': '<rect x="2.5" y="4" width="19" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>',
 'tag': '<path d="M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9z"/><circle cx="8" cy="8" r="1.5"/>',
 'check': '<circle cx="12" cy="12" r="9"/><path d="m8 12.5 2.8 2.8L16 9.5"/>',
 'phone': '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
 'sheet': '<rect x="3.5" y="3.5" width="17" height="17" rx="2"/><path d="M3.5 9h17M3.5 14.5h17M9.5 9v11.5"/>',
 'note': '<path d="M5 3.5h10l4 4v13H5z"/><path d="M9 16.5v-7l6 7v-7"/>',
 'bulb': '<path d="M9 17.5h6M10 21h4"/><path d="M8.5 14.5a6 6 0 1 1 7 0c-.6.5-.9 1.2-.9 3H9.4c0-1.8-.3-2.5-.9-3z"/>',
 'place': '<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
}
def ic(k, cls='lp-ic'):
    return f'<span class="{cls}" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">{I[k]}</svg></span>'
def svg(k):
    return f'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{I[k]}</svg>'
ARROW = '<span class="btn-icon" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span>'
BA_ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16M14 6l6 6-6 6"/></svg>'
PAT_ROYAL = '<pso-pattern class="pat-corner" flip reach="1" min-flute="28" base="#4E2A84" light="#A570E5" aria-hidden="true"></pso-pattern>'
def btn(label, href='#dang-ky', kind='primary', extra=''):
    return f'<a class="btn btn-{kind}" href="{href}"{extra}>{ARROW}{esc(label)}</a>'
def head(eb, h2, lead=None, split=False, eb_note=''):
    e = f'<span class="eyebrow">{esc(eb)}</span>' if eb else ''
    l = f'<p class="lead">{lead}</p>' if lead else ''
    if split:
        return f'<div class="lp-head split">{eb_note}<div class="rv" style="display:grid;gap:16px">{e}<h2 class="lp-h2">{h2}</h2></div>{"<div class=rv style=--i:1>" + l + "</div>" if l else ""}</div>'
    return f'<div class="lp-head rv">{eb_note}{e}<h2 class="lp-h2">{h2}</h2>{l}</div>'
def cards(items, c=3, num=False):   # no corner numbers on landing cards (user, 2026-12-01)
    out = ''
    for i, (k, t, p) in enumerate(items):
        n = f'<span class="lp-num">{i + 1:02d}</span>' if num else ''
        out += f'<article class="lp-card rv" style="--i:{i % c}"><div class="lp-card-top">{ic(k)}{n}</div><h3>{t}</h3><p>{p}</p></article>'
    return f'<div class="lp-grid" style="--c:{c}">{out}</div>'
def personas(items):
    out = ''.join(f'<article class="lp-pcard rv" style="--i:{i}"><div class="lp-pcard-img"><img src="{img}" alt="" loading="lazy"><span class="tag tag-glass">Đối tượng {i + 1:02d}</span></div>'
                  f'<div class="lp-pcard-body"><h3>{t}</h3><p>{p}</p></div></article>' for i, (img, t, p) in enumerate(items))
    return f'<!-- photos: project stock (Trang-chu/assets), swap for course photos; "Đối tượng 01/02" tags are Claude\'s --><div class="lp-grid" style="--c:2">{out}</div>'
def method():
    items = [('book', 'Structured Learning', 'Phát triển AI-Ready Mindset giúp bạn hiểu sâu bản chất hỗ trợ của các công cụ, chủ động lựa chọn và thiết lập quy trình phù hợp.'),
             ('brief', 'Project-based Learning', 'Thực hành trên tình huống mô phỏng công việc thực tế, dưới sự hướng dẫn của AI Trainer.'),
             ('spark', 'Experiential Learning', 'Giải đáp thắc mắc, hướng dẫn sửa lỗi prompt và xây dựng AI workflow ngay trong từng buổi học.')]
    h = head('', 'Phương pháp học tập thực chiến').replace('<h2 ', '<h2 id="pp-t" ')
    return f'<section class="lp-sec" id="phuong-phap" aria-labelledby="pp-t"><div class="wrap">{h}{cards(items)}</div></section>'
def cert(cta=None):
    extra = (f'<p class="lp-quote">{esc(cta)}</p>' + btn('Đăng ký ngay')) if cta else ''
    return (f'<section class="lp-sec" id="chung-nhan" aria-labelledby="cn-t"><div class="wrap lp-split">'
            f'<div class="lp-split-txt rv"><h2 class="lp-h2" id="cn-t">Chứng nhận học tập<br>PSO EXECUTIVE</h2>'
            f'<p class="lead lp-lead">Chứng nhận do Viện Khoa học Ứng dụng PSO cấp, công nhận năng lực Ứng dụng công cụ AI trong công việc</p>{extra}</div>'
            f'<div class="lp-cert rv" style="--i:1"><div class="lp-cert-in"><img src="../assets/certificate.webp" alt="Mẫu chứng nhận học tập PSO EXECUTIVE" loading="lazy"></div></div></div></section>')
def dock(eyebrow, name, facts, cta='Đăng ký ngay'):
    f = ''.join(f'<div class="lp-fact"><span>{esc(a)}</span><b>{esc(b)}</b></div>' for a, b in facts)
    return f'<div class="lp-dock"><div class="lp-dock-name"><span class="eyebrow">{esc(eyebrow)}</span><h1 id="hero-title">{esc(name)}</h1></div>{f}{btn(cta)}</div>'
def hero(img, alt, d):
    return (f'<section class="lp-hero" id="top" aria-labelledby="hero-title">\n  <!-- Banner: the source page banner (text baked into the image), shown full screen under the docked header (user, 2026-11-30) -->\n'
            f'  <div class="lp-frame"><img src="{img}" alt="{esc(alt)}" fetchpriority="high"></div>\n  {d}\n</section>')
PAT_REG = '<pso-pattern reach="1" min-flute="28" base="#260841" light="#A570E5" light-opacity="0.45" interactive entrance aria-hidden="true"></pso-pattern>'
def reg(info_eb, info_h, facts, form_inner, note='', bg=PAT_REG):
    fl = ''.join(f'<li>{svg(k)}<span>{esc(a)}: <b>{esc(b)}</b></span></li>' for k, a, b in facts)
    return (f'<section class="lp-sec" id="dang-ky" aria-labelledby="dk-t"><div class="wrap"><div class="lp-reg-box rv">'
            f'{bg}'
            f'<div class="lp-reg-info"><span class="eyebrow">{esc(info_eb)}</span><h2 id="dk-t">{info_h}</h2><ul class="lp-reg-facts">{fl}</ul>{note}'
            f'<div class="lp-reg-contact"><span>Quản lý chương trình: 05 Trương Quốc Dung, Phường Phú Nhuận, Thành Phố Hồ Chí Minh</span>'
            f'<span>Hotline: <a href="tel:0902893823">0902 893 823</a></span><span>Email: <a href="mailto:admission@pso.edu.vn">admission@pso.edu.vn</a></span></div></div>'
            f'<!-- Form: front-end check only, TODO Tech: submit to CRM. Name/phone/email fields + thank-you text are Claude\'s (the source form fields were not readable). -->'
            f'<form class="lp-form" novalidate>{form_inner}'
            f'<p class="lp-hint">Bằng việc đăng ký, bạn xác nhận đã đọc và đồng ý với <a href="../../Chinh-sach-bao-mat/index.html">Chính sách bảo mật</a>, <a href="../../Dieu-khoan-su-dung/index.html">Điều khoản sử dụng dữ liệu</a> của chúng tôi và đối tác tuyển sinh. Cho phép sử dụng dữ liệu nhằm mục đích tư vấn và hỗ trợ học tập.</p>'
            f'<button class="btn btn-primary" type="submit">{ARROW}Đăng ký học</button>'
            f'<div class="lp-done" role="status"><h3>Cảm ơn bạn đã đăng ký!</h3><p>Viện PSO sẽ liên hệ với bạn qua số điện thoại hoặc email trong thời gian sớm nhất.</p></div></form></div></div></section>')
BASIC_FIELDS = ('<div class="lp-field"><label for="f-name">Họ và tên <span class="req">*</span></label><input class="lp-input" id="f-name" placeholder="Nhập họ và tên" name="full-name" autocomplete="name" required></div>'
                '<div class="lp-field"><label for="f-phone">Số điện thoại <span class="req">*</span></label><input class="lp-input" id="f-phone" placeholder="Nhập số điện thoại" name="phone" type="tel" autocomplete="tel" required></div>'
                '<div class="lp-field full"><label for="f-email">Email <span class="req">*</span></label><input class="lp-input" id="f-email" placeholder="Nhập email" name="email" type="email" autocomplete="email" required></div>')
def sticky(name, sub='', logo=None, size=(212, 26), kind='light'):
    if logo:   # course logo instead of text (user, 2026-12-25)
        return f'<div class="lp-sticky" aria-hidden="false"><img class="lp-sticky-logo" src="{logo}" width="{size[0]}" height="{size[1]}" alt="{esc(name)}"><a class="btn btn-{kind} btn-sm" href="#dang-ky">Đăng ký ngay</a></div>'
    return f'<div class="lp-sticky" aria-hidden="false"><div class="lp-sticky-t"><b>{esc(name)}</b><span>{esc(sub)}</span></div><a class="btn btn-light btn-sm" href="#dang-ky">Đăng ký ngay</a></div>'

# ======================================================================
# AI TRANSFORMATION FOR BUSINESS LEADERS
# ======================================================================
def aitl():
    pains = [('cash', 'Bài toán tối ưu dòng tiền', 'Các bộ phận đăng ký mua phần mềm AI hàng loạt nhưng thiếu tiêu chí đánh giá dự án nào cần “xuống tiền” trước nhằm tối ưu dòng tiền.'),
             ('loop', 'Khó bỏ thói quen làm việc truyền thống', 'Nhiều dự án thử nghiệm (pilots) được hào hứng khởi xướng nhưng nhanh chóng rơi vào quên lãng vì văn hóa làm việc cũ vẫn bám rễ sâu'),
             ('flat', 'Hiệu suất giậm chân tại chỗ', 'Ngân sách cho bản quyền công cụ và các khóa đào tạo nội bộ liên tục tăng, nhưng không tạo ra tác động thực tế đến hiệu suất.')]
    hls = [('expert', 'Chuyên gia đồng hành', 'Chuyên gia AI đồng hành: +28 năm kinh nghiệm tại IBM, dẫn dắt 150+ dự án AI/Cloud'),
           ('layers', 'AI Operating Model', 'Thực hành, hỏi đáp và feedback trực tiếp, bạn sẽ rời lớp với lộ trình AI Operating Model ra kết quả thực trong 90 ngày'),
           ('grid', '8 Framework ra quyết định', 'Ứng dụng ngay cho tổ chức từ thiết lập lộ trình, đưa vào vận hành, đánh giá hiệu quả để ra quyết định đúng dự án ưu tiên'),
           ('data', 'Thực hành dữ liệu thật', 'Thiết lập và ứng dụng mô hình AI thực tế cho doanh nghiệp/phòng ban dựa trên nhu cầu thực tế')]
    skills = [('pulse', 'Chẩn đoán', 'Tự đánh giá mức độ sẵn sàng AI của tổ chức. Không còn phỏng đoán'),
              ('shield', 'Phân tích rủi ro', 'Nhận diện 7 kiểu thất bại phổ biến của AI transformation và biện pháp khắc phục trước khi lãng phí ngân sách'),
              ('flag', 'Ưu tiên', 'Xây danh sách use case AI ưu tiên theo Value–Effort–Risk, gắn trực tiếp với P&amp;L'),
              ('map', 'Lộ trình áp dụng ngay', 'Trình bày và bảo vệ lộ trình AI 90 ngày trước hội đồng với dữ liệu, use case ưu tiên thật'),
              ('chart', 'Data Analysis', 'Ứng dụng AI trong phân tích dữ liệu để đưa ra quyết định chính xác'),
              ('branch', 'Chọn nguồn lực', 'Ra quyết định phòng ban cần Build (tự xây), Buy (mua mới), Partner (tìm đối tác AI) dựa trên ma trận 10 tiêu chí')]
    # source typos fixed 2026-12-25: "mục tiêu12", "Checlist", "điễm nghẽn", "bắt đầu được ngay được"
    mods = [('Bản đồ 5 giai đoạn chuyển đổi AI của doanh nghiệp', ['Tự đánh thang đo 5 giai đoạn: từ Doanh nghiệp truyền thống đến Doanh nghiệp AI toàn diện.', 'Xác định chính xác vị trí hiện tại của tổ chức trên bản đồ để tránh bẫy “ảo tưởng công nghệ”', 'Lên mục tiêu 12 tháng cụ thể, thiết lập cột mốc dịch chuyển rõ ràng cho từng giai đoạn'], 'Bản định vị hiện trạng doanh nghiệp và mục tiêu chuyển đổi chi tiết trong 12 tháng.'),
            ('AI Operating Model &amp; 4 Trụ Cột Quyết Định', ['Phân tích các yếu tố quyết định một dự án AI sẽ bứt phá hay đình trệ thông qua 4 tiêu chí Trí tuệ (Dữ liệu), Hành động (Quyền hạn), Vận hành, Lòng tin', 'Tiêu chí kiểm chứng trước khi duyệt ngân sách cho ý tưởng AI'], 'Khung mô hình vận hành (AI Operating Model Framework) được thiết kế riêng cho doanh nghiệp, chất liệu xây dựng lộ trình 90 ngày'),
            ('Chẩn đoán mức độ ứng dụng AI', ['Đánh giá 4 giai đoạn: Mới biết đến AI, Đang thử nghiệm, Đã đưa vào sản phẩm, Vận hành hoàn toàn bằng AI', 'Chấm điểm mức độ sẵn sàng ứng dụng AI trên 6 tiêu chí: Chiến lược, danh mục use case, dữ liệu &amp; công nghệ, con người, quản trị, văn hoá dựa trên số liệu thật, không cảm tính'], 'Bảng điểm đánh giá mức độ sẵn sàng ứng dụng AI hoàn chỉnh. Chọn 2 điểm yếu cần ưu tiên xử lý trước, đặt ngân sách đúng điểm nghẽn, không chạy use case theo xu hướng'),
            ('Ma trận ưu tiên use case (Giá trị – Nỗ lực – Rủi ro)', ['Đánh giá các ý tưởng/tình huống sử dụng (use cases) dưới 3 lăng kính: Giá trị mang lại, Nỗ lực triển khai và Rủi ro đi kèm.', 'Sàng lọc use case, trả lời được câu hỏi chiến lược “Nên ưu tiên làm cái nào trước?” thay vì “Cái nào tốt?”'], 'Danh sách Use Case ưu tiên, gắn con số liệu cụ thể nhằm thuyết phục ban lãnh đạo quyết định đầu tư.'),
            ('Chọn nguồn lực AI: Tự xây – Mua – Hợp tác (kèm bảng đánh giá nhà cung cấp)', ['Lựa chọn mô hình tối ưu: Phân tích ưu/nhược điểm của 3 hướng đi gồm Tự xây dựng (Build), Mua giải pháp (Buy), hay Hợp tác với nhà cung cấp (Partner) tùy theo nhu cầu và năng lực nội tại.', 'Chấm điểm nhà cung cấp chuyên nghiệp: Sử dụng ma trận đánh giá nhà cung cấp dựa trên 10 tiêu chí (chi phí, tiến độ, tính ràng buộc công nghệ, an toàn dữ liệu, hỗ trợ kỹ thuật…).'], 'Bản khuyến nghị lựa chọn nhà cung cấp, căn cứ thuyết phục CFO/CEO'),
            ('Các thất bại thường gặp khi chuyển đổi AI (kèm cách khắc phục)', ['Nhận diện “vết xe đổ”: 7 kiểu thất bại phổ biến nhất và cách khắc phục cụ thể, tránh lãng phí ngân sách', 'Tự đánh giá tính rủi ro cho các workflow AI và gắn biện pháp khắc phục'], 'Checklist rủi ro cho từng dự án AI'),
            ('Thiết Kế &amp; Bảo Vệ Lộ Trình Chuyển Đổi AI 90 Ngày', ['Xây dựng kế hoạch hành động 90 ngày chuyển đổi AI, từ chẩn đoán điểm nghẽn, đánh giá mức độ ưu tiên, lựa chọn nguồn lực, đánh giá rủi ro đến checklist cụ thể', 'Thuyết trình, phản biện và bảo vệ lộ trình trước hội đồng chuyên môn'], 'Lộ trình chuyển đổi AI 90 ngày sẵn sàng trình hội đồng ban lãnh đạo + kế hoạch hành động bắt đầu được ngay')]
    ba = [('Áp lực “phải bắt kịp xu hướng”', 'Biết chính xác mục tiêu 12 tháng rõ ràng'),
          ('Ứng dụng AI rời rạc, mỗi phòng ban một kiểu', 'Một mô hình vận hành AI đồng bộ, tạo kết quả rõ rệt'),
          ('Ngập trong ý tưởng nhưng không biết dự án nào thực sự tạo ra giá trị', 'Top 3 use case cần ưu tiên gắn với P&amp;L, sẵn sàng trình bày trước ban lãnh đạo'),
          ('Chọn nhà cung cấp theo cảm tính, theo demo ấn tượng', 'Lựa chọn dựa trên ma trận 10 tiêu chí và cam kết tài chính rõ ràng'),
          ('Tâm lý “sợ sai” hoặc trì hoãn vì rủi ro', 'Rủi ro được gọi tên trước, có biện pháp khắc phục'),
          ('Roadmap AI vẫn chỉ là một bản concept đẹp', 'Lộ trình 90 ngày sẵn sàng đưa vào hành động')]
    hl_html = ''.join(f'<div class="lp-hl rv" style="--i:{i}">{ic(k)}<h3>{t}</h3><p>{p}</p></div>' for i, (k, t, p) in enumerate(hls))
    figs = (kv.fig_cash(), kv.fig_loop(), kv.fig_flat())
    pain_html = '<div class="lp-grid" style="--c:3">' + ''.join(f'<article class="lp-card rv" style="--i:{i}">{figs[i]}<h3>{t}</h3><p>{p}</p></article>' for i, (k, t, p) in enumerate(pains)) + '</div>'
    # skills sit round a live brain; the hovered (or current) one lights its region
    skill_html = ('<div class="k-skills"><div class="k-brain" aria-hidden="true"><canvas class="k-cv" data-scene="brain"></canvas></div>'
                  + ''.join(f'<article class="k-skill rv" style="--i:{i % 3}">{ic(k)}<h3>{t}</h3><p>{p}</p></article>' for i, (k, t, p) in enumerate(skills)) + '</div>')
    mod_html = ''.join(f'<article class="lp-mod rv" id="module-{i + 1}"><span class="lp-mod-k">Module {i + 1}</span><h3>{t}</h3><ul class="lp-dots">{"".join(f"<li>{b}</li>" for b in bs)}</ul>'
                       f'<div class="lp-out"><span>Đầu ra</span><p>{o}</p></div></article>' for i, (t, bs, o) in enumerate(mods))
    ba_html = ''.join(f'<div class="lp-ba-row"><div class="lp-ba-from">{a}</div><div class="lp-ba-arrow">{BA_ARROW}</div><div class="lp-ba-to">{b}</div></div>' for a, b in ba)
    chuc_vu = ['Hội đồng quản trị', 'Cố vấn cấp cao', 'Ban giám đốc', 'Trưởng/phó phòng', 'Trưởng nhóm', 'Chuyên viên', 'Nhân viên', 'Tự kinh doanh', 'Khác (ghi rõ)']
    form = ('<h3>Đăng ký học</h3><div class="lp-form-grid">' + BASIC_FIELDS +
            '<div class="lp-field full"><label for="f-role">Chức vụ <span class="req">*</span></label><select class="lp-input" id="f-role" name="role" required><option value="">Chọn chức vụ</option>'
            + ''.join(f'<option>{esc(c)}</option>' for c in chuc_vu) + '</select></div></div>')
    body = f'''
{kv.hero(dock('Đào tạo ngắn hạn', 'AI Transformation for Business Leaders', [('Khai giảng', 'Tháng 3/2027'), ('Hình thức', 'Học Live tại IQ+'), ('Học phí', '5,9 triệu đồng')]))}

<main id="main">
  <!-- ===== 88% / 6% (source intro, verbatim; split into two figures) + the question, one row (user, 2026-12-25). 100 stars = 100 companies ===== -->
  <section class="lp-sec" id="van-de" aria-label="Thực trạng ứng dụng AI"><div class="wrap">
    <div class="lp-stats">
      <div class="lp-stat rv"><span class="lp-stat-pre">Theo khảo sát State of AI 2025, McKinsey</span><b class="lp-stat-n" data-count="88" data-suf="%">0%</b><p>doanh nghiệp đã ứng dụng AI</p>{kv.hundred(88)}</div>
      <div class="lp-stat lp-stat--hot rv" style="--i:1"><span class="lp-stat-pre">Nhưng chỉ</span><b class="lp-stat-n" data-count="6" data-suf="%">0%</b><p>tạo ra giá trị ở quy mô toàn doanh nghiệp</p>{kv.hundred(6)}</div>
      <div class="k-ask">{kv.star()}<p class="lp-ask">Bắt đầu từ đâu, ưu tiên use case nào, chọn xây mới hay mua, làm sao biết roadmap nào hiệu quả?</p></div>
    </div>
  </div></section>

  <section class="lp-sec" id="thach-thuc" aria-labelledby="tt-t"><div class="wrap">
    {head('', 'Làn sóng AI đổ bộ mang theo hàng loạt đề xuất từ mọi phòng ban, cùng áp lực <span class="k-star-txt">“phải chuyển đổi ngay”</span>').replace('<h2 ', '<h2 id="tt-t" ')}
    {pain_html}
  </div></section>

  <!-- ===== the course promise: 90 ticks = 90 days, three.js; hover a tick to read its day ===== -->
  <section class="lp-band lp-sec on-dark" id="khoa-hoc" aria-labelledby="kh-t"><div class="wrap k-sol">
    <div class="k-sol-top">
      <div class="k-sol-txt rv"><span class="eyebrow">Khóa học</span><h2 class="lp-h2" id="kh-t">AI Transformation for Business Leaders</h2><p class="lead">Cụ thể hóa dự án chuyển đổi AI với bản kế hoạch hành động 90 ngày.</p>{btn('Đăng ký ngay', kind='light')}</div>
      <div class="k-ring" aria-hidden="true"><canvas class="k-cv" data-scene="ring"></canvas><div class="k-ring-c"><b data-ring-num>90</b><span>ngày</span></div></div>
    </div>
    <div class="lp-hls">{hl_html}</div>
  </div></section>

  <section class="lp-sec" id="doi-tuong" aria-labelledby="dt-t"><div class="wrap">
    {head('', 'Khóa học dành cho ai?').replace('<h2 ', '<h2 id="dt-t" ')}
    {personas([('../../Trang-chu/assets/option-2/boardroom.avif', 'Founder/Business Owner', 'Phải quyết định rót ngân sách vào AI năm nay hay không, nên bắt đầu từ đâu và ROI nên ưu tiên phòng ban nào?'),
               ('../../Trang-chu/assets/option-2/manager.avif', 'Senior Manager/Head of Department', 'Có nhiệm vụ dẫn dắt chuyển đổi AI cho phòng ban hoặc công ty, cần lộ trình cụ thể, trình bày và bảo vệ dự án AI trước ban lãnh đạo.')])}
  </div></section>

  <section class="lp-sec" id="ky-nang" aria-labelledby="kn-t"><div class="wrap">
    {head('', 'Kỹ năng được trang bị sau khóa học').replace('<h2 ', '<h2 id="kn-t" ')}
    {skill_html}
  </div></section>

  <!-- ===== 7 modules: sticky side counter + scroll-filled timeline ===== -->
  <section class="lp-sec" id="noi-dung" aria-labelledby="nd-t"><div class="wrap lp-curr">
    <div class="lp-curr-side rv"><span class="eyebrow">Nội dung khóa học</span><h2 class="lp-h2" id="nd-t">Chương trình học tinh gọn</h2>
      <div class="lp-curr-count" aria-hidden="true"><b data-mod-count>01</b><span>/ 07 module</span></div>
      {btn('Đăng ký ngay', kind='light')}</div>
    <div class="lp-mods"><span class="lp-mods-fill" aria-hidden="true"></span>{mod_html}</div>
  </div></section>

  <!-- ===== "Điểm khác biệt sau 12 tiếng thực hành" (source: image Diem-khac-biet.png, rebuilt in code; column labels are Claude's) ===== -->
  <section class="lp-sec" id="khac-biet" aria-labelledby="kb-t"><div class="wrap">
    {head('', 'Điểm khác biệt <span class="k-star-txt">sau 12 tiếng thực hành</span>').replace('<h2 ', '<h2 id="kb-t" ')}
    <div class="lp-ba"><div class="lp-ba-head" aria-hidden="true"><span>Trước khóa học</span><span>Sau khóa học</span></div>{ba_html}</div>
  </div></section>

  {method()}
  {cert()}

  <!-- ===== community: photo slider (user, 2026-12-25) ===== -->
  <section class="lp-sec" id="cong-dong" aria-labelledby="cd-t">{kv.slider(head('', 'Cộng đồng học viên PSO').replace('<h2 ', '<h2 id="cd-t" ').replace(' rv"', '"'))}</section>

  <section class="lp-sec" id="hoc-phi" aria-labelledby="hp-t"><div class="wrap">
    {head('', 'Học phí khóa học').replace('<h2 ', '<h2 id="hp-t" ')}
    <div class="lp-price">
      <div class="lp-price-main rv">{kv.star("k-bigstar")}<span class="eyebrow">AI Transformation for Business Leaders</span>
        <div class="lp-amount"><b data-count="5.9" data-dec="1">0,0</b><span>triệu đồng</span></div>
        <div class="lp-metas"><span class="lp-meta">{svg('calendar')}Khai giảng: <b>Tháng 3/2027</b></span><span class="lp-meta">{svg('monitor')}Hình thức: <b>Học Live tại IQ+</b></span></div>
        {btn('Đăng ký ngay', kind='light')}</div>
      <div class="lp-schol rv" style="--i:1"><h3>Học bổng</h3>
        <ul class="lp-checks"><li>{svg('check')}<span>Học bổng <b>20%</b> khi hoàn thành đăng ký sớm (số lượng có hạn)</span></li><li>{svg('check')}<span>Học bổng <b>10%</b> cho học viên/cựu học viên của các chương trình thuộc ISB, WSU, PSO</span></li></ul>
        <p class="lp-note">Lưu ý: Các học bổng không áp dụng đồng thời</p></div>
    </div>
  </div></section>

  {reg('Đăng ký khóa học AI', 'Bắt đầu hành trình xây dựng AI Operating Model với bản kế hoạch hành động 90 ngày', [('calendar', 'Khai giảng', 'Tháng 3/2027'), ('monitor', 'Hình thức', 'Học Live tại IQ+')], form, bg='<canvas class="k-cv" data-scene="wave" aria-hidden="true"></canvas>')}
</main>
{sticky('AI Transformation for Business Leaders', logo='../../assets/Logo/pso-ai-transformation-white.svg')}
'''
    return page('AI Transformation for Business Leaders', 'Khóa học AI Transformation for Business Leaders tại Viện PSO: thiết lập AI Operating Model và lộ trình chuyển đổi AI 90 ngày cho lãnh đạo doanh nghiệp.', 'AI-Transformation', body, css=KV_CSS, js=KV_JS, cls='theme-aitl')

# ======================================================================
# AI MASTERY FOR WORK
# ======================================================================
def aimw():
    tools = ['ChatGPT', 'Gemini', 'Claude', 'Grok', 'NotebookLM', 'Napkin', 'Gamma', 'Nano Banana', 'Veo3', 'N8N', 'Suno']
    LOGO = {'ChatGPT': 'chatgpt.svg', 'Gemini': 'gemini.svg', 'Claude': 'claude.svg', 'Grok': 'grok.svg', 'NotebookLM': 'notebooklm.svg', 'Napkin': 'napkin.png',
            'Gamma': 'gamma.svg', 'Nano Banana': 'nanobanana.svg', 'Veo3': 'veo.svg', 'N8N': 'n8n.svg', 'Suno': 'suno.svg'}   # real marks (user, 2026-12-01); Veo3 = Google DeepMind mark (no standalone Veo logo)
    chip = lambda t: (f'<span class="lp-tool"><img src="../assets/tools/{LOGO[t]}" alt="" width="28" height="28" loading="lazy">{esc(t)}</span>' if t in LOGO
                      else f'<span class="lp-tool"><i>{esc(t[0])}</i>{esc(t)}</span>')
    row = ''.join(chip(t) for t in tools)
    row2 = ''.join(chip(t) for t in tools[5:] + tools[:5])
    exp = [('flow', 'AI Workflow Automation', 'Kết hợp 10+ công cụ AI, tạo đội trợ lý tự động hóa trong chỉnh sửa tài liệu, báo cáo, chatbot, thuyết trình, thiết kế, video, âm thanh,…'),
           ('mail', 'AI in Daily Task', 'Nhúng AI vào Gmail, Docs, Sheets, Notion,… nhằm tối ưu hiệu quả với các ứng dụng sử dụng hàng ngày.'),
           ('bot', 'AI Agent Automation', 'Xây dựng hệ thống báo cáo tự động và khám phá các pattern thiết kế AI Agent cho từng ngành, không cần code'),
           ('case', 'Case study Application', 'Học và ứng dụng thực tế từ AI Trainer, Digital Advisor, cựu Phó Giám đốc Bán lẻ và Giám đốc Ngân hàng số OCB.')]
    BENTO = ['lp-card--royal', 'lp-card--blue', 'lp-card--pink', 'lp-card--royal lp-card--deep']   # one DS colour per card (user, 2026-12-01): Royal · Light Blue · Light Pink · Deep
    arts = [mkv.art_flow(), mkv.art_daily(svg), mkv.art_agent(svg), mkv.art_case()]   # drawings instead of icon + pattern (user, 2026-12-25)
    exp_html = ''.join(f'<article class="lp-card {BENTO[i]} rv" style="--i:{i % 2}">{arts[i]}<div style="display:grid;gap:12px"><h3>{t}</h3><p>{p}</p></div></article>' for i, (k, t, p) in enumerate(exp))
    skills = [('wand', 'Tool Selection', 'Lựa chọn đúng công cụ AI trong từng tác vụ với ChatGPT, Gemini, Claude, Grok, NotebookLM, Napkin, Gamma, Nano Banana, Veo3, N8N, Suno,…'),
              ('bot', 'AI Agent Design', 'Học 3 kiểu thiết kế Agent: chạy độc lập, chạy nhiều bước nối tiếp, hoặc có người kiểm soát xen giữa'),
              ('plug', 'AI Integration', 'Tích hợp AI với Gmail, Docs, Sheets, Notion để xử lý email, quản lý tài liệu và dữ liệu tự động'),
              ('repeat', 'Advanced Workflow Automation', 'Multi-turn conversation trong workflow để AI nhớ context, xây dựng workflow cho riêng từng ngành'),
              ('image', 'Content Creation', 'Sản xuất nội dung đa định dạng bằng AI: báo cáo, slide, hình ảnh, video ngắn và âm nhạc,…'),
              ('report', 'Report Generator', 'Tích hợp việc đọc dữ liệu Sheets, phân tích, tự tổng hợp thành báo cáo vào automation')]
    # source typos fixed 2026-12-25: "diễn giải sữ liệu", "sinh viên viên"
    l1 = [('Tư duy AI-ready trong công việc', ['Nắm bắt thay đổi về bản chất công việc, mối quan hệ hợp tác, vai trò của các vị trí trong tổ chức trước xu hướng AI', 'Xây dựng “AI-Ready Mindset” – tư duy làm việc kết hợp với AI, thay vì lo sợ vì bị thay thế', 'Hiểu tính ứng dụng của 10+ công cụ AI với từng vị trí công việc: ChatGPT, Gemini, Claude, Grok, NotebookLM, Napkin, Gamma, Nano Banana, Veo3, N8N, Suno']),
          ('Các công cụ Generative AI và kỹ thuật Prompt Engineering', ['Rèn luyện tư duy sử dụng AI có chiến lược, từ cách đặt câu lệnh (prompt engineering) đến việc lựa chọn và áp dụng đúng công cụ Generative AI cho từng mục đích cụ thể', 'Thực hành các kỹ thuật trên những công cụ AI phổ biến: ChatGPT, Gemini, Claude,… Thiết lập AI cá nhân hóa theo nhu cầu công việc']),
          ('Cách thức tối ưu hóa công việc với trợ lý AI', ['Nâng cao hiệu quả làm việc và giao tiếp thông qua AI Reminder Chatbot', 'Viết, tóm tắt, chỉnh sửa tài liệu, nghiên cứu bằng các công cụ AI', 'Sử dụng công cụ AI để tạo bài thuyết trình, thiết kế hình ảnh và báo cáo chuyên nghiệp']),
          ('Data Analysis – Khai thác insight, biến dữ liệu thành quyết định', ['Sử dụng AI để phân tích, trực quan hóa và diễn giải dữ liệu', 'Trích xuất thông tin từ văn bản, khảo sát và bảng tính', 'Kỹ thuật phân tích dữ liệu, văn bản bằng công cụ AI dành cho cá nhân không chuyên']),
          ('Workflow Automation – Tự động hóa thông minh', ['Tự động hóa các công việc văn phòng lặp lại bằng quy trình AI', 'Nhúng và tích hợp AI vào các công cụ hằng ngày (Docs, Sheets, Gmail, Notion,…)', 'Tối ưu hóa hiệu suất qua trợ lý thông minh và quản lý nhiệm vụ hiệu quả']),
          ('Content Creation – Sáng tạo đa phương tiện với AI', ['Khám phá công cụ generative AI trong lĩnh vực âm nhạc', 'Thiết kế nội dung hình ảnh bằng AI tạo ảnh', 'Tạo video ngắn và kể chuyện bằng công cụ AI tạo video'])]
    l2 = [('AI Agent: Tư duy &amp; Workflow đầu tiên', ['Gap analysis - tại sao dùng AI tool rời rạc không scale bằng AI Agent tự động hoá', 'AI Agent vs AI Tool: proactive, memory, multi-step – sự khác biệt cốt lõi', 'Demo truyền cảm hứng 10′: một AI Agent thực sự hoạt động ra sao', 'Anatomy của AI Agent: Trigger → Reason → Act → Memory → Feedback', 'Lab 1: Gmail → Claude phân loại email → tạo task Google Sheets tự động']),
          ('N8N Intermediate &amp; Claude API Integration', ['Conditional branching, error handling, loops trong N8N', 'Claude API qua N8N HTTP Request node – không cần code, không cần biết lập trình', 'System prompt nâng cao: persona, role-specific instructions, context injection', 'Lab 2: Webhook trigger + Claude AI node → chatbot phản hồi thông minh tự động']),
          ('Claude như một AI Engine - Report Generator &amp; Design Patterns', ['Multi-turn conversation trong workflow – Claude “nhớ” context như thế nào', 'Lab 3: AI Report Generator - data Google Sheets → Claude phân tích → gửi báo cáo email tự động', 'Design patterns: Single Agent / Multi-step / Human-in-the-loop', 'Case study theo ngành: Finance, Marketing, HR, Sales', 'Giới thiệu OpenClaw — Personal AI Agent cho ai muốn đi sâu hơn (Bonus Roadmap)'.replace('—', '-')])]
    demo = ('Workshop và trình bày workflow thật', ['Workshop tự do: xây workflow riêng cho công việc thật – giảng viên hỗ trợ trực tiếp', 'Demo Day: mỗi học viên/nhóm trình bày workflow (5-7 phút) trước lớp, giảng viên feedback chi tiết cho từng workflow', 'Roadmap cá nhân &amp; AI ecosystem update 2026–2027 (Multi-Agent, OpenClaw, MCP)'])
    def acc(items, pre, demo_item=None):
        out = ''
        for i, (t, bs) in enumerate(items):
            out += (f'<div class="lp-acc-item rv{" open" if i == 0 else ""}" style="--i:{i}"><button class="lp-acc-btn" type="button" aria-expanded="{"true" if i == 0 else "false"}"><span class="lp-acc-t"><span class="lp-acc-k">Module {i + 1}</span><b>{t}</b></span><span class="lp-acc-pm" aria-hidden="true"></span></button>'
                    f'<div class="lp-acc-body"><div><ul class="lp-dots">{"".join(f"<li>{b}</li>" for b in bs)}</ul></div></div></div>')
        if demo_item:
            t, bs = demo_item
            out += (f'<div class="lp-acc-item rv" style="--i:{len(items)}"><button class="lp-acc-btn" type="button" aria-expanded="false"><span class="lp-acc-t"><span class="lp-acc-k">Demo day</span><b>{t}</b></span><span class="lp-acc-pm" aria-hidden="true"></span></button>'
                    f'<div class="lp-acc-body"><div><ul class="lp-dots">{"".join(f"<li>{b}</li>" for b in bs)}</ul></div></div></div>')
        return f'<div class="lp-acc">{out}</div>'
    def stat(n, lb): return f'<div><b data-count="{n}">{n}</b><span>{lb}</span></div>'
    b1 = btn('Đăng ký Level 1', kind='light', extra=' data-plan="Level 1"')
    b2 = btn('Đăng ký Level 2', kind='light', extra=' data-plan="Level 2"')
    lv1 = (f'<div class="lp-lv" id="lv-1"><div class="lp-lv-card"><div class="lp-lv-t"><h3>Level 1</h3><p>4.900.000 VNĐ</p></div>'
           f'<div class="lp-lv-stats">{stat(6, "modules")}{stat(12, "giờ học")}{stat(2, "tuần")}</div>{b1}</div>{acc(l1, "")}</div>')
    lv2 = (f'<div class="lp-lv" id="lv-2"><div class="lp-lv-card"><div class="lp-lv-t"><h3 id="lv2-t">Level 2</h3><p>5.900.000 VNĐ</p></div>'
           f'<div class="lp-lv-stats">{stat(3, "modules")}{stat(1, "demo day")}{stat(16, "giờ học")}{stat(2, "tuần")}</div>{b2}</div>{acc(l2, "", demo)}</div>')
    plans = [('Level 1', 'Offline\u00a0· 6\u00a0modules\u00a0· 12\u00a0giờ\u00a0học\u00a0· 2\u00a0tuần', '4900000', None, False),
             ('Level 2', 'Offline\u00a0· 3\u00a0modules\u00a0· 1\u00a0demo\u00a0day\u00a0· 16\u00a0giờ\u00a0học\u00a0· 2\u00a0tuần', '5900000', None, False),
             ('Combo Level 1 + Level 2', '', '8640000', '10.800.000 VNĐ', True)]
    plan_html = ''
    for i, (t, meta, price, old, feat) in enumerate(plans):
        tag = '<span class="tag tag-red-fill">Học bổng 20%</span>' if feat else ''
        plan_html += (f'<article class="lp-plan{" lp-plan--feat" if feat else ""} rv" style="--i:{i}"><h3>{t}</h3><p class="lp-plan-meta">{tag}{"<s>" + old + "</s>" if old else ""}{meta}</p>'
                      f'<div class="lp-plan-price"><b data-count="{price}" data-noblur>{int(price):,}</b><span>VNĐ</span></div>'.replace(',', '.') +
                      btn('Đăng ký ngay', kind='light' if feat else 'primary', extra=f' data-plan="{"Combo Level 1 + Level 2" if feat else t}"') + '</article>')
    opts = ''.join(f'<label class="lp-opt"><input type="radio" name="course" value="{v}"{" checked" if v.startswith("Combo") else ""}><span>{v}</span></label>' for v in ['Level 1', 'Level 2', 'Combo Level 1 + Level 2'])
    form = ('<h3>Đăng ký khóa học</h3><div class="lp-form-grid">' + BASIC_FIELDS +
            f'<fieldset class="lp-field full"><legend>Bạn muốn đăng ký khóa học nào? <span class="req">*</span></legend><div class="lp-opts">{opts}</div></fieldset></div>'
            '<p class="lp-hint">Không cần học Level 1 trước khi học Level 2</p>')
    body = f'''
{mkv.hero(dock('Đào tạo ngắn hạn', 'AI Mastery for Work', [('Level 1', '4.900.000 VNĐ'), ('Level 2', '5.900.000 VNĐ'), ('Hình thức', 'Offline')]), [(t, LOGO[t]) for t in tools])}

<main id="main">
  <section class="lp-sec" id="gioi-thieu" aria-labelledby="gt-t"><div class="wrap">
    {head('', 'Gấp đôi năng suất, tự động hóa công việc với <span class="m-grad">bộ kỹ năng AI</span>', 'Xây dựng tư duy <b>AI-ready</b> và quy trình tự động hóa cho mọi tình huống với đội ngũ <b>10+ trợ lý AI</b> và AI Agent không cần code', split=True).replace('<h2 ', '<h2 id="gt-t" ')}
  </div>
    <div class="lp-tools" aria-label="Công cụ AI trong khóa học"><div class="lp-track">{row}{row}</div><div class="lp-track rev" aria-hidden="true">{row2}{row2}</div></div>
  </section>

  <section class="lp-sec" id="trai-nghiem" aria-labelledby="tn-t"><div class="wrap">
    {head('', 'Trải nghiệm khác biệt với AI Mastery for Work').replace('<h2 ', '<h2 id="tn-t" ')}
    <div class="lp-bento">{exp_html}</div>
  </div></section>

  <section class="lp-sec" id="doi-tuong" aria-labelledby="dt-t"><div class="wrap">
    {head('', 'Khóa học dành cho ai?').replace('<h2 ', '<h2 id="dt-t" ')}
    {personas([('../../Trang-chu/assets/option-2/writing.avif', 'Chuyên viên', 'Cá nhân muốn nâng cao năng suất làm việc, giảm thao tác lặp lại và mở rộng khả năng sáng tạo.'),
               ('../../Trang-chu/assets/option-2/lecturer.webp', 'Giáo viên', 'Có nhu cầu ứng dụng AI để soạn giáo án, tài liệu giảng dạy, sắp xếp tài liệu theo yêu cầu và tự động hóa các công việc hành chính lặp lại')])}
  </div></section>

  <section class="lp-sec" id="ky-nang" aria-labelledby="kn-t"><div class="wrap">
    {head('', 'Kỹ năng được trang bị sau khóa học').replace('<h2 ', '<h2 id="kn-t" ')}
    {mkv.skills(skills, svg)}
  </div></section>

  <section class="lp-sec" id="noi-dung" aria-labelledby="nd-t"><div class="wrap">
    {head('', 'Chương trình học tinh gọn', 'Không cần học Level 1 trước khi học Level 2', split=True).replace('<h2 ', '<h2 id="nd-t" ')}
    {lv1}
  </div></section>

  <!-- Level 1 and Level 2 = two sections, one under the other (user, 2026-12-25) -->
  <section class="lp-sec" id="level-2" aria-labelledby="lv2-t"><div class="wrap">
    {lv2}
  </div></section>

  {method()}
  {cert('Bắt đầu hành trình làm chủ 10+ công cụ AI và tự động hóa công việc')}

  <section class="lp-sec" id="hoc-phi" aria-labelledby="hp-t"><div class="wrap">
    {head('', 'Học phí khóa học').replace('<h2 ', '<h2 id="hp-t" ')}
    <div class="lp-plans">{plan_html}</div>
    <div class="lp-schol-row rv"><div><h3>Học bổng</h3><p>Viện PSO cung cấp học bổng cho học viên đăng ký sớm, đăng ký theo nhóm và cộng đồng sinh viên/cựu sinh viên từ UEH – ISB – PSO</p></div>
      <div style="display:grid;gap:16px"><ul class="lp-checks"><li>{svg('check')}<span>Học bổng early bird <b>20%</b> khi đăng ký sớm</span></li><li>{svg('check')}<span>Học bổng <b>10%</b> cho sinh viên/cựu sinh viên UEH – ISB – PSO</span></li><li>{svg('check')}<span>Học bổng <b>10%</b> khi đăng ký theo nhóm từ 2 người trở lên</span></li></ul>
      <p class="lp-note">Lưu ý: Các học bổng không áp dụng đồng thời</p></div></div>
  </div></section>

  {reg('Đăng ký khóa học', 'Bắt đầu hành trình làm chủ 10+ công cụ AI và tự động hóa công việc', [('tag', 'Level 1', '4.900.000 VNĐ'), ('tag', 'Level 2', '5.900.000 VNĐ'), ('tag', 'Combo Level 1 + Level 2', '8.640.000 VNĐ'), ('place', 'Hình thức', 'Offline')], form, bg='<canvas class="m-cv" data-scene="board" aria-hidden="true"></canvas>')}
</main>
{sticky('AI Mastery for Work', logo='../../assets/Logo/pso-ai-mastery.svg', size=(188, 29), kind='primary')}
'''
    return page('AI Mastery for Work', 'Khóa học AI Mastery for Work tại Viện PSO: gấp đôi năng suất, tự động hóa công việc với 10+ trợ lý AI và AI Agent không cần code.', 'AI-Mastery-for-Work', body, css=M_CSS, js=M_JS, cls='theme-aimw')

# ---------- page ----------
def page(title, desc, slug, body, css='', js='', cls=''):
    top = deeper(BODY_TOP).replace(' aria-current="page"', '')
    foot = deeper(FOOTER).replace(' aria-current="page"', '')
    me = f'../../Dao-tao-ngan-han/{slug}/index.html'
    top = top.replace(f'href="{me}"', f'href="{me}" aria-current="page"')
    foot = foot.replace(f'href="{me}"', f'href="{me}" aria-current="page"')
    head_css = deeper(HEAD_CSS)
    scripts = deeper(SCRIPTS)
    if cls:
        top = top.replace('<body class="hd-solid">', f'<body class="hd-solid {cls}">')
    body = re.sub(r'—', '-', body)   # project rule: no em dash
    body = body.replace(' – ', ' - ')   # one dash style: the source mixes – and -
    body = body.replace('UEH - ISB - PSO', '<span class="lp-nw">UEH - ISB - PSO</span>')
    body = re.sub(r'(?<!\.)\.(?=</p></article>|</p></div></article>|</li>)', '', body)   # card and bullet text ends without a full stop (the source mixes both)
    return f'''<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{esc(title)} · Viện Khoa học Ứng dụng PSO</title>
<meta name="description" content="{esc(desc)}">
<!-- GENERATED by Dao-tao-ngan-han/_build/build.py - edit the build files, not this page. -->
<style>{head_css}
{CSS}{css}</style>
</head>
{top}
{body}
{foot}

{scripts}<script src="../../assets/shared/tabs.js" defer></script>
<script>
{JS}{js}</script>
<script src="../../assets/shared/form-scroll.js" defer></script>
</body>
</html>
'''

for slug, fn in (('AI-Transformation', aitl), ('AI-Mastery-for-Work', aimw)):
    out = os.path.join(ROOT, 'Dao-tao-ngan-han', slug)
    os.makedirs(out, exist_ok=True)
    s = add_srcset(fn(), 'Dao-tao-ngan-han/' + slug)
    assert '—' not in s.split('</style>', 1)[1].split('<script')[0], slug
    open(os.path.join(out, 'index.html'), 'w', encoding='utf-8').write(s)
    print('built', slug, len(s))
