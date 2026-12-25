# -*- coding: utf-8 -*-
"""PSO Professional Certificate pages (built 2026-11-27) - content for build.py.

Two templates, so each group stays in sync:
  ORGS    → hub pages for the awarding bodies (org_page in build.py): Chung-chi/ACCA, Chung-chi/CIMA, Chung-chi/CIM
  COURSES → prep-course pages on the programme template (page in build.py, sidebar + sections + form):
            Chung-chi/ACCA-Applied-Knowledge, Chung-chi/ACCA-Applied-Skills, Chung-chi/CIM-Level-4, Chung-chi/CIMA-CGMA

Sources (copy verbatim, sentence case instead of the source's ALL CAPS headings, "-" for the em dash):
  pso.edu.vn/acca/ · /cima/ · /cim/ · /acca-applied-knowledge/ · /acca-applied-skills/ · /cim/cim-level-4/ · /cima/cgma/
The source infographics (ACCA level chart, CGMA pillar chart, CIM Level 4 structure, ACCA support-resource wheel) are
rebuilt in code (ladder, pillars, modmap, res blocks). The source's subject illustrations look AI-generated, so they are
not used (user: "không AI-generated vibe"); photos are real PSO / project stock.
Labels Claude added where the source has none are marked "Claude" in comments. ⚠ = to confirm with marcom.
"""
from programs import ICONS, FORM_NOTE

def _i(d): return f'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">{d}</svg>'   # same as programs._i (that name is reused there later)

R = '../../'
A = R + 'Chung-chi/assets/'
O2 = R + 'Trang-chu/assets/option-2/'
FORM_IMG = R + 'Chuong-trinh/assets/pso-mba-class.webp'   # real PSO class, checked for cut-off heads in the frame (2026-11-25)
CERT_LOGO = 'assets/Logo/PSOProfessionalCertificate.svg'
ACCA, CIMA, CIM = R + 'Chung-chi/ACCA/index.html', R + 'Chung-chi/CIMA/index.html', R + 'Chung-chi/CIM/index.html'
AK, AS = R + 'Chung-chi/ACCA-Applied-Knowledge/index.html', R + 'Chung-chi/ACCA-Applied-Skills/index.html'
L4, CGMA = R + 'Chung-chi/CIM-Level-4/index.html', R + 'Chung-chi/CIMA-CGMA/index.html'
L3_EXT = L6_EXT = '#dang-ky'   # no page here and the pso.edu.vn pages are 404 (2026-12-25) → CIM enquiry form until they are built

ICONS.update({
    'clock': _i('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'),
    'scale': _i('<path d="M12 4v16M7 20h10M5 7h14"/><path d="m5 7-2.5 6a3 3 0 0 0 5 0zM19 7l-2.5 6a3 3 0 0 0 5 0z"/>'),
    'briefcase': _i('<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M3 12.5h18"/>'),
    'compass': _i('<circle cx="12" cy="12" r="8.5"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>'),
    'shield': _i('<path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6z"/><path d="m9 12 2 2 4-4"/>'),
    'infinity': _i('<path d="M7 9a3 3 0 1 0 0 6c2.5 0 3.5-3 5-3s2.5-3 5-3a3 3 0 1 1 0 6c-2.5 0-3.5-3-5-3S9.5 9 7 9z"/>'),
    'megaphone': _i('<path d="M4 10v4h3l7 4V6L7 10z"/><path d="M17.5 9.5a3.5 3.5 0 0 1 0 5M7 14l1.5 5h2.5L10 15"/>'),
    'user': _i('<circle cx="12" cy="8" r="3.5"/><path d="M5 20c.7-3.8 3.4-6 7-6s6.3 2.2 7 6"/>'),
})

STEP2_GOAL = {'id': 'goal', 'label': 'Mục tiêu của bạn'}

# =====================================================================
# Shared data
# =====================================================================
# ACCA level chart - pso.edu.vn/wp-content/uploads/2026/10/Lo-trinh-hoc-ACCA-01-1.png (shown on /acca/ and /acca-applied-skills/), rebuilt.
# Level descriptions + module counts from the /acca/ page text. ⚠ The chart's base line ("module Ethics & Professional Skills,
# 3 năm kinh nghiệm … 13 môn") differs from the /acca/ text ("Essential Employability Module: Ethical, Sustainable Leadership
# và 36 tháng kinh nghiệm") - the page text (newer wording) is used. Chart typo "Cooperate" → "Corporate".
def acca_ladder(cur=None, **kw):
    return dict({'type': 'ladder', 'cur': cur, 'here': 'Khóa học này',
        'steps': [
            {'key': 'fia', 'eb': 'Nền tảng', 'h': 'Foundation in Accounting', 'entry': 'Bắt đầu học nền tảng kế toán bất cứ lúc nào',
             'list': ['Recording Financial Transactions', 'Management Information', 'Maintaining Financial Records', 'Managing Costs and Finance'],
             'award': 'Tương đương RQF level 2, 3 (GCSE + A level)'},
            {'key': 'ak', 'eb': 'Cấp độ 1', 'req': '3 module', 'h': 'Applied Knowledge', 'href': AK,
             'entry': 'Nếu đã có bằng Tài chính hoặc bằng cấp khác không thuộc ngành Kế toán',
             'list': ['Business and Technology', 'Management Accounting', 'Financial Accounting'],
             'award': 'Tương đương RQF level 4, Diploma in Accounting and Business'},
            {'key': 'as', 'eb': 'Cấp độ 2', 'req': '6 module', 'h': 'Applied Skills', 'href': AS,
             'entry': 'Nếu đã có ACCA Diploma in Accounting & Business, chứng chỉ CAT, hoặc bằng kế toán được công nhận',
             'list': ['Taxation', 'Performance Management', 'Audit and Assurance', 'Corporate and Business Law', 'Financial Reporting', 'Financial Management'],
             'award': 'Tương đương RQF level 6 - Advanced diploma in Accounting and Business. Có thể học thêm để nhận bằng Cử nhân (BSc) Professional Accountancy từ University of London'},
            {'key': 'sp', 'eb': 'Cấp độ 3', 'req': '4 module', 'h': 'Strategic Professional',
             # level line from /acca/ dropped to keep the chart within one screen (user, 2026-11-27): "Cung cấp kiến thức và kỹ năng phát triển tư duy chiến lược và năng lực lãnh đạo cho các chuyên gia kế toán – kiểm toán – tài chính tương lai."
             'groups': [('Bắt buộc', ['Strategic Business Leader', 'Strategic Business Reporting']),
                        ('Tự chọn (tùy chọn 2 môn)', ['Advanced Financial Management', 'Advanced Performance Management', 'Advanced Taxation', 'Advanced Audit and Assurance'])],
             'award': 'Tương đương RQF level 7. Có thể học thêm để nhận bằng Thạc sĩ Professional Accountancy từ University of London'}],
        'goal': {'img': A + 'acca-certificate.jpg', 'h': 'Chinh phục thành công!', 'p': 'Được công nhận là kế toán viên công chứng (Chartered Certified Accountant) và chuyên gia tài chính - thành viên của một trong những tổ chức kế toán - tài chính tiên phong hàng đầu thế giới.'},
        'base': {'ic': 'briefcase', 'h': 'Yêu cầu kinh nghiệm thực tế', 'p': 'Cơ hội trở thành Hội viên ACCA sau khi hoàn tất Essential Employability Module: Ethical, Sustainable Leadership và 36 tháng kinh nghiệm làm việc thực tế.'},
    }, **kw)

# "Tại sao học ACCA tại Viện PSO?" - identical on both ACCA course pages
ACCA_WHY_PSO = {'type': 'statement', 'kicker': 'ACCA Approved Learning Partner',
    'quote': 'Viện PSO là một trong số đối tác đào tạo chính thức tại Việt Nam được ACCA công nhận cho hình thức Face-to-Face tại TP.HCM.',
    'img': A + 'acca-silver-learning-partner.png', 'img_alt': 'ACCA Silver Learning Partner',
    'items': [('Lớp nhỏ – Tương tác cao', 'Dưới 25 học viên/lớp, hỗ trợ cá nhân hóa và theo sát quá trình học', 'people'),
              ('Practical ACCA', 'Tập trung ứng dụng kiến thức vào thực tế thay vì chỉ học để thi', 'target'),
              ('Giảng Viên Thực Chiến', 'Big4 background + Corporate Leadership — giảng dạy gắn với thực tiễn doanh nghiệp', 'briefcase'),
              ('Mentoring & Career Guidance', 'Định hướng nghề nghiệp từ sinh viên đến Finance Manager, CFO', 'compass')]}

# "ACCA Study Support Resource" wheel (image-48-1.png) rebuilt as a donut + lists; groups and tools read off the wheel
ACCA_RES = {'type': 'res', 'eyebrow': 'ACCA Study Support Resource', 'title': 'Học liệu và công cụ đồng hành suốt quá trình học',   # title: Claude
    'lead': 'Tiếp cận nguồn học liệu phong phú cùng các công cụ hỗ trợ đa dạng trong suốt quá trình học luyện ACCA',
    'groups': [
        {'tone': 'lavender', 'h': 'Bắt đầu hành trình ACCA', 'items': ['Sử dụng ALP và Tài liệu học tập được ACCA phê duyệt', 'Study Hub', 'ACCA-X', 'Các module chuẩn bị trước khi bắt đầu', 'InSession']},
        {'tone': 'brand', 'h': 'Học tập và ôn thi', 'items': ['Nền tảng luyện thi', 'Bài thi thử ODCBE', 'Tài liệu hướng dẫn kỹ thuật làm bài thi', 'Báo cáo từ giám khảo', 'Các bài viết chuyên môn',
                                                         'Công cụ lập kế hoạch học tập', 'Podcast', 'Webinars', 'Kênh YouTube chính thức của ACCA', 'Tạp chí dành cho học viên ACCA', 'Cộng đồng học tập ACCA']},
        {'tone': 'periwinkle', 'h': 'Hỗ trợ ôn thi lại', 'items': ['Phân tích kết quả thi', 'Lộ trình học lại hiệu quả']}]}

ACCA_LECTURER = {'type': 'profile', 'img': A + 'people/ngo-thi-thuy-hoa.webp', 'name': 'Cô Ngô Thị Thúy Hoà',
    'role': 'FCCA | Division Head, Internal Audit – Retail Banking, UOB Vietnam',
    'chips': ['FCCA 2015', 'CPA Việt Nam 2017', 'CPA ASEAN 2024', 'Thạc sĩ Kế toán – Đại học Kinh tế TP.HCM (UEH) 2014'],
    'ps': ['Hơn 15 năm kinh nghiệm trong kiểm toán, quản lý tài chính, vận hành và mua sắm doanh nghiệp. Đã triển khai các workshop về IFRS, ISQM1, sustainability, compliance và chuyển đổi số cho chuyên gia tài chính khu vực.']}

ACCA_AUDIENCE = [{'ic': 'cap', 'h': 'Sinh Viên Đại Học', 'p': 'Ngành: Kế toán, Kiểm toán, Tài chính, Ngân hàng'},
                 {'ic': 'briefcase', 'h': 'Fresh Graduates / Người Mới Đi Làm', 'p': 'Lĩnh vực: Accounting, Audit, Finance, FP&A, Tax, Banking'}]

# fee-waiver table - identical on both ACCA course pages
N = lambda v: f'<span class="num">{v}</span>'
ACCA_FEES = {'type': 'table', 'eyebrow': 'Ưu đãi giảm phí ACCA', 'title': 'Ưu đãi giảm phí ACCA lên đến 366 GBP (tương đương ~13.046.000 VND)',
    'cols': ['Khoản ưu đãi', 'Chi phí (GBP)', 'Ưu đãi cho sinh viên Viện ISB - WSU - UEH (GBP)', 'Tiết kiệm (GBP)'], 'widths': ['40%', '', '', ''],
    'rows': [['Phí mở tài khoản ban đầu', N(36), N(20), N(16)], ['Phí thường niên năm đầu', N(58), N(0), N(58)],
             ['Phí miễn môn Business & Technology', N(86), N(20), N(66)], ['Phí miễn môn Management Accounting', N(86), N(20), N(66)],
             ['Phí miễn môn Financial Accounting', N(86), N(20), N(66)], ['Phí miễn môn Financial Management / Corporate & Business Law', N(114), N(20), N(94)],
             ['<b>Tổng</b>', '<b class="num">466</b>', '<b class="num">100</b>', '<b class="num">366</b>']]}

ACCA_CONSULT = {'type': 'points', 'cols': 4, 'cards': True,
    'items': [{'ic': 'compass', 'h': 'Tư vấn lộ trình ACCA phù hợp', 'p': 'Phân tích nền tảng và mục tiêu của bạn để xây dựng lộ trình tối ưu'},
              {'ic': 'percent', 'h': 'Thông tin học bổng và ưu đãi', 'p': 'Cập nhật các chương trình hỗ trợ học phí hiện hành tại PSO'},
              {'ic': 'shield', 'h': 'Đánh giá miễn môn ACCA', 'p': 'Kiểm tra khả năng được miễn giảm môn học dựa trên bằng cấp hiện có'},
              {'ic': 'calendar', 'h': 'Kế hoạch học tập cá nhân hóa', 'p': 'Lịch học và phương pháp phù hợp với thời gian biểu của bạn'}]}

ADVISOR_WHO = ('Đội ngũ tư vấn tuyển sinh', 'Hotline 0902 893 823 · admission@pso.edu.vn')

# =====================================================================
# COURSE PAGES (programme template)
# =====================================================================
ACCA_AK = {
    'theme': 'acca', 'slug': 'acca-applied-knowledge', 'out': 'Chung-chi/ACCA-Applied-Knowledge', 'gen': 'certs.py', 'name': 'ACCA Applied Knowledge',
    'brief_tab': 'pso.edu.vn/acca-applied-knowledge', 'logo': 'assets/educational%20partner/14%201-1.svg', 'logo_h': 30, 'logo_alt': 'ACCA Silver Learning Partner',   # awarding body's logo in the sidebar (user, 2026-11-27)
    'desc': 'Chương trình nền tảng giúp xây dựng kiến thức cốt lõi về Kế toán, Tài chính và Quản trị theo chuẩn quốc tế cốt lõi và sẵn sàng bước tiếp trên hành trình chinh phục ACCA Qualification.',
    'cta2': ('Về văn bằng ACCA', ACCA),   # second CTA = the parent hub (Claude; the source has no brochure)
    'side_facts': [('Cấp độ', 'Applied Knowledge · 3 môn'), ('Chứng nhận', 'Diploma in Accounting and Business'), ('Hình thức', 'Face-to-face tại TP.HCM')],
    'hero': {
        'comment': 'Source hero (h1 + tagline + intro). Eyebrow = the source breadcrumb "Ôn thi văn bằng ACCA". Fact tiles from the page (3 môn, lớp dưới 25 học viên, Silver Learning Partner). Photo: project stock (peers.avif).',
        'img': O2 + 'peers.avif', 'pos': '60% 40%', 'eyebrow': 'Ôn thi văn bằng ACCA', 'h1': 'ACCA Applied Knowledge', 'h1_sm': True, 'half': True,
        'sub': 'Chương trình nền tảng giúp xây dựng kiến thức cốt lõi về Kế toán, Tài chính và Quản trị theo chuẩn quốc tế cốt lõi và sẵn sàng bước tiếp trên hành trình chinh phục ACCA Qualification.',
        'facts': [('Môn học', '3 môn nền tảng'), ('Quy mô lớp', 'Dưới 25 học viên/lớp'), ('Đối tác đào tạo', 'ACCA Silver Learning Partner')]},
    'form': {'h2': 'Kể mục tiêu của bạn, PSO liên hệ trong 24h.', 'note': FORM_NOTE, 'img': FORM_IMG,
             'step2': [{'id': 'who', 'label': 'Bạn là?', 'options': ['Sinh viên/ Cựu sinh viên Viện ISB', 'Sinh viên/ Cựu sinh viên WSU', 'Sinh viên/ Cựu sinh viên UEH', 'Khác']},   # source form
                       {'id': 'course', 'label': 'Môn học quan tâm', 'options': ['FA/F3 – Financial Accounting', 'BT/F1 – Business and Technology', 'MA/F2 – Management Accounting']},
                       STEP2_GOAL]},
    'tabs': [
        {'slug': 'tong-quan', 'label': 'Tổng quan', 'comment': 'Source "VÌ SAO NÊN BẮT ĐẦU…" + "ĐỐI TƯỢNG PHÙ HỢP".',
         'blocks': [
            {'type': 'points', 'eyebrow': 'Foundation for Future Finance Professionals', 'title': 'Vì sao nên bắt đầu với ACCA Applied Knowledge?', 'cols': 3,
             'lead': 'Applied Knowledge là cấp độ nhập môn trong lộ trình học văn bằng ACCA — giai đoạn nền tảng giúp học viên xây dựng kiến thức cơ bản về kế toán, tài chính và môi trường kinh doanh trước khi học lên các cấp độ cao hơn',
             'items': [{'ic': 'chart', 'h': 'Lợi thế cạnh tranh', 'p': 'Tạo lợi thế khi ứng tuyển Big4, ngân hàng và tập đoàn đa quốc gia'},
                       {'ic': 'globe', 'h': 'Chuẩn quốc tế', 'p': 'Xây dựng nền tảng kế toán và quản trị bài bản theo chuẩn ACCA'},
                       {'ic': 'flag', 'h': 'Lộ trình rõ ràng', 'p': 'Sẵn sàng tiếp tục chinh phục ACCA Qualification'}]},
            {'type': 'points', 'eyebrow': 'Đối tượng phù hợp', 'lead': 'Chương trình dành cho bất kỳ ai muốn xây dựng nền tảng tài chính – kế toán theo chuẩn quốc tế.', 'cols': 2, 'cards': True, 'items': ACCA_AUDIENCE},
         ]},
        {'slug': 'mon-hoc', 'label': 'Môn học', 'h2': '3 môn nền tảng của ACCA Applied Knowledge', 'comment': 'Source "3 MÔN NỀN TẢNG". ⚠ "Khai giảng: 08/2026" is in the past (today 2026-11-27) - kept as on the source, to update.',
         'blocks': [
            {'type': 'mods', 'cols': 2, 'items': [
                {'feat': True, 'open': True, 'code': 'FA/F3', 'tags': ['Đang tuyển sinh'], 'h': 'Financial Accounting',   # tag: Claude (the only subject with a fee + start date)
                 'meta': [('Thời lượng', '54 Giờ học'), ('Học phí', '4.200.000đ'), ('Khai giảng', '08/2026')],
                 'ps': ['Môn học giúp người học hiểu các nguyên tắc kế toán tài chính và cách lập báo cáo tài chính cơ bản — nền tảng bắt buộc cho mọi chuyên gia tài chính.'],
                 'lt': 'Chủ đề học', 'list': ['Accounting principles', 'Double-entry bookkeeping', 'Trial balance', 'Financial statements', 'Adjustments & reconciliations', 'Statement of P&L / Financial Position'],
                 'acts': [('Đăng ký ngay', '#dang-ky', 'primary')]},
                {'code': 'BT/F1', 'h': 'Business and Technology',
                 'ps': ['Giúp người học hiểu doanh nghiệp, vai trò tài chính, quản trị, đạo đức nghề nghiệp và công nghệ trong môi trường kinh doanh hiện đại.'],
                 'lt': 'Chủ đề học', 'list': ['Business organisation & stakeholders', 'Organisational structure and functions', 'Governance, ethics & internal control', 'Leadership & management', 'Accounting systems & technology']},
                {'code': 'MA/F2', 'h': 'Management Accounting',
                 'ps': ['Tập trung kế toán quản trị, phân tích chi phí, lập ngân sách và hỗ trợ ra quyết định nội bộ — kỹ năng thiết yếu cho các vị trí quản lý tài chính.'],
                 'lt': 'Chủ đề học', 'list': ['Cost classification', 'Budgeting', 'Standard costing & variance analysis', 'Performance measurement', 'Decision making techniques']}]},
         ]},
        {'slug': 'giang-vien', 'label': 'Giảng viên', 'h2': 'Chương trình được dẫn dắt bởi chuyên gia', 'blocks': [ACCA_LECTURER]},
        {'slug': 'hoc-tai-pso', 'label': 'Học tại PSO', 'h2': 'Tại sao học ACCA tại Viện PSO?', 'blocks': [ACCA_WHY_PSO, ACCA_RES]},
        {'slug': 'lo-trinh', 'label': 'Lộ trình', 'h2': 'Lộ trình khởi đầu ACCA cùng Viện PSO',
         'sub': 'Hành trình chinh phục ACCA được thiết kế rõ ràng, từng bước — từ tư vấn cá nhân hóa đến khi bạn hoàn thành văn bằng quốc tế.',
         'blocks': [
            {'type': 'hsteps', 'items': [('Tư vấn', 'Tư vấn cá nhân hóa và lên lộ trình'), ('Đăng ký', 'Bắt đầu ôn tập môn FA/F3 và xét duyệt điều kiện miễn giảm môn'),
                                         ('Hoàn thành', 'Hoàn thành ACCA Applied Knowledge'), ('Phát triển', 'Tiếp tục ACCA và xây dựng sự nghiệp quốc tế')]},
            acca_ladder('ak', eyebrow='Lộ trình chinh phục các cấp độ văn bằng ACCA', comment='Source chart Lo-trinh-hoc-ACCA (also on the hub), rebuilt as the ladder; this level highlighted.'),
         ]},
        {'slug': 'uu-dai', 'label': 'Học bổng & ưu đãi', 'h2': 'Ưu đãi đặc biệt',
         'sub': 'Viện PSO mang đến nhiều chương trình ưu đãi đặc biệt, giúp học viên tiếp cận chứng chỉ ACCA dễ dàng hơn và tiết kiệm chi phí tối đa. Đừng bỏ lỡ cơ hội này để khởi đầu hành trình sự nghiệp tài chính của bạn!',
         'blocks': [
            {'type': 'figs', 'eyebrow': 'Điều kiện học bổng', 'cards': True, 'comment': 'Source bullet list → figure cards (rate as the figure, the bullet as the line). Card labels: Claude.',
             'items': [{'tone': 'wash', 'l': 'Viện ISB và WSU', 'v': '20%', 's': 'Học bổng 20% lớp FA/ F3 cho sinh viên và cựu sinh viên Viện ISB và WSU'},
                       {'tone': 'blue', 'l': 'UEH', 'v': '10%', 's': 'Học bổng 10% lớp FA/ F3 cho sinh viên và cựu sinh viên UEH'},
                       {'tone': 'pink', 'l': 'Đăng ký nhóm', 'v': '5%', 's': 'Học bổng 5% cho học viên đăng ký nhóm từ 2 người trở lên (không cộng gộp với học bổng cho cộng đồng Viện ISB, WSU và UEH)'}]},
            ACCA_FEES,
         ]},
        {'slug': 'tu-van', 'label': 'Nhận tư vấn', 'h2': 'Nhận tư vấn lộ trình ACCA',
         'sub': 'Chinh phục ACCA là hành trình xây dựng nền tảng năng lực để phát triển trong môi trường nghề nghiệp toàn cầu. Đăng ký ngay hôm nay!',
         'blocks': [
            ACCA_CONSULT,
            {'type': 'band', 'variant': 'advisor', 'eyebrow': 'Đăng ký tư vấn', 'title': 'Bắt đầu với FA/F3 – Financial Accounting', 'who': ADVISOR_WHO,   # title: Claude
             'acts': [('Đăng ký tư vấn', '#dang-ky', 'deep')]},
            {'type': 'linkrows', 'eyebrow': 'Khám phá thêm', 'comment': 'Claude: next level + the ACCA hub, so the course pages link to each other.',
             'items': [{'wm': 'Cấp độ tiếp theo', 'h': 'ACCA Applied Skills', 'href': AS, 'p': 'Chuyển hóa kiến thức nền tảng thành kỹ năng thực tiễn qua 6 môn học trọng yếu.'},
                       {'wm': 'Văn bằng ACCA', 'h': 'Lộ trình nhận văn bằng ACCA', 'href': ACCA, 'p': 'Hoàn thành Văn bằng ACCA với 3 cấp độ.'}]},
         ]},
    ],
}

ACCA_AS = {
    'theme': 'acca', 'slug': 'acca-applied-skills', 'out': 'Chung-chi/ACCA-Applied-Skills', 'gen': 'certs.py', 'name': 'ACCA Applied Skills',
    'brief_tab': 'pso.edu.vn/acca-applied-skills', 'logo': 'assets/educational%20partner/14%201-1.svg', 'logo_h': 30, 'logo_alt': 'ACCA Silver Learning Partner',   # awarding body's logo in the sidebar (user, 2026-11-27)
    'desc': 'Applied Skills là cấp độ then chốt chuyển hóa kiến thức nền tảng thành kỹ năng thực tiễn, làm chủ các công cụ quản trị tài chính, kiểm toán, thuế và báo cáo.',
    'cta2': ('Về văn bằng ACCA', ACCA),
    'side_facts': [('Cấp độ', 'Applied Skills · 6 môn'), ('Chứng nhận', 'Advanced Diploma in Accounting and Business'), ('Khai giảng', 'FR/F7 · 02/12/2026')],
    'hero': {
        'comment': 'Source hero banner (Frame-1-scaled.jpg) carries its text in the image - the text is set here instead: line, class FR/F7, date, schedule, IQ+. ⚠ The banner says "Học live trên IQ+" while the page says Face-to-Face at TP.HCM - both kept where they appear. Photo: project stock (team.webp).',
        'img': O2 + 'team.webp', 'pos': '65% 40%', 'eyebrow': 'Ôn thi văn bằng ACCA', 'h1': 'ACCA Applied Skills', 'h1_sm': True, 'half': True,
        'sub': 'Giải quyết các bài toán tài chính doanh nghiệp theo chuẩn quốc tế với tư duy phân tích, năng lực quản trị, tạo đà bứt phá trên hành trình chinh phục văn bằng ACCA.',
        'facts': [('Khai giảng lớp FR/F7', '02/12/2026'), ('Lịch học', 'Thứ 4 & Thứ 6 · 18h30 - 21h30'), ('Hình thức', 'Học live trên IQ+')]},
    'form': {'h2': 'Kể mục tiêu của bạn, PSO liên hệ trong 24h.', 'note': FORM_NOTE, 'img': FORM_IMG,
             'step2': [{'id': 'who', 'label': 'Bạn là?', 'options': ['Sinh viên', 'Sinh viên UEH/ISB/WSU', 'Đã tốt nghiệp']},   # source form
                       {'id': 'course', 'label': 'Môn học quan tâm', 'options': ['Financial Reporting (FR/F7)', 'Corporate and Business Law (LW/F4)', 'Performance Management (PM/F5)', 'Taxation (TX/F6)', 'Audit and Assurance (AA/F8)', 'Financial Management (FM/F9)']},
                       STEP2_GOAL]},
    'tabs': [
        {'slug': 'tong-quan', 'label': 'Tổng quan', 'comment': 'Source "BẠN ĐÃ SẴN SÀNG…" + "ĐỐI TƯỢNG PHÙ HỢP".',
         'blocks': [
            {'type': 'points', 'eyebrow': 'Cấp độ then chốt', 'title': 'Bạn đã sẵn sàng bứt phá năng lực cùng ACCA Applied Skills?', 'cols': 3,   # eyebrow: Claude
             'lead': 'Applied Skills là cấp độ then chốt chuyển hóa kiến thức nền tảng thành kỹ năng thực tiễn, làm chủ các công cụ quản trị tài chính, kiểm toán, thuế và báo cáo. Đây là giai đoạn quyết định tạo nên sự khác biệt của một người hành nghề chuyên nghiệp, sẵn sàng đảm nhận các vị trí chuyên viên cao cấp và quản lý.',
             'items': [{'ic': 'target', 'h': 'Năng lực thực chiến', 'p': 'Trực tiếp giải quyết các bài toán tài chính, thuế và kiểm toán thực tế; sẵn sàng ứng tuyển các vị trí Senior/ Manager tại Big4, ngân hàng và tập đoàn đa quốc gia.'},
                       {'ic': 'chart', 'h': 'Tư duy quản trị', 'p': 'Phát triển năng lực phân tích dữ liệu, đánh giá rủi ro và ra quyết định tài chính chiến lược theo chuẩn mực quốc tế IFRS.'},
                       {'ic': 'mountain', 'h': 'Sẵn sàng chinh phục đỉnh cao', 'p': 'Hoàn thành 6 môn học trọng yếu để nhận văn bản Advanced Diploma in Accounting and Business và tạo nền tảng vững chắc bước vào cấp độ Strategic Professional.'}]},
            {'type': 'points', 'eyebrow': 'Đối tượng phù hợp', 'lead': 'Chương trình dành cho bất kỳ ai đã hoàn thành cấp độ Applied Knowledge hoặc nhân sự Kế toán - Tài chính muốn nâng cấp kiến thức chuyên sâu', 'cols': 2, 'cards': True, 'items': ACCA_AUDIENCE},
         ]},
        {'slug': 'mon-hoc', 'label': 'Môn học', 'h2': '6 môn nền tảng của ACCA Applied Skills', 'comment': 'Source "6 MÔN NỀN TẢNG" (tabs on the source → cards). FR/F7 facts from the hero banner.',
         'blocks': [
            {'type': 'mods', 'cols': 3, 'items': [
                {'feat': True, 'open': True, 'code': 'FR/F7', 'tags': ['Đang tuyển sinh'], 'h': 'Financial Reporting',
                 'meta': [('Khai giảng', '02/12/2026'), ('Lịch học', 'Thứ 4 & Thứ 6 · 18h30 - 21h30'), ('Hình thức', 'Học live trên IQ+')],
                 'ps': ['Trình bày các kiến thức giúp bạn lập, trình bày, phân tích và đọc hiểu các báo cáo tài chính theo đúng các chuẩn mực kế toán.',
                        'Chương trình lớp ôn luyện tại Viện PSO được thiết kế bám sát 4 phần nội dung chính thức của ACCA, kết hợp lý thuyết IFRS với luyện đề theo đúng cấu trúc thi CBE:'],
                 'lt': '4 phần nội dung', 'list': ['Khung khái niệm và pháp lý cho báo cáo tài chính', 'Hạch toán các nghiệp vụ trong báo cáo tài chính', 'Phân tích và diễn giải báo cáo tài chính', 'Lập báo cáo tài chính'],
                 'acts': [('Đăng ký ngay', '#dang-ky', 'primary')]},
                {'code': 'LW/F4', 'h': 'Corporate and Business Law', 'ps': ['Phát triển kiến thức về khung pháp lý chung trong kinh doanh, tập trung vào các lĩnh vực liên quan trực tiếp đến kế toán doanh nghiệp.']},
                {'code': 'PM/F5', 'h': 'Performance Management', 'ps': ['Nghiên cứu cách áp dụng các kỹ thuật kế toán quản trị vào thông tin định lượng và định tính. Củng cố lại kiến thức đã học với trọng tâm mới vào các chủ đề như phương pháp tính giá thành toàn bộ và giá thành biến đổi.']},
                {'code': 'TX/F6', 'h': 'Taxation', 'ps': ['Nâng cao kiến thức và kỹ năng quan trọng liên quan đến hệ thống thuế áp dụng cho cả cá nhân và các tổ chức kinh doanh.']},
                {'code': 'AA/F8', 'h': 'Audit and Assurance', 'ps': ['Trang bị các kỹ năng chuyên biệt phục vụ cho quy trình và việc thực thi một hợp đồng dịch vụ kiểm toán và đảm bảo.']},
                {'code': 'FM/F9', 'h': 'Financial Management', 'ps': ['Cung cấp góc nhìn toàn diện về vai trò của một quản lý tài chính, bao gồm các vấn đề ảnh hưởng trực tiếp đến quyết định đầu tư và huy động vốn.']},
                {'tone': 'blue', 'h': 'Đánh giá miễn môn ACCA', 'ps': ['Kiểm tra khả năng được miễn giảm môn học dựa trên bằng cấp hiện có'],   # from "NHẬN TƯ VẤN"; fills the grid's last cell
                 'acts': [('Đăng ký tư vấn', '#dang-ky', 'secondary')]}]},
         ]},
        {'slug': 'giang-vien', 'label': 'Giảng viên', 'h2': 'Chương trình được dẫn dắt bởi chuyên gia', 'blocks': [ACCA_LECTURER]},
        {'slug': 'hoc-tai-pso', 'label': 'Học tại PSO', 'h2': 'Tại sao học ACCA tại Viện PSO?', 'blocks': [ACCA_WHY_PSO, ACCA_RES]},
        {'slug': 'lo-trinh', 'label': 'Lộ trình', 'h2': 'Lộ trình chinh phục ACCA Applied Skills cùng Viện PSO',
         'sub': 'Hành trình chinh phục ACCA được thiết kế rõ ràng, từng bước — từ tư vấn cá nhân hóa đến khi bạn hoàn thành văn bằng quốc tế.',
         'blocks': [
            {'type': 'hsteps', 'items': [('Tư vấn', 'Tư vấn cá nhân hóa và lên lộ trình'), ('Đăng ký', 'Ôn tập môn FR/ F7 và xét duyệt điều kiện miễn giảm môn (nếu có)'),
                                         ('Hoàn thành', 'Vượt qua kỳ thi FR/ F7'), ('Phát triển', 'Tiếp tục ACCA và xây dựng sự nghiệp quốc tế')]},
            acca_ladder('as', eyebrow='Lộ trình chinh phục các cấp độ văn bằng ACCA', comment='Source chart Lo-trinh-hoc-ACCA under this section, rebuilt as the ladder; this level highlighted.'),
         ]},
        {'slug': 'uu-dai', 'label': 'Học bổng & ưu đãi', 'h2': 'Ưu đãi đặc biệt',
         'sub': 'Viện PSO mang đến nhiều chương trình ưu đãi đặc biệt, giúp học viên tiếp cận chứng chỉ ACCA dễ dàng hơn và tiết kiệm chi phí tối đa. Đừng bỏ lỡ cơ hội này để khởi đầu hành trình sự nghiệp tài chính của bạn!',
         'blocks': [
            {'type': 'figs', 'eyebrow': 'Điều kiện học bổng', 'cards': True, 'cols': 2, 'comment': 'Source bullet list → figure cards. Card labels: Claude.',
             'items': [{'tone': 'wash', 'l': 'UEH, Viện ISB và WSU', 'v': '15%', 's': 'Học bổng 15% lớp FR/ F7 cho sinh viên và cựu sinh viên UEH, Viện ISB và WSU'},
                       {'tone': 'blue', 'l': 'Đã học FA/F3 tại PSO', 'v': '+5%', 's': 'Giảm thêm 5% cho học viên đã hoàn thành lớp FA/ F3 tại Viện PSO (được cộng dồn với học bổng cho cộng đồng Viện ISB, WSU và UEH)'},
                       {'tone': 'pink', 'l': 'Early bird', 'v': '10%', 's': 'Học bổng 10% early bird dành cho học viên đăng ký sớm (số lượng có hạn)'},
                       {'l': 'Đăng ký nhóm', 'v': '5%', 's': 'Học bổng 5% cho học viên đăng ký nhóm từ 2 người trở lên (không cộng gộp với học bổng cho cộng đồng Viện ISB, WSU và UEH)'}]},
            ACCA_FEES,
         ]},
        {'slug': 'tu-van', 'label': 'Nhận tư vấn', 'h2': 'Nhận tư vấn lộ trình ACCA',
         'sub': 'Chinh phục ACCA là hành trình xây dựng nền tảng năng lực để phát triển trong môi trường nghề nghiệp toàn cầu. Đăng ký ngay hôm nay!',
         'blocks': [
            ACCA_CONSULT,
            {'type': 'band', 'variant': 'advisor', 'eyebrow': 'Khai giảng 02/12/2026', 'title': 'Lớp ACCA Financial Reporting (FR/F7)', 'who': ADVISOR_WHO,
             'acts': [('Đăng ký tư vấn', '#dang-ky', 'deep')], 'comment': 'From the hero banner "Khai giảng lớp ACCA Financial Reporting (FR/ F7) 02/12/2026".'},
            {'type': 'linkrows', 'eyebrow': 'Khám phá thêm',
             'items': [{'wm': 'Cấp độ trước', 'h': 'ACCA Applied Knowledge', 'href': AK, 'p': 'Chương trình nền tảng 3 môn: FA/F3, BT/F1, MA/F2.'},
                       {'wm': 'Văn bằng ACCA', 'h': 'Lộ trình nhận văn bằng ACCA', 'href': ACCA, 'p': 'Hoàn thành Văn bằng ACCA với 3 cấp độ.'}]},
         ]},
    ],
}

CIM_L4 = {
    'slug': 'cim-level-4', 'out': 'Chung-chi/CIM-Level-4', 'gen': 'certs.py', 'name': 'CIM Level 4', 'title': 'Chứng chỉ CIM Level 4',
    'brief_tab': 'pso.edu.vn/cim/cim-level-4', 'logo': 'assets/Logo/CIM.svg', 'logo_alt': 'CIM - The Chartered Institute of Marketing',   # awarding body's logo in the sidebar (user, 2026-11-27)
    'desc': 'Khóa học CIM Level 4 giúp học viên nâng cao năng lực hoạch định và triển khai chiến lược Marketing chuyên nghiệp.',
    'cta2': ('Về chứng chỉ CIM', CIM),
    'side_facts': [('Cấp độ', 'CIM Level 4 · 4 module'), ('Chứng chỉ', 'Certificate in Professional & Digital Marketing'), ('Khai giảng', '01/11/2026 (dự kiến)')],
    'hero': {
        'comment': 'Source hero photo (5b069a1e4f.jpg) + h1. Eyebrow: Claude, like the ACCA pages ("Ôn thi chứng chỉ CIM"). Fact tiles from the page (structure, certificate, 50% scholarship).',
        'img': A + 'cim-level-4.webp', 'pos': '50% 50%', 'eyebrow': 'Ôn thi chứng chỉ CIM', 'h1': 'Chứng chỉ CIM Level 4', 'h1_sm': True, 'half': True,
        'sub': 'Khóa học CIM Level 4 giúp học viên nâng cao năng lực hoạch định và triển khai chiến lược Marketing chuyên nghiệp.',
        'facts': [('Cấu trúc', '1 module bắt buộc + 3 module tự chọn'), ('Chứng chỉ', 'Certificate in Professional & Digital Marketing'), ('Học bổng lớp ôn luyện', 'Ưu đãi đến 50%')]},
    'form': {'h2': 'Kể mục tiêu của bạn, PSO liên hệ trong 24h.', 'note': FORM_NOTE, 'img': FORM_IMG,
             'step2': [{'id': 'exp', 'label': 'Kinh nghiệm làm việc', 'options': ['Dưới 5 năm', 'Từ 5 năm đến 10 năm', 'Trên 10 năm']},   # source form
                       {'id': 'who', 'label': 'Bạn là?', 'options': ['Sinh viên năm 3-4 UEH.ISB / WSU', 'Sinh viên trường khác', 'Người đi làm']},   # Claude
                       STEP2_GOAL]},
    'tabs': [
        {'slug': 'tong-quan', 'label': 'Tổng quan', 'comment': 'Source "VÌ SAO CHỌN CIM LEVEL 4".',
         'blocks': [
            {'type': 'text', 'eyebrow': 'Vì sao chọn CIM Level 4',
             'ps': ['Khóa học CIM Level 4 giúp học viên nâng cao năng lực hoạch định và triển khai chiến lược Marketing chuyên nghiệp. Chương trình tập trung vào ứng dụng thực tiễn, giúp học viên hiểu sâu hơn về quy trình lập kế hoạch, quản lý chiến dịch và đo lường hiệu quả Marketing.',
                    'Sau khi hoàn thành, học viên có thể xây dựng và thực thi các chiến lược Marketing tích hợp, góp phần tối ưu hiệu quả kinh doanh và phát triển thương hiệu bền vững.']},
            {'type': 'points', 'eyebrow': 'Miễn giảm môn thi', 'cols': 3, 'cards': True,
             'lead': 'Ngoài ra, sinh viên thuộc các chương trình sau sẽ được miễn giảm môn thi Marketing Impact & Planning Integrated Campaigns:',
             'items': [{'ic': 'cap', 'h': 'Cử nhân Tài năng ISB BBus, ngành Marketing'}, {'ic': 'cap', 'h': 'Cử nhân Kinh doanh – Đại học Western Sydney, Cơ sở Việt Nam'},
                       {'ic': 'cap', 'h': 'Cử nhân Marketing, UEH'}]},
         ]},
        {'slug': 'cau-truc', 'label': 'Cấu trúc', 'h2': 'Cấu trúc CIM Level 4',
         'sub': 'Chương trình đào tạo của CIM có cấu trúc linh hoạt và được thiết kế để đáp ứng nhu cầu của Marketers hiện nay.',
         'comment': 'Source structure chart CIM-Level-4.svg rebuilt as the module map (the older pso__cim-level-4.png shows a previous syllabus - not used).',
         'blocks': [
            {'type': 'modmap', 'eyebrow': 'Certificate in Professional & Digital Marketing', 'lead': 'Để hoàn thành chứng chỉ CIM Level 4, học viên phải hoàn thành một module bắt buộc và ba module tự chọn.',
             'steps': [{'k': 'Step 1', 't': 'Mandatory module', 'mods': [('Marketing Impact', '20 credits')]},
                       {'k': 'Step 2', 't': 'Elective module', 'elective': True, 'mods': [('Planning Integrated Campaigns', '10 credits')]},
                       {'k': 'Step 3', 't': 'Elective module', 'elective': True, 'mods': [('Content Marketing', '10 credits'), ('Social Media Marketing', '10 credits')]}],
             'res_k': 'Chứng chỉ', 'result': 'Certificate in Professional & Digital Marketing'},
         ]},
        {'slug': 'mon-hoc', 'label': 'Môn học', 'h2': 'Chi tiết các môn học', 'comment': 'Source "CHI TIẾT CÁC MÔN HỌC" (4 sections). Tags (bắt buộc/tự chọn, credits) from the structure chart.',
         'blocks': [
            {'type': 'mods', 'cols': 2, 'items': [
                {'code': 'Section 1', 'tags': ['Bắt buộc', '20 credits'], 'h': 'Marketing Impact', 'list': ['Marketing’s Purpose and Contribution to Organizations', 'Marketing Environment: Factors and Emerging Trends', 'Buyer Behaviour and Influencing Factors', 'Developing an Effective Marketing Plan', 'Managing and Controlling Marketing Implementation']},
                {'code': 'Section 2', 'tags': ['Tự chọn', '10 credits'], 'h': 'Planning Integrated Campaigns', 'list': ['Organizational Interaction with Customers', 'Customer Engagement with Media and Content', 'Developing a Customer-Centric Integrated Campaign Plan']},
                {'code': 'Section 3', 'tags': ['Tự chọn', '10 credits'], 'h': 'Content Marketing', 'list': ['The Importance of Content Marketing to Organizations', 'Content Formats and Contextual Applications', 'Creating an Effective Content Marketing Plan']},
                {'code': 'Section 4', 'tags': ['Tự chọn', '10 credits'], 'h': 'Social Media Marketing', 'list': ['The Importance of Social Media for Organizations', 'Applications and Platforms of Social Media', 'Developing a Social Media Marketing Plan']}]},
         ]},
        {'slug': 'giang-vien', 'label': 'Giảng viên', 'h2': 'Giảng viên', 'comment': 'Source "GIẢNG VIÊN" - not in the Giảng viên directory yet, so the cards do not link. DS Lecture Card (user, 2026-11-27): role = position + degree, certificate held as a tag.',
         'blocks': [
            {'type': 'lects', 'cols': 3, 'link': False, 'items': [
                {'n': 'TS. Phạm Thị Hoa', 'img': A + 'people/pham-thi-hoa.webp', 'role': 'Giám đốc Chương trình Tiến sĩ, Trường Tài năng UEH.ISB. Tiến sĩ Marketing, Đại học Quốc gia Thanh Hoa', 'tags': ['CIM Level 6']},
                {'n': 'TS. Hoàng Thị Bùi Minh', 'img': A + 'people/hoang-thi-bui-minh.webp', 'role': 'Trưởng Khoa Marketing, Đại học Western Sydney cơ sở Việt Nam. Tiến sĩ, Đại học RMIT Việt Nam', 'tags': ['CIM Level 6']},
                {'n': 'ThS. Trần Bảo Thân Thiên', 'img': A + 'people/tran-bao-than-thien.webp', 'role': 'Academic Tutor ngành Marketing, Trường Tài năng UEH.ISB. Thạc sĩ MBA, Western Sydney University', 'tags': ['CIM Level 4']}]},
         ]},
        {'slug': 'tuyen-sinh', 'label': 'Tuyển sinh', 'h2': 'Tuyển sinh', 'comment': 'Source "TUYỂN SINH".',
         'blocks': [
            {'type': 'rows', 'items': [
                {'k': 'Chứng chỉ phù hợp với', 'ps': ['Học viên đã có kiến thức hoặc kinh nghiệm cơ bản trong lĩnh vực Marketing, muốn nâng cao năng lực hoạch định và quản lý chiến lược Marketing chuyên nghiệp, hoặc phát triển sự nghiệp lên vị trí quản lý, chuyên viên Marketing cấp cao.']},
                {'k': 'Điều kiện cần để nhận chứng chỉ CIM Level 4', 'list': ['IELTS 6.5 (không có kỹ năng nào dưới 6.0) hoặc các lựa chọn thay thế tương đương khác. Lưu ý: Học viên có thể nộp chứng chỉ IELTS sau khi hoàn thành kỳ thi CIM',
                                                                             'Hoàn thành các bài thi mà CIM yêu cầu tương ứng với chứng chỉ mà sinh viên lựa chọn', 'Sinh viên được xét miễn môn của CIM Level 4 cần phải tốt nghiệp đúng theo chuyên ngành được xét miễn']}]},
         ]},
        {'slug': 'chi-phi', 'label': 'Chi phí & học bổng', 'h2': 'Chi phí & học bổng lớp ôn luyện', 'comment': 'Source "Chi phí" + "Học bổng lớp ôn luyện". Headline: Claude. Source typo "Early Birld" → "Early Bird".',
         'blocks': [
            {'type': 'figs', 'eyebrow': 'Chi phí', 'cards': True, 'note': 'Chi phí thực tế sẽ dựa trên chi phí niêm yết của CIM tại thời điểm thanh toán',
             'items': [{'l': 'Phí thành viên', 'v': '65', 'unit': ' pound/năm'}, {'l': 'Chi phí thi chứng chỉ CIM Level 4', 'v': '115', 'unit': ' pound/module'},
                       {'l': 'Chi phí lớp ôn luyện', 'v': 'Liên hệ', 's': 'để biết thông tin chi tiết'}]},
            {'type': 'figs', 'eyebrow': 'Học bổng lớp ôn luyện', 'cards': True, 'cols': 2,
             'note': '*Lưu ý: Học viên vui lòng liên hệ bộ phận tuyển sinh để được tư vấn về học phí lớp ôn luyện chứng chỉ CIM Level 4',
             'items': [{'tone': 'wash', 'l': 'Early Bird', 'v': '20%', 's': 'Ưu đãi 20% dành cho Early Bird (Số lượng có hạn)'},
                       {'tone': 'blue', 'l': 'Sinh viên UEH.ISB, WSU', 'v': '50%', 's': 'Ưu đãi 50% dành cho sinh viên năm 3-4 thuộc chương trình UEH.ISB, WSU'}]},
         ]},
        {'slug': 'dang-ky-l4', 'label': 'Đăng ký', 'h2': 'Đăng ký CIM Level 4', 'comment': '⚠ Source "Khai giảng (dự kiến): 01/11/2026" is in the past (today 2026-11-27) - kept, to update.',
         'blocks': [
            {'type': 'band', 'variant': 'advisor', 'eyebrow': 'Khai giảng (dự kiến)', 'title': '01/11/2026', 'who': ADVISOR_WHO, 'acts': [('Đăng ký tư vấn', '#dang-ky', 'deep')]},
            {'type': 'linkrows', 'eyebrow': 'Khám phá thêm',
             'items': [{'wm': 'Chứng chỉ CIM', 'h': 'The Chartered Institute of Marketing', 'href': CIM, 'p': 'Chứng chỉ Marketing quốc tế được công nhận tại hơn 135 quốc gia.'},
                       {'wm': 'Cấp độ tiếp theo', 'h': 'Diploma Level 6', 'href': CIM + L6_EXT, 'p': 'Dành cho sinh viên sau đại học và người đã có kinh nghiệm làm việc trong lĩnh vực Marketing.'}]},
         ]},
    ],
}

# CGMA pillar chart (lo-trinh-hoc-cgma.png) rebuilt; award lines = the /cima/cgma/ "LỘ TRÌNH HỌC" bullets
CGMA_PILLARS = {'type': 'pillars', 'rail': 'Practical experience / lifelong learning',
    'note': 'Lưu ý: Bạn cần hoàn thành các cấp độ theo thứ tự từ thấp đến cao. Tuy nhiên, bạn có thể dừng lại ở bất kỳ cấp độ nào phù hợp với mục tiêu của mình và nhận chứng chỉ tương ứng, mà không nhất thiết phải hoàn thành toàn bộ chương trình.',
    'levels': [
        {'eb': 'Cấp độ 4', 'name': 'Strategic Level', 'rows': [
            ('award', 'Membership of the Chartered Institute of Management Accountants (ACMA/FCMA) and the CGMA® designation', 'Sau khi hoàn thành các môn học bắt buộc và vượt qua kỳ thi Strategic Case Study Exam, bạn sẽ đạt được chứng chỉ cao nhất Membership of the Chartered institute of Management Accountants (ACMA/FCMA) and the CGMA designation.'),
            ('per', 'Assessment of practical experience requirements (PER)'), ('case', 'Strategic Case Study Exam'),
            ('subj', [('E3', 'Strategic Management'), ('P3', 'Risk Management'), ('F3', 'Financial Strategy')])]},
        {'eb': 'Cấp độ 3', 'name': 'Management Level', 'rows': [
            ('award', 'CIMA Advanced Diploma in Management Accounting (CIMA Adv Dip MA)', 'Sau khi hoàn thành các môn học bắt buộc và vượt qua kỳ thi Management Case Study Exam, bạn sẽ được nhận chứng chỉ CIMA Advanced Diploma in Management Accounting.'),
            ('case', 'Management Case Study Exam'), ('subj', [('E2', 'Managing Performance'), ('P2', 'Advanced Management Accounting'), ('F2', 'Advanced Financial Reporting')])]},
        {'eb': 'Cấp độ 2', 'name': 'Operational Level', 'rows': [
            ('award', 'CIMA Diploma in Management Accounting (CIMA Dip MA)', 'Sau khi hoàn thành các môn học bắt buộc và vượt qua kỳ thi Operational Case Study Exam, bạn sẽ được cấp chứng chỉ CIMA Diploma in Management Accounting.'),
            ('case', 'Operational Case Study Exam'), ('subj', [('E1', 'Managing Finance in a Digital World'), ('P1', 'Management Accounting'), ('F1', 'Financial Reporting')]),
            ('labels', ['Enterprise pillar', 'Performance pillar', 'Financial pillar'])]},
        {'eb': 'Cấp độ 1', 'name': 'Certificate Level', 'rows': [
            ('award', 'CIMA Certificate in Business Accounting (CIMA Cert BA)', 'Sau khi hoàn thành các môn học bắt buộc (Objective Subjects) ở cấp độ này, bạn sẽ nhận được chứng chỉ CIMA Certificate in Business Accounting.'),
            ('subj', [('BA1', 'Fundamentals of Business Economics'), ('BA2', 'Fundamentals of Management Accounting'), ('BA3', 'Fundamentals of Financial Accounting')]),
            ('full', ('BA4', 'Fundamentals of Ethics, Corporate Governance and Business Law'))]},
    ]}

ok = '<span class="tick" aria-label="Có">✓</span>'
CIMA_CGMA = {
    'slug': 'cima-cgma', 'out': 'Chung-chi/CIMA-CGMA', 'gen': 'certs.py', 'name': 'CGMA Finance Leadership Programme', 'title': 'CGMA Finance Leadership Programme (University)',
    'brief_tab': 'pso.edu.vn/cima/cgma', 'logo': 'Chung-chi/assets/aicpa-cima.png', 'logo_h': 40, 'logo_alt': 'AICPA & CIMA',   # awarding body's logo in the sidebar (user, 2026-11-27)
    'desc': 'CGMA Finance Leadership Programme (University) được thiết kế để cung cấp cho bạn những kỹ năng và kiến thức cần để thành công và thăng tiến ở các cấp độ khác nhau trong sự nghiệp của mình.',
    'cta2': ('Về chứng chỉ CIMA', CIMA),
    'side_facts': [('Cấp độ', '4 cấp độ, Certificate → Strategic'), ('Chứng chỉ', 'CIMA Diplomas · ACMA/FCMA · CGMA'), ('Đối tượng', 'Sinh viên năm 3-4 UEH-ISB/WSU')],
    'hero': {
        'comment': 'Source h1 + intro. Eyebrow: Claude ("Chứng chỉ CIMA", the parent). Photo: project stock (expertise-2.avif); the source cover is a stock composite with an AI look.',
        'img': R + 'Trang-chu/assets/programs/expertise-2.avif', 'pos': '60% 30%', 'eyebrow': 'Chứng chỉ CIMA', 'h1': 'CGMA Finance Leadership Programme (University)', 'h1_sm': True, 'half': True,
        'sub': 'CGMA Finance Leadership Programme (University) được thiết kế để cung cấp cho bạn những kỹ năng và kiến thức cần để thành công và thăng tiến ở các cấp độ khác nhau trong sự nghiệp của mình.',
        'facts': [('Lộ trình', '4 cấp độ, từ cơ bản đến nâng cao'), ('Chứng chỉ cao nhất', 'ACMA/FCMA và CGMA designation'), ('Chi phí', '02 gói Skills Core và Skills Plus')]},
    'form': {'h2': 'Kể mục tiêu của bạn, PSO liên hệ trong 24h.', 'note': FORM_NOTE, 'img': FORM_IMG,
             'step2': [{'id': 'who', 'label': 'Bạn là?', 'options': ['Sinh viên UEH-ISB', 'Sinh viên Western Sydney University', 'Sinh viên trường khác', 'Đã tốt nghiệp']},   # Claude - the source form has no step 2
                       {'id': 'pack', 'label': 'Gói chi phí quan tâm', 'options': ['Skills Core', 'Skills Plus', 'Cần tư vấn thêm']},
                       STEP2_GOAL]},
    'tabs': [
        {'slug': 'lo-trinh', 'label': 'Lộ trình học', 'h2': '4 cấp độ, từ cơ bản đến nâng cao',   # headline: Claude
         'sub': 'CGMA Finance Leadership Programme (University) gồm 4 cấp độ, được xây dựng theo lộ trình từ cơ bản đến nâng cao, phù hợp với từng giai đoạn phát triển trong sự nghiệp:',
         'comment': 'Source "LỘ TRÌNH HỌC" (4 bullets + chart lo-trinh-hoc-cgma.png) - the bullets became the award lines of the rebuilt chart.',
         'blocks': [CGMA_PILLARS]},
        {'slug': 'mon-hoc', 'label': 'Môn học', 'h2': 'Chi tiết các môn học',
         'comment': 'Source "CHI TIẾT CÁC MÔN HỌC". Codes (BA1…F3) from the chart. ⚠ The source repeats the Business Economics topics under "Fundamentals of Ethics, Corporate Governance and Business Law" - kept as on the source, to correct.',
         'blocks': [
            {'type': 'mods', 'cols': 2, 'groups': [
                {'eb': 'Cấp độ 1', 'h': 'Certificate Level', 'p': 'Chứng chỉ: CIMA Certificate in Business Accounting', 'items': [
                    {'code': 'BA4', 'h': 'Fundamentals of Ethics, Corporate Governance and Business Law', 'list': ['Bối cảnh kinh tế vĩ mô và thể chế của doanh nghiệp', 'Bối cảnh kinh tế vi mô và tổ chức của doanh nghiệp', 'Bối cảnh thông tin của doanh nghiệp', 'Bối cảnh tài chính của doanh nghiệp']},
                    {'code': 'BA1', 'h': 'Fundamentals of Business Economics', 'list': ['Bối cảnh kinh tế vĩ mô và thể chế của doanh nghiệp', 'Bối cảnh kinh tế vi mô và tổ chức của doanh nghiệp', 'Bối cảnh thông tin của doanh nghiệp', 'Bối cảnh tài chính của doanh nghiệp']},
                    {'code': 'BA2', 'h': 'Fundamentals of Management Accounting', 'list': ['Bối cảnh của kế toán quản trị', 'Chi phí', 'Lập kế hoạch và kiểm soát', 'Ra quyết định']},
                    {'code': 'BA3', 'h': 'Fundamentals of Financial Accounting', 'list': ['Nguyên tắc, khái niệm và quy định kế toán', 'Ghi chép các giao dịch kế toán', 'Chuẩn bị tài khoản cho các đơn vị riêng lẻ', 'Phân tích báo cáo tài chính']}]},
                {'eb': 'Cấp độ 2', 'h': 'Operational Level', 'p': 'Chứng chỉ: CIMA Diploma in Management Accounting', 'items': [
                    {'code': 'E1', 'h': 'Managing Finance in a Digital World', 'list': ['Vai trò của chức năng tài chính', 'Công nghệ trong thế giới số', 'Dữ liệu và thông tin trong thế giới số', 'Hình dạng và cấu trúc của chức năng tài chính', 'Tài chính tương tác với tổ chức']},
                    {'code': 'P1', 'h': 'Management Accounting', 'list': ['Kế toán chi phí cho việc ra quyết định và kiểm soát', 'Lập ngân sách và kiểm soát ngân sách', 'Ra quyết định thương mại ngắn hạn', 'Rủi ro và sự không chắc chắn trong ngắn hạn']},
                    {'code': 'F1', 'h': 'Financial Reporting', 'list': ['Môi trường pháp lý về báo cáo tài chính', 'Báo cáo tài chính', 'Nguyên tắc đánh thuế', 'Quản lý tiền mặt và vốn lưu động']},
                    {'tone': 'blue', 'code': 'Case Study', 'h': 'Operational Case Study Exam', 'ps': ['Trọng tâm của Operational Level là về ngắn hạn và việc thực hiện các quyết định. Trong Operational Case Study Exam, vai trò của bạn sẽ là chuyên gia tài chính cấp độ đầu vào.']}]},
                {'eb': 'Cấp độ 3', 'h': 'Management Level', 'p': 'Chứng chỉ: CIMA Advanced Diploma in Management Accounting', 'items': [
                    {'code': 'E2', 'h': 'Managing Performance', 'list': ['Mô hình kinh doanh và tạo ra giá trị', 'Quản lý hiệu suất của con người', 'Quản lý dự án']},
                    {'code': 'P2', 'h': 'Advanced Management Accounting', 'list': ['Quản lý chi phí tạo ra giá trị', 'Ra quyết định đầu tư vốn', 'Quản lý, kiểm soát hoạt động của các đơn vị tổ chức', 'Rủi ro và kiểm soát']},
                    {'code': 'F2', 'h': 'Advanced Financial Reporting', 'list': ['Tài trợ vốn cho các dự án', 'Chuẩn mực báo cáo tài chính', 'Tài khoản nhóm', 'Báo cáo tích hợp', 'Phân tích báo cáo tài chính']},
                    {'tone': 'blue', 'code': 'Case Study', 'h': 'Management Case Study Exam', 'ps': ['Trọng tâm của Management Level là trung hạn, giám sát và thực hiện chiến lược. Trong Management Case Study Exam, vai trò của bạn sẽ là Giám đốc Tài chính.']}]},
                {'eb': 'Cấp độ 4', 'h': 'Strategic Level', 'p': 'Chứng chỉ: ACMA/FCMA và CGMA designation', 'items': [
                    {'code': 'E3', 'h': 'Strategic Management', 'list': ['Quá trình chiến lược', 'Phân tích hệ sinh thái tổ chức', 'Tạo ra các lựa chọn chiến lược', 'Đưa ra những lựa chọn chiến lược', 'Kiểm soát chiến lược', 'Chiến lược kỹ thuật số']},
                    {'code': 'P3', 'h': 'Risk Management', 'list': ['Rủi ro doanh nghiệp', 'Rủi ro chiến lược', 'Kiểm soát nội bộ', 'Rủi ro mạng']},
                    {'code': 'F3', 'h': 'Financial Strategy', 'list': ['Quyết định chính sách tài chính', 'Nguồn vốn dài hạn', 'Rủi ro tài chính', 'Định giá doanh nghiệp']},
                    {'tone': 'blue', 'code': 'Case Study', 'h': 'Strategic Case Study Exam', 'ps': ['Trọng tâm của Strategic level là dài hạn và thiết lập chiến lược cho doanh nghiệp. Trong Strategic Case Study Exam, vai trò của bạn sẽ là Giám đốc tài chính cấp cao.']}]}]},
         ]},
        {'slug': 'doi-tuong', 'label': 'Đối tượng', 'h2': 'Đối tượng học viên', 'comment': 'Source "ĐỐI TƯỢNG HỌC VIÊN".',
         'blocks': [
            {'type': 'rows', 'items': [
                {'k': 'Đối tượng tuyển sinh', 'ps': ['Dành cho những bạn sinh viên năm 3-4 có nhu cầu chinh phục chứng chỉ về tài chính kế toán.']},
                {'k': 'Miễn giảm môn học', 'ps': ['Chương trình miễn giảm dành cho sinh viên các chuyên ngành:'],
                 'list': ['Bachelor of Accounting, ISB (Miễn giảm Certificate Level + Operation Level)', 'Bachelor of Finance and Banking, ISB (Miễn giảm Certificate Level)',
                          'Bachelor of Business (Applied Finance, Marketing, International Business), Western Sydney University (Miễn giảm Certificate Level)']},
                {'k': 'Yêu cầu đầu ra', 'list': ['Hoàn thiện tất cả các Objective Subject của từng Level', 'Vượt qua các bài Case Study Exam của CIMA', 'Sinh viên được xét miễn giảm từ CIMA cần phải tốt nghiệp đúng theo chuyên ngành được xét miễn']}]},
         ]},
        {'slug': 'chi-phi', 'label': 'Chi phí', 'h2': 'Các gói chi phí',
         'sub': 'CGMA Finance Leadership Programme (University) bao gồm 02 gói chi phí Skills Core và Skills Plus.',
         'comment': 'Source "CÁC GÓI CHI PHÍ" + comparison table (✓ per column as on the source).',
         'blocks': [
            {'type': 'cards', 'cols': 2, 'items': [
                {'eb': 'Gói', 'h': 'Skills Core', 'list': ['Đã bao gồm phí đăng ký thành viên CIMA (01 năm).', 'Đã bao gồm chi phí đăng ký thi.', 'Phí thi Case Study cho các cấp độ Operational, Management, và Strategic do học viên tự chi trả.',
                                                       'Chứng nhận được cấp khi hoàn tất các cấp độ Certificate và Operational. Chứng chỉ sẽ được cấp khi bạn hoàn tất cấp độ Management.', 'Sinh viên chỉ cần hoàn thành các Objective Subjects mà không phải thi các bài Objective Tests.']},
                {'style': 'royal', 'eb': 'Gói', 'h': 'Skills Plus', 'list': ['Đã bao gồm phí đăng ký thành viên CIMA (01 năm).', 'Đã bao gồm phí đăng ký và thi.', 'Bao gồm phí thi Case Study các cấp độ Operational, Management, và Strategic, kèm một lần thi lại miễn phí nếu không đạt. Từ lần thi lại thứ ba, phí sẽ tính theo quy định của CIMA.',
                                                                         'Chứng chỉ được cấp sau khi hoàn thành các cấp độ Certificate, Operational, và Management.', 'Sinh viên chỉ cần hoàn thành các Objective Subjects mà không phải thi các bài Objective Tests.']}]},
            {'type': 'table', 'eyebrow': 'So sánh Skills Core và Skills Plus', 'cols': ['Quyền lợi chính', 'Skills Core', 'Skills Plus'], 'widths': ['', '16%', '16%'], 'cls': 'tbl--check',
             'rows': [['<b class="tq">Năng lực:</b> Tiếp cận tất cả kiến thức liên quan để hoàn thiện chương trình học', ok, ok],
                      ['<b class="tq">Mô phỏng kinh doanh:</b> Ứng dụng kiến thức thông qua giải quyết tình huống kinh doanh thực tế', ok, ok],
                      ['<b class="tq">Chứng chỉ kỹ năng:</b> Nhận chứng nhận số khi hoàn thành mỗi cấp độ', ok, ok],
                      ['<b class="tq">Lệ phí:</b> Bao gồm phí đăng ký thi và phí thành viên hằng năm', ok, ok],
                      ['<b class="tq">Khóa ôn thi Case Study:</b> Chuẩn bị cho kỳ thi với khóa học tập trung vào phân tích tình huống, kỹ năng thi, và các bài thi thử có chấm điểm', '<span class="tick tick--no" aria-label="Không">–</span>', ok],
                      ['<b class="tq">Lệ phí thi Case Study:</b> Phí thi Case Study của sinh viên đã bao gồm trong giá', '<span class="tick tick--no" aria-label="Không">–</span>', ok],
                      ['<b class="tq">Bằng cấp:</b> Nhận Diplomas hoặc CGMA Designation khi hoàn thành mỗi cấp độ', '<span class="tick tick--no" aria-label="Không">–</span>', ok]]},
            {'type': 'band', 'variant': 'advisor', 'eyebrow': 'Ưu đãi sinh viên UEH-ISB/WSU', 'title': 'Đăng ký CGMA Finance Leadership Programme (University)',
             'ps': ['Sinh viên UEH-ISB/WSU sẽ nhận được mức ưu đãi đặc biệt, với chi phí học tập cạnh tranh so với học viên bên ngoài. Vui lòng liên hệ để biết thêm chi tiết.'],
             'acts': [('Đăng ký tư vấn', '#dang-ky', 'deep')]},
            {'type': 'linkrows', 'eyebrow': 'Khám phá thêm',
             'items': [{'wm': 'Chứng chỉ CIMA', 'h': 'AICPA & CIMA', 'href': CIMA, 'p': 'Hiệp hội Kế toán quản trị hàng đầu thế giới, hơn 696.000 thành viên và ứng viên tại hơn 196 quốc gia và vùng lãnh thổ.'}]},
         ]},
    ],
}

COURSES = [ACCA_AK, ACCA_AS, CIM_L4, CIMA_CGMA]

# =====================================================================
# ACEEP 2026 - one course page, not split into Foundation / Advance (user, 2026-11-27). Source pso.edu.vn/aceep-2026/
# (the page now lists only ACEEP Foundation: 12 modules, ~20 giờ, 2.900.000 VND). The source key visual and the
# warehouse photo are composites with text / cut-out frames, so project stock photos are used; the certificate is the
# source's SAMPLE (placeholder name "Nguyễn Văn A").
# =====================================================================
ACEEP_MODULES = [   # source "CẤU TRÚC KHÓA HỌC" - 12 modules (titles: source caps → title case)
    {'eb': 'Module 1', 'h': 'Introduction to CBEC & Amazon Ecosystem', 'topics': [
                 ('Tổng quan về Thương mại điện tử xuyên biên giới (CBEC)', 'Khái niệm, quy mô thị trường và xu hướng giai đoạn 2024–2026'),
                 ('Hệ sinh thái Amazon Global Marketplace', 'Tổng quan 21 thị trường Amazon và chuyên sâu vào thị trường Hoa Kỳ'),
                 ('Các mô hình kinh doanh trên Amazon', 'Phân biệt 1P và 3P, FBA và FBM, Private Label, Wholesale và Arbitrage'),
                 ('Mô hình Amazon Flywheel', 'Cơ chế vận hành và tăng trưởng của hệ sinh thái Amazon'),
                 ('Bức tranh nhà bán hàng Việt Nam', 'Cơ hội và thách thức khi tham gia CBEC'),
                 ('Lộ trình học tập ACEEP', 'Chương trình đào tạo và chứng nhận chương trình')]},
    {'eb': 'Module 2', 'h': 'Product Research & Market Validation', 'topics': [
                 ('Product Opportunity Explorer (OX)', 'Hướng dẫn sử dụng công cụ và phân tích các chỉ số quan trọng'),
                 ('Market Product Guidance (MPG)', 'Xác định các sản phẩm có tiềm năng kinh doanh cao trên thị trường'),
                 ('Framework lựa chọn phân khúc thị trường', 'Tiêu chí lựa chọn phân khúc phù hợp cho nhà bán hàng tại Việt Nam'),
                 ('Thẩm định nhu cầu thị trường', 'Phân tích lưu lượng tìm kiếm, BSR và các yếu tố mùa vụ ảnh hưởng'),
                 ('Phân tích cạnh tranh', 'Đánh giá sản phẩm của đối thủ và chiến lược định giá hiệu quả.'),
                 ('Tìm nguồn hàng cho doanh nghiệp sản xuất Việt Nam', 'Tận dụng lợi thế sản xuất trong nước để mở rộng kinh doanh quốc tế')]},
    {'eb': 'Module 3', 'h': 'Traffic, Conversion & Amazon Flywheel', 'topics': [
                 ('Thuật toán Amazon A9/A10', 'Các yếu tố ảnh hưởng đến xếp hạng sản phẩm trên Amazon'),
                 ('Nguồn lưu lượng truy cập', 'Lưu lượng tự nhiên, quảng cáo, nguồn bên ngoài và giới thiệu'),
                 ('Tối ưu tỷ lệ chuyển đổi (CRO)', 'Các chỉ số cốt lõi và hệ tham chiếu thị trường'),
                 ('Hiệu ứng Amazon Flywheel', 'Mối quan hệ giữa giá bán, lựa chọn sản phẩm, trải nghiệm khách hàng và tăng trưởng lưu lượng'),
                 ('Phân tích Session và Page Views', 'Đọc hiểu và ứng dụng dữ liệu từ Business Reports'),
                 ('Cơ chế Buy Box', 'Điều kiện tham gia, nguyên tắc phân phối và chiến lược giành Buy Box')]},
    {'eb': 'Module 4', 'h': 'Seller Central Tour & Account Setup', 'topics': [
                 ('Đăng ký tài khoản Amazon Seller', 'Hồ sơ cần thiết, quy trình KYC và xác minh tài khoản'),
                 ('Khám phá Seller Central', 'Giao diện quản trị, hệ thống thông báo và các chỉ số vận hành'),
                 ('Thiết lập tài khoản', 'Cấu hình vận chuyển, thiết lập về hoàn trả hàng hóa và thông tin thuế'),
                 ('Phân quyền người dùng', 'Thiết lập truy cập nhiều người dùng và quản lý vai trò'),
                 ('Làm việc với Seller Support', 'Tạo yêu cầu hỗ trợ và quy trình xử lý nâng cao'),
                 ('Các lỗi thiết lập thường gặp', 'Những sai sót phổ biến của nhà bán hàng Việt Nam và giải pháp khắc phục')]},
    {'eb': 'Module 5', 'h': 'Listing Optimization & A+ Content', 'topics': [
                 ('Cấu trúc một trang sản phẩm Amazon', 'Tiêu đề, bullet points, mô tả và từ khóa ẩn'),
                 ('Nghiên cứu từ khóa', 'Công cụ hỗ trợ, xác định từ khóa và kiểm tra khả năng lập chỉ mục'),
                 ('Hình ảnh sản phẩm chuẩn Amazon', 'Yêu cầu kỹ thuật và thông lệ tối ưu'),
                 ('A+ Content (Enhanced Brand Content)', 'Các loại nội dung, mẫu thiết kế và thực tiễn hiệu quả'),
                 ('Chỉ số chất lượng Listing', 'Đánh giá mức độ hoàn thiện và chiến lược cải thiện'),
                 ('Variation Listings', 'Cấu trúc Parent–Child và các trường hợp áp dụng')]},
    {'eb': 'Module 6', 'h': 'FBA Operations & Inventory Management', 'topics': [
                 ('FBA vs FBM', 'So sánh mô hình, phân tích chi phí và bối cảnh áp dụng'),
                 ('Đăng ký và triển khai FBA', 'Quy trình thiết lập từng bước'),
                 ('Lập kế hoạch vận chuyển', 'Quy định về dán nhãn hàng hóa, đóng gói và chuẩn bị đơn hàng'),
                 ('Chỉ số IPI (Inventory Performance Index)', 'Ý nghĩa, ngưỡng đánh giá và chiến lược cải thiện'),
                 ('Kế hoạch tái bổ sung hàng tồn kho', 'Dự báo nhu cầu và lập kế hoạch cung ứng'),
                 ('Cấu trúc phí FBA', 'Phí lưu kho, xử lý đơn hàng, hoàn trả và lưu kho dài hạn')]},
    {'eb': 'Module 7', 'h': 'Amazon Advertising – PPC & Full Funnel', 'topics': [
                 ('Tổng quan Amazon Ads', 'Các hình thức quảng cáo và cơ chế đấu giá'),
                 ('Sponsored Products (SP)', 'Chiến dịch tự động, thủ công và chiến lược nhắm mục tiêu'),
                 ('Sponsored Brands (SB)', 'Quảng cáo thương hiệu, video và Store Spotlight'),
                 ('Sponsored Display (SD)', 'Nhắm mục tiêu đối tượng và tiếp thị lại'),
                 ('Cấu trúc chiến dịch và ngân sách', 'Portfolio, ngân sách ngày và chiến lược đấu thầu'),
                 ('Tối ưu quảng cáo PPC', 'ACoS, TACoS, ROAS, từ khóa phủ định và điều chỉnh giá thầu')]},
    {'eb': 'Module 8', 'h': 'Account Health, Compliance & IP', 'topics': [
                 ('Đánh giá sức khỏe tài khoản (AHR)', 'Theo dõi tình trạng tài khoản và các chỉ số quan trọng'),
                 ('Chính sách và quy định của Amazon', 'Sản phẩm bị hạn chế và các hành vi bị cấm'),
                 ('Kiến thức cơ bản về sở hữu trí tuệ', 'Nhãn hiệu, bản quyền và bằng sáng chế'),
                 ('Đăng ký thương hiệu của Amazon', 'Quy trình đăng ký và công cụ bảo vệ thương hiệu'),
                 ('Vi phạm và kháng nghị', 'Phương pháp xây dựng Kế hoạch Hành động (POA)'),
                 ('Tuân thủ sản phẩm', 'Tiêu chuẩn an toàn, chứng nhận và yêu cầu đăng ký nhãn hiệu')]},
    {'eb': 'Module 9', 'h': 'Supply Chain & Logistics for CBEC', 'topics': [
                 ('Tổng quan chuỗi cung ứng CBEC', 'Dòng vận hành từ Việt Nam đến thị trường Hoa Kỳ'),
                 ('Các phương thức vận chuyển quốc tế', 'So sánh chuyển phát nhanh, hàng không và đường biển'),
                 ('Hải quan và thuế nhập khẩu', 'Mã HS, thuế suất và làm việc với đơn vị khai báo hải quan'),
                 ('Tính toán Landed Cost', 'Xác định tổng chi phí từ nhà máy đến kho FBA'),
                 ('Amazon SEND Program', 'Thiết lập, lợi ích và cách tối ưu vận hành'),
                 ('Lựa chọn đơn vị giao nhận quốc tế', 'Tiêu chí đánh giá, đàm phán và quản lý SLA')]},
    {'eb': 'Module 10', 'h': 'Financial Planning & P&L for CBEC', 'topics': [
                 ('Amazon Revenue Calculator', 'Công cụ ước tính chi phí và lợi nhuận'),
                 ('Unit Economics', 'Phí Amazon, logistics, quảng cáo và biên lợi nhuận'),
                 ('Báo cáo P&L cho CBEC', 'Cấu trúc báo cáo và các chỉ số tham chiếu theo ngành hàng'),
                 ('Quản trị dòng tiền', 'Chu kỳ thanh toán và kế hoạch vốn lưu động'),
                 ('Chiến lược định giá', 'Định giá cạnh tranh, MAP Policy và công cụ điều chỉnh giá'),
                 ('Các KPI tài chính quan trọng', 'Biên lợi nhuận, ROI và điểm hòa vốn')]},
    {'eb': 'Module 11', 'h': 'Brand Building & Customer Loyalty', 'topics': [
                 ('Brand Registry nâng cao', 'Khai thác tính năng chuyên sâu và Brand Analytics'),
                 ('Amazon Storefront', 'Nguyên tắc thiết kế và điều hướng gian hàng thương hiệu'),
                 ('Amazon Vine Program', 'Chiến lược xây dựng đánh giá sản phẩm'),
                 ('Subscribe & Save', 'Thiết lập chương trình mua định kỳ và tăng tỷ lệ giữ chân khách hàng'),
                 ('Amazon Posts & Brand Story', 'Xây dựng nội dung thương hiệu trong hệ sinh thái Amazon'),
                 ('Customer Lifetime Value (CLV)', 'Gia tăng giá trị vòng đời khách hàng và tỷ lệ mua lại')]},
    {'eb': 'Module 12', 'h': 'Customer Experience & Global Expansion', 'topics': [
                 ('Quản lý đánh giá khách hàng', 'Thu thập, phản hồi và tuân thủ chính sách Amazon'),
                 ('Quản lý hoàn trả và hoàn tiền', 'Quy trình FBA và chiến lược giảm tỷ lệ hoàn hàng'),
                 ('Dịch vụ khách hàng xuất sắc', 'Thực hành Buyer-Seller Messaging và tiêu chuẩn phản hồi'),
                 ('Voice of Customer (VoC)', 'Phân tích dữ liệu khách hàng và xây dựng kế hoạch triển khai'),
                 ('Mở rộng sang nhiều thị trường Amazon', 'Cơ hội tại châu Âu, Nhật Bản, Úc và khu vực MENA'),
                 ('Chiến lược tăng trưởng quy mô', 'Lộ trình phát triển từ giai đoạn khởi đầu đến doanh thu 1 triệu USD, xây dựng đội ngũ và tự động hóa vận hành')]}]

ACEEP = {
    'theme': 'aceep',   # PSO Electric Red as the lead colour, as on pso.edu.vn/aceep-2026 (user, 2026-11-27)
    'slug': 'aceep', 'out': 'Chung-chi/ACEEP', 'gen': 'certs.py', 'name': 'ACEEP 2026', 'title': 'ACEEP 2026 - Thương mại Điện tử Xuyên Biên giới',
    'brief_tab': 'pso.edu.vn/aceep-2026', 'logo': 'Chung-chi/assets/aceep-logo.webp', 'logo_h': 40, 'logo_alt': 'ACEEP - Hosted by PSO',   # ACEEP logo (user, 2026-11-27)
    'desc': 'Chương trình Thương mại Điện tử Xuyên Biên giới - ACEEP 2026 là chương trình đào tạo chuẩn quốc tế do Amazon Seller Education Vietnam phát triển và Viện ISB và Viện PSO cấp bằng.',
    'cta2': ('Xem cấu trúc khóa học', '#cau-truc'),   # Claude - no parent hub for ACEEP
    'side_facts': [('Thời gian học', '12 modules · ~20 giờ học'), ('Hình thức', 'Online qua LMS'), ('Chứng nhận', 'Viện ISB và Viện PSO cấp')],
    'hero': {
        'comment': 'Source hero rebuilt with the ACEEP banner (red silhouette background) + the circular ACEEP 2026 key visual on the right, white ACEEP logo above the headline (user, 2026-11-27). Fact tiles from the course structure and fee.',
        'img': A + 'aceep-banner.webp', 'pos': '0% 50%', 'art': A + 'aceep-keyvisual.webp', 'logo': True,   # no eyebrow: the ACEEP logo names the page (user, 2026-12-08)
        'h1': 'Chương trình Thương mại Điện tử Xuyên Biên giới - ACEEP 2026', 'h1_sm': True, 'half': True,   # every certificate hero: h2-size headline like PSO MBA, wraps on its own inside the left half from 1024 (user, 2026-12-08)
        'sub': 'Chương trình đào tạo chuẩn quốc tế do Amazon Seller Education Vietnam phát triển và Viện ISB và Viện PSO cấp bằng. Chương trình trang bị cho người học nền tảng kiến thức và kỹ năng thực tiễn để xây dựng, vận hành và mở rộng hoạt động kinh doanh thương mại điện tử xuyên biên giới.',
        'facts': [('Thời lượng', '12 modules · ~20 giờ học'), ('Hình thức', 'Online qua LMS, học linh hoạt'), ('Học phí', '2.900.000 VND')]},
    'form': {'h2': 'Kể mục tiêu của bạn, PSO liên hệ trong 24h.', 'note': FORM_NOTE, 'img': FORM_IMG,
             'step2': [{'id': 'role', 'label': 'Chức vụ hiện tại', 'options': ['Sinh viên', 'Nhân viên', 'Chuyên viên', 'Quản lý', 'Trưởng phòng', 'Giám đốc', 'Chủ doanh nghiệp', 'Khác']},   # source form
                       {'id': 'exp', 'label': 'Kinh nghiệm làm việc', 'options': ['Dưới 5 năm', 'Từ 5 - 10 năm', 'Trên 10 năm']},
                       STEP2_GOAL]},
    'tabs': [
        {'slug': 'tong-quan', 'label': 'Tổng quan', 'comment': 'Source "Học viên ACEEP 2026 là ai?" + "Giá trị nhận được sau khóa học".',
         'blocks': [
            {'type': 'points', 'eyebrow': 'Học viên', 'title': 'ACEEP 2026 là ai?', 'cols': 2,
             'items': [{'ic': 'briefcase', 'h': 'Nhà bán hàng tương lai trên thương mại số', 'p': 'Muốn xây dựng và phát triển doanh nghiệp riêng trên nền tảng thương mại điện tử toàn cầu'},
                       {'ic': 'chart', 'h': 'Học viên muốn phát triển thêm lĩnh vực kinh doanh thương mại', 'p': 'Mở rộng và trau dồi kiến thức thương mại điện tử và kinh doanh số'}]},
            {'type': 'points', 'eyebrow': 'Giá trị nhận được sau khóa học', 'cols': 2,
             'items': [{'ic': 'globe', 'h': 'Khám phá cơ hội kinh doanh toàn cầu', 'p': 'Nắm vững các yếu tố cốt lõi về tài chính, logistics, pháp lý và chiến lược vận hành của thương mại điện tử toàn cầu để mở rộng cơ hội kinh doanh từ thị trường quốc tế.'},
                       {'ic': 'layers', 'h': 'Vận hành sàn thương mại chuyên nghiệp', 'p': 'Tự tin xây dựng, quản lý và tối ưu hoạt động kinh doanh trên nền tảng thương mại điện tử từ A đến Z.'},
                       {'ic': 'mountain', 'h': 'Thúc đẩy tăng trưởng bằng chiến lược thực tiễn', 'p': 'Vận dụng kỹ năng quảng cáo, phân tích dữ liệu và sử dụng các công cụ tăng trưởng để nâng cao hiệu quả kinh doanh.'},
                       {'ic': 'chat', 'h': 'Tư vấn với chuyên gia và kết nối cộng đồng CBEC', 'p': 'Đặc quyền Office Hour định kỳ để được trao đổi cùng chuyên gia trong lĩnh vực CBEC, cơ hội nhận tư vấn 1:1 khi tham gia các hoạt động trong chương trình.'}]},
         ]},
        {'slug': 'cau-truc', 'label': 'Cấu trúc khóa học', 'h2': '12 modules giảng dạy bởi Amazon Seller Education Vietnam',
         'sub': 'Khóa học bao gồm 12 module với ~20 giờ học tùy theo tiến độ của học viên. Sau khi kết thúc khóa học với điểm cuối khóa đạt trên 70%, học viên sẽ nhận được chứng chỉ do Viện ISB và Viện PSO cấp, được hỗ trợ bởi Amazon Seller Education Vietnam.',
         'comment': 'Source "CẤU TRÚC KHÓA HỌC" (Foundation). Modules as an accordion (12 × 6 topics would be very long open).',
         'blocks': [
            {'type': 'statband', 'eyebrow': 'Khóa học', 'title': '', 'plain': True, 'stats': [{'show': '12', 'lb': 'modules'}, {'show': '~20', 'lb': 'giờ học'}, {'show': '70%', 'lb': 'điểm cuối khóa để nhận chứng chỉ'}]},
            {'type': 'videos', 'wide': True, 'eyebrow': 'Video giới thiệu', 'comment': 'Source course-section video (YouTube 4FIFbHRowgs) with its poster. Title from the poster text.',
             'items': [{'yt': '4FIFbHRowgs', 'img': A + 'aceep-video-poster.webp', 'h': 'Phát triển thương mại điện tử xuyên biên giới một cách bền vững',
                        'who': 'Ms. Diệp Nguyễn · Head of Seller Education, Amazon Global Selling Vietnam'}]},
            {'type': 'acc', 'eyebrow': 'Chi tiết các module', 'items': ACEEP_MODULES},
         ]},
        {'slug': 'chung-nhan', 'label': 'Chứng nhận', 'h2': 'Chứng nhận học tập ACEEP', 'comment': 'Source "CHỨNG NHẬN HỌC TẬP ACEEP" + the sample certificate image.',
         'blocks': [
            {'type': 'figure', 'title': 'Do Viện ISB và Viện PSO cấp', 'img': A + 'aceep-certificate.webp', 'alt': 'Mẫu chứng nhận hoàn thành ACEEP 2026 (SAMPLE)',
             'ps': ['Do Viện ISB và Viện PSO cấp, được hỗ trợ bởi Amazon Seller Education Vietnam.', 'Sau khi kết thúc khóa học với điểm cuối khóa đạt trên 70%, học viên sẽ nhận được chứng chỉ.']},
         ]},
        {'slug': 'hoc-tai-pso', 'label': 'Học tại PSO', 'h2': 'Vì sao bạn nên học ACEEP 2026 tại Viện PSO?',
         'blocks': [
            {'type': 'points', 'cols': 3,
             'items': [{'ic': 'award', 'h': 'Phát triển sự nghiệp và khẳng định năng lực chuyên môn', 'p': 'Kiến thức thực tiễn, cập nhật liên tục bởi Amazon Seller Education Vietnam, chứng chỉ uy tín được cấp bởi Viện ISB và Viện PSO'},
                       {'ic': 'calendar', 'h': 'Thời gian học linh hoạt', 'p': 'Hình thức học online qua LMS giúp học viên sắp xếp kế hoạch học tập linh động, tiếp cận nguồn tài liệu mọi lúc mọi nơi'},
                       {'ic': 'people', 'h': 'Đặc quyền chăm sóc và tư vấn từ chuyên gia', 'p': 'Chuỗi Office Hour định kỳ để kết nối với cộng đồng ACEEP 2026, đối thoại về các chủ đề CBEC và giải đáp thắc mắc cùng chuyên gia. Nhận tư vấn 1:1 khi tham gia các hoạt động trong chương trình.'}]},
         ]},
        {'slug': 'hoc-phi', 'label': 'Học phí & học bổng', 'h2': 'Học phí khóa học',
         'sub': 'Viện PSO cung cấp học bổng cho học viên đăng ký sớm, đăng ký theo nhóm và cộng đồng sinh viên/cựu sinh viên UEH – ISB – PSO.',
         'blocks': [
            {'type': 'figs', 'cards': True, 'cols': 3, 'note': 'Liên hệ với bộ phận Tuyển sinh của Viện PSO để biết thêm thông tin chi tiết các gói học bổng.',
             'items': [{'l': 'Học phí ACEEP Foundation', 'v': '2.900.000', 'unit': ' VND', 's': 'Kích hoạt tài khoản học tập ngay khi hoàn tất đăng ký'},
                       {'tone': 'wash', 'l': 'Sinh viên/cựu sinh viên UEH – ISB – PSO', 'v': '10%', 's': 'Giảm 10% dành cho cộng đồng sinh viên/cựu sinh viên UEH – ISB – PSO'},
                       {'tone': 'blue', 'l': 'Đăng ký nhóm', 'v': '+5%', 's': 'Giảm thêm 5% khi đăng ký nhóm từ 2 người trở lên'}]},
            {'type': 'band', 'variant': 'advisor', 'eyebrow': 'Đăng ký', 'title': 'Đăng ký Chương trình Thương mại Điện tử Xuyên Biên giới - ACEEP 2026', 'who': ADVISOR_WHO,
             'acts': [('Đăng ký ngay', '#dang-ky', 'deep')]},
         ]},
    ],
}
COURSES.append(ACEEP)

# =====================================================================
# HUB PAGES (org_page)
# Section order, same on the three: Giới thiệu · Vì sao · Lộ trình · Khóa học tại PSO · Thành viên · Lợi thế sinh viên (brand band) · Đối tượng & chi phí
# =====================================================================
def org_form(name, courses, who):
    return {'h2': 'Kể mục tiêu của bạn, PSO liên hệ trong 24h.', 'note': FORM_NOTE, 'img': FORM_IMG,
            'step2': [{'id': 'course', 'label': 'Khóa học quan tâm', 'options': courses}, {'id': 'who', 'label': 'Bạn là?', 'options': who}, STEP2_GOAL]}   # Claude

ORG_ACCA = {
    'theme': 'acca', 'slug': 'acca', 'out': 'Chung-chi/ACCA', 'name': 'ACCA', 'title': 'Văn bằng ACCA', 'body': 'ACCA - The Association of Chartered Certified Accountants',
    'brief_tab': 'pso.edu.vn/acca', 'logo': CERT_LOGO,
    'desc': 'Văn bằng ACCA có giá trị trọn đời và được công nhận rộng rãi trên toàn cầu, mang lại cho hội viên cơ hội làm việc trong lĩnh vực kế toán – tài chính – kiểm toán tại bất kỳ quốc gia nào.',
    'cta2': ('Xem khóa học', '#khoa-hoc'),
    'hero': {'comment': 'Source h1 (sentence case). Eyebrow: the page name. Fact tiles from the page and its level chart. Photo: the source\'s own "Lifelong Learning" photo.',
             'img': A + 'acca-students.webp', 'pos': '62% 40%', 'eyebrow': 'PSO Certificate · ACCA', 'h1': 'Chinh phục văn bằng ACCA - Bước đệm sự nghiệp quốc tế', 'h1_sm': True, 'half': True,
             'sub': 'Văn bằng ACCA có giá trị trọn đời và được công nhận rộng rãi trên toàn cầu, mang lại cho hội viên cơ hội làm việc trong lĩnh vực kế toán – tài chính – kiểm toán tại bất kỳ quốc gia nào.',
             'facts': [('Tổ chức cấp bằng', 'ACCA, Anh Quốc'), ('Mạng lưới', '257.900 hội viên tại 180 quốc gia'), ('Lộ trình', '3 cấp độ, 13 môn')]},
    'form': org_form('ACCA', ['ACCA Applied Knowledge', 'ACCA Applied Skills', 'Chưa chắc, cần tư vấn lộ trình'], ['Sinh viên năm 1-4', 'Sinh viên/ Cựu sinh viên UEH.ISB/WSU', 'Chuyên viên kế toán < 5 năm KN', 'Khác']),
    'sections': [
        {'slug': 'gioi-thieu', 'label': 'Giới thiệu', 'comment': 'Source "ACCA QUALIFICATION".',
         'blocks': [{'type': 'about', 'eyebrow': 'ACCA Qualification', 'title': 'Văn bằng Kế toán công chứng Anh Quốc',
                     'logo': A + 'acca-silver-learning-partner.png', 'logo_alt': 'ACCA Silver Learning Partner', 'logo_h': 64,
                     'ps': ['Văn bằng ACCA (ACCA Qualification) được cấp bởi Hiệp hội Kế toán Công chứng Anh quốc ACCA (The Association of Chartered Certified Accountants), là một trong những tổ chức nghề nghiệp quốc tế lớn nhất và phát triển nhanh nhất trong lĩnh vực kế toán – kiểm toán – tài chính – quản trị, với hơn 530.100 học viên và 257.900 hội viên tại 180 quốc gia.',
                            'Viện Khoa học Ứng dụng PSO tự hào là đối tác đào tạo chính thức do ACCA công nhận trực tiếp trao chứng nhận ALP (Approved Learning Partner) trong đào tạo hình thức Face-to-face.'],
                     'figs': [{'l': 'Học viên', 'v': '530.100+'}, {'l': 'Hội viên', 'v': '257.900'}, {'l': 'Quốc gia', 'v': '180'}, {'l': 'Giá trị văn bằng', 'v': 'Trọn đời'}]}]},
        {'slug': 'vi-sao', 'eyebrow': 'Vì sao chọn ACCA', 'h2': 'Tại sao phải sở hữu văn bằng ACCA?', 'comment': 'Source "TẠI SAO…" + "DÀNH CHO HỌC VIÊN TẠI VIỆT NAM" (with its photo).',
         'blocks': [
            {'type': 'points', 'cols': 4, 'items': [
                {'ic': 'chart', 'h': 'Thúc đẩy sự nghiệp', 'p': 'ACCA Qualification bảo chứng cho lộ trình thăng tiến lên các vị trí cấp cao như CFO, Audit Manager, Chief Accountant, Tax manager, FP&A (Financial Planning & Analysis)'},
                {'ic': 'coins', 'h': 'Gia tăng thu nhập', 'p': 'Nhân sự sở hữu văn bằng ACCA thường có mức thu nhập vượt trội hơn so với kế toán thông thường và được đánh giá cao trong xác thực năng lực chuyên môn'},
                {'ic': 'award', 'h': 'Đánh giá cao bởi Big4 & MNCs', 'p': 'ACCA Qualification là một trong những văn bằng danh giá được các công ty kiểm toán hàng đầu và các doanh nghiệp đa quốc gia ưu tiên tuyển dụng'},
                {'ic': 'globe', 'h': 'Cơ hội việc làm toàn cầu', 'p': 'Mở rộng con đường sự nghiệp tại các công ty đa quốc gia và thị trường quốc tế trên 180 quốc gia mà ACCA có mặt.'}]},
            {'type': 'photolist', 'img': R + 'Trang-chu/assets/programs/expertise-1.avif', 'pos': '50% 30%', 'eyebrow': 'Dành cho học viên tại Việt Nam', 'title': 'Một văn bằng, nhiều lối đi tiếp',   # title: Claude
             'items': [{'ic': 'layers', 'h': 'Chuyển đổi hoặc liên thông nhiều chứng chỉ', 'p': 'Sở hữu Văn bằng ACCA có cơ hội thi chuyển đổi sang hầu hết các chứng chỉ nghề nghiệp như CPA VN, CA Canada, CA New Zealand, CPA Australia…'},
                       {'ic': 'scale', 'h': 'Được miễn các môn Luật và Thuế tương ứng', 'p': 'Là Hiệp hội duy nhất tại Việt Nam ký kết với Bộ tài chính để đưa môn Luật (Việt Nam) và Thuế (Việt Nam) vào Văn Bằng, học viên muốn theo đổi chứng chỉ hành nghề Kiểm toán CPA VN sẽ được miễn các môn Luật và Thuế tương ứng.'},
                       {'ic': 'cap', 'h': 'Cơ hội nhận bằng B.Sc & MS.c tại Đại học London', 'p': 'Với lộ trình học ACCA học viên sẽ có cơ hội lấy bằng Cử nhân Kế toán Chuyên nghiệp (B.Sc.) và bằng Thạc sĩ Kế toán (MS.c in Professional Accountancy) của University of London.'}]}]},
        {'slug': 'lo-trinh', 'eyebrow': 'Lộ trình', 'h2': 'Lộ trình nhận văn bằng ACCA',
         'lead': 'Văn bằng ACCA cung cấp kho kiến thức chuyên môn đồ sộ trong đa dạng lĩnh vực như: quản trị doanh nghiệp, phân tích dữ liệu, báo cáo phát triển bền vững, kỹ năng lãnh đạo chiến lược, quản trị chiến lược, đạo đức nghề nghiệp… Hoàn thành Văn bằng ACCA với 3 cấp độ:',
         'comment': 'Source "LỘ TRÌNH NHẬN VĂN BẰNG ACCA" + its chart, rebuilt as the ladder. Levels with a PSO course link to it.',
         'blocks': [acca_ladder(None, here='')]},
        {'slug': 'khoa-hoc', 'eyebrow': 'Khóa học tại PSO', 'h2': 'Các khóa ôn thi ACCA tại Viện PSO',   # headline: Claude
         'lead': 'Viện PSO là một trong số đối tác đào tạo chính thức tại Việt Nam được ACCA công nhận cho hình thức Face-to-Face tại TP.HCM.',
         'comment': 'The courses this hub lists (source: the level cards\' "Xem chi tiết" + the course pages).',
         'blocks': [{'type': 'courses', 'items': [
             {'img': O2 + 'peers.avif', 'pos': '60% 40%', 'tags': ['Cấp độ 1', '3 module'], 'h': 'ACCA Applied Knowledge', 'href': AK,
              'p': 'Cung cấp kiến thức nền tảng về thế giới tài chính, tiếp cận những nguyên lý cơ bản các chuẩn mực kế toán, quản trị và tài chính.',
              'meta': [('Môn học', 'FA/F3 · BT/F1 · MA/F2'), ('Cơ hội nhận', 'Diploma in Accounting and Business')]},
             {'img': O2 + 'team.webp', 'pos': '65% 40%', 'tags': ['Cấp độ 2', '6 module'], 'h': 'ACCA Applied Skills', 'href': AS,
              'p': 'Cung cấp kiến thức và kỹ năng chuyên môn rèn luyện qua các tình huống thực tế trải rộng từ các lĩnh vực kiểm toán, tài chính đầu tư, phân tích dữ liệu, thuế…',
              'meta': [('Khai giảng', 'Lớp FR/F7 · 02/12/2026'), ('Cơ hội nhận', 'Advanced Diploma in Accounting and Business và bằng Cử nhân Kế toán Chuyên nghiệp (B.Sc.) tại University of London')]}]}]},
        {'slug': 'thanh-vien', 'eyebrow': 'Thành viên', 'h2': 'Quyền lợi thành viên ACCA',
         'lead': 'Gia nhập ACCA, bạn có cơ hội kết nối với chuyên gia toàn cầu, đồng thời được trang bị đầy đủ kiến thức và công cụ để phát triển sự nghiệp.',
         'blocks': [{'type': 'points', 'cols': 3, 'cards': True, 'items': [
             {'ic': 'book', 'h': 'Kiến thức', 'p': 'Được tiếp cận nguồn tài liệu khổng lồ và sự hỗ trợ từ các chuyên gia trong mạng lưới kết nối'},
             {'ic': 'infinity', 'h': 'Trọn đời', 'p': 'ACCA Member không có thời hạn hết hiệu lực không cần phải thi lại chỉ cần tuân thủ nghĩa vụ hàng năm.'},
             {'ic': 'star', 'h': 'Đẳng cấp', 'p': 'Sở hữu danh hiệu uy tín bậc nhất trong lĩnh vực Tài chính – Kế toán – Kiểm toán được công nhận rộng rãi tại +180 nước.'}]}]},
        {'slug': 'loi-the', 'kind': 'brand', 'eyebrow': 'UEH.ISB · Western Sydney', 'img': R + 'PSO-Connect/assets/pso-talent-connect-header.jpg', 'pos': '50% 50%', 'h2': 'Lợi thế cho sinh viên UEH.ISB/Western Sydney',   # eyebrow: Claude
         'items': [{'ic': 'clock', 'h': 'Rút ngắn thời gian học', 'p': 'Được miễn giảm một số môn trong Level 1 & 2 tùy theo từng ngành học.'},
                   {'ic': 'coins', 'h': 'Tiết kiệm tối đa chi phí', 'p': 'Được nhận chính sách hỗ trợ học phí cùng nhiều ưu đãi khác khi đăng ký ACCA tại Viện PSO'},
                   {'ic': 'people', 'h': 'Mở rộng mạng lưới', 'p': 'Được tạo điều kiện tham gia các chương trình kết nối với chuyên gia trong ngành'}]},
        {'slug': 'doi-tuong', 'eyebrow': 'Đối tượng & chi phí', 'h2': 'Ai nên bắt đầu với ACCA?',   # headline: Claude
         'comment': 'Source "ĐỐI TƯỢNG" + "CHI PHÍ *". Source line breaks inside words ("h oàn thành", "m ở rộng") joined; typo "môi tường" → "môi trường".',
         'blocks': [
            {'type': 'points', 'cols': 2, 'cards': True, 'items': [
                {'ic': 'cap', 'h': 'Sinh viên năm 1-4', 'p': 'Mong muốn xây dựng nền tảng kế toán quốc tế từ sớm và mục tiêu hoàn thành ACCA trước khi tốt nghiệp'},
                {'ic': 'briefcase', 'h': 'Chuyên viên kế toán < 5 năm KN', 'p': 'Mong muốn thăng tiến sang các vị trí cao hơn hoặc mục tiêu mở rộng việc làm trong môi trường quốc tế'}]},
            {'type': 'band', 'eyebrow': 'Chi phí *', 'title': 'Chi phí tùy thuộc vào kế hoạch học tập của mỗi học viên',
             'ps': ['*Vui lòng liên hệ để được tư vấn lộ trình học tập phù hợp và ưu đãi dành riêng cho sinh viên UEH.ISB/WSU.'], 'acts': [('Đăng ký tư vấn', '#dang-ky', 'primary')]}]},
    ],
}

ORG_CIMA = {
    'slug': 'cima', 'out': 'Chung-chi/CIMA', 'name': 'CIMA', 'title': 'Chứng chỉ CIMA', 'body': 'CIMA - The Chartered Institute of Management Accountants',
    'brief_tab': 'pso.edu.vn/cima', 'logo': CERT_LOGO,
    'desc': 'Chứng chỉ Chartered Global Management Accountant (CGMA) không chỉ giúp bạn nâng cao năng lực chuyên môn mà còn mở ra cánh cửa sự nghiệp toàn cầu.',
    'cta2': ('Xem khóa học', '#khoa-hoc'),
    'hero': {'comment': 'Headline from the source cover ("Chứng chỉ Kế toán Quản trị Toàn cầu CGMA"); the source h1 "Khám phá các chứng chỉ quốc tế, sẵn sàng sự nghiệp toàn cầu" is identical on /cim/, so it is not used as the h1 here. Photo: project stock (lecturer.webp).',
             'img': O2 + 'lecturer.webp', 'pos': '70% 40%', 'eyebrow': 'PSO Certificate · CIMA', 'h1': 'Chứng chỉ Kế toán Quản trị Toàn cầu CGMA', 'h1_sm': True, 'half': True,
             'sub': 'Được cấp bởi CIMA, Chứng chỉ Chartered Global Management Accountant (CGMA) không chỉ giúp bạn nâng cao năng lực chuyên môn mà còn mở ra cánh cửa sự nghiệp toàn cầu.',
             'facts': [('Tổ chức cấp bằng', 'CIMA, Anh Quốc · từ 1919'), ('Mạng lưới', '696.000+ thành viên tại 196 quốc gia'), ('Lộ trình', '4 cấp độ đến CGMA')]},
    'form': org_form('CIMA', ['CGMA Finance Leadership Programme (University)', 'Chưa chắc, cần tư vấn lộ trình'], ['Sinh viên năm 3-4 UEH-ISB/WSU', 'Sinh viên trường khác', 'Đã tốt nghiệp', 'Khác']),
    'sections': [
        {'slug': 'gioi-thieu', 'label': 'Giới thiệu', 'comment': 'Source "CHỨNG CHỈ KẾ TOÁN QUẢN TRỊ TỪ [AICPA & CIMA]".',
         'blocks': [{'type': 'about', 'eyebrow': 'Chứng chỉ kế toán quản trị từ', 'title': 'AICPA & CIMA',
                     'logo': A + 'aicpa-cima.png', 'logo_alt': 'AICPA & CIMA', 'logo_h': 72,
                     'ps': ['The Chartered Institute of Management Accountants (CIMA) là Hiệp hội Kế toán quản trị hàng đầu thế giới có trụ sở tại Vương quốc Anh, được thành lập từ năm 1919. Với hơn một thế kỷ định hình và phát triển ngành kế toán, CIMA đã trở thành tổ chức chuyên nghiệp uy tín trong việc đào tạo và cấp chứng chỉ cho các kế toán quản trị viên trên toàn cầu.',
                            'Năm 2017, CIMA hợp tác với AICPA (The American Institute of Certified Public Accountants) thành lập ra Association of International Certified Professional Accountants (Hiệp hội Kế toán viên Chuyên nghiệp Quốc tế), nhằm nâng cao tiêu chuẩn kế toán và tài chính trên toàn cầu. Hiện AICPA & CIMA có hơn 696.000 thành viên và ứng viên tại hơn 196 quốc gia và vùng lãnh thổ.'],
                     'figs': [{'l': 'Năm thành lập', 'v': '1919'}, {'l': 'Thành viên và ứng viên', 'v': '696.000+'}, {'l': 'Quốc gia và vùng lãnh thổ', 'v': '196+'}, {'l': 'Tổ chức đối tác', 'v': '150.000+'}]}]},
        {'slug': 'vi-sao', 'eyebrow': 'Vì sao chọn CIMA', 'h2': 'Vì sao chọn CIMA?', 'comment': 'Source "VÌ SAO CHỌN CIMA?" + "CHỨNG CHỈ KẾ TOÁN QUẢN TRỊ CGMA" (two parts).',
         'blocks': [
            {'type': 'points', 'cols': 4, 'items': [
                {'ic': 'chart', 'h': 'Nâng tầm sự nghiệp', 'p': 'Chứng chỉ từ CIMA đem đến nhiều cơ hội thăng tiến sự nghiệp trong lĩnh vực tài chính và kế toán quản trị trên phạm vi toàn cầu.'},
                {'ic': 'target', 'h': 'Nâng cao năng lực', 'p': 'Chứng chỉ từ CIMA giúp tăng khả năng cạnh tranh và nâng cao trình độ, nghiệp vụ, đạo đức, và kỹ năng nghề nghiệp trong thị trường lao động.'},
                {'ic': 'people', 'h': 'Mạng lưới kết nối vững chắc', 'p': 'Kết nối bạn với các chuyên gia tài chính hàng đầu thế giới, qua đó có thể học hỏi và kết nối với những người giỏi, giúp nâng cao vị thế trong ngành.'},
                {'ic': 'briefcase', 'h': 'Cơ hội việc làm', 'p': 'Tiếp cận những vị trí hấp dẫn tại các công ty hàng đầu với mạng lưới đối tác rộng lớn bao gồm hơn 150.000 tổ chức trên toàn thế giới.'}]},
            {'type': 'photolist', 'img': O2 + 'manager.avif', 'pos': '50% 30%', 'eyebrow': 'Chứng chỉ kế toán quản trị CGMA', 'title': 'Chứng chỉ CGMA được chia thành hai phần chính',
             'lead': 'Được cấp bởi CIMA, Chứng chỉ Chartered Global Management Accountant (CGMA) không chỉ giúp bạn nâng cao năng lực chuyên môn mà còn mở ra cánh cửa sự nghiệp toàn cầu. Chứng chỉ được thiết kế để cung cấp cho bạn những kỹ năng và kiến thức cần để thành công và thăng tiến ở các cấp độ khác nhau trong sự nghiệp của mình.',
             'items': [{'ic': 'book', 'h': 'CIMA Certificate in Business Accounting', 'p': 'Cung cấp kiến thức nền tảng về tài chính, quản lý, luật pháp và các lĩnh vực liên quan đến kinh doanh.'},
                       {'ic': 'mountain', 'h': 'CIMA Professional Qualification', 'p': 'Cung cấp kiến thức và kỹ năng chuyên sâu về kế toán quản trị, chiến lược kinh doanh, ra quyết định và lãnh đạo.'}]}]},
        {'slug': 'lo-trinh', 'eyebrow': 'Lộ trình', 'h2': 'Lộ trình đến danh hiệu CGMA',   # headline: Claude
         'lead': 'CGMA Finance Leadership Programme (University) gồm 4 cấp độ: Certificate Level, Operation Level, Management Level và Strategic Level, phù hợp với từng bước phát triển sự nghiệp.',
         'comment': 'Levels, subjects and awards from /cima/cgma/ (the hub only names the 4 levels). Same ladder as the ACCA hub.',
         'blocks': [{'type': 'ladder', 'note': 'Lưu ý: Bạn cần hoàn thành các cấp độ theo thứ tự từ thấp đến cao. Tuy nhiên, bạn có thể dừng lại ở bất kỳ cấp độ nào phù hợp với mục tiêu của mình và nhận chứng chỉ tương ứng, mà không nhất thiết phải hoàn thành toàn bộ chương trình.',
             'steps': [
                {'eb': 'Cấp độ 1', 'h': 'Certificate Level', 'list': ['BA1 Fundamentals of Business Economics', 'BA2 Fundamentals of Management Accounting', 'BA3 Fundamentals of Financial Accounting', 'BA4 Fundamentals of Ethics, Corporate Governance and Business Law'],
                 'award': 'CIMA Certificate in Business Accounting'},
                {'eb': 'Cấp độ 2', 'h': 'Operational Level', 'list': ['E1 Managing Finance in a Digital World', 'P1 Management Accounting', 'F1 Financial Reporting', 'Operational Case Study Exam'], 'award': 'CIMA Diploma in Management Accounting'},
                {'eb': 'Cấp độ 3', 'h': 'Management Level', 'list': ['E2 Managing Performance', 'P2 Advanced Management Accounting', 'F2 Advanced Financial Reporting', 'Management Case Study Exam'], 'award': 'CIMA Advanced Diploma in Management Accounting'},
                {'eb': 'Cấp độ 4', 'h': 'Strategic Level', 'list': ['E3 Strategic Management', 'P3 Risk Management', 'F3 Financial Strategy', 'Strategic Case Study Exam'], 'award': 'Membership of the Chartered institute of Management Accountants (ACMA/FCMA) and the CGMA designation'}],
             'base': {'ic': 'briefcase', 'h': 'Practical experience / lifelong learning', 'p': 'Assessment of practical experience requirements (PER)'}}]},
        {'slug': 'khoa-hoc', 'eyebrow': 'Khóa học tại PSO', 'h2': 'Chi tiết chứng chỉ', 'comment': 'Source "CHI TIẾT CHỨNG CHỈ" (one course).',
         'blocks': [{'type': 'courses', 'items': [
             {'img': R + 'Trang-chu/assets/programs/expertise-2.avif', 'pos': '60% 30%', 'tags': ['4 cấp độ', 'Sinh viên năm 3-4'], 'h': 'CGMA Finance Leadership Programme (University)', 'href': CGMA,
              'p': 'CGMA Finance Leadership Programme (University) gồm 4 cấp độ: Certificate Level, Operation Level, Management Level và Strategic Level, phù hợp với từng bước phát triển sự nghiệp.',
              'meta': [('Đối tượng', 'Sinh viên năm 3-4 thuộc chương trình UEH-ISB/WSU'), ('Chi phí', '02 gói Skills Core và Skills Plus'), ('Chứng chỉ cao nhất', 'ACMA/FCMA và CGMA designation')]}]}]},
        {'slug': 'thanh-vien', 'eyebrow': 'Thành viên', 'h2': 'Thành viên CIMA',
         'lead': 'Gia nhập AICPA & CIMA, bạn có cơ hội kết nối với 696.000 chuyên gia toàn cầu, đồng thời được trang bị đầy đủ kiến thức và công cụ để phát triển sự nghiệp:',
         'blocks': [{'type': 'points', 'cols': 3, 'cards': True, 'items': [
             {'ic': 'book', 'h': 'Kiến thức', 'p': 'AICPA-CIMA cung cấp công cụ, tư duy và nguồn lực để trau dồi các kỹ năng sẵn sàng cho tương lai.'},
             {'ic': 'people', 'h': 'Kết nối', 'p': 'Thêm nhiều cơ hội kết nối thông qua các ủy ban, hội nghị, sự kiện thành viên và các cơ hội kết nối khác.'},
             {'ic': 'star', 'h': 'Danh tiếng', 'p': 'Đội ngũ AICPA-CIMA tận tâm nâng tầm danh tiếng toàn cầu của nghề kế toán.'}]}]},
        {'slug': 'loi-the', 'kind': 'brand', 'eyebrow': 'UEH-ISB · Western Sydney', 'img': R + 'Chuong-trinh/assets/campus-hcm-truong-quoc-dung.webp', 'pos': '50% 50%', 'h2': 'Lợi thế cho sinh viên UEH-ISB/Western Sydney',
         'items': [{'ic': 'clock', 'h': 'Miễn giảm môn học', 'p': 'Sinh viên UEH-ISB/WSU được miễn giảm 1 – 2 cấp độ, tùy theo chuyên ngành.'},
                   {'ic': 'coins', 'h': 'Lợi thế về chi phí', 'p': 'Sinh viên UEH-ISB/WSU được hưởng chính sách hỗ trợ học phí ưu đãi, với mức học phí giảm đáng kể so với các đối tượng bên ngoài khi tham gia chương trình chứng chỉ CIMA.'},
                   {'ic': 'people', 'h': 'Mở rộng kết nối', 'p': 'Sinh viên có thể học hỏi và kết nối với các Accountants khác trong ngành, lĩnh hội kinh nghiệm làm việc thực tiễn.'}]},
        {'slug': 'doi-tuong', 'eyebrow': 'Đối tượng & chi phí', 'h2': 'Dành cho sinh viên năm 3-4', 'comment': 'Source "ĐỐI TƯỢNG" + "CHI PHÍ". Headline: Claude.',
         'blocks': [
            {'type': 'points', 'cols': 2, 'cards': True, 'items': [
                {'ic': 'cap', 'h': 'Đối tượng', 'p': 'Chứng chỉ CGMA Finance Leadership Programme (University) có lộ trình từ cơ bản đến nâng cao, phù hợp với các bạn sinh viên năm 3-4 thuộc chương trình UEH-ISB/WSU'},
                {'ic': 'coins', 'h': 'Chi phí', 'p': 'Bao gồm 02 gói chi phí Skills Core và Skills Plus'}]},
            {'type': 'band', 'eyebrow': 'Ưu đãi sinh viên', 'title': 'Chi phí & ưu đãi dành riêng cho sinh viên UEH-ISB/WSU', 'ps': ['*Vui lòng liên hệ để được thông tin chi tiết về chi phí và ưu đãi dành riêng cho sinh viên UEH-ISB/WSU.'],
             'acts': [('Đăng ký tư vấn', '#dang-ky', 'primary'), ('So sánh 2 gói', CGMA + '#chi-phi', 'secondary')]}]},
    ],
}

ORG_CIM = {
    'slug': 'cim', 'out': 'Chung-chi/CIM', 'name': 'CIM', 'title': 'Chứng chỉ CIM', 'body': 'CIM - The Chartered Institute of Marketing',
    'brief_tab': 'pso.edu.vn/cim', 'logo': CERT_LOGO,
    'desc': 'Được công nhận tại hơn 135 quốc gia, CIM có giá trị trọn đời và là bệ phóng vững chắc giúp Marketer khẳng định năng lực, tạo lợi thế cạnh tranh và vươn tầm sự nghiệp toàn cầu.',
    'cta2': ('Xem khóa học', '#khoa-hoc'),
    'hero': {'comment': 'Headline from the source section "CHỨNG CHỈ MARKETING QUỐC TẾ TỪ [CIM]" (the source h1 is the same as /cima/). Photo: pso.edu.vn CIM Level 4 photo.',
             'img': A + 'cim-meeting.webp', 'pos': '60% 40%', 'eyebrow': 'PSO Certificate · CIM', 'h1': 'Chứng chỉ Marketing quốc tế từ CIM', 'h1_sm': True, 'half': True,
             'sub': 'Được công nhận tại hơn 135 quốc gia, CIM có giá trị trọn đời và là bệ phóng vững chắc giúp Marketer khẳng định năng lực, tạo lợi thế cạnh tranh và vươn tầm sự nghiệp toàn cầu.',
             'facts': [('Tổ chức cấp bằng', 'CIM, Anh Quốc · từ 1911'), ('Công nhận', 'Hơn 135 quốc gia'), ('Lộ trình', 'Level 3, Level 4 và Level 6')]},
    'form': org_form('CIM', ['CIM Level 4', 'CIM Level 3', 'Diploma Level 6', 'Chưa chắc, cần tư vấn lộ trình'], ['Sinh viên UEH/UEH.ISB/WSU', 'Sinh viên trường khác', 'Người đi làm trong lĩnh vực Marketing', 'Khác']),
    'sections': [
        {'slug': 'gioi-thieu', 'label': 'Giới thiệu', 'comment': 'Source "CHỨNG CHỈ MARKETING QUỐC TẾ TỪ [CIM]".',
         'blocks': [{'type': 'about', 'eyebrow': 'Chứng chỉ Marketing quốc tế từ', 'title': 'The Chartered Institute of Marketing',
                     'logo': R + 'assets/Logo/CIM.svg', 'logo_alt': 'CIM - The Chartered Institute of Marketing', 'logo_h': 44,
                     'ps': ['Chứng chỉ CIM (The Chartered Institute of Marketing) được cấp bởi Hiệp hội Marketing chuyên nghiệp lâu đời nhất Vương quốc Anh. Đây là tổ chức được thành lập từ năm 1911, do Hoàng gia Anh công nhận.',
                            'Là chứng chỉ quốc tế uy tín trong lĩnh vực Marketing và Digital Marketing, CIM giúp người học phát triển toàn diện từ kiến thức, kỹ năng đến tư duy chiến lược. Từ đó, học viên có thể áp dụng kiến thức vào công việc thực tế và phát triển năng lực để hội nhập xu hướng Marketing hiện đại.'],
                     'figs': [{'l': 'Năm thành lập', 'v': '1911'}, {'l': 'Quốc gia công nhận', 'v': '135+'}, {'l': 'Giá trị chứng chỉ', 'v': 'Trọn đời'}, {'l': 'Đợt thi mỗi năm', 'v': '06'}]}]},
        {'slug': 'vi-sao', 'eyebrow': 'Vì sao chọn CIM', 'h2': 'Vì sao chọn CIM?', 'comment': 'Source "VÌ SAO CHỌN CIM?".',
         'blocks': [
            {'type': 'points', 'cols': 4, 'items': [
                {'ic': 'globe', 'h': 'Chứng chỉ quốc tế', 'p': 'Chứng chỉ được công nhận bởi các nhà tuyển dụng và tổ chức trong lĩnh vực Marketing tại hơn 135 quốc gia.'},
                {'ic': 'user', 'h': 'Giảng viên dày dạn kinh nghiệm', 'p': 'Giảng viên là chuyên gia Marketing, sở hữu chứng chỉ CIM với nhiều năm kinh nghiệm giảng dạy, tư vấn doanh nghiệp.'},
                {'ic': 'percent', 'h': 'Ưu đãi cho sinh viên', 'sub': 'UEH/ISB/Western Sydney University', 'p': 'Sinh viên các chương trình UEH/UEH.ISB/WSU được miễn giảm một số môn thi và nhận học bổng đặc biệt trị giá 50% chi phí ôn thi CIM.'},
                {'ic': 'target', 'h': 'Ứng dụng thực tiễn', 'p': 'Chương trình CIM chú trọng tính ứng dụng vào thực tiễn, giúp bạn vận dụng kiến thức Marketing vào bối cảnh kinh doanh thực tế và nâng cao năng lực nghề nghiệp.'}]}]},
        {'slug': 'lo-trinh', 'eyebrow': 'Lộ trình', 'h2': 'Ba cấp độ chứng chỉ CIM',   # headline: Claude
         'lead': 'Chương trình đào tạo của CIM có cấu trúc linh hoạt và được thiết kế để đáp ứng nhu cầu của Marketers hiện nay.',
         'comment': 'From "KHÓA HỌC NỔI BẬT" (level, certificate, structure). Staircase chart (stairs), no hover, no link (user, 2026-12-25).',
         'blocks': [{'type': 'ladder', 'stairs': True, 'steps': [
             {'eb': 'Level 3', 'h': 'Foundation Certificate in Professional & Digital Marketing', 'p': 'Cấu trúc: 1 môn cốt lõi và 1 môn tự chọn'},
             {'eb': 'Level 4', 'h': 'Certificate in Professional & Digital Marketing', 'p': 'Cấu trúc: 1 môn cốt lõi và 3 môn tự chọn'},
             {'eb': 'Level 6', 'h': 'Diploma', 'p': 'Module: 3 môn bắt buộc & 2 môn tự chọn',
              'list': ['Diploma in Professional Marketing', 'Diploma in Professional Digital Marketing', 'Diploma in Sustainable Marketing']}]}]},
        {'slug': 'khoa-hoc', 'eyebrow': 'Khóa học tại PSO', 'h2': 'Khóa học nổi bật', 'comment': 'Source "KHÓA HỌC NỔI BẬT". Level 3 and Level 6 have no page yet → they go to the enquiry form.',
         'blocks': [{'type': 'courses', 'items': [
             {'img': A + 'cim-l3.webp', 'tags': ['Level 3'], 'h': 'CIM Level 3', 'sub': 'Foundation Certificate in Professional & Digital Marketing', 'href': L3_EXT, 'go': 'Đăng ký tư vấn',
              'p': 'Dành cho học viên mong muốn nắm vững nguyên lý cơ bản của Marketing và phát triển tư duy chiến lược', 'meta': [('Cấu trúc', '1 môn cốt lõi và 1 môn tự chọn')]},
             {'img': A + 'cim-level-4.webp', 'tags': ['Level 4'], 'h': 'CIM Level 4', 'sub': 'Certificate in Professional & Digital Marketing', 'href': L4,
              'p': 'Dành cho học viên mong muốn phát triển kiến thức chuyên sâu và tư duy Marketing chiến lược', 'meta': [('Cấu trúc', '1 môn cốt lõi và 3 môn tự chọn')]},
             {'img': A + 'cim-l6.webp', 'tags': ['Level 6'], 'h': 'Diploma Level 6', 'sub': 'Diploma in Professional Marketing · Professional Digital Marketing · Sustainable Marketing', 'href': L6_EXT, 'go': 'Đăng ký tư vấn',
              'p': 'Chứng chỉ CIM Level 6 dành cho sinh viên sau đại học và người đã có kinh nghiệm làm việc trong lĩnh vực Marketing.', 'meta': [('Module', '3 môn bắt buộc & 2 môn tự chọn')]}]}]},
        {'slug': 'thanh-vien', 'eyebrow': 'Thành viên', 'h2': 'Thành viên CIM', 'lead': 'Trở thành thành viên trong cộng đồng CIM, bạn sẽ có cơ hội:', 'layout': 'side',   # title + lead left, cards right (user, 2026-12-25)
         'blocks': [{'type': 'points', 'cols': 1, 'cards': True, 'items': [
             {'ic': 'book', 'h': 'Nâng cao kiến thức chuyên\u00a0môn', 'list': ['Tham gia hội thảo hàng tháng dành riêng cho thành viên, cập nhật xu hướng Marketing mới nhất.', 'Học hỏi từ các case-study thực tế, có tính ứng dụng cao.']},
             {'ic': 'people', 'h': 'Mở rộng mạng lưới mối\u00a0quan\u00a0hệ', 'list': ['Kết nối với cộng đồng CIM thông qua các sự kiện, hội nghị chuyên đề.', 'Giao lưu, học hỏi với những người có cùng đam mê, giàu kinh nghiệm.']},
             {'ic': 'chart', 'h': 'Phát triển sự nghiệp', 'list': ['Tham gia chương trình cố vấn nghề nghiệp.', 'Sử dụng học vị CIM danh giá sau tên cá nhân, khẳng định năng lực chuyên môn.']}]}]},
        {'slug': 'loi-the', 'kind': 'brand', 'eyebrow': 'UEH-ISB · Western Sydney', 'img': R + 'PSO-Connect/assets/pso-talent-connect-header.jpg', 'pos': '50% 40%', 'h2': 'Lợi thế cho sinh viên UEH-ISB/Western Sydney',
         'items': [{'ic': 'clock', 'h': 'Miễn giảm môn thi', 'p': 'Sinh viên Cử nhân Tài năng ISB BBus, ngành Marketing; Cử nhân Kinh doanh – Đại học Western Sydney, Cơ sở Việt Nam và Cử nhân Marketing, UEH sẽ được miễn giảm môn thi.'},
                   {'ic': 'percent', 'h': 'Học bổng 50%', 'p': 'Sinh viên các chương trình UEH/UEH.ISB/WSU có cơ hội nhận học bổng đặc biệt trị giá 50% chi phí ôn thi CIM.'},
                   {'ic': 'people', 'h': 'Mở rộng kết nối', 'p': 'Sinh viên có thể học hỏi và kết nối với các Marketers khác trong ngành, lĩnh hội kinh nghiệm làm việc thực tiễn.'}]},
        {'slug': 'doi-tuong', 'eyebrow': 'Đối tượng & chi phí', 'h2': 'Khóa học dành cho', 'comment': 'Source "KHÓA HỌC DÀNH CHO" + "CHI PHÍ". Audience = plain text beside the title, costs = Data Table (user, 2026-12-25).',
         'aside': [{'h': 'Level 3', 'p': 'Sinh viên mong muốn nắm vững nguyên lý Marketing cơ bản và phát triển tư duy chiến lược.'},
                   {'h': 'Level 4', 'p': 'Sinh viên năm 3-4 mong muốn phát triển kiến thức Marketing chuyên sâu, đồng thời rèn luyện tư duy chiến lược.'}],
         'blocks': [
            {'type': 'table', 'widths': ['43%', ''], 'cols': ['Chi phí', 'Chi tiết'], 'note': 'Lưu ý: Chi phí thực tế sẽ dựa trên chi phí niêm yết của CIM tại thời điểm thanh toán',
             'rows': [['Phí thành viên', '<span class="num">65</span> pound/năm'],
                      ['Chi phí thi chứng chỉ CIM level 3', '<span class="num">110</span> pound/module'],
                      ['Chi phí thi chứng chỉ CIM level 4', '<span class="num">115</span> pound/module'],
                      ['Đợt thi mỗi năm', '<span class="num">06</span> đợt: tháng 2, tháng 4, tháng 6, tháng 8, tháng 10, tháng 12']]}]},
    ],
}

ORGS = [ORG_ACCA, ORG_CIMA, ORG_CIM]
