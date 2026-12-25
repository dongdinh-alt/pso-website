# -*- coding: utf-8 -*-
"""Program content for the shared template (build.py).

Source: PSO_Website_Content_Brief.xlsx tabs "7. PSO MBA", "8. MBA Talent", "9. PSO Global" (copy verbatim; em dash → "-").
[...] in any string renders as a visible placeholder chip. **text** renders bold.
Labels Claude added where the brief has none (section titles, fact labels, step-2 form fields) are marked "Claude" in comments.

Every program uses the same tab skeleton: Tổng quan first (the brief's landing page), then the brief's sub-pages as tabs,
each with eyebrow + headline + blocks, closed by Back / Next cards. Block types: see RENDER in build.py.
"""
R = '../../'

def _i(d): return f'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">{d}</svg>'
ICONS = {
    'spark': _i('<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>'),
    'layers': _i('<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>'),
    'people': _i('<circle cx="9" cy="8" r="3.2"/><path d="M3 19.5c.6-3.3 3-5 6-5s5.4 1.7 6 5"/><circle cx="17" cy="9" r="2.4"/><path d="M16 14.6c2.6.1 4.4 1.6 5 4.4"/>'),
    'star': _i('<path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"/>'),
    'flag': _i('<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>'),
    'pin': _i('<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>'),
    'plane': _i('<path d="M3 12h7l4-7h2l-2 7h5l1.5-2H22l-1 3.5 1 3.5h-1.5L19 15h-5l2 7h-2l-4-7H3z"/>'),
    'play': '<svg viewBox="0 0 12 12" fill="currentColor"><path d="M3 1.8v8.4L10 6z"/></svg>',
    'phone': _i('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>'),
    'mail': _i('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'),
    'percent': _i('<path d="M18 6 6 18"/><circle cx="7.5" cy="7.5" r="2.5"/><circle cx="16.5" cy="16.5" r="2.5"/>'),
    'card': _i('<rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M3 10h18M7 15h3M3.5 3.5l17 17"/>'),
    'doc': _i('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13.5l4 4M13 13.5l-4 4"/>'),
    'lock': _i('<rect x="4.5" y="10.5" width="15" height="10" rx="2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3M12 14.5v2.5"/>'),
    'calendar': _i('<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 9.5h17M8 3v4M16 3v4"/>'),
    'cap': _i('<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5M22 9v6"/>'),
    'book': _i('<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/>'),
    'globe': _i('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3"/>'),
    'target': _i('<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>'),
    'award': _i('<circle cx="12" cy="9" r="5.5"/><path d="m8.5 13.5-1.5 7.5 5-2.5 5 2.5-1.5-7.5"/>'),
    'mountain': _i('<path d="m2 20 7-12 4 6 3-4 6 10z"/><path d="m7.5 10.5 1.5 1 1.5-1"/>'),
    'chat': _i('<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9.5h8M8 12.5h5"/>'),
    'chart': _i('<path d="M4 20h16M6 16v-4M11 16V8M16 16v-6"/><path d="m5 8 5-4 4 3 5-3"/>'),
    'monitor': _i('<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>'),
    'coins': _i('<ellipse cx="9" cy="7" rx="5.5" ry="2.5"/><path d="M3.5 7v4c0 1.4 2.5 2.5 5.5 2.5s5.5-1.1 5.5-2.5V7"/><path d="M9.5 16.4c.9.4 2.2.6 3.5.6 3 0 5.5-1.1 5.5-2.5v-4c0-1.2-1.8-2.2-4.3-2.4"/>'),
    'chip': _i('<rect x="7" y="7" width="10" height="10" rx="1.5"/><path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4"/>'),
    'bulb': _i('<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1.1 2V16h5v-.2c.1-.8.5-1.5 1.1-2A6 6 0 0 0 12 3z"/>'),
    'leaf': _i('<path d="M5 19C5 10 10 5 20 4c-1 10-6 15-15 15z"/><path d="M5 19 13 11"/>'),
}

PH = '[Cần bổ sung dữ liệu thực tế]'
FORM_IMG = R + 'Trang-chu/assets/option-2/advising.avif'
BROCHURE = 'https://psomba.com/brochure/'   # PSO MBA download page on the live site (2026-12-25)
BROCHURE_GLOBAL = 'https://pso-global.com/brochure/'
TALENT_LEAFLET = 'https://drive.google.com/file/d/1GMa4SM2eR_WU5fsydWdmhkHDeZo_Ffxc/view?usp=sharing'   # leaflet linked from mbatalent.edu.vn
FORM_NOTE = 'Để lại thông tin, tư vấn viên PSO liên hệ trực tiếp với bạn trong 24h.'   # from brief tab 5 sub (shortened by Claude)

NETS = {'type': 'nets', 'eyebrow': 'Mạng lưới học tập suốt đời', 'title': 'Học xong, cộng đồng vẫn ở lại.',
        'comment': 'Section 11 (PSO Connect · MBA Talk · PSO Insight). Title + one-line descriptions are Claude\'s (brief asks for 1 line each, none given); "PSO Talent Connect", "MBA Connect" → "PSO Connect" (C12).',
        'items': [
            {'h': 'PSO Connect', 'logo': 'assets/Logo/PSO%20Connect.svg', 'href': R + 'PSO-Connect/index.html', 'p': 'Cộng đồng dành riêng cho các cựu học viên MBA của PSO cùng xây dựng mạng lưới giá trị, chia sẻ kinh nghiệm và mở ra cơ hội phát triển bản thân.'},
            {'h': 'MBA Talk', 'logo': 'assets/Logo/PSO%20MBA%20talk.svg', 'href': R + 'Su-kien/index.html', 'p': 'Chuỗi hội thảo chia sẻ về xu hướng và insights trong 4 lĩnh vực Tài chính, Nhân sự, Marketing, Quản lý dữ liệu.'},
            {'h': 'PSO Insight', 'href': R + 'Tieu-diem/index.html', 'p': 'Góc nhìn, phân tích và bài viết chuyên môn từ chuyên gia PSO.'},
        ]}

LOAN_FACTS_DOC = ['Thư nhập học + xác nhận', 'Đơn đăng ký chương trình', 'Đơn mở thẻ tín dụng',
                  'Giấy tờ tùy thân (CCCD/hộ chiếu, cư trú, hợp đồng lao động)', 'Giấy tờ quan hệ gia đình (nếu phụ huynh đứng tên)']

# =====================================================================
# PSO MBA - brief tab "7. PSO MBA"
# =====================================================================
PSO_MBA_FAQ = [   # questions verbatim from psomba.com/pso-mba/faqs/ (brief 9.5.1, 2026-11-25). Answers marked * are condensed from the page (keep figures exact) - replace with the page copy when marcom exports it
    ('Bằng do Western Sydney cấp thì có giá trị ra sao?', 'Bằng do Đại học Western Sydney cấp có giá trị toàn cầu. Đó là chứng nhận về việc bạn đã hoàn tất 1 khóa học MBA có giá trị quốc tế, được công nhận trên toàn thế giới!'),
    ('Chương trình PSO MBA kéo dài bao lâu?', '24 tháng, qua các giai đoạn: Nền tảng, Kỹ năng Quản trị chiến lược, Quản trị đổi mới trong Kinh doanh và Kỹ năng giải quyết vấn đề trong tổ chức.'),   # *
    ('Học phí toàn khóa là bao nhiêu?', 'Học phí toàn khóa là 396,000,000 VNĐ được đóng hàng tháng theo chính sách trả góp.'),
    ('Thời gian học của chương trình PSO MBA rơi vào các ngày nào?', 'Cuối tuần và buổi tối các ngày trong tuần sau giờ hành chính; lịch học có thể thay đổi theo lịch của giảng viên.'),   # *
    ('Điểm khác biệt của chương trình PSO MBA?', 'Chương trình dành cho nhà quản lý trẻ, với giảng viên đến từ các lĩnh vực Tài chính, Marketing, Nhân sự và Hệ thống thông tin. Giai đoạn 2 tập trung vào quản trị đổi mới và chuyển đổi số.'),   # *
    ('Quy trình xét hồ sơ diễn ra bao lâu?', 'Nhà trường xét hồ sơ trong 5 đến 10 ngày làm việc. Nếu hồ sơ thành công, bạn nhận Thư mời nhập học và bộ phận Tuyển sinh sẽ liên hệ về những thông tin và điều kiện trong thư.'),   # *
    ('Tại sao học chương trình này lại có được tương đương 3 năm kinh nghiệm?', 'Chương trình được xem là tương đương 3 năm làm việc tại doanh nghiệp lớn: học viên được trang bị tư duy chiến lược, năng lực lãnh đạo, nền tảng công nghệ và thực hành cùng chuyên gia doanh nghiệp.'),   # *
    ('Tỉ lệ giáo viên hàn lâm và giáo viên từ Industry?', 'Tỉ lệ 50-50 giữa giáo sư hàn lâm và lãnh đạo doanh nghiệp.'),   # *
    ('Cộng đồng MBA được xây dựng như thế nào?', 'Cộng đồng PSO Connect có hơn 800 học viên và cựu học viên PSO MBA, MBA Talent. Học viên cũng tham gia cộng đồng MBA của Viện ISB với mạng lưới hơn 2000 cựu học viên.'),   # * "PSO Talent Connect" → "PSO Connect" (C12)
    ('Có hỗ trợ gì cho học viên về tiếng Anh không?', 'Có. English Club tổ chức 2 lần mỗi năm, và khóa English for Academic Purposes với 1 giảng viên nước ngoài và 1 giảng viên Việt Nam, kéo dài 20 tuần, học online qua Zoom 2 đến 3 buổi tối mỗi tuần.'),   # *
    ('Có được bảo lưu kết quả học tập không? Bảo lưu trong bao lâu và được bảo lưu bao nhiêu môn?', 'Học viên được bảo lưu kết quả học tập từ 1 kỳ tương đương 3 tháng cho đến tối đa 1 năm. Học viên cần liên hệ Quản lý sinh viên tối thiểu 30 ngày trước khi bắt đầu kỳ học mới để xin bảo lưu kết quả học tập.'),
    ('Nếu thi trượt có được thi lại? Thời gian và chi phí?', 'Chương trình không tổ chức thi lại. Học viên cần tham dự tối thiểu 80% thời lượng lớp học và đạt tối thiểu 50% số điểm; nếu không, học viên đóng phí và học lại môn đó ở kỳ sau, theo tỉ giá tại thời điểm học lại.'),   # *
    ('Có thể đăng ký nhiều hơn hoặc ít hơn môn học so với lịch học của trường không?', 'Học viên có thể đăng ký nhiều môn hơn nếu lịch học không trùng, hoặc ít môn hơn, tuy nhiên nhà trường không khuyến khích.'),   # *
    ('Làm thế nào để đăng ký được chương trình này?', 'Bạn có thể đăng ký tại phần Đăng ký tư vấn trên website, gọi Hotline 0902 893 823, hoặc đến Văn phòng Tuyển sinh, Tầng 4 SIHUB, 123 Trương Định.'),   # * office + hotline = current site values (psomba.com still lists an old address/hotline)
]
F = dict(PSO_MBA_FAQ)
PSO_MBA = {
    'slug': 'pso-mba', 'folder': 'PSO-MBA', 'name': 'PSO MBA', 'brief_tab': '7. PSO MBA', 'logo': 'assets/Logo/PSOMBA.svg',
    'desc': 'Là mô hình đào tạo nhà quản lý trẻ, PSO MBA được chứng nhận bởi Đại học Western Sydney, Australia, xếp hạng #1 đại học ảnh hưởng trên toàn cầu.',
    'cta2': ('Tải Brochure', BROCHURE),
    'side_facts': [('Bằng cấp', 'MBA Western Sydney University'), ('Thời gian học', '2 năm'), ('Hình thức', 'On-campus & Online')],
    'hero': { 'half': True,
        'comment': 'Brief section 1. Visual: the PSO MBA promo video used on psomba.com (Trang-chu/assets/option-2/pso-mba.mp4). EN headline: "Practise management before you are promoted to it." Fact labels are Claude\'s.',
        'video': R + 'Trang-chu/assets/option-2/pso-mba-720.mp4', 'poster': R + 'Trang-chu/assets/option-2/hero-mba.webp',
        # no logo and no eyebrow above the headline (user, 2026-11-25) - the headline names the programme
        'h1': 'PSO MBA\nPurpose. Transform. Impact', 'h1_sm': True,   # brief 2026-11-25; two lines at h2 size so it clears the speaker's face (user, 2026-12-01; the "-" separator became the line break)
        'sub': 'Là mô hình đào tạo nhà quản lý trẻ, PSO MBA được chứng nhận bởi Đại học Western Sydney, Australia, xếp hạng #1 đại học ảnh hưởng trên toàn cầu.',
        'facts': [('Thời gian', '2 năm'), ('Hình thức', 'On-campus & Online'), ('Bằng cấp', 'Bằng MBA Western Sydney University')],
    },
    'form': {'h2': 'Kể mục tiêu của bạn, PSO liên hệ trong 24h.', 'note': FORM_NOTE, 'img': '../assets/pso-mba-graduation.webp',   # WSU graduation group; was advising.avif, which cut off heads (user, 2026-11-25)
             'step2': [  # Claude's - brief gives no step-2 fields for PSO MBA
                 {'id': 'exp', 'label': 'Số năm kinh nghiệm', 'options': ['Dưới 1 năm', '1–3 năm', '3–5 năm', 'Trên 5 năm']},
                 {'id': 'degree', 'label': 'Khối ngành tốt nghiệp', 'options': ['Kinh tế', 'Khối khác']},
                 {'id': 'english', 'label': 'Trình độ tiếng Anh', 'options': ['Chưa có chứng chỉ', 'IELTS dưới 5.5', 'IELTS 5.5–6.0', 'IELTS 6.5 trở lên', 'PTE / TOEFL iBT / Aptis ESOL']},
                 {'id': 'goal', 'label': 'Mục tiêu của bạn'}]},
    'tabs': [
        {'slug': 'tong-quan', 'label': 'Tổng quan', 'teaser': '',
         'comment': 'Landing page /chuong-trinh/pso-mba/ (brief sections 3-12). Local nav (section 2) = the tab sidebar.',
         'blocks': [
            {'type': 'statband', 'eyebrow': 'Chân dung lớp học', 'title': 'Bạn sẽ ngồi cạnh ai?',
             'comment': 'Section 3. Source psomba.com/pso-mba/. ⚠ Confirm the latest figures for the 2027 intake.',
             'stats': [{'n': 200, 'suf': '+', 'show': '200+', 'lb': 'học viên mỗi năm'}, {'n': 26, 'show': '26', 'lb': 'tuổi trung bình'},
                       {'show': '0–5', 'lb': 'năm kinh nghiệm'}, {'n': 60.5, 'dec': 1, 'suf': '%', 'show': '60,5%', 'lb': 'nữ / 39,5% nam'},
                       {'n': 2000, 'suf': '+', 'show': '2.000+', 'lb': 'cựu học viên MBA'}]},
            {'type': 'feats', 'eyebrow': 'Vì sao PSO MBA', 'title': '3 lý do chọn PSO MBA',
             'comment': 'Section 4 (keeps the psomba.com frame). Each reason still needs one concrete proof (figure, project, name); reason 3 has no data yet. Title is Claude\'s.',
             'items': [{'ic': 'layers', 'h': 'Mô hình đào tạo toàn diện', 'p': 'Không chỉ cung cấp kiến thức lý thuyết sâu rộng mà còn trang bị cho học viên những kỹ năng cần thiết để thành công trong môi trường kinh doanh.'},
                       {'ic': 'people', 'h': 'Học với người xuất sắc', 'p': 'Kết nối với 500+ học viên và cựu học viên, cùng 90+ chuyên gia đến từ các tập đoàn đa quốc gia, dưới sự hướng dẫn của đội ngũ giảng viên đạt chuẩn AACSB.'},
                       {'ic': 'star', 'h': 'Xây dựng thương hiệu cá nhân', 'p': 'Định hình và phát triển thương hiệu cá nhân, từ đó mở ra cơ hội thăng tiến trong sự nghiệp.'}]},
            {'type': 'ptable', 'eyebrow': 'Cấu trúc chương trình', 'title': '02 năm - 02 giai đoạn · 10 môn học - 1 dự án kinh doanh', 'more': ('Xem chương trình học', '#chuong-trinh-hoc'),
             'comment': 'Section 5.0 (brief 2026-11-25) as a table (user, 2026-11-25), same layout as psomba.com/pso-mba/chuong-trinh-hoc/; bold = the Practice Component half, as on the source.',
             'phases': [('Giai đoạn 1', 1), ('Giai đoạn 2', 2)],
             'cols': [{'h': 'Nền tảng', 'p': 'Trang bị các khía cạnh nền tảng của quản trị hiện đại',
                       'list': ['Integrated Business Experience', 'Frontiers of Branding', 'Leading for Social Impact + **Growth Mindset for Leadership** (Practice Component)',
                                'Information for Decision Making + **Project Management** (Practice Component)', 'Management Information System + **Data & AI Competency in Business** (Practice Component)',
                                'Strategic Business Management + **Digital Transformation in Business** (Practice Component)', 'English Program (nếu có)'],
                       'notes': ['*Tập trung tối ưu năng lực thực chiến, các học phần Practice Component thuộc chương trình PSO Executive được dẫn dắt bởi những chuyên gia đến doanh nghiệp lớn và tập đoàn đa quốc gia, tập trung vào kỹ năng giải quyết vấn đề thực tế.']},
                      {'h': 'Quản trị đổi mới trong kinh doanh', 'p': 'Trang bị nền tảng quản trị đổi mới trong kinh doanh. Làm chủ xu thế chuyển đổi số',
                       'list': ['Business Operations and Logistics', 'Innovation through Digital Technology', 'Innovation, Creativity and Foresight', 'Business Analytics in Practice'],
                       'notes': ['Các môn học có thể thay đổi theo sự điều chỉnh của Đại học Western Sydney:'],
                       'em': ['*Leading Contemporary Organisation', '*Environmental Management: A Business Perspective', '*Project Management']},
                      {'h': 'Giải quyết vấn đề trong doanh nghiệp', 'p': 'Đưa ra các giải pháp kinh doanh đổi mới sáng tạo để giải quyết các vấn đề thực tiễn.',
                       'list': ['PSO MBA Business Project A', 'PSO MBA Business Project B']}]},
            {'type': 'band', 'style': 'global', 'title': 'Lộ trình chuyển tiếp', 'ps': ['Khám phá lộ trình du học chuyển tiếp PSO Global'],
             'acts': [('Xem thêm', R + 'Chuong-trinh/PSO-Global/index.html', 'light')], 'comment': 'Section 5.0 "LỘ TRÌNH CHUYỂN TIẾP" → PSO Global page.'},
            {'type': 'lecturers', 'eyebrow': 'Giảng viên', 'title': 'Giảng viên, khách mời', 'tag': 'PSO MBA', 'max': 8,
             'comment': 'Section 6. Cards from Giang-vien PEOPLE tagged "PSO MBA" (programme tags there are sample values).'},
            {'type': 'stories', 'eyebrow': 'Hành trình PSO MBA', 'title': 'Từ lớp học đến chức danh mới', 'tag': 'PSO MBA', 'tagcls': 'tag-p-mba',
             'names': ['Phạm Đức Huy', 'Bùi Việt Phương', 'Nguyễn Anh Thủy Tiên'], 'more': ('Xem tất cả câu chuyện', R + 'Cau-chuyen-hoc-vien/index.html?chuong-trinh=pso-mba'),
             'comment': 'Section 7. Brief example Mai Phương My (Generali) has no story on file yet - these three come from Cau-chuyen-hoc-vien STORIES. Before/after titles: not in the data yet.'},
            {'type': 'videos', 'eyebrow': 'Vì sao nên học MBA', 'title': 'Ba góc nhìn trước khi bạn quyết định',
             'comment': 'Section 8. Only TS. Lý Quí Trung\'s post carries a YouTube ID (wT5f5YuWZMk); the other two open the original psomba.com posts (links kept as the brief asks). Title is Claude\'s.',
             'items': [{'h': '"Cử nhân là đi xe đạp, MBA là chạy xe máy"', 'who': 'TS. Lý Quí Trung', 'yt': 'wT5f5YuWZMk', 'img': 'https://psomba.com/wp-content/uploads/2023/04/photo_2023-04-26_14-02-56.jpg'},
                       {'h': 'Thạc sĩ Kinh doanh và "Đạo" MBA', 'who': 'CEO PNJ Lê Trí Thông', 'url': 'https://psomba.com/thac-si-kinh-doanh-mba-hoc-mba-ceo-pnj-le-tri-thong/', 'img': 'https://psomba.com/wp-content/uploads/2023/04/photo_2023-04-26_14-02-57.jpg'},
                       {'h': '"MBA mở ra một hành trình mới"', 'who': 'Shark Thái Vân Linh', 'url': 'https://psomba.com/shark-thai-van-linh-mba-mo-ra-mot-hanh-trinh-moi/', 'img': 'https://psomba.com/wp-content/uploads/2023/04/photo_2023-04-26_14-02-54.jpg'}]},
            {'type': 'intakes', 'eyebrow': 'Tuyển sinh', 'title': '4 kỳ nhập học mỗi năm - không phải chờ cả năm.', 'rows': [('Hạn nộp hồ sơ', PH), ('Kỳ nhập học', PH)],
             # 2026-11-26 (user): labels and rows as the brief's "Thời gian tuyển sinh" table; "Kỳ gần nhất" badge from 'start' replaces the note
             'kn': False, 'labels': {1: 'Tháng 01/2027', 4: 'Tháng 04/2027', 7: 'Tháng 07/2027', 10: 'Tháng 10/2027'},
             'start': {1: '2027-01-09', 4: '2027-04-03', 7: '2027-07-03', 10: '2027-10-02'},
             'per': {1: [('Hạn nộp hồ sơ', '31/12/2026'), ('Nhập học (dự kiến)', '09/01/2027')], 4: [('Hạn nộp hồ sơ', '26/03/2027'), ('Nhập học (dự kiến)', '03/04/2027')],
                     7: [('Hạn nộp hồ sơ', '25/06/2027'), ('Nhập học (dự kiến)', '03/07/2027')], 10: [('Hạn nộp hồ sơ', '24/09/2027'), ('Nhập học (dự kiến)', '02/10/2027')]},
             'more': ('Xem điều kiện tuyển sinh', '#tuyen-sinh'), 'fact_styles': ['wash', 'blue'],
             'comment': 'Section 9. 2027 dates from psomba.com/pso-mba/tuyen-sinh/ (2026-11-09; the source writes "03/07//2027", typo fixed).',
             'facts': [('Điều kiện', 'Cử nhân khối Kinh tế; khối khác bạn sẽ học thêm Pre-MBA (4 môn, 3 tháng)'), ('Điều kiện Tiếng Anh', 'IELTS Academic 5.5 ở năm 1 và IELTS Academic 6.5 ở năm 2')]},
            {'type': 'cards', 'eyebrow': 'Học phí & Vay học', 'title': 'Chủ động tài chính cho 2 năm học',
             'comment': 'Section 10 (2 cards). Sources psomba.com/pso-mba/hoc-phi-hoc-bong/, /tra-gop-hoc-mba/. Title is Claude\'s.',
             'items': [{'eb': 'Học phí toàn khóa', 'big': '396.000.000', 'unit': 'đ', 'acts': [('Xem học phí & học bổng', '#hoc-phi-hoc-bong', 'secondary')]},
                       {'eb': 'Trả góp 0% lãi suất', 'style': 'peri', 'big': '11.000.000', 'unit': 'đ/tháng', 'ps': ['Trả góp 0% lãi suất qua EduFin – Shinhan Bank, tối đa 36 tháng, từ 11.000.000đ/tháng'], 'acts': [('Xem chính sách vay học', '#vay-hoc', 'light')]}]},   # CTA label from brief 10.0
            NETS,
            {'type': 'faq', 'eyebrow': 'FAQ', 'title': 'Câu hỏi thường gặp', 'items': PSO_MBA_FAQ[:5], 'more': ('Xem tất cả câu hỏi', '#faqs'),
             'comment': 'Section 12: first 5 questions of tab 9.5. FAQPage schema in <head>.'},
         ]},
        {'slug': 'chuong-trinh-hoc', 'label': 'Chương trình học', 'teaser': '2 giai đoạn, phương pháp PSO, hình thức học',
         'h2': '2 năm, học để giải vấn đề thật của doanh nghiệp.', 'comment': 'Sub-page 9.1 /chuong-trinh/pso-mba/chuong-trinh-hoc/',
         'blocks': [
            {'type': 'phases', 'eyebrow': 'Cấu trúc 2 giai đoạn', 'comment': '9.1.2 - source psomba.com/pso-mba/hoc-phi-hoc-bong/',
             'items': [{'eb': 'Giai đoạn 1', 'h': 'Tại Viện ISB'},
                       {'eb': 'Giai đoạn 2', 'alt': True, 'h': 'Học tiếp tại ISB hoặc chuyển tiếp sang trường đối tác', 'p': 'Học phí theo từng trường tại thời điểm chuyển.', 'list': ['Monash University', 'University of Waikato', 'Western Sydney University']}]},
            {'type': 'cards', 'eyebrow': 'Danh sách môn học', 'title': 'Môn học theo giai đoạn',
             'comment': '9.1.3 - subjects from psomba.com/pso-mba/chuong-trinh-hoc/ (2026-11-09): 02 năm · 02 giai đoạn · 10 môn học · 01 Dự án Kinh doanh.',
             'cols': 3,
             'items': [{'eb': 'Giai đoạn 1 · Nền tảng', 'ps': ['Trang bị các khía cạnh nền tảng của quản trị hiện đại'],
                        'list': ['Integrated Business Experience', 'Frontiers of Branding', 'Leading for Social Impact + Growth Mindset for Leadership (Practice Component)',
                                 'Information for Decision Making + Project Management (Practice Component)', 'Management Information System + Data & AI Competency in Business (Practice Component)',
                                 'Strategic Business Management + Digital Transformation in Business (Practice Component)', 'English Program (nếu có)']},
                       {'eb': 'Giai đoạn 2 · Quản trị đổi mới trong kinh doanh', 'ps': ['Trang bị nền tảng quản trị đổi mới trong kinh doanh. Làm chủ xu thế chuyển đổi số'],
                        'list': ['Business Operations and Logistics', 'Innovation through Digital Technology', 'Innovation, Creativity and Foresight', 'Business Analytics in Practice']},
                       {'eb': 'Giải quyết vấn đề trong doanh nghiệp', 'ps': ['Đưa ra các giải pháp kinh doanh đổi mới sáng tạo để giải quyết các vấn đề thực tiễn.'],
                        'list': ['PSO MBA Business Project A', 'PSO MBA Business Project B']}],
             'note': '*Tập trung tối ưu năng lực thực chiến, các học phần Practice Component thuộc chương trình PSO Executive được dẫn dắt bởi những chuyên gia đến doanh nghiệp lớn và tập đoàn đa quốc gia, tập trung vào kỹ năng giải quyết vấn đề thực tế. Các môn học có thể thay đổi theo sự điều chỉnh của Đại học Western Sydney: Leading Contemporary Organisation · Environmental Management: A Business Perspective · Project Management.'},
            {'type': 'cards', 'eyebrow': 'Phương pháp PSO', 'cols': 1, 'comment': '9.1.4 - methods from psomba.com/pso-mba/chuong-trinh-hoc/ (Phương pháp học tập).',
             'items': [{'style': 'royal', 'h': 'Problem Solving in Organisation', 'ps': ['Học viên thực hành ra quyết định như một nhà quản lý thực thụ trên vấn đề của chính doanh nghiệp mình.', 'Phương pháp học tập:'], 'list': ['**Case study:** Học tập từ tình huống thực tế do chính các học viên hoặc doanh nghiệp đang gặp phải', '**Project-based learning:** Tham gia trực tiếp các dự án được hướng dẫn bởi các giáo sư với bề dày kinh nghiệm trong lĩnh vực giảng dạy', '**Mô hình mô phỏng:** Học tập thông qua mô hình giả lập nhằm nâng cao kỹ năng đưa ra quyết định, design-thinking và kỹ năng chiến lược']}]},
            {'type': 'cards', 'eyebrow': 'Hình thức & địa điểm', 'comment': '9.1.5',
             'items': [{'eb': 'Hình thức', 'h': 'On-campus & Online'}, {'eb': 'Cơ sở học', 'h': 'Các cơ sở của Viện ISB', 'ps': ['Môi trường giáo dục hiện đại và năng động, đạt tiêu chuẩn quốc tế đảm bảo đáp ứng các tiêu chí học tập của học viên. Các cơ sở tọa lạc tại trung tâm giúp học viên thuận tiện di chuyển, phục vụ nhu cầu học tập.']}]},
            {'type': 'band', 'eyebrow': 'Bước tiếp theo', 'title': 'Xem toàn bộ lộ trình trong brochure', 'comment': '9.1.6 CTA: Tải Brochure · Đăng ký tư vấn. Title is Claude\'s.',
             'acts': [('Tải Brochure', BROCHURE, 'secondary', 'dl'), ('Đăng ký tư vấn', '#dang-ky', 'primary')]},
         ]},
        {'slug': 'tuyen-sinh', 'label': 'Tuyển sinh', 'teaser': 'Điều kiện, lịch nhập học, hồ sơ 8 món',
         'h2': 'Điều kiện tuyển sinh', 'comment': 'Sub-page 9.2 /chuong-trinh/pso-mba/tuyen-sinh/ - source psomba.com/pso-mba/tuyen-sinh/',
         'blocks': [
            {'type': 'cards', 'eyebrow': 'Điều kiện học vấn', 'comment': '9.2.2 (2 parallel cards)',
             'items': [{'eb': 'Lựa chọn 1', 'h': 'Cử nhân khối Kinh tế', 'ps': ['Cử nhân khối Kinh tế từ trường được Western Sydney công nhận, hoặc']},
                       {'eb': 'Lựa chọn 2', 'h': 'Cử nhân khối khác + Pre-MBA', 'ps': ['Cử nhân khối khác + hoàn thành Pre-MBA trong 3 tháng:'], 'list': ['Principles of Marketing', 'Principles of Management', 'Principles of Finance', 'Principles of Economics']}]},
            {'type': 'cards', 'eyebrow': 'Điều kiện tiếng Anh', 'comment': '9.2.3 + link to the Cẩm nang article "Học thạc sĩ cần IELTS bao nhiêu?"',
             'items': [{'eb': 'Năm 1', 'big': '5.5', 'unit': 'IELTS Academic', 'ps': ['Không kỹ năng nào dưới 5.0']},
                       {'eb': 'Năm 2', 'big': '6.5', 'unit': 'IELTS Academic', 'ps': ['Không kỹ năng nào dưới 6.0']}],
             'note': '*Vui lòng liên hệ bộ phận Tuyển sinh để biết thêm thông tin chi tiết. <a class="link" href="' + R + 'Cam-nang/bai-viet.html?bai=hoc-thac-si-can-ielts-bao-nhieu">Học thạc sĩ cần IELTS bao nhiêu?</a>'},
            {'type': 'table', 'eyebrow': 'Lịch tuyển sinh', 'cols': ['Kỳ', 'Hạn nộp hồ sơ', 'Nhập học'],
             'comment': '9.2.4 table, 2027 dates from psomba.com/pso-mba/tuyen-sinh/ (same as the overview timeline).',
             'rows': [['Kỳ 01', '31/12/2026', '09/01/2027 (dự kiến)'], ['Kỳ 04', '26/03/2027', '03/04/2027 (dự kiến)'], ['Kỳ 07', '25/06/2027', '03/07/2027 (dự kiến)'], ['Kỳ 10', '24/09/2027', '02/10/2027 (dự kiến)']]},
            {'type': 'checks', 'eyebrow': 'Hồ sơ nhập học', 'title': 'Đánh dấu từng món khi bạn chuẩn bị xong', 'print': True,
             'comment': '9.2.5 (printable checklist). Title is Claude\'s.',
             'items': ['Đơn đăng ký nhập học', 'Bằng Đại học (bản sao + dịch công chứng)', 'Bảng điểm Đại học (bản sao + dịch công chứng)', 'Chứng chỉ ngoại ngữ (sao công chứng)',
                       'Giấy tờ tùy thân (sao công chứng)', '2 ảnh 4×6 (trong 1 năm, ghi thông tin mặt sau)', 'Sơ yếu lý lịch có xác nhận địa phương', 'Giấy khám sức khỏe tổng quát']},
            {'type': 'hsteps', 'eyebrow': 'Quy trình nhập học', 'comment': '9.2.6 - steps taken from the psomba.com/pso-mba/faqs/ answers "Quy trình xét hồ sơ diễn ra bao lâu?" and "Làm thế nào để đăng ký được chương trình này?" (2026-11-09).',
             'items': [('Đăng ký', 'Đăng ký trên website tại phần Đăng ký tư vấn hoặc liên hệ Văn phòng Tuyển sinh', 'form'), ('Xét hồ sơ', 'Nhà trường xét duyệt trong 5 đến 10 ngày làm việc', 'review'),
                       ('Nhận Thư mời\nnhập học', 'Nếu hồ sơ thành công', 'letter'), ('Tư vấn điều kiện\nnhập học', 'Bộ phận Tuyển sinh liên hệ về những thông tin và điều kiện trong Thư mời nhập học', 'chat')]},
            {'type': 'band', 'eyebrow': 'Nộp hồ sơ', 'title': 'Nộp hồ sơ / Đăng ký tư vấn', 'comment': '9.2.7', 'ps': ['Nơi nộp: Văn phòng tuyển sinh, Tầng 4 SIHUB, 123 Trương Định'],
             'acts': [('Đăng ký tư vấn', '#dang-ky', 'primary')]},
         ]},
        {'slug': 'hoc-phi-hoc-bong', 'label': 'Học phí & Học bổng', 'teaser': '396.000.000đ và 5 loại học bổng',
         'h2': '396 triệu cho cả khóa với các hình thức chi trả đa dạng',
         'sub': 'Lộ trình trả chậm 11.000.000 VNĐ/tháng trong vòng 36 tháng. <a class="link" href="#vay-hoc" data-go="vay-hoc">Xem thêm</a>',
         'comment': 'Sub-page 9.3. Headline only valid once scholarships are confirmed for the 2027 intake.',
         'blocks': [
            {'type': 'cards', 'eyebrow': 'Học phí', 'cols': 2,
             'comment': '9.3.2 as 4 cards in a 2x2 grid (user, 2026-11-09). ⚠ The source page mixes PSO MBA fees with PSO Global phase-1 fees for 3 universities - admissions must separate them before rewriting.',
             'items': [{'eb': 'Toàn khóa (2025–2026)', 'big': '396.000.000', 'unit': 'đ', 'style': 'royal'},
                       {'eb': 'Giai đoạn 1 tại ISB · Western Sydney (MBA)', 'big': '198.000.000', 'unit': 'đ'},
                       {'eb': 'Giai đoạn 1 tại ISB · Waikato (Master of Management)', 'big': '132.000.000', 'unit': 'đ'},
                       {'eb': 'Giai đoạn 1 tại ISB · Monash', 'big': '165.000.000', 'unit': 'đ'}]},
            {'type': 'cards', 'eyebrow': 'Học bổng', 'title': '5 loại học bổng dành cho các cá nhân xuất sắc', 'cols': 3, 'numbered': True,
             'comment': '9.3.3 ⚠ Values of the first 4 are not on psomba.com either (still needed). English scholarship value from psomba.com/pso-mba/hoc-phi-hoc-bong/ (2026-11-09): "từ 12 – 60 triệu".',
             'items': [{'eb': 'Đầu vào', 'h': 'Cử nhân xuất sắc', 'ps': ['GPA ≥ 8.0 từ trường Đại học TOP', 'Giá trị: ' + PH]},
                       {'eb': 'Đầu vào', 'h': 'Alumni', 'ps': ['Tốt nghiệp ISB/UEH, IELTS ≥ 5.5', 'Giá trị: ' + PH]},
                       {'eb': 'Trong khóa', 'h': 'High Distinction', 'ps': ['Top 5% học viên, điểm ≥ 85%', 'Giá trị: ' + PH]},
                       {'eb': 'Trong khóa', 'h': "Dean's Award", 'ps': ['GPA ≥ 85%, tất cả môn ≥ 85%', 'Giá trị: ' + PH]},
                       {'eb': 'Tiếng Anh', 'h': 'Học bổng Tiếng Anh', 'ps': ['IELTS Academic ≥ 6.5', 'Giá trị học bổng từ 12 – 60 triệu.']}]},
            {'type': 'cards', 'eyebrow': 'Thanh toán', 'cols': 1, 'comment': '9.3.4 + link to 9.4 Vay học',
             'items': [{'ps': ['Học phí toàn khóa là 396,000,000 VNĐ được đóng hàng tháng theo chính sách trả góp.', 'Lộ trình trả chậm 11.000.000 VNĐ/tháng trong vòng 36 tháng.', '*Lưu ý: Mức học phí chương trình học có thể theo kỳ nhập học/theo năm.'], 'acts': [('Xem cách vay 0% lãi suất', '#vay-hoc', 'primary')]}]},
         ]},
        {'slug': 'vay-hoc', 'label': 'Vay học thạc sĩ', 'teaser': '0% lãi suất, tối đa 36 tháng',
         'h2': 'Học trước, trả dần trong 36 tháng - 0% lãi suất.', 'sub': 'Trả góp học phí qua thẻ tín dụng EduFin – Shinhan Bank, từ 11.000.000đ/tháng.',
         'comment': 'Sub-page 9.4 - source psomba.com/tra-gop-hoc-mba/. ⚠ Almost identical to the PSO Global loan page → recommend one shared page (C10): Vay-hoc-thac-si/.',
         # brief 9.4.1-9.4.6 in full (user, 2026-11-09: the short link-out band did not match the brief) - icons, slider, checklist, stepper, contact
         'blocks': [
            {'type': 'feats', 'eyebrow': 'Điều kiện', 'numbered': False, 'cols': 4, 'comment': '9.4.2. "Hạn mức 1 năm học phí" from pso-global.com/vay-hoc-mba/.',
             'items': [{'ic': 'percent', 'h': '0% lãi suất', 'p': 'Không phí thường niên, không phí phát hành thẻ'}, {'ic': 'doc', 'h': 'Không cần chứng minh thu nhập'},   # first two merged into one card (user, 2026-11-09) - matches the brief's "4 icon"
                       {'ic': 'lock', 'h': 'Học phí cố định suốt chương trình'}, {'ic': 'chart', 'h': 'Hạn mức tối đa bằng học phí 1 năm'}]},
            {'type': 'calc', 'eyebrow': 'Ví dụ trả góp', 'title': 'Kéo để xem số tiền mỗi tháng', 'fee': 396000000, 'fee_show': '396.000.000đ', 'min': 12, 'max': 36, 'value': 36,
             'facts': ['Kỳ hạn tiêu chuẩn 24 tháng; tối đa 36 tháng; từ 11.000.000đ/tháng'],
             # note "Minh họa: …" removed (user, 2026-11-26)   # ⚠ official formula from finance still missing - placeholder removed (user, 2026-11-25)
             'comment': '9.4.3 slider. ⚠ The formula must come from finance - this divides the fee by the months (396.000.000 ÷ 36 = 11.000.000, matching the brief).'},
            {'type': 'checks', 'eyebrow': 'Hồ sơ', 'items': LOAN_FACTS_DOC, 'comment': '9.4.4'},
            {'type': 'hsteps', 'eyebrow': 'Quy trình 5 bước', 'comment': '9.4.5',
             'items': [('Nộp hồ sơ',), ('Ngân hàng thẩm định',), ('Thông báo phê duyệt',), ('Nhận thẻ, thanh toán học phí',), ('Trả góp hằng tháng',)]},
            {'type': 'band', 'style': 'royal', 'eyebrow': 'Hỗ trợ tài chính', 'title': 'Liên hệ hỗ trợ tài chính', 'ps': ['Hotline 0938 154 962 · Finsupport@pso.edu.vn'], 'comment': '9.4.6',
             'acts': [('Gọi hỗ trợ tài chính', 'tel:0938154962', 'light'), ('Trang Vay học thạc sĩ', R + 'Vay-hoc-thac-si/index.html', 'glass')]},
         ]},
        {'slug': 'faqs', 'label': 'FAQs', 'teaser': '14 câu hỏi về chương trình, tuyển sinh, tài chính',
         'h2': 'Câu hỏi thường gặp', 'comment': 'Sub-page 9.5 - grouped Chương trình / Tuyển sinh / Tài chính (brief). Longer answers → Cẩm nang. Headline is Claude\'s.',
         'blocks': [
            {'type': 'faq', 'groups': [
                ('Chương trình', [(q, a) for q, a in PSO_MBA_FAQ if q not in ('Học phí toàn khóa là bao nhiêu?', 'Quy trình xét hồ sơ diễn ra bao lâu?', 'Làm thế nào để đăng ký được chương trình này?')]),
                ('Tuyển sinh', [(q, F[q]) for q in ['Quy trình xét hồ sơ diễn ra bao lâu?', 'Làm thế nào để đăng ký được chương trình này?']]),
                ('Tài chính', [(q, F[q]) for q in ['Học phí toàn khóa là bao nhiêu?']])]},
            {'type': 'band', 'title': 'Chưa thấy câu trả lời bạn cần?', 'ps': ['Đọc thêm trong Cẩm nang học thạc sĩ hoặc hỏi trực tiếp tư vấn viên.'],
             'acts': [('Cẩm nang học thạc sĩ', R + 'Cam-nang/index.html', 'secondary'), ('Đăng ký tư vấn', '#dang-ky', 'primary')], 'comment': 'Claude\'s close for the FAQ tab.'},
         ]},
        # links out to the assessment tool (its own page) - one band only
        {'slug': 'danh-gia-nang-luc-quan-ly', 'label': 'Đánh giá năng lực quản lý', 'teaser': 'Biết mức quản lý của bạn trước khi học',
         'h2': 'Bạn đã sẵn sàng cho bước chuyển từ chuyên viên giỏi thành nhà quản lý chưa?', 'comment': 'Sub-page 9.6. ⚠ The tool runs at management-assessment.psomba.com - keep its DNS until it moves (C18). 9.6.2 is missing from the brief.',
         'blocks': [
            {'type': 'figs', 'cols': 3, 'cards': True, 'items': [{'v': '7–9', 'l': 'Phút hoàn thành'}, {'v': '20', 'l': 'Câu hỏi tình huống'}, {'v': '4', 'l': 'Tầng chẩn đoán'}], 'comment': '9.6.1 figures'},
            {'type': 'band', 'style': 'royal', 'eyebrow': 'Công cụ đánh giá', 'title': 'Làm bài đánh giá năng lực quản lý',
             'ps': ['Công cụ chẩn đoán nghề nghiệp giúp bạn nhìn rõ ưu tiên phát triển, năng lực quản trị hiện tại, và lộ trình phù hợp cho giai đoạn tiếp theo - trước khi bàn đến chuyện chọn chương trình học nào.'],
             'acts': [('Làm bài đánh giá', 'https://management-assessment.psomba.com/', 'light')]},
         ]},
    ],
}

# =====================================================================
# MBA TALENT - brief tab "8. MBA Talent"
# =====================================================================
TALENT_FAQ = [
    ('Khóa học kéo dài bao lâu?', '2 năm, 10 môn và 1 dự án tốt nghiệp.'),
    ('Học trực tiếp hay online?', 'Kết hợp, ưu tiên học trực tiếp.'),
    ('Lớp bao nhiêu người?', 'Trung bình 40–45 học viên.'),
    ('Có bảo lưu được không?', '1 lần, tối đa 1 năm; sau đó chuyển sang chương trình MBA khác tại ISB.'),
    ('Bằng do ai cấp?', 'Đại học Western Sydney (Úc), kèm Chứng nhận hoàn thành của Viện PSO.'),
    ('Không có người đề cử thì sao?', PH),
]
TALENT_STEPS = [('Tham dự Info Session',), ('Tìm hiểu chương trình',), ('Kiểm tra lịch thi tiếng Anh (iPT/PT)',), ('Gửi form đề cử/giới thiệu cho người giới thiệu',),
                ('Thu thư giới thiệu chính thức (ký, đóng dấu)',), ('Hoàn thành đơn ứng tuyển online trước hạn',), ('Gửi email xác nhận',)]
TALENT_DL = [{'style': 'wash', 'eb': 'Tài liệu ứng tuyển', 'h': '2 file cần tải', 'ps': ['Gửi form đề cử cho người giới thiệu, rồi nộp đơn ứng tuyển trước hạn.'],
              'acts': [('Form đề cử', '#', 'secondary', 'dl'), ('Đơn ứng tuyển PDF', '#', 'primary', 'dl')]}]
MBA_TALENT = {
    'slug': 'mba-talent', 'folder': 'MBA-Talent', 'name': 'MBA Talent', 'brief_tab': '8. MBA Talent', 'logo': 'assets/Logo/MBATALENT-ngang-mau.svg',
    'desc': 'MBA Talent là chương trình học bổng thường niên của Viện ISB và Đại học Western Sydney dành cho quản lý cấp trung: học bổng 25%, 50% hoặc 100% học phí.',
    'cta2': ('Tải thông tin', TALENT_LEAFLET),   # label 'Tải thông tin' (user, 2026-11-25)
    'side_facts': [('Bằng cấp', 'MBA Western Sydney University'), ('Thời gian học', '2 năm'), ('Hình thức', 'Kết hợp,\nưu tiên học trực tiếp')],   # \n = line break (user, 2026-11-25)   # from the FAQ (11.4)
    'hero': { 'half': True,
        'comment': 'Brief section 1. Visual: MBA Challenge moment - Final Challenge meditation photo from mbatalent.edu.vn (no climbing photo on the site). EN: "An MBA scholarship for managers their companies already trust." Add a deadline countdown once the 2027 calendar exists. Fact labels are Claude\'s, values from the sub.',
        'img': '../assets/mba-talent-graduation.webp', 'pos': '50% 62%',   # UEH x Western Sydney graduation 2026 group photo (user, 2026-11-25); was the Final Challenge meditation photo
        'eyebrow': 'MBA Talent',
        'h1': 'Học bổng MBA cho người\ndoanh nghiệp đã tin tưởng.', 'h1_sm': True,   # 46px in the half-width hero (user, 2026-12-08)
          # \n = line break before "doanh nghiệp" (user, 2026-11-25)
        'sub': 'MBA Talent là chương trình học bổng thường niên của Viện ISB và Đại học Western Sydney dành cho quản lý cấp trung: học bổng 25%, 50% hoặc 100% học phí, 3 vòng tuyển chọn, mỗi năm một kỳ.',
        'facts': [('Học bổng', '25% · 50% · 100% học phí'), ('Tuyển chọn', '3 vòng đánh giá'), ('Tuyển sinh', '1 kỳ/1 năm')],   # values reworded (user, 2026-11-25)
    },
    'form': {'h2': 'Kể mục tiêu của bạn, PSO liên hệ trong 24h.', 'note': FORM_NOTE, 'img': '../assets/mba-talent-class.webp',
             'step2': [  # brief section 12: học vấn, tiếng Anh, chức vụ, kinh nghiệm (options are Claude's)
                 {'id': 'degree', 'label': 'Học vấn', 'options': ['Cử nhân khối Kinh tế', 'Cử nhân khối khác', 'Thạc sĩ']},
                 {'id': 'english', 'label': 'Tiếng Anh', 'options': ['Chưa có chứng chỉ', 'IELTS dưới 6.5', 'IELTS 6.5 trở lên']},
                 {'id': 'title', 'label': 'Chức vụ', 'options': ['Trưởng nhóm', 'Quản lý cấp trung', 'Quản lý cấp cao', 'Khác']},
                 {'id': 'exp', 'label': 'Kinh nghiệm', 'options': ['Dưới 5 năm', '5–10 năm', 'Trên 10 năm']}]},
    'tabs': [
        {'slug': 'tong-quan', 'label': 'Tổng quan', 'teaser': '',
         'comment': 'Landing page /chuong-trinh/mba-talent/ (brief sections 3-11). Local nav (section 2) = the tab sidebar.',
         'blocks': [
            {'type': 'alumni', 'eyebrow': 'Học viên MBA Talent đến đâu', 'title': 'Họ đang dẫn dắt ở những doanh nghiệp này',
             'comment': 'Section 3: 10 profiles from mbatalent.edu.vn (photos in assets/talent). Current titles from the same site; brief asks to confirm each. Title is Claude\'s.',
             'items': [{'n': 'Lợi Quế Thanh', 'role': 'BNPL Product and Sales Lead', 'co': 'Home Credit', 'img': 'loi-que-thanh.jpg'},
                       {'n': 'Trần Thị Như Hảo', 'role': 'Sales Planning & Compensation Analysis A.Manager', 'co': 'Home Credit', 'img': 'tran-thi-nhu-hao.jpg'},
                       {'n': 'Đỗ Đức Trí Nhân', 'role': 'Demand Planning Lead', 'co': 'Nestlé', 'img': 'do-duc-tri-nhan.jpg'},
                       {'n': 'Phạm Hằng', 'role': 'Senior Quality Manager', 'co': 'adidas', 'img': 'pham-hang.jpg'},
                       {'n': 'Phạm Thái Tuấn', 'role': 'Marketing Manager', 'co': 'Nestlé', 'img': 'pham-thai-tuan.jpg'},
                       {'n': 'Nguyễn Thanh Tâm', 'role': 'Head of Sales - Electronics Chain and E-commerce', 'co': 'Samsung', 'img': 'nguyen-thanh-tam.jpg'},
                       {'n': 'Phạm Thị Ánh Hồng', 'role': 'Senior FW Flyknit Programmer', 'co': 'Nike', 'img': 'pham-thi-anh-hong.jpg'},
                       {'n': 'Bùi Quang Minh', 'role': 'Transport Manager', 'co': 'Medlog', 'img': 'bui-quang-minh.jpg'},
                       {'n': 'Trương Vĩnh Hoàng Tân', 'role': 'Sport Marketing Manager', 'co': 'Nestlé', 'img': 'truong-vinh-hoang-tan.jpg'},
                       {'n': 'Nguyễn Mạnh Cường', 'role': 'Strategy Director', 'co': 'PMAX', 'img': 'nguyen-manh-cuong.jpg'}]},
            {'type': 'feats', 'eyebrow': 'Ai phù hợp', 'title': 'Dành cho những nhà quản lý đã sẵn sàng',
             'comment': 'Section 4. ⚠ Admissions page says 5 years, curriculum page says 5-10 years - pick one wording.',
             'items': [{'ic': 'calendar', 'h': 'Từ 5 năm kinh nghiệm', 'p': 'Trong đó ≥ 3 năm quản lý'},
                       {'ic': 'award', 'h': 'Được đề cử', 'p': 'Từ doanh nghiệp đối tác ISB, cựu học viên MBA Talent, hoặc lãnh đạo cấp cao công ty'},
                       {'ic': 'globe', 'h': 'IELTS Academic 6.5', 'p': 'Mọi kỹ năng trên 6.0'}]},
            {'type': 'cards', 'eyebrow': 'Mô hình đào tạo', 'title': 'Nền tảng học thuật, bản lĩnh thực tiễn', 'more': ('Xem chương trình học', '#chuong-trinh-hoc'),
             'comment': 'Section 5 (2 columns Academic | Challenge). Source mbatalent.edu.vn/chuong-trinh-hoc-mba-talent/; photos from the same page.',
             'items': [{'img': '../assets/mba-talent-simulation.webp', 'eb': 'MBA Academic', 'h': '10 môn + dự án tốt nghiệp PSO Business Project',
                        'ps': ['Hệ thống kiến thức quản trị chuẩn quốc tế từ Western Sydney University, khép lại bằng dự án tốt nghiệp áp dụng trực tiếp vào doanh nghiệp.']},   # photo + desc (user, 2026-11-25)
                       {'img': '../assets/mba-talent-simulation-table.webp', 'eb': 'MBA Challenge', 'h': 'Thử thách theo ngành + Final Challenge',
                        'ps': ['Thử thách theo ngành (Marketing, Tài chính, Nhân sự, Hệ thống thông tin) + Final Challenge rèn sức bền thể chất và tinh thần (thiền, leo núi)']}],
             'note': '**Đánh giá:** bài đánh giá tư duy và phỏng vấn tiềm năng lãnh đạo đầu vào; lãnh đạo doanh nghiệp đánh giá hành vi sau vòng Semi-final và Final'},
            {'type': 'plans', 'eyebrow': 'Học bổng', 'title': '3 mức học bổng', 'note': '(Học phí gốc 396.000.000đ)', 'more': ('Xem học phí & học bổng', '#hoc-phi-hoc-bong'),
             'comment': 'Section 6 (3 cards, the Vay học "plan" card). ⚠ Confirm the 2027 scholarship levels. Title is Claude\'s.',
             'items': [{'h': 'Toàn phần 100%', 'lb': 'Học viên đóng', 'val': '0', 'unit': 'đ', 'feat': True},
                       {'h': 'Bán phần 50%', 'lb': 'Còn', 'val': '198.000.000', 'unit': 'đ'},
                       {'h': '25%', 'lb': 'Còn', 'val': '297.000.000', 'unit': 'đ'}]},
            {'type': 'steps', 'eyebrow': 'Quy trình ứng tuyển', 'title': '7 bước ứng tuyển', 'items': TALENT_STEPS, 'side': TALENT_DL,
             'comment': 'Section 7 (vertical stepper). ⚠ Confirmation email on the site is pso@isb.edu.vn vs admission@pso.edu.vn - unify. Replace the Google Form with an internal form.'},
            {'type': 'hsteps', 'eyebrow': 'Lịch tuyển sinh', 'title': 'Khóa 2027', 'items': [('Nhận hồ sơ', PH), ('Hạn nộp', PH), ('Thi tuyển', PH), ('Khai giảng', PH), ('Học', PH)],
             'comment': 'Section 8 timeline. ⚠ Khóa 2026: nhận hồ sơ 09/2025–03/2026, hạn 31/03/2026, thi tuyển 04–05/2026, khai giảng 06/2026, học 07/2026. Stage names follow 2026; dates needed for 2027.'},
            {'type': 'lecturers', 'eyebrow': 'Giảng viên', 'title': 'Giảng viên MBA Talent', 'tag': 'MBA Talent', 'max': 8,
             'comment': 'Section 9: Giang-vien PEOPLE tagged "MBA Talent" (sample tags - only 4 so far; brief wants 6-8).'},
            {'type': 'stories', 'eyebrow': 'Gặp gỡ MBA Talent', 'title': 'Từ học viên đến người dẫn dắt', 'tag': 'MBA Talent', 'tagcls': 'tag-p-talent',
             'names': ['Phạm Thái Tuấn', 'Lợi Quế Thanh', 'Bùi Quang Minh'], 'more': ('Xem tất cả câu chuyện', R + 'Cau-chuyen-hoc-vien/index.html?chuong-trinh=mba-talent'),
             'comment': 'Section 10 - brief example Phạm Thái Tuấn first. Title is Claude\'s.'},
            {'type': 'faq', 'eyebrow': 'FAQ', 'title': 'Câu hỏi thường gặp', 'items': TALENT_FAQ[:5], 'more': ('Xem tất cả câu hỏi', '#faqs'), 'comment': 'Section 11: from 11.4.'},
         ]},
        {'slug': 'chuong-trinh-hoc', 'label': 'Chương trình học', 'teaser': '3 giai đoạn, 10 môn, 1 dự án tốt nghiệp',
         'h2': '3 giai đoạn, 10 môn, 1 bài toán thật của doanh nghiệp.', 'comment': 'Sub-page 11.1 - source mbatalent.edu.vn/chuong-trinh-hoc-mba-talent/',
         'blocks': [
            # vertical timeline (user, 2026-11-13): subject rows with icons (subtexts removed at the user's request)
            {'type': 'phases', 'eyebrow': 'Lộ trình', 'layout': 'vertical',
             'items': [{'eb': 'Giai đoạn 1', 'h': 'Nền tảng kinh doanh & tư duy chiến lược', 'meta': '**6 môn** · Song song: MBA Challenge theo ngành',
                        'subjects': [('people', 'Contemporary People Management'), ('layers', 'Integrated Business Experience'),
                                     ('target', 'Strategic Marketing Management'), ('chart', 'Financial Reports for Decision Making'),
                                     ('monitor', 'Management Information Systems'), ('coins', 'Economics for Business')],
                        'end': 'Kết thúc: Final MBA Challenge 1'},
                       {'eb': 'Giai đoạn 2', 'h': 'Phát triển lãnh đạo & bền vững', 'meta': '**4 môn**',
                        'subjects': [('chip', 'Innovation through Digital Technology'), ('bulb', 'Innovation, Creativity and Foresight'),
                                     ('flag', 'Leading Contemporary Organisations'), ('leaf', 'Environmental Management')],
                        'end': 'Kết thúc: Final MBA Challenge 2'},
                       {'eb': 'Giai đoạn 3', 'accent': True, 'h': 'Dự án tốt nghiệp', 'p': 'PSO Business Project: giải một vấn đề tổng thể của tổ chức bằng toàn bộ lý thuyết và khung đã học'}]},
            {'type': 'hsteps', 'eyebrow': 'Đánh giá', 'title': 'Đánh giá xuyên suốt khóa học', 'comment': '11.1.5. Title is Claude\'s.',
             'items': [('Đầu vào', 'Bài đánh giá tư duy + phỏng vấn tiềm năng lãnh đạo'), ('Trong khóa', 'Phản hồi qua bài tập và Challenge'), ('Cuối khóa', 'Lãnh đạo doanh nghiệp đánh giá hành vi')]},
            {'type': 'band', 'eyebrow': 'Bước tiếp theo', 'title': 'Sẵn sàng cho vòng tuyển chọn?', 'comment': 'Claude\'s close (same CTA pair as the hero). Dark band = Talent Navy on this page (user, 2026-11-13).',
             'style': 'royal', 'acts': [('Tải đơn ứng tuyển (PDF)', '#', 'secondary', 'dl'), ('Đăng ký tư vấn', '#dang-ky', 'light')]},
         ]},
        {'slug': 'tuyen-sinh', 'label': 'Tuyển sinh', 'teaser': '4 điều kiện, 7 bước ứng tuyển',
         'h2': 'Mỗi năm một kỳ. Hồ sơ cần người giới thiệu.', 'comment': 'Sub-page 11.2 - source mbatalent.edu.vn/tuyen-sinh-chuong-trinh-mba-talent/',
         'blocks': [
            {'type': 'cards', 'eyebrow': 'Điều kiện', 'cols': 2, 'numbered': True, 'comment': '11.2.2 (4 cards)',
             'items': [{'eb': 'Kinh nghiệm', 'h': '≥ 5 năm, trong đó ≥ 3 năm quản lý'},
                       {'eb': 'Đề cử', 'h': 'Doanh nghiệp đối tác ISB / cựu học viên MBA Talent / lãnh đạo cấp cao công ty'},
                       {'eb': 'Học thuật', 'h': 'Cử nhân khối Kinh tế', 'ps': ['Khối khác học Pre-MBA (Management, Economics, Finance, Marketing)']},
                       {'eb': 'Tiếng Anh', 'h': 'IELTS Academic 6.5 còn hạn', 'ps': ['Mọi kỹ năng trên 6.0']}]},
            {'type': 'steps', 'eyebrow': 'Quy trình 7 bước', 'items': TALENT_STEPS, 'side': TALENT_DL, 'comment': '11.2.3 (same as section 7) + 2 downloads. TODO marcom: file links.'},
            # 'Lịch · Khóa 2027' placeholder timeline removed (user, 2026-12-04)
         ]},
        {'slug': 'hoc-phi-hoc-bong', 'label': 'Học phí & Học bổng', 'teaser': '396.000.000đ, học bổng đến 100%',
         'h2': 'Học phí toàn chương trình: 396.000.000đ', 'comment': 'Sub-page 11.3 (no headline in the brief - uses its first line).',
         'blocks': [
            {'type': 'table', 'eyebrow': 'Học phí & mức học bổng', 'cols': ['Mức học bổng', 'Học viên đóng'], 'comment': '11.3.1 (3-column table in the brief: level · amount)',
             'rows': [['Học bổng 100%', '<span class="num">0đ</span>'], ['Học bổng 50%', '<span class="num">198.000.000đ</span>'], ['Học bổng 25%', '<span class="num">297.000.000đ</span>']]},
            {'type': 'hsteps', 'eyebrow': 'Thanh toán', 'title': '6 đợt, sau khi trừ học bổng', 'items': [(f'Đợt {i}', PH) for i in range(1, 7)],
             'comment': '11.3.2 ⚠ Khóa 2026: 07/2026 → 10/2027. Needs the 2027 dates.'},
            {'type': 'band', 'eyebrow': 'Vay học', 'title': 'Trả góp 0% lãi suất cho phần học phí còn lại', 'ps': ['Xem trang Vay học thạc sĩ dùng chung cho các chương trình.'],
             'comment': '11.3.3 - MBA Talent has no loan page yet (C10) → link to the shared Vay page. Title + line are Claude\'s.',
             'acts': [('Xem cách vay', R + 'Vay-hoc-thac-si/index.html', 'primary')]},
         ]},
        {'slug': 'faqs', 'label': 'FAQs', 'teaser': '6 câu hỏi thường gặp',
         'h2': 'Câu hỏi thường gặp', 'comment': 'Sub-page 11.4 - source: FAQ on mbatalent.edu.vn admissions page. Headline is Claude\'s.',
         'blocks': [
            {'type': 'faq', 'items': TALENT_FAQ},
            {'type': 'band', 'title': 'Chưa thấy câu trả lời bạn cần?', 'ps': ['Đọc thêm trong Cẩm nang học thạc sĩ hoặc hỏi trực tiếp tư vấn viên.'],
             'acts': [('Cẩm nang học thạc sĩ', R + 'Cam-nang/index.html', 'secondary'), ('Đăng ký tư vấn', '#dang-ky', 'primary')]},
         ]},
    ],
}

# =====================================================================
# PSO GLOBAL - brief tab "9. PSO Global" (landing page + 3 university pages as tabs)
# =====================================================================
LOGO = {'monash': 'Chuong-trinh/assets/logo-monash.svg', 'wsu': 'Chuong-trinh/assets/logo-wsu.svg', 'waikato': 'Chuong-trinh/assets/logo-waikato.svg'}   # user-supplied SVGs, viewBox cropped to the mark (2026-11-26)
DOCS = ['Đơn đăng ký nhập học.', '01 Bản sao + 01 Bản dịch công chứng Bằng Đại học.', '01 Bản sao + 01 Bản dịch công chứng Bảng điểm Đại học.',
        'Bản sao công chứng chứng chỉ ngoại ngữ IELTS/TOEFL/PTE', 'Bản sao công chứng giấy chứng minh nhân dân/ căn cước công dân / hộ chiếu.',
        '02 Ảnh 4×6 chụp trong 1 năm tính đến ngày nộp hồ sơ; ghi họ tên, ngày sinh, nơi sinh ở mặt sau ảnh.',
        'Sơ yếu lý lịch có xác nhận, chữ ký của địa phương, mộc tròn đỏ.', 'Giấy khám sức khỏe tổng quát theo mẫu cơ quan y tế, có mộc tròn.']
EN_ROWS = ['Năm 1: Có chứng chỉ tiếng Anh quốc tế IELTS Academic 5.5 (không kỹ năng nào dưới 5.0) hoặc tương đương.',
           'Năm 2: Có chứng chỉ tiếng Anh quốc tế IELTS Academic 6.5 (không kỹ năng nào dưới 6.0) hoặc tương đương.']
PRACTICE_NOTE = ('*Tập trung tối ưu năng lực thực chiến, các học phần Practice Component thuộc chương trình PSO Executive được dẫn dắt bởi những chuyên gia đến từ doanh nghiệp lớn và tập đoàn đa quốc gia, tập trung vào kỹ năng giải quyết vấn đề thực tế. '
                 '*Chương trình sẽ kéo dài hơn nếu học viên chưa đủ điều kiện Tiếng Anh hoặc chưa hoàn thành chương trình EAP (nếu có)')
GD1 = ['Integrated Business Experience', 'Frontiers of Branding', 'Leading for Social Impact + Growth Mindset for Leadership (Practice Component)',
       'Information for Decision Making + Project Management (Practice Component)', 'Management Information System + Data & AI Competency in Business (Practice Component)']
SCH1 = ['**Excellent Graduate** - Học bổng dành cho cử nhân loại giỏi và xuất sắc: Học bổng dành cho các học viên có điểm Tốt nghiệp Đại học trung bình (GPA) ≥ 8.0 từ các trường Đại học TOP*. *UEH, FTU, IU, BKU, UEL, UL, BUH, VNU và các trường trong Section 1 theo bảng xếp hạng của Úc',
        '**High Distinction** - Học bổng dành cho top 5% học viên điểm cao nhất của mỗi môn học/module đạt kết quả ≥ 85% (đối với module điểm thành phần các môn học trong module cần đạt từ 80% trở lên). Nhà trường sẽ thông báo đến học viên đủ điều kiện nhận học bổng sau khi nhận bảng điểm tổng kết đầy đủ từ giảng viên.',
        '**Học bổng tiếng Anh** - Học bổng dành cho các học viên có chứng chỉ tiếng Anh IELTS Academic ≥ 6.5 (không điểm thành phần nào dưới 6.0) hoặc chứng chỉ quốc tế tương đương còn hiệu lực tại thời điểm nộp hồ sơ. Giá trị học bổng từ 12.000.000 VNĐ đến 36.000.000 VNĐ (nhận theo tháng)']
FEE_NOTE = '*Lưu ý: Học phí Thạc sĩ có thể thay đổi theo năm. *Ứng viên liên hệ với bộ phận Tuyển sinh và Quản lý chương trình để biết thêm chi tiết.'
INTAKE_ROW = {'k': 'Thời gian tuyển sinh', 'ps': ['4 kỳ mỗi năm: tháng 1, 4, 7 và 10 - theo lịch Thời gian tuyển sinh của PSO Global ở phần Tổng quan.']}   # brief "[sync thì trang chủ]"; wording is Claude's

def school_faq(uni, deg, fee, sched2, teach2):
    """FAQ of pso-global.com/<school>/faqs/ - questions verbatim, answers condensed from the page (figures exact). ⚠ Replace with the page copy when marcom exports it."""
    return [(f'Bằng do Đại học {uni} cấp thì có giá trị như thế nào?', f'Bằng do Đại học {uni} cấp có giá trị toàn cầu, được công nhận quốc tế là văn bằng Thạc sĩ.'),
            (f'Chương trình {deg} tại Đại học {uni} kéo dài bao lâu?', None),
            ('Học phí toàn khóa là bao nhiêu?', fee),
            (f'Thời gian học chương trình {deg} tại Đại học {uni} rơi vào các ngày nào?', 'Giai đoạn 1 học vào cuối tuần và buổi tối các ngày trong tuần sau giờ hành chính, có thể thay đổi theo lịch của giảng viên.' + (' ' + sched2 if sched2 else '')),
            ('Quy trình xét hồ sơ diễn ra bao lâu?', 'Nhà trường xét hồ sơ trong 5 đến 10 ngày làm việc. Nếu hồ sơ thành công, bạn nhận Thư mời nhập học và bộ phận Tuyển sinh sẽ liên hệ về những thông tin và điều kiện trong thư.'),
            ('Tỉ lệ giáo viên hàn lâm và giáo viên từ Industry?', f'Giai đoạn 1 do giáo sư và lãnh đạo doanh nghiệp giảng dạy với tỉ lệ 50-50. {teach2}'),
            ('Cộng đồng Thạc sĩ được xây dựng như thế nào?', 'Cộng đồng gồm học viên của tất cả chương trình Thạc sĩ tại Viện ISB (PSO, ISB, UQÀM, Massey), cùng giảng viên và chuyên gia trong lĩnh vực Tài chính, Nhân sự, Marketing. Mạng lưới cựu học viên ISB có hơn 2000 học viên.'),
            ('Có hỗ trợ gì cho học viên về tiếng Anh không?', 'Có. Khóa English for Academic Purposes với 1 giảng viên nước ngoài và 1 giảng viên Việt Nam, học phí ưu đãi cho học viên Thạc sĩ. Khóa học kéo dài 20 tuần, học online qua Zoom 2 đến 3 buổi tối mỗi tuần.'),
            ('Có được bảo lưu kết quả học tập không? Bảo lưu trong bao lâu và được bảo lưu bao nhiêu môn?', 'Học viên được bảo lưu kết quả học tập từ 1 kỳ tương đương 3 tháng cho đến tối đa 1 năm. Học viên cần liên hệ Quản lý sinh viên tối thiểu 30 ngày trước khi bắt đầu kỳ học mới để xin bảo lưu kết quả học tập.'),
            ('Nếu thi trượt có được thi lại? Thời gian và chi phí?', 'Chương trình không tổ chức thi lại. Học viên cần tham dự tối thiểu 80% thời lượng lớp học và đạt tối thiểu 50% số điểm; nếu không, học viên đóng phí và học lại môn đó ở kỳ sau, theo tỉ giá tại thời điểm học lại.'),
            ('Có thể đăng ký nhiều hơn hoặc ít hơn môn học so với lịch học của trường không?', 'Học viên có thể đăng ký nhiều môn hơn nếu lịch học không trùng, hoặc ít môn hơn, tuy nhiên nhà trường không khuyến khích.'),
            ('Làm thế nào để đăng ký được chương trình này?', 'Bạn có thể đăng ký tại phần Đăng ký tư vấn trên website, gọi Hotline 0902 893 823, hoặc đến Văn phòng Tuyển sinh, Tầng 4 SIHUB, 123 Trương Định.')]   # office + hotline = current site values (pso-global.com lists an old address and (028) 3622 1818)

def school_tab(slug, label, img, logo, eb, h2, sub, teaser, why, why_cols, gd1_intro, gd1, gd2, ts_lead, ts_rows, fee, fee_unit, fee2, sch2, faq):
    """University section (brief 13.x, 2026-11-25): quick facts, Chương trình học, Tuyển sinh + documents, Học phí & Học bổng, FAQs, CTA."""
    fee_rows = [{'k': 'Giai đoạn 1', 'sub': 'Tại Việt Nam', 'big': fee, 'unit': fee_unit}, {'k': 'Giai đoạn 2', 'sub': 'Chuyển tiếp', 'ps': fee2},
                {'k': 'Học bổng giai đoạn 1', 'list': SCH1}] + ([{'k': 'Học bổng giai đoạn 2', 'sub': 'Waikato Scholarships', 'list': sch2}] if sch2 else [])
    return {'slug': slug, 'label': label, 'teaser': teaser, 'h2': h2, 'sub': sub, 'school': True,   # own section on the long page, no tabs (user, 2026-11-13)
            'comment': f'University page /chuong-trinh/pso-global/{slug}/ as its own section (brief 13.x, 2026-11-25). Its tabs (Chương trình học · Tuyển sinh · Học phí & Học bổng · FAQs) are the blocks below.',
            'blocks': [
                {'type': 'schoolhero', 'img': img, 'logo': logo, 'name': label, 'eb': eb, 'p': ''},
                {'type': 'figs', 'eyebrow': 'Thông tin nhanh', 'title': why[0], 'cols': why_cols, 'items': why[1]},
                {'type': 'rows', 'eyebrow': 'Chương trình học', 'title': 'Cấu trúc chương trình: 02 Giai đoạn, 02 năm học', 'note': PRACTICE_NOTE, 'items': [
                    {'k': 'Giai đoạn 1', 'sub': 'Tại Viện ISB', 'ps': [gd1_intro], 'list': gd1},
                    {'k': 'Giai đoạn 2', 'sub': gd2[0], 'list': gd2[1]}]},
                {'type': 'rows', 'eyebrow': 'Tuyển sinh', 'title': ts_lead[0], 'lead': ts_lead[1], 'note': '*Vui lòng liên hệ bộ phận Tuyển sinh để biết thêm thông tin chi tiết.',
                 'items': ts_rows + [{'k': 'Điều kiện tiếng Anh', 'list': EN_ROWS}, INTAKE_ROW]},
                {'type': 'checks', 'eyebrow': 'Thủ tục nhập học', 'items': DOCS, 'print': True},
                {'type': 'rows', 'eyebrow': 'Học phí & Học bổng', 'title': 'Học phí từng giai đoạn', 'note': FEE_NOTE, 'items': fee_rows},
                {'type': 'faq', 'eyebrow': 'FAQs', 'title': 'Câu hỏi thường gặp', 'items': faq},
                {'type': 'band', 'eyebrow': label, 'title': 'Đăng ký tư vấn', 'ps': ['Tư vấn viên PSO Global sẽ liên hệ về lộ trình ' + label + '.'],
                 'acts': [('Đăng ký tư vấn', '#dang-ky', 'primary')], 'comment': 'CTA "Đăng ký tư vấn (điền sẵn trường)" - the form\'s step 2 has the school field.'},
            ]}

def _faq(uni, deg, dur, fee, sched2, teach2):
    return [(q, dur if a is None else a) for q, a in school_faq(uni, deg, fee, sched2, teach2)]

PSO_GLOBAL = {
    'slug': 'pso-global', 'folder': 'PSO-Global', 'name': 'PSO Global', 'brief_tab': '9. PSO Global', 'logo': 'assets/Logo/PSOGlobal.svg',
    'desc': 'Bắt đầu tại Việt Nam, tích lũy kiến thức và kỹ năng trước khi chuyển tiếp đến Úc hoặc New Zealand, giúp bạn tối ưu thời gian và trải nghiệm học tập',
    'cta2': ('Tải Brochure', BROCHURE_GLOBAL),
    'side_facts': [('Bằng cấp', 'Bằng của trường gốc'), ('Thời gian học', '2 năm'), ('Hình thức', 'Giai đoạn 1 tại TP.HCM, giai đoạn 2 tại Úc / New Zealand hoặc Việt Nam')],   # from hero sub + section 3.0; 2 năm = "02 Giai đoạn, 02 năm học" (13.x)
    'hero': { 'half': True,
        'comment': 'Brief section 1.0. Visual: campus photo - pso-global.com home banner (Western Sydney Parramatta City). EN: "Start your master\'s in Ho Chi Minh City. Graduate in Australia or New Zealand." "Tiết kiệm chi phí" still needs one comparison figure. Fact labels are Claude\'s.',
        'img': '../assets/pso-global-hero.webp', 'pos': '70% 40%',
        'eyebrow': 'PSO Global',
        'h1': 'Lộ trình linh hoạt, chinh phục chương trình Thạc sĩ quốc tế theo cách của bạn', 'h1_sm': True,   # 46px in the half-width hero (user, 2026-12-08)
          # brief 1.0 (2026-11-25)
        'sub': 'Bắt đầu tại Việt Nam, tích lũy kiến thức và kỹ năng trước khi chuyển tiếp đến Úc hoặc New Zealand, giúp bạn tối ưu thời gian và trải nghiệm học tập',
        'facts': [('Trường đối tác', [('Chuong-trinh/assets/logo-monash.svg', 'Monash University'), ('Chuong-trinh/assets/logo-wsu.svg', 'Western Sydney University'), ('Chuong-trinh/assets/logo-waikato.svg', 'University of Waikato')]), ('Lộ trình', '2 giai đoạn'), ('Tốt nghiệp', 'Úc hoặc New Zealand')],
    },
    'form': {'h2': 'Kể mục tiêu của bạn, PSO liên hệ trong 24h.', 'note': FORM_NOTE, 'img': '../assets/pso-mba-class.webp',   # was advising.avif, which cut off heads in the frame (user, 2026-11-25)
             'step2': [  # brief section 9.0: trường quan tâm, tiếng Anh, kênh liên hệ (replaces 3 per-school forms, B5)
                 {'id': 'school', 'label': 'Trường quan tâm', 'options': ['Monash University', 'Western Sydney University', 'University of Waikato', 'Chưa xác định']},
                 {'id': 'english', 'label': 'Tiếng Anh', 'options': ['Chưa có chứng chỉ', 'IELTS dưới 6.0', 'IELTS 6.0–6.5', 'IELTS 7.0 trở lên']},
                 {'id': 'channel', 'label': 'Kênh liên hệ', 'options': ['Điện thoại', 'Zalo', 'Email']}]},
    # the 3 universities used to share one tabbed section; now each is its own section in the menu (user, 2026-11-13)
    'tabs': [
        {'slug': 'tong-quan', 'label': 'Tổng quan', 'teaser': '',
         'comment': 'Landing page /chuong-trinh/pso-global/ (brief sections 2.0-8.0). The brief has no local nav for PSO Global; tabs = landing + the 3 university pages + comparison, so the layout matches the other programmes.',
         'blocks': [
            {'type': 'schools', 'eyebrow': '3 trường đối tác', 'title': 'Bắt đầu tại Việt Nam và nhận bằng Thạc sĩ từ các đại học hàng đầu thế giới',
             'comment': 'Section 2.0 (3 cards logo + 2 lines, CTA "Xem chương trình" → school tab). ⚠ QS rankings differ between brief tab 3 and pso-global.com (C25) - hidden until one ranking year is agreed. Title is Claude\'s.',
             'items': [{'name': 'Monash University', 'country': 'Úc', 'go': 'monash-university', 'img': '../assets/campus-monash-hd.webp', 'logo': LOGO['monash'], 'p': 'Đại học Monash thành lập năm 1958, là thành viên Go8 – nhóm gồm 8 đại học nghiên cứu hàng đầu tại Úc.'},
                       {'name': 'Western Sydney University', 'country': 'Úc', 'go': 'western-sydney-university', 'img': '../assets/campus-wsu-hd.webp', 'logo': LOGO['wsu'], 'p': 'Đại học Western Sydney, đạt kiểm định AACSB, #1 thế giới về Impact Ranking'},
                       {'name': 'University of Waikato', 'country': 'New Zealand', 'go': 'university-of-waikato', 'img': '../assets/campus-waikato-hd.webp', 'logo': LOGO['waikato'], 'p': 'Một trong những trường đại học hàng đầu New Zealand, nổi tiếng về các chương trình kinh doanh và quản lý chất lượng quốc tế.'}]},
            {'type': 'route', 'eyebrow': 'Lộ trình chuyển tiếp', 'title': 'Từ TP.HCM đến Úc hoặc New Zealand', 'more': ('So sánh 3 trường', '#so-sanh'),
             'comment': 'Section 3.0 (flight path VN → AU/NZ), brief 2026-11-25. ⚠ The brief asks for a photo of each campus - no campus photos of the 3 HCMC sites in the project yet. Title is Claude\'s.',
             'from': {'eb': 'Giai đoạn 1', 'h': 'Học tại các Campus của Viện ISB & Viện PSO',   # user, 2026-11-27 (was "Học tại TP.HCM")
                      'campuses': [   # photos 2026-11-27 from isb.edu.vn/co-so-truc-thuoc-vien-isb/ (Trần Quang Khải: building exterior); Phạm Ngọc Thạch (exterior) + Trương Quốc Dung (classroom) supplied by the user
                 ('../assets/campus-hcm-pham-ngoc-thach.webp', '17 Phạm Ngọc Thạch', 'P. Xuân Hòa, TP.HCM, Việt Nam'), ('../assets/campus-hcm-tran-quang-khai.webp', '196 Trần Quang Khải', 'P. Sài Gòn, TP.HCM, Việt Nam'), ('../assets/campus-hcm-truong-quoc-dung.webp', '05 Trương Quốc Dung', 'Phường Phú Nhuận, TP.HCM, Việt Nam')]},
             'to': {'eb': 'Giai đoạn 2', 'h': 'Chuyển tiếp và học tại Campus của các trường đại học tại Úc và New Zealand', 'campuses': [
                 ('../assets/campus-monash-hd.webp', 'Monash University', 'Caulfield Campus, Victoria (Úc)'), ('../assets/campus-wsu-hd.webp', 'Western Sydney University', 'Parramatta South / Parramatta City Campus (Úc)'),
                 ('../assets/campus-waikato-hd.webp', 'University of Waikato', 'Hamilton / Tauranga Campus (New Zealand)')]}},
            {'type': 'intakes', 'eyebrow': 'Tuyển sinh', 'title': 'Thời gian tuyển sinh', 'rows': [('Hạn nộp hồ sơ', PH), ('Nhập học (dự kiến)', PH)],
             'kn': False, 'labels': {1: 'Tháng 01/2027', 4: 'Tháng 04/2027', 7: 'Tháng 07/2027', 10: 'Tháng 10/2027'}, 'start': {1: '2027-01-09', 4: '2027-04-03', 7: '2027-07-03', 10: '2027-10-02'},
             'per': {1: [('Hạn nộp hồ sơ', '31/12/2026'), ('Nhập học (dự kiến)', '09/01/2027')], 4: [('Hạn nộp hồ sơ', '26/03/2027'), ('Nhập học (dự kiến)', '03/04/2027')],
                     7: [('Hạn nộp hồ sơ', '25/06/2027'), ('Nhập học (dự kiến)', '03/07/2027')], 10: [('Hạn nộp hồ sơ', '24/09/2027'), ('Nhập học (dự kiến)', '02/10/2027')]},
             'comment': 'Brief "Table - PSO Global" (2026-11-25), same timeline as PSO MBA. ⚠ The sheet gives 31/12/2025 as the deadline for the 01/2027 intake - written 31/12/2026 (psomba.com date); to confirm.'},
            {'type': 'band', 'eyebrow': 'Vay học', 'title': 'Trả góp 0% lãi suất, tối đa 36 tháng, từ 11.000.000đ/tháng',
             'comment': 'Section 5.0 banner → shared loan page (C10).', 'acts': [('Xem cách vay', R + 'Vay-hoc-thac-si/index.html', 'primary')]},
            {'type': 'stories', 'eyebrow': 'Câu chuyện học viên', 'title': 'Câu chuyện du học chuyển tiếp', 'tag': 'PSO Global', 'tagcls': 'tag-p-global',
             'names': ['Nguyễn Thị Cúc', 'Nguyễn Đoàn Minh Tuấn', 'Phạm Thị Vân Anh'], 'more': ('Xem tất cả câu chuyện', R + 'Cau-chuyen-hoc-vien/index.html?chuong-trinh=pso-global'),
             'comment': 'Section 6.0 (brief 2026-11-25 lists 4: Cúc, Minh Tuấn, Vân Anh, Thanh Mai). ⚠ Thanh Mai "Mang tri thức toàn cầu giải bài toán sản phẩm Việt" is not in Cau-chuyen-hoc-vien data yet - 3 shown.'},
            {'type': 'guides', 'eyebrow': 'Cẩm nang du học', 'title': '3 câu hỏi trước khi du học', 'more': ('Xem Cẩm nang học thạc sĩ', R + 'Cam-nang/index.html'),
             'comment': 'Section 7.0: IELTS · Chi phí · Úc hay New Zealand · Ngành học tại Monash (from Cam-nang). Title is Claude\'s.',
             'slugs': ['du-hoc-thac-si-uc-can-ielts-bao-nhieu-2026', 'chi-phi-du-hoc-thac-si-uc-2026', 'du-hoc-thac-si-tai-uc-hay-new-zealand']},   # 3 posts only (user, 2026-11-26; Monash majors post dropped)
            {'type': 'events', 'eyebrow': 'Sự kiện', 'title': 'Hoạt động học viên', 'n': 3, 'more': ('Xem tất cả sự kiện', R + 'Su-kien/index.html'),
             'comment': 'Section 8.0 (brief 2026-11-25): 3 events shared with PSO MBA - the 3 most recent from Su-kien data.'},
         ]},
        school_tab('monash-university', 'Monash University', '../assets/campus-monash-hd.webp', LOGO['monash'], 'Úc · Group of Eight',
                   'Monash University: Thành lập năm 1958, là thành viên Go8 – nhóm gồm 8 đại học nghiên cứu hàng đầu tại Úc.',
                   'Học giai đoạn đầu tại TP.HCM, chuyển tiếp sang Đại học Monash, Caulfield Campus, Victoria (Úc).', 'Go8, #31 QS 2027, Caulfield Campus',
                   ('Vì sao nên học thạc sĩ tại đại học Monash?', [
                       {'v': '#31', 'l': 'Đại học xuất sắc nhất thế giới', 's': 'Theo bảng xếp hạng QS World University Rankings 2027'},
                       {'v': 'Go8', 'l': 'Thành viên Go8', 's': 'Thuộc nhóm 8 trường đại học hàng đầu nước Úc với danh hiệu Triple Crown danh giá'},
                       {'v': '#1', 'l': 'Lĩnh vực Kinh tế học tại Úc', 's': 'Theo bảng xếp hạng QS World University Rankings 2026'},
                       {'v': '3', 'unit': ' châu lục', 'l': 'Quy mô lớn nhất nước Úc', 's': 'Sở hữu các cơ sở đào tạo toàn cầu tại 3 châu lục'},
                       {'v': 'TEQSA', 'l': 'Bằng cấp công nhận toàn cầu', 's': 'Được kiểm định và chứng nhận chất lượng bởi TEQSA (Úc)'},
                       {'v': 'Melbourne', 'l': 'Tọa lạc tại Melbourne', 's': 'Trung tâm kinh tế năng động với cơ hội mở rộng sự nghiệp'}]), 3,
                   'Học viên hoàn thành 5 môn học – tương đương 24 tín chỉ khi chuyển tiếp sang Đại học Monash:', GD1 + ['English Program (nếu có)'],
                   ('Chuyển tiếp tại Đại học Monash, Úc', ['Chuyển tiếp 1 năm tại Đại học Monash, Úc – nhận bằng Thạc sĩ Quản lý (Master of Management) hoặc Thạc sĩ Kinh doanh Toàn cầu (Master of Global Business).',
                                                          'Học viên chuyển tiếp cần hoàn thành 48 tín chỉ',
                                                          'Môn học chi tiết: Ngành Master of Management · Ngành Master of Global Business [link môn học - cần bổ sung]']),
                   ('Tuyển sinh Thạc sĩ Monash PSO Global', 'Chương trình Thạc sĩ Quản lý (Master of Management) và Thạc sĩ Kinh doanh Toàn cầu (Master of Global Business) tại Monash phát triển khả năng để thành công như một nhà lãnh đạo doanh nghiệp trong các tình huống phức tạp, cạnh tranh và đa văn hóa, cả ở Úc và các quốc gia khác.'),
                   [{'k': 'Điều kiện học thuật', 'list': ['Giai đoạn 1 (tại ISB): Hoàn thành bằng cử nhân (Relevant bachelor degree or equivalent) với GPA từ 68% trở lên',
                                                          'Giai đoạn 2 (tại Monash): Hoàn thành 5 môn học cốt lõi trong giai đoạn 1 và đáp ứng điều kiện tiếng Anh tại thời điểm chuyển tiếp']}],
                   '165.000.000', 'đ/4 học kỳ',
                   ['Chuyển tiếp 1 năm tại Đại học Monash, Úc – Nhận bằng Thạc sĩ Quản lý (Master of Management) hoặc Thạc sĩ Kinh doanh Toàn cầu (Master of Global Business).',
                    'Học viên chuyển tiếp cần hoàn thành 48 tín chỉ với mức học phí cập nhật của Đại học Monash [link học phí - cần bổ sung]'], None,
                   _faq('Monash', 'Thạc sĩ Quản lý', '24 tháng, gồm 2 giai đoạn: giai đoạn 1 trang bị nền tảng kinh tế; giai đoạn 2 học chuyên sâu ngành Master of Management hoặc Master of Global Business.',
                        'Giai đoạn 1: 165.000.000VND/4 học kỳ. Giai đoạn 2: theo mức học phí của Đại học Monash, Úc tại thời điểm chuyển tiếp. Liên hệ bộ phận Tuyển sinh để biết thêm chi tiết.',
                        'Giai đoạn 2 học tại campus, kết hợp các hoạt động thực tế chuyên sâu.', 'Giai đoạn 2 do đội ngũ giảng viên quốc tế của Đại học Monash giảng dạy.')),
        school_tab('western-sydney-university', 'Western Sydney University', '../assets/campus-wsu-hd.webp', LOGO['wsu'], 'Úc · AACSB',
                   'Đại học Western Sydney, đạt kiểm định AACSB, #1 thế giới về Impact Ranking',
                   'Học giai đoạn đầu tại TP.HCM, chuyển tiếp sang Parramatta South hoặc Parramatta City Campus (Úc).', 'MBA kiểm định AACSB, Parramatta',
                   ('Western Sydney University', [
                       {'v': '#1', 'l': 'Ảnh hưởng trên toàn cầu'},
                       {'v': '#370', 'l': 'QS World University Rankings 2027'},
                       {'v': 'AACSB', 'l': 'Khoa Kinh Doanh đạt chứng nhận AACSB'},
                       {'v': '+200,000', 'l': 'WSU Alumni toàn cầu, kết nối đa quốc gia'}]), 4,
                   'Trang bị các khía cạnh nền tảng của quản trị hiện đại', GD1 + ['Strategic Business Management + Digital Transformation in Business (Practice Component)', 'English Program (nếu có)'],
                   ('Chuyển tiếp tại Đại học Western Sydney, Úc', ['Học viên chuyển tiếp 9 tháng tại Western Sydney, Úc học viên được chọn học tự do các môn của tất cả các chuyên ngành.',
                                                                  'Học viên chuyển tiếp cần hoàn thành 4 môn và 1 Business Project / Internship / Startup để hoàn thành chương trình.']),
                   ('Tuyển sinh Thạc sĩ Western Sydney PSO Global', 'Chương trình Thạc sĩ Quản trị Kinh doanh (MBA) tại Western Sydney University phát triển khả năng để thành công như một nhà lãnh đạo doanh nghiệp trong các tình huống phức tạp, cạnh tranh và đa văn hóa, cả ở Úc và các quốc gia khác.'),
                   [{'k': 'Điều kiện học Thạc sĩ', 'list': ['Giai đoạn 1 (tại ISB): Tốt nghiệp chương trình Cử nhân hoặc cao hơn thuộc khối ngành Kinh tế tại một trường Đại học được Western Sydney Việt Nam công nhận; HOẶC Tốt nghiệp chương trình Cử nhân không thuộc khối ngành Kinh tế hoặc tốt nghiệp tại trường đại học nhóm 2 (theo quy định của Úc) sẽ học bổ sung Khóa kiến thức nền (Pre-MBA).',
                                                            'Giai đoạn 2 (tại Western Sydney): Hoàn thành các môn học của giai đoạn 1']}],
                   '198.000.000', 'đ/5 học kỳ',   # ⚠ brief 13.2.5 says 165.000.000đ/4 học kỳ (Monash's figure); 198.000.000VND/5 học kỳ per brief 9.3.2, the comparison table and pso-global.com - to confirm
                   ['Chuyển tiếp 9 tháng tại Đại học Western Sydney, Úc – Nhận bằng Thạc sĩ Quản trị Kinh Doanh (MBA). Tham khảo mức học phí của Đại học Western Sydney [link học phí - cần bổ sung]'], None,
                   _faq('Western Sydney', 'Thạc sĩ Kinh doanh', '24 tháng, gồm 2 giai đoạn: giai đoạn 1 gồm 5 học kỳ tại Viện ISB; giai đoạn 2 chuyển tiếp 9 tháng tại Đại học Western Sydney, Úc.',
                        'Giai đoạn 1: 198.000.000VND/5 học kỳ. Giai đoạn 2: ~ AUD $26,262/9 tháng (mức học phí tham khảo 2024). Liên hệ bộ phận Tuyển sinh để biết thêm chi tiết.',
                        '', 'Giai đoạn 2 do đội ngũ giảng viên quốc tế của Đại học Western Sydney giảng dạy.')),   # ⚠ the source answer names "Đại học Waikato" here - copy error, written Western Sydney
        school_tab('university-of-waikato', 'University of Waikato', '../assets/campus-waikato-hd.webp', LOGO['waikato'], 'New Zealand · Triple Crown',
                   'Đại học Waikato là một trong những trường đại học hàng đầu New Zealand, top 1% trường Kinh doanh trên thế giới đạt chứng nhận Triple Crown',
                   'Học giai đoạn đầu tại TP.HCM, chuyển tiếp sang Hamilton hoặc Tauranga Campus (New Zealand).', 'Master of Management, Triple Crown',
                   ('University of Waikato', [
                       {'v': 'TOP 1%', 'l': 'Triple Crown', 's': 'Khoa Kinh doanh Waikato đạt chứng nhận Triple Crown – top 1% thế giới'},
                       {'v': '#1', 'l': 'Tại New Zealand', 's': 'Xếp hạng #1 tại New Zealand về Business và Economics'},
                       {'v': '#250', 'l': 'QS Global World Rankings 2024', 's': 'Xếp hạng #250 trên QS Global World Rankings 2024'}]), 3,
                   '3 học kỳ tại Việt Nam. Trong 3 học kì này, học viên sẽ học các môn sau:',
                   ['Integrated Business Experience', 'Frontiers of Branding', 'Leading for Social Impact + Growth Mindset for Leadership (Practice Component)', 'Strategic Business Management + Digital Transformation for Business (Practice Component)'],
                   ('Chuyển tiếp tại Đại học Waikato, New Zealand', ['Chuyển tiếp 1 năm tại Đại học Waikato, New Zealand – Nhận bằng Thạc sĩ Quản lý (Master of Management). Học viên chuyển tiếp lựa chọn một trong 4 chuyên ngành: Supply Chain Management, Project Management, Business Analytics và Agribusiness.',
                                                                    'Học viên chuyển tiếp cần hoàn thành 6 môn và 1 Project trong 3 học kỳ để hoàn thành chương trình.',
                                                                    'Môn học chi tiết [link môn học - cần bổ sung]']),
                   ('Tuyển sinh Thạc sĩ Waikato PSO Global', 'Chương trình Thạc sĩ Quản lý tại Waikato phát triển khả năng để thành công như một nhà lãnh đạo doanh nghiệp trong các tình huống phức tạp, cạnh tranh và đa văn hóa, cả ở New Zealand và các quốc gia khác.'),
                   [{'k': 'Điều kiện học Thạc sĩ', 'list': ['Giai đoạn 1 (tại ISB): Hoàn thành bằng cử nhân được công nhận bất kỳ ngành/chuyên ngành nào.',
                                                            'Giai đoạn 2 (tại Waikato): Đạt điểm trung bình tối thiểu (GPA) 6.5 cho 4 môn học cốt lõi tại ISB; hoặc đáp ứng các tiêu chí nhập học dựa trên kinh nghiệm làm việc trước đây; hoặc bằng chứng liên quan đến học thuật (được xem xét từng trường hợp cụ thể).']},
                    {'k': 'Lưu ý', 'ps': ['Bằng cấp Master of Management specialized in Supply Chain KHÔNG phù hợp cho những ai đã tốt nghiệp chuyên ngành Quản lý Chuỗi Cung ứng (Supply Chain Management) trong khuôn khổ bằng cử nhân, văn bằng tốt nghiệp, hoặc văn bằng sau đại học.']}],
                   '132.000.000', 'đ/3 học kỳ',
                   ['Chuyển tiếp 1 năm tại Đại học Waikato, New Zealand – Nhận bằng Master of Management (120 pts): Theo mức học phí của Đại học Waikato, New Zealand tại thời điểm chuyển tiếp.'],
                   ['Sinh viên đăng ký với 120 tín chỉ tại Waikato sẽ được giảm 3.000 NZD học phí.', 'Đại học Waikato sẽ trao hai suất học bổng trị giá 10.000 NZD mỗi năm cho các sinh viên xuất sắc (bao gồm cả bậc đại học và sau đại học).'],
                   _faq('Waikato', 'Thạc sĩ Quản lý', '24 tháng, gồm 2 giai đoạn: giai đoạn 1 trang bị nền tảng kinh tế; giai đoạn 2 học Master of Management chuyên ngành Supply Chain Management.',
                        'Giai đoạn 1: 132.000.000VND/3 học kỳ. Giai đoạn 2: theo mức học phí của Đại học Waikato, New Zealand tại thời điểm chuyển tiếp. Liên hệ bộ phận Tuyển sinh để biết thêm chi tiết.',
                        'Giai đoạn 2 học theo hình thức FLEXI, kết hợp các buổi học tại campus và trực tuyến.', 'Giai đoạn 2 do đội ngũ giảng viên quốc tế tại Đại học Waikato giảng dạy.')),
        {'slug': 'so-sanh', 'label': 'So sánh 3 trường', 'teaser': 'Bằng, kiểm định, học phí giai đoạn 1, campus',
         'h2': 'Điểm đến nào phù hợp với bạn?', 'comment': 'Section 4.0 table (headline from the brief, 2026-11-25). Phase-1 fees from psomba.com/pso-mba/hoc-phi-hoc-bong/ ⚠ to confirm. QS hidden until C25 is settled.',
         'blocks': [
            {'type': 'table', 'cols': ['Tiêu chí',
                                       f'<img src="{R}{LOGO["monash"]}" alt="Monash University">',   # logos only (user, 2026-12-01)
                                       f'<img src="{R}{LOGO["wsu"]}" alt="Western Sydney University">',
                                       f'<img src="{R}{LOGO["waikato"]}" alt="University of Waikato">'],
             'rows': [['Chương trình học', 'Master of Management / Master of Global Business', 'MBA', 'Master of Management'],
                      ['Điểm nổi bật', '<span>#31 thế giới (QS 2027)<br>Thành viên Go8</span>', '<span>Khoa Kinh doanh đạt AACSB<br>#370 thế giới (QS 2027)</span>', '<span>Triple Crown - top 1% thế giới<br>#1 New Zealand về Business &amp; Economics</span>'],   # from each school\'s quick facts (user, 2026-12-01: replaces Xếp hạng + Kiểm định)   # from the schools' quick facts (brief 2026-11-25); ⚠ ranking years differ (C25)
                      ['Học phí giai đoạn 1', '<span class="num">165.000.000đ</span>', '<span class="num">198.000.000đ</span>', '<span class="num">132.000.000đ</span>'],
                      ['Học phí giai đoạn 2', 'Chuyển tiếp 1 năm, 48 tín chỉ: theo học phí của Đại học Monash', 'Chuyển tiếp 9 tháng: theo học phí của Đại học Western Sydney', 'Chuyển tiếp 1 năm, 120 pts: theo học phí của Đại học Waikato tại thời điểm chuyển tiếp'],   # schools publish no fixed figure (school tabs, Học phí từng giai đoạn)
                      ['Campus chuyển tiếp', 'Caulfield Campus, bang Victoria (Úc)', 'Parramatta South / Parramatta City Campus, bang New South Wales (Úc)', 'Hamilton / Tauranga Campus, vùng Waikato / Bay of Plenty (New Zealand)']]},   # full names + state (user, 2026-11-26)
            {'type': 'points', 'eyebrow': 'Vay học Master', 'title': 'Học trước, trả dần trong 36 tháng - 0% lãi suất.', 'cols': 3,
             'comment': 'Brief 5.0 (2026-11-25): 3 text blocks from psomba.com/tra-gop-hoc-mba/ (same lines as PSO MBA 9.4).',
             'items': [{'ic': 'percent', 'h': '0% lãi suất', 'p': 'Trả góp học phí qua thẻ tín dụng EduFin – Shinhan Bank, từ 11.000.000đ/tháng. Không phí thường niên, không phí phát hành thẻ.'},
                       {'ic': 'doc', 'h': 'Không cần chứng minh thu nhập', 'p': 'Học phí cố định suốt chương trình.'},
                       {'ic': 'chart', 'h': 'Hạn mức tối đa bằng học phí 1 năm', 'p': 'Kỳ hạn tiêu chuẩn 24 tháng; tối đa 36 tháng.'}]},
            {'type': 'band', 'eyebrow': 'Vay học', 'title': 'Hồ sơ, quy trình và hỗ trợ tài chính', 'ps': ['Hotline 0938 154 962 · Finsupport@pso.edu.vn'],
             'acts': [('Xem chính sách vay học', R + 'Vay-hoc-thac-si/index.html', 'secondary'), ('Đăng ký tư vấn', '#dang-ky', 'primary')]},
         ]},
    ],
}

# ---------------------------------------------------------------------
# One long page (user, 2026-11-09): the overview used to preview other tabs. Now that every section is on the same
# page, each piece of content appears once - the overview keeps only what is unique to it, and the better-looking
# preview block replaces the plainer duplicate in its full section.
# ---------------------------------------------------------------------
def _tab(P, slug): return next(t for t in P['tabs'] if t['slug'] == slug)
def _take(P, slug, eyebrow):
    t = _tab(P, slug); b = next(b for b in t['blocks'] if b.get('eyebrow') == eyebrow); t['blocks'].remove(b); return b
def _swap(P, slug, eyebrow, new):
    t = _tab(P, slug); i = next(i for i, b in enumerate(t['blocks']) if b.get('eyebrow') == eyebrow); t['blocks'][i] = new

# PSO MBA: overview repeated the programme structure, intakes, fees and 5 of the 9 FAQs
# overview keeps "Cấu trúc chương trình" and the "Tuyển sinh" timeline (user, 2026-11-25: as the brief)
# overview also keeps 10.0 "Học phí & Vay học" and 12.0 "FAQ (5 câu)" (user, 2026-11-25: every section of the brief)

# MBA Talent: overview repeated the scholarship levels, the 7 application steps, the intake calendar and 5 of the 6 FAQs
_pl = _take(MBA_TALENT, 'tong-quan', 'Học bổng')                         # 3 plan cards replace the fee table (same numbers)
_pl = dict(_pl, eyebrow='Học phí & mức học bổng', comment='Moved from the overview: plan cards replace the fee table.'); _pl.pop('more', None)
_swap(MBA_TALENT, 'hoc-phi-hoc-bong', 'Học phí & mức học bổng', _pl)
_take(MBA_TALENT, 'tong-quan', 'Quy trình ứng tuyển')                    # = Tuyển sinh › Quy trình 7 bước
_take(MBA_TALENT, 'tong-quan', 'Lịch tuyển sinh')                        # = Tuyển sinh › Lịch
_take(MBA_TALENT, 'tong-quan', 'FAQ')                                    # = FAQs section

# PSO Global: the loan band appeared in the overview and again under the comparison table - keep it next to the fees
_take(PSO_GLOBAL, 'tong-quan', 'Vay học')

# Section photos (user, 2026-11-09: "add stock photos so sections are more captivating") - a wide photo under the
# section heading; existing project stock, none repeated on a page
O2 = R + 'Trang-chu/assets/option-2/'
for P, pics in [(PSO_MBA, {'chuong-trinh-hoc': ('../assets/pso-mba-class.webp', '50% 40%'), 'tuyen-sinh': (O2 + 'focus.avif', '50% 35%'),
                           'hoc-phi-hoc-bong': (O2 + 'boardroom.avif', '50% 50%'), 'vay-hoc': (O2 + 'consult.webp', '50% 50%')}),
                (MBA_TALENT, {'chuong-trinh-hoc': (R + 'Trang-chu/assets/programs/expertise-1.avif', '50% 30%'), 'tuyen-sinh': (O2 + 'manager.avif', '50% 30%'),
                              'hoc-phi-hoc-bong': (O2 + 'boardroom.avif', '50% 50%')}),
                (PSO_GLOBAL, {'so-sanh': (O2 + 'laptops.avif', '50% 45%')})]:
    for slug, (src, pos) in pics.items(): _tab(P, slug)['img'] = (src, pos)

# ---------------------------------------------------------------------
# Fewer cards (user, 2026-11-09): cards stay for browsable collections (people, stories, videos, schools, guides);
# attributes, conditions, fees, curricula and methods move to ruled, box-free layouts (build.py: points, rows,
# curriculum, statement, split, linkrows, figs).
# ---------------------------------------------------------------------
def _blk(P, slug, eyebrow): return next(b for b in _tab(P, slug)['blocks'] if b.get('eyebrow') == eyebrow)
def _as(P, slug, find, **new):
    old = _blk(P, slug, find); keep = {k: old[k] for k in ('eyebrow', 'title', 'lead', 'more', 'note', 'comment') if k in old}
    _swap(P, slug, find, dict(keep, **new))

# PSO MBA
_as(PSO_MBA, 'tong-quan', 'Vì sao PSO MBA', type='points', cards=True, items=_blk(PSO_MBA, 'tong-quan', 'Vì sao PSO MBA')['items'])
_as(PSO_MBA, 'tong-quan', 'Mạng lưới học tập suốt đời', type='linkrows', items=NETS['items'])
_sub = _blk(PSO_MBA, 'chuong-trinh-hoc', 'Danh sách môn học')['items']
_as(PSO_MBA, 'chuong-trinh-hoc', 'Danh sách môn học', type='curriculum', items=[
    {'eb': 'Giai đoạn 1', 'h': 'Nền tảng', 'p': _sub[0]['ps'][0], 'list': _sub[0]['list'], 'img': R + 'Trang-chu/assets/option-2/peers.avif',
     'box': {'h': 'Practice Component', 'p': 'Tập trung tối ưu năng lực thực chiến, các học phần Practice Component thuộc chương trình PSO Executive được dẫn dắt bởi những chuyên gia đến từ doanh nghiệp lớn và tập đoàn đa quốc gia, tập trung vào kỹ năng giải quyết vấn đề thực tế.'}},   # source note as a soft box (user, 2026-12-01)
    {'eb': 'Giai đoạn 2', 'h': 'Quản trị đổi mới trong kinh doanh', 'p': _sub[1]['ps'][0], 'list': _sub[1]['list'], 'img': R + 'Trang-chu/assets/option-2/laptops.avif',
     'sub': {'eb': 'Dự án', 'h': 'Giải quyết vấn đề trong doanh nghiệp', 'p': _sub[2]['ps'][0], 'list': _sub[2]['list']}}],   # projects belong to Giai đoạn 2, listed under its 4 subjects (user, 2026-12-01)
    note='Các môn học có thể thay đổi theo sự điều chỉnh của Đại học Western Sydney: Leading Contemporary Organisation · Environmental Management: A Business Perspective · Project Management.')   # Practice Component sentence moved into the box
_as(PSO_MBA, 'chuong-trinh-hoc', 'Phương pháp PSO', type='statement', kicker='Problem Solving in Organisation',   # ⚠ brief 9.1.4 note: how cases, projects and assessment run is still missing - placeholder removed from the page (user, 2026-11-25)
    quote='Học viên thực hành ra quyết định như một nhà quản lý thực thụ trên vấn đề của chính doanh nghiệp mình.',
    items=[('Case study', 'Học tập từ tình huống thực tế do chính các học viên hoặc doanh nghiệp đang gặp phải', 'book'),
           ('Project-based learning', 'Tham gia trực tiếp các dự án được hướng dẫn bởi các giáo sư với bề dày kinh nghiệm trong lĩnh vực giảng dạy', 'target'),
           ('Mô hình mô phỏng', 'Học tập thông qua mô hình giả lập nhằm nâng cao kỹ năng đưa ra quyết định, design-thinking và kỹ năng chiến lược', 'chart')])
_cs = _blk(PSO_MBA, 'chuong-trinh-hoc', 'Hình thức & địa điểm')['items'][1]
_as(PSO_MBA, 'chuong-trinh-hoc', 'Hình thức & địa điểm', type='rows', items=[   # brief 9.1.5 (2026-11-25)
    {'k': 'Hình thức', 'ps': ['On-campus và Online']}, {'k': 'Thời lượng', 'ps': ['2 năm']},
    {'k': 'Cơ sở học', 'sub': _cs['h'], 'ps': _cs['ps']}],
    video=(R + 'Trang-chu/assets/option-2/pso-mba.mp4', R + 'Trang-chu/assets/option-2/hero-mba.webp', 'Video giới thiệu PSO MBA'))   # player (user, 2026-11-25); ⚠ swap in the campus video from brief 9.1.5 when it arrives - the PSO MBA promo stands in
_en = _take(PSO_MBA, 'tuyen-sinh', 'Điều kiện tiếng Anh')
_as(PSO_MBA, 'tuyen-sinh', 'Điều kiện học vấn', type='rows', eyebrow='Điều kiện học thuật', items=[   # brief 9.2.2-9.2.3 wording (2026-11-25); split from English (user, 2026-11-26)
    {'k': 'Học vấn', 'list': ['Tốt nghiệp chương trình Cử nhân hoặc cao hơn thuộc khối ngành Kinh tế tại một trường Đại học được Western Sydney Việt Nam công nhận; HOẶC',
                              'Tốt nghiệp chương trình Cử nhân không thuộc khối ngành Kinh tế hoặc tốt nghiệp tại trường đại học nhóm 2 (theo quy định của Úc) sẽ học bổ sung Khóa kiến thức nền (Pre-MBA).']},
    {'k': 'Khóa Pre-MBA', 'sub': '4 môn, 3 tháng',
     'ps': ['Học viên tốt nghiệp chương trình Cử nhân không thuộc khối ngành Kinh tế hoặc tốt nghiệp tại trường đại học nhóm 2 (theo quy định của Úc) cần phải hoàn thành khóa học bổ sung kiến thức Pre-MBA.',
            'Sau khi đăng ký chương trình Pre MBA (đóng học phí, nhận tài khoản tự học), học viên có 03 tháng để hoàn thành 04 môn Pre MBA dưới đây:'],
     'list': ['Principles of Marketing', 'Principles of Management', 'Principles of Finance', 'Principles of Economics']},
    ])
_t = _tab(PSO_MBA, 'tuyen-sinh'); _i = next(i for i, x in enumerate(_t['blocks']) if x.get('eyebrow') == 'Điều kiện học thuật')
_t['blocks'].insert(_i + 1, {'type': 'rows', 'eyebrow': 'Điều kiện tiếng Anh', 'note': _en['note'], 'items': [   # second half of the old "Điều kiện học MBA" block (user, 2026-11-26)
    {'k': 'Tiếng Anh năm 1', 'big': '5.5', 'unit': 'IELTS Academic', 'ps': ['Không kỹ năng nào dưới 5.0', 'Hoặc tương đương (PTE, TOEFL iBT, Aptis ESOL,…)']},
    {'k': 'Tiếng Anh năm 2', 'big': '6.5', 'unit': 'IELTS Academic', 'ps': ['Không kỹ năng nào dưới 6.0', 'Hoặc tương đương (PTE, TOEFL iBT)']}]})
# Fees by phase (brief 9.3.2, 2026-11-25). ⚠ The source still mixes PSO MBA fees with the PSO Global phase-1 fees - admissions to separate.
_as(PSO_MBA, 'hoc-phi-hoc-bong', 'Học phí', type='rows', items=[
    {'k': 'Toàn khóa', 'sub': 'MBA Western Sydney tại Viện ISB', 'big': '396.000.000', 'unit': 'đ'},
    {'k': 'Giai đoạn 1', 'sub': 'Tại Viện ISB', 'list': [
        'Đối với chương trình nhận bằng Thạc sĩ Quản trị Kinh Doanh (MBA) của trường Đại học Western Sydney, Úc: **198.000.000VND/5 học kỳ**',
        'Đối với chương trình nhận bằng Thạc sĩ Quản lý (Master of Management) tại Đại học Waikato, New Zealand: **132.000.000VND/3 học kỳ**',
        'Đối với chương trình nhận bằng Thạc sĩ Đại học Monash, Úc: **165.000.000VND/4 học kỳ**']},
    {'k': 'Giai đoạn 2', 'sub': 'Tại Viện ISB hoặc chuyển tiếp tại các trường đại học hàng đầu thế giới', 'list': [
        'Tại Viện ISB - Nhận bằng Thạc sĩ Quản trị Kinh Doanh (MBA) của trường Đại học Western Sydney, Úc: **198.000.000 VND**',
        'Chuyển tiếp 9 tháng tại Đại học Western Sydney, Úc - Nhận bằng Thạc sĩ Quản trị Kinh Doanh (MBA): Theo mức học phí của Đại học Western Sydney, Úc tại thời điểm chuyển tiếp.',
        'Chuyển tiếp 1 năm tại Đại học Waikato, New Zealand - Nhận bằng Master of Management (120 pts): Theo mức học phí của Đại học Waikato, New Zealand tại thời điểm chuyển tiếp.',
        'Chuyển tiếp 1 năm tại Đại học Monash, Úc - Nhận bằng Thạc sĩ Quản lý (Master of Management) hoặc Thạc sĩ Kinh doanh Toàn cầu (Master of Global Business): 48 tín chỉ theo mức học phí của Đại học Monash, Úc tại thời điểm chuyển tiếp.']}])
# Scholarships (brief 9.3.3, 2026-11-25): counts, then the table with the full conditions, then the shared conditions
_hb = _tab(PSO_MBA, 'hoc-phi-hoc-bong')['blocks']; _i = next(i for i, b in enumerate(_hb) if b.get('eyebrow') == 'Học bổng')
_hb[_i] = {'type': 'figs', 'eyebrow': 'Học bổng', 'title': '5 loại học bổng dành cho các cá nhân xuất sắc', 'cols': 3, 'cards': True,   # 3 tones (user, 2026-11-26)
           'items': [{'v': '02', 'l': 'Học bổng đầu vào', 'tone': 'wash'}, {'v': '02', 'l': 'Học bổng học tập', 'tone': 'blue'}, {'v': '01', 'l': 'Học bổng tiếng Anh', 'tone': 'pink'}]}
_hb.insert(_i + 1, {'type': 'schol', 'cols': ['Nhóm học bổng', 'Học bổng', 'Giá trị học bổng', 'Điều kiện'],   # groups first, click to expand (user, 2026-12-01)
    'comment': '9.3.3 ⚠ Values of the first 4 are not published (psomba: "Ứng viên liên hệ... để biết thêm chi tiết") - shown as "Liên hệ tư vấn". English scholarship: brief says 12 – 60 triệu; psomba.com says 1.000.000 - 5.000.000 VNĐ; PSO Global says 12.000.000 - 36.000.000 VNĐ - to confirm.',
    'groups': [{'name': 'Học bổng đầu vào', 'tone': 'wash', 'rows': [['Cử nhân loại giỏi và xuất sắc – Excellent Graduate', 'Liên hệ tư vấn', 'Học bổng dành cho các học viên có điểm Tốt nghiệp Đại học trung bình (GPA) ≥ 8.0 từ các trường Đại học TOP*.'], ['Cựu sinh viên – UEH Alumni và ISB Alumni', 'Liên hệ tư vấn', 'Dành cho các học viên tốt nghiệp từ ISB và UEH (chính quy) hoàn thành chương trình trong thời hạn đào tạo 24 tháng liên tục theo lộ trình học của chương trình (tức không bảo lưu, không rớt môn và học chương trình PSO MBA hoàn toàn tại Việt Nam). Điều kiện: có chứng chỉ IELTS ≥ 5.5 không có kỹ năng nào dưới 5.0 (hoặc PTE, TOEFL ở mức tương đương) còn hạn tại thời điểm nộp hồ sơ.']]}, {'name': 'Học bổng học tập', 'tone': 'blue', 'rows': [['High Distinction', 'Liên hệ tư vấn', 'Học bổng dành cho top 5% học viên điểm cao nhất của mỗi môn học/module đạt kết quả ≥ 85% (đối với module điểm thành phần các môn học trong module cần đạt từ 80% trở lên)'], ['Dean’s Award', 'Liên hệ tư vấn', 'Học bổng dành cho học viên Xuất Sắc có điểm trung bình toàn khóa (GPA) ≥ 85% và điểm tất cả các môn học/module học phải đạt từ 85% trở lên.']]}, {'name': 'Học bổng tiếng Anh', 'tone': 'pink', 'rows': [['Học bổng tiếng Anh', '12 – 60 triệu', 'Học bổng dành cho các học viên có chứng chỉ tiếng Anh IELTS Academic ≥ 6.5 (không điểm thành phần nào dưới 6.0) hoặc chứng chỉ quốc tế tương đương còn hiệu lực tại thời điểm nộp hồ sơ. Giá trị học bổng từ 12 – 60 triệu.']]}],
    'note': '*UEH, FTU, IU, BKU, UEL, UL, BUH, VNU và các trường trong Section 1 theo bảng xếp hạng của Úc. High Distinction: nhà trường sẽ thông báo đến học viên đủ điều kiện nhận học bổng sau khi nhận bảng điểm tổng kết đầy đủ từ giảng viên.'})
_hb.insert(_i + 2, {'type': 'rows', 'eyebrow': 'Điều kiện học bổng', 'items': [{'k': 'Áp dụng chung', 'list': [
    'Học bổng áp dụng đối với học viên đang theo học liên tục các khóa học của chương trình tại Việt Nam, hoàn thành đầy đủ và đúng hạn các yêu cầu học thuật & tài chính liên quan và cung cấp đủ hồ sơ xét Học bổng theo quy định của Chương trình.',
    'Thời gian nhận học bổng là 12 tháng kể từ lúc đủ điều kiện (trong thời gian bảo lưu, học viên sẽ không được hưởng học bổng).',
    'Các loại Học bổng của chương trình PSO MBA được áp dụng đồng thời.',
    'Chính sách Học bổng được áp dụng cho Học viên nhập học năm 2026, kèm theo các điều kiện cụ thể khác, Ứng viên liên hệ với bộ phận Tuyển sinh và Quản lý chương trình để biết thêm chi tiết']}]})
# Intake timeline moves from Tổng quan into Tuyển sinh and replaces the "Lịch tuyển sinh" table (same dates);
# its two condition cards and "Xem điều kiện tuyển sinh" link are dropped - Tuyển sinh already has both (user, 2026-12-01)
_tq = _tab(PSO_MBA, 'tong-quan')['blocks']; _ik = next(b for b in _tq if b.get('type') == 'intakes'); _tq.remove(_ik)
_ts = _tab(PSO_MBA, 'tuyen-sinh')['blocks']; _li = next(i for i, b in enumerate(_ts) if b.get('eyebrow') == 'Lịch tuyển sinh')
_ts[_li] = {k: v for k, v in _ik.items() if k not in ('facts', 'fact_styles', 'more')}
_ts[_li]['eyebrow'] = 'Lịch tuyển sinh'
_pay = _blk(PSO_MBA, 'hoc-phi-hoc-bong', 'Thanh toán')['items'][0]
_as(PSO_MBA, 'hoc-phi-hoc-bong', 'Thanh toán', type='rows', items=[{'k': 'Trả góp hằng tháng', 'ps': _pay['ps']}])   # button removed (user, 2026-11-09); the strip below links to Vay học
_as(PSO_MBA, 'vay-hoc', 'Điều kiện', type='points', cards=True, items=_blk(PSO_MBA, 'vay-hoc', 'Điều kiện')['items'])

# MBA Talent
# Alumni companies show as logos from assets/Partners/ (user, 2026-11-25; Medlog + PMAX files supplied by the user the same day).
_CO_LOGO = {'Home Credit': 'assets/Partners/home-credit-international-a-s-logo-vector.svg', 'Nestlé': 'assets/Partners/Asset 7.svg', 'adidas': 'assets/Partners/Asset 51.svg',
            'Samsung': 'assets/Partners/path20.svg', 'Nike': 'assets/Partners/nike.png', 'Medlog': 'assets/Partners/medlog.png', 'PMAX': 'assets/Partners/pmax.png'}
for _a in _blk(MBA_TALENT, 'tong-quan', 'Học viên MBA Talent đến đâu')['items']:
    if _a['co'] in _CO_LOGO: _a['logo'] = _CO_LOGO[_a['co']]
_as(MBA_TALENT, 'tong-quan', 'Ai phù hợp', type='points', items=_blk(MBA_TALENT, 'tong-quan', 'Ai phù hợp')['items'])
_mo = _blk(MBA_TALENT, 'tong-quan', 'Mô hình đào tạo')['items']
_as(MBA_TALENT, 'tong-quan', 'Mô hình đào tạo', type='split', items=[{'img': m['img'], 'eb': m['eb'], 'h': m['h'], 'ps': m.get('ps', [])} for m in _mo])
_dk = _blk(MBA_TALENT, 'tuyen-sinh', 'Điều kiện')['items']
_as(MBA_TALENT, 'tuyen-sinh', 'Điều kiện', type='rows', items=[{'k': d['eb'], 'ps': [d['h']] + d.get('ps', [])} for d in _dk])

# ---------------------------------------------------------------------
# CTA band variants (design system, approved 2026-11-09): A Violet wash · B advisor · C ruled strip · D Royal centred ·
# E photo + text · F topic chips. One D per page; B/C/E/F copy lines marked Claude's in comments.
# ---------------------------------------------------------------------
def _band(P, slug, title):
    return next(b for b in _tab(P, slug)['blocks'] if b['type'] == 'band' and b['title'] == title)
CAM = R + 'Cam-nang/bai-viet.html?bai='
TOPICS = [('Điều kiện & IELTS', CAM + 'hoc-thac-si-can-ielts-bao-nhieu'), ('Học bổng MBA', CAM + 'hoc-bong-mba-2026-co-hoi-vang-cho-hanh-trinh-su-nghiep'),
          ('Học thạc sĩ khi đang đi làm', CAM + 'chuong-trinh-thac-si-cho-nguoi-di-lam'), ('Bằng quốc tế & công nhận', CAM + 'bang-thac-si-quoc-te-co-duoc-cong-nhan-tai-viet-nam-khong')]

# PSO MBA
_band(PSO_MBA, 'chuong-trinh-hoc', 'Xem toàn bộ lộ trình trong brochure').update(variant='photo', img=R + 'Trang-chu/assets/option-2/presenting.avif',
    ps=['2 năm, 10 môn học và dự án kinh doanh - tất cả trong một tài liệu.'],   # line is Claude's
    acts=[('Tải Brochure', BROCHURE, 'primary', 'dl'), ('Đăng ký tư vấn', '#dang-ky', 'secondary')])
_band(PSO_MBA, 'tuyen-sinh', 'Nộp hồ sơ / Đăng ký tư vấn').update(variant='advisor',
    who=('Đội ngũ tư vấn tuyển sinh', 'Hotline 0902 893 823 · admission@pso.edu.vn'), acts=[('Đăng ký tư vấn', '#dang-ky', 'deep')])
_tab(PSO_MBA, 'hoc-phi-hoc-bong')['blocks'].append({'type': 'band', 'style': 'blue',   # Light Blue since 2026-11-26 (user: other background); was A Violet wash band with background (user, 2026-11-25; was the C ruled strip)
    'title': 'Muốn biết mình phù hợp học bổng nào?', 'ps': ['Tư vấn viên xem hồ sơ và gợi ý học bổng, lộ trình thanh toán cho bạn.'],
    'acts': [('Xem chính sách vay học', '#vay-hoc', 'link'), ('Đăng ký tư vấn', '#dang-ky', 'primary')],   # label from brief 10.0 (2026-11-25)
    'comment': 'A Violet wash band (was C ruled strip); copy is Claude\'s.'})
_vb = _band(PSO_MBA, 'vay-hoc', 'Liên hệ hỗ trợ tài chính')
_vb.update(variant='advisor', ps=[], eyebrow=None, contact={'name': 'Bộ phận Hỗ trợ tài chính', 'links': [('phone', 'Hotline: 0938 154 962', 'tel:0938154962'), ('mail', 'finsupport@pso.edu.vn', 'mailto:finsupport@pso.edu.vn')]},   # no eyebrow; icon contact line, "Hotline:", lowercase email (user, 2026-11-26)
           acts=[('Gọi hỗ trợ tài chính', 'tel:0938154962', 'deep'), ('Xem chi tiết', R + 'Vay-hoc-thac-si/index.html', 'secondary')]); _vb.pop('style', None)   # label (user, 2026-11-26)
_db = _band(PSO_MBA, 'danh-gia-nang-luc-quan-ly', 'Làm bài đánh giá năng lực quản lý')
_db.update(variant='center', acts=_db['acts'] + [('Đăng ký tư vấn', '#dang-ky', 'glass')]); _db.pop('style', None)
_dt = _tab(PSO_MBA, 'danh-gia-nang-luc-quan-ly')   # 9.6.1 figures merged into the band (user, 2026-11-26)
_df = next(b for b in _dt['blocks'] if b['type'] == 'figs'); _dt['blocks'].remove(_df); _db['figs'] = _df['items']
_band(PSO_MBA, 'faqs', 'Chưa thấy câu trả lời bạn cần?').update(variant='topics', ps=['Xem nhanh theo chủ đề trong Cẩm nang học thạc sĩ, hoặc hỏi trực tiếp tư vấn viên.'],
    topics=TOPICS, acts=[('Đăng ký tư vấn', '#dang-ky', 'primary')])

# Vay học thạc sĩ as the LAST section of PSO Global and Western MBA, same blocks as the PSO MBA section (user, 2026-11-26).
# The slider is left out (PSO MBA's 396.000.000đ fee does not apply). On PSO Global the loan points + band under the
# comparison table are dropped, so the content appears once.
# Loan section (all 3 pages): slider, document checklist and 5-step process hidden (user, 2026-11-26) - restore by removing this filter
_lt = _tab(PSO_MBA, 'vay-hoc'); _lt['blocks'] = [b for b in _lt['blocks'] if b['type'] not in ('calc', 'checks', 'hsteps')]
import copy as _copy
def loan_tab():
    t = _tab(PSO_MBA, 'vay-hoc')
    return {'slug': 'vay-hoc', 'label': 'Vay học thạc sĩ', 'teaser': t['teaser'], 'h2': t['h2'], 'sub': t['sub'], 'img': (O2 + 'consult.webp', '50% 50%'),
            'comment': 'Vay học thạc sĩ - same blocks as PSO MBA 9.4 without the 396.000.000đ slider (user, 2026-11-26).',
            'blocks': [_copy.deepcopy(b) for b in t['blocks'] if b['type'] != 'calc']}
_gt = loan_tab(); PSO_GLOBAL['tabs'].append(_gt); _gv = _gt['blocks']
_ss = _tab(PSO_GLOBAL, 'so-sanh')['blocks']
_ss[:] = [b for b in _ss if b.get('eyebrow') not in ('Vay học Master', 'Vay học')]
# Financial-support band in PSO Global colours (user, 2026-11-26): gradient band with the Global logo instead of the Light Blue advisor band
_gb = _gv[-1]; _gb.pop('variant', None); _gb.pop('who', None)
_gb.update(style='global', ps=[],
           acts=[('Gọi hỗ trợ tài chính', 'tel:0938154962', 'light'), ('Xem chi tiết', R + 'Vay-hoc-thac-si/index.html', 'secondary')])   # label (user, 2026-11-26)
# School tabs: crest in the sidebar menu; quick facts as cards (user, 2026-11-26)
for _slug, _crest in [('monash-university', 'monash'), ('western-sydney-university', 'wsu'), ('university-of-waikato', 'waikato')]:
    _t = _tab(PSO_GLOBAL, _slug); _t['crest'] = f'../assets/crest-{_crest}.svg'
    for _b in _t['blocks']:
        if _b['type'] == 'figs': _b['cards'] = True
# 4th story from the brief (6.0): Thanh Mai, added to Cau-chuyen-hoc-vien data 2026-11-26
# 3 cards (user, 2026-12-01): Thanh Mai no longer appended
# _blk(PSO_GLOBAL, 'tong-quan', 'Câu chuyện học viên')['names'].append('Thanh Mai')

# MBA Talent
_band(MBA_TALENT, 'hoc-phi-hoc-bong', 'Trả góp 0% lãi suất cho phần học phí còn lại').update(variant='strip', tone='deep', ic='percent',   # C2 Fluted Deep: long copy + 2 buttons (user, 2026-11-27)
   
    acts=[('Xem cách vay', R + 'Vay-hoc-thac-si/index.html', 'link'), ('Đăng ký tư vấn', '#dang-ky', 'primary')])
_band(MBA_TALENT, 'faqs', 'Chưa thấy câu trả lời bạn cần?').update(variant='topics', ps=['Xem nhanh theo chủ đề trong Cẩm nang học thạc sĩ, hoặc hỏi trực tiếp tư vấn viên.'],
    topics=TOPICS, acts=[('Đăng ký tư vấn', '#dang-ky', 'primary')])

# =====================================================================
# WESTERN MBA - source pso.edu.vn/chuong-trinh/western-mba/ (read 2026-11-13; copy verbatim, labels/headlines marked Claude's)
# =====================================================================
WMBA_APPLY = 'https://application.pso.edu.vn/en/western-mba'
WMBA_FAQ = [
    ('CliftonStrengths là gì, khi nào học viên làm bài?', 'Đây là bài đánh giá của Gallup, đo 34 nhóm tài năng, làm online trong khoảng 40–45 phút. Học viên Western MBA nhận mã làm bài sau buổi Orientation và có báo cáo ngay khi hoàn tất.'),
    ('Guru Talks là gì?', 'Buổi đối thoại chiến lược 3 giờ trên campus, có Q&A, với lãnh đạo doanh nghiệp và chuyên gia đầu ngành, do giảng viên phụ trách môn dẫn dắt. Mỗi môn có 2 buổi Guru Talks.'),
    ('Lịch học có ảnh hưởng đến công việc không?', 'Mỗi môn gồm 8 buổi học trực tuyến (2 giờ/buổi), 2 buổi coaching online và 2 ngày on-campus cuối tuần.'),
    ('Học trực tuyến thì được đánh giá thế nào?', 'Mỗi môn đánh giá qua bài tập nhóm, case study cá nhân, bài reflection cá nhân, và quiz.'),
    ('Thời gian khai giảng?', '4 kỳ mỗi năm: tháng 1, 4, 7 và 10.'),
    ('Chưa đủ IELTS 6.5 có học được không?', 'Được. Năm 1 chỉ cần IELTS Academic 5.5 (không kỹ năng nào dưới 5.0) hoặc tương đương. Trước khi vào Giai đoạn 2 cần IELTS 6.5 (không kỹ năng nào dưới 6.0).'),
    ('Chương trình có hỗ trợ tài chính không?', 'Học bổng ~30% học phí, đóng học phí theo 4 đợt, hỗ trợ tài chính khi mở thẻ tín dụng Shinhan và chương trình vay học MBA'),
]
WMBA_P1 = ['Integrated Business Experience', 'Managing Information System', 'Information for Decision Making', 'Leading for Social Impact', 'Frontiers of Branding', 'Strategic Business Management']
WESTERN_MBA = {
    'slug': 'western-mba', 'folder': 'Western-MBA', 'name': 'Western MBA', 'brief_tab': 'pso.edu.vn/chuong-trinh/western-mba (no brief tab)', 'logo': 'assets/Logo/WMBA.svg',
    'desc': 'Bệ phóng sự nghiệp dành cho các quản lý cấp trung với lịch trình linh hoạt, học từ các giảng viên, chuyên gia hàng đầu, kết nối cộng đồng quản lý, rèn luyện tư duy lãnh đạo chuẩn quốc tế, và nhận tấm bằng Thạc sĩ danh giá từ Western Sydney University.',
    'cta2': ('Ứng tuyển', WMBA_APPLY),   # the source sidebar's second button
    'side_facts': [('Bằng cấp', 'Bằng MBA Western Sydney University'), ('Thời gian học', '21-24 tháng'), ('Hình thức', 'Hybrid (Live & On-campus)')],
    'hero': { 'half': True,
        'comment': 'Source hero. Visual: Western Sydney University Parramatta campus, red sky (user\'s photo, 2026-11-13) - ⚠ only 361px wide, a full-size file is needed. Eyebrow = the source tagline (as PSO MBA). ⚠ "6 kỳ nhập học/ năm" contradicts the FAQ "4 kỳ mỗi năm" and the 4-intake calendar - kept verbatim, to confirm.',
        'img': '../assets/western-mba-hero.webp', 'pos': '50% 50%',
        'eyebrow': 'Hybrid learning · Guru Talks · Bằng MBA Western Sydney University',
        'h1': 'Western MBA',
        'sub': 'Bệ phóng sự nghiệp dành cho các quản lý cấp trung với lịch trình linh hoạt, học từ các giảng viên, chuyên gia hàng đầu, kết nối cộng đồng quản lý, rèn luyện tư duy lãnh đạo chuẩn quốc tế, và nhận tấm bằng Thạc sĩ danh giá từ Western Sydney University.',
        'facts': [('Hình thức', 'Hybrid (Live & On-campus)'), ('Thời lượng', '21-24 tháng'), ('Khai giảng', '6 kỳ nhập học/ năm')],
    },
    'form': {'h2': 'Kể mục tiêu của bạn, PSO liên hệ trong 24h.', 'note': FORM_NOTE, 'img': '../assets/pso-mba-class.webp',   # was advising.avif, which cut off heads in the frame (user, 2026-11-25)
             'step2': [  # Claude's - the source form has no step 2
                 {'id': 'exp', 'label': 'Số năm kinh nghiệm', 'options': ['Dưới 5 năm', '5–10 năm', 'Trên 10 năm']},
                 {'id': 'role', 'label': 'Vị trí hiện tại', 'options': ['Leader / Manager', 'Department Head', 'Director', 'Khác']},
                 {'id': 'english', 'label': 'Trình độ tiếng Anh', 'options': ['Chưa có chứng chỉ', 'IELTS dưới 5.5', 'IELTS 5.5–6.0', 'IELTS 6.5 trở lên']},
                 {'id': 'goal', 'label': 'Mục tiêu của bạn'}]},
    'tabs': [
        {'slug': 'tong-quan', 'label': 'Tổng quan', 'teaser': '',
         'comment': 'Source tab "Overview". Local nav = the source tabs (Overview · Chương trình học · Tuyển sinh · Học phí - Học bổng · FAQs); "Vay học MBA" links out to the shared loan page.',
         'blocks': [
            {'type': 'message', 'eyebrow': 'Thông điệp', 'comment': 'Source quote block in the Về PSO team layout, Western colours (user, 2026-11-26). Eyebrow is Claude\'s.',
             'img': R + 'Ve-PSO/assets/ts-le-huynh-phuong-thuc.webp', 'name': 'TS. Lê Huỳnh Phương Thục', 'role': 'Chủ tịch Viện PSO',
             'ps': [
                 'Sau một thời gian làm việc, quản lý cấp trung dễ rơi vào trạng thái ‘mắc kẹt’. Họ có kinh nghiệm nhưng thiếu góc nhìn rộng của người lãnh đạo, trong khi đội ngũ lại kỳ vọng rất nhiều ở họ. Thời đại AI khiến kiến thức thông thường trở nên phổ biến, và áp lực thời gian khiến họ cần một cách học linh hoạt.',
                 'Viện PSO thiết kế Western MBA để nhà quản lý không phải chọn giữa công việc và việc học. Mỗi buổi Guru Talks là dịp để học viên cùng thầy cô và chuyên gia giàu kinh nghiệm thảo luận chính những bài toán mình đang giải.',
                 'Chúng tôi mong muốn mỗi học viên hoàn thành Western MBA không chỉ với một tấm bằng, mà với tư duy chiến lược, năng lực giải quyết vấn đề và sự tự tin để đảm nhận những trọng trách lãnh đạo cao hơn.']},
            {'type': 'points', 'eyebrow': 'Chân dung học viên', 'cols': 4, 'cards': True, 'comment': 'Source "CHÂN DUNG HỌC VIÊN" (4 icons). Cards (user, 2026-11-26).',
             'items': [{'ic': 'calendar', 'h': '5+ năm kinh nghiệm làm việc'}, {'ic': 'people', 'h': '2+ năm quản lý nhóm'},
                       {'ic': 'layers', 'h': 'Quản lý cấp trung tại doanh nghiệp vừa và tập đoàn lớn'}, {'ic': 'target', 'h': 'Hướng tới vai trò Senior Manager, Director'}]},
            {'type': 'statband', 'eyebrow': 'Hoạt động học viên', 'title': '', 'plain': True, 'comment': 'Source "HOẠT ĐỘNG HỌC VIÊN" figures; the 3 activity posts it lists are pso.edu.vn news, not in Tin-tuc data yet.',
             'stats': [{'n': 4, 'show': '4', 'lb': 'chuỗi sự kiện chính'}, {'n': 2000, 'suf': '+', 'show': '2000+', 'lb': 'cựu học viên MBA'}]},
            {'type': 'band', 'variant': 'strip', 'ic': 'award', 'title': 'Khám phá học bổng', 'ps': ['Tìm hiểu thêm tại Học bổng & Tài chính'],
             'acts': [('Xem học bổng', '#hoc-phi-hoc-bong', 'primary')], 'comment': 'Source "Khám phá học bổng" strip. Button label is Claude\'s.'},
         ]},
        {'slug': 'chuong-trinh-hoc', 'label': 'Chương trình học', 'teaser': '2 giai đoạn, 12 môn, hybrid',
         'h2': '2 năm, 12 môn, học theo mô hình hybrid.',
         'sub': 'Western MBA là chương trình Thạc sĩ Quản trị Kinh doanh hợp tác giữa Western Sydney University, Viện ISB và Viện PSO. Chương trình gồm 2 giai đoạn, 12 môn học, học theo mô hình hybrid: học trực tuyến với giảng viên Western Sydney, coaching cùng giảng viên tại Việt Nam và đối thoại với chuyên gia đầu ngành tại Guru Talks.',
         'comment': 'Source tab "Chương trình học" ("GIỚI THIỆU" = the sub). Headline is Claude\'s. The separate "CHƯƠNG TRÌNH HỌC" subject list repeated the Lộ trình lists word for word, so it is shown once (its note kept).',
         'blocks': [
            {'type': 'statband', 'eyebrow': 'Cấu trúc chương trình', 'title': '', 'plain': True,   # no frame (user, 2026-11-26)
             'stats': [{'show': '02', 'lb': 'năm'}, {'show': '02', 'lb': 'giai đoạn'}, {'show': '12', 'lb': 'môn học'}, {'show': '32', 'lb': 'Giờ/môn học'}]},
            {'type': 'phases', 'eyebrow': 'Lộ trình học', 'layout': 'vertical',
             'items': [{'tone': 'm1', 'eb': 'Khởi động', 'h': 'Orientation & CliftonStrengths', 'p': 'Sau buổi Orientation, mỗi học viên làm bài đánh giá CliftonStrengths® của Gallup để nhận báo cáo về 34 nhóm tài năng của bản thân. Đây là điểm xuất phát để bạn hiểu mình đang dẫn dắt người khác bằng thế mạnh nào, trước khi bước vào 6 môn của Giai đoạn 1.'},
                       {'tone': 'm2', 'eb': 'Giai đoạn 1', 'h': 'Nền tảng quản trị (6 môn, term 1–5)', 'p': 'Học viên hoàn thành 6 môn:', 'list': WMBA_P1,
                        'after': ['Mỗi môn 32 giờ theo mô hình hybrid: 8 buổi Virtual Learning cùng giảng viên Western Sydney, 2 buổi coaching online và 2 ngày on-campus gồm coaching và Guru Talks.']},
                       {'tone': 'm3', 'eb': 'Giai đoạn 2', 'h': 'Đổi mới & ứng dụng (6 môn, term 6–8)', 'p': 'Gồm 4 môn:',   # pastel boxes replace the solid maroon accent (user, 2026-12-01)
                       
                        'list': ['Innovation, Creativity and Foresight', 'Business Operations and Logistics', 'Innovation Through Digital Technology', 'Business Analytics in Practice'],
                        'after': ['Và Business Project A & B', 'Điều kiện vào Giai đoạn 2: IELTS Academic 6.5 (không kỹ năng nào dưới 6.0) hoặc đạt 80% bài Placement Test của Western Sydney, và hoàn tất toàn bộ 6 môn Giai đoạn 1.'],
                        'end': 'Hoàn thành 2 giai đoạn: nhận bằng Thạc sĩ Quản trị Kinh doanh của Western Sydney University, Úc.'}],
             'note': '*Môn học có thể thay đổi theo quy định của Western Sydney University'},
            {'type': 'points', 'eyebrow': 'Hình thức học hybrid', 'lead': 'Mỗi môn học 32 giờ, gồm 3 phần:', 'note': '(*) On-campus gói gọn trong 2 ngày cuối tuần.', 'cols': 3, 'cards': True,   # icon cards (user, 2026-11-26)
             'items': [{'ic': 'monitor', 'h': 'Virtual Learning', 'sub': '8 buổi × 2 giờ', 'p': 'Học trực tuyến cùng giảng viên Western Sydney University trên nền tảng E-learning.'},
                       {'ic': 'people', 'h': 'Coaching', 'sub': '2 buổi online × 2 giờ\n2 buổi on-campus × 3 giờ', 'p': 'Giảng viên tại Việt Nam hướng dẫn bài tập, làm việc theo nhóm và cá nhân.'},
                       {'ic': 'chat', 'h': 'Guru Talks', 'sub': '2 buổi on-campus × 3 giờ', 'p': 'Đối thoại chiến lược có Q&A với lãnh đạo doanh nghiệp, chuyên gia đầu ngành, do giảng viên phụ trách môn dẫn dắt.'}]},
            {'type': 'lects', 'eyebrow': 'Giảng viên & khách mời Guru Talks', 'title': 'Giảng viên Western Sydney University – Giai đoạn 1', 'cols': 3, 'more': ('Xem thêm', R + 'Giang-vien/index.html'),
             'comment': 'Source "GIẢNG VIÊN & KHÁCH MỜI GURU TALKS" as Lecture Cards (user, 2026-11-26). No photos on the source - initials until they arrive. ⚠ "Dr. Jeff" / "Dr. Saram" may be GS. Jeff Wongchoti / ThS. Michael Saram in Giang-vien - not assumed.',
             'items': [{'n': 'Dr. Wade Azmy', 'role': 'Integrated Business Experience (IBE)'}, {'n': 'Dr. Premaratne Samaranayake', 'role': 'Managing Information System (MIS)'},
                       {'n': 'Dr. Jeff', 'role': 'Information for Decision Making (IDM)'}, {'n': 'Dr. Stephen', 'role': 'Leading for Social Impact (LSI)'},
                       {'n': 'Dr. Liem Ngo', 'role': 'Frontiers of Branding (FOB)'}, {'n': 'Dr. Saram', 'role': 'Strategic Business Management (SBM)'}]},
            {'type': 'band', 'eyebrow': 'Khách mời Guru Talks', 'title': 'Sắp công bố',
             'ps': ['Mỗi môn học có các buổi Guru Talks – đối thoại chiến lược với lãnh đạo doanh nghiệp và chuyên gia đầu ngành, kết nối câu chuyện thực chiến với kiến thức đang học.'], 'acts': []},
            {'type': 'text', 'eyebrow': 'Cơ sở học tập', 'comment': 'Plain text, out of the key-value row (user, 2026-11-26).', 'campuses': [('../assets/campus-hcm-pham-ngoc-thach.webp', '17 Phạm Ngọc Thạch', 'P. Xuân Hòa, TP.HCM, Việt Nam'), ('../assets/campus-hcm-tran-quang-khai.webp', '196 Trần Quang Khải', 'P. Sài Gòn, TP.HCM, Việt Nam'), ('../assets/campus-hcm-truong-quoc-dung.webp', '05 Trương Quốc Dung', 'Phường Phú Nhuận, TP.HCM, Việt Nam')],   # photo card (user, 2026-11-27)
             'ps': ['Môi trường giáo dục hiện đại và năng động, đạt tiêu chuẩn quốc tế đảm bảo đáp ứng các tiêu chí học tập của học viên. Các cơ sở tọa lạc tại trung tâm giúp học viên thuận tiện di chuyển, phục vụ nhu cầu học tập.']},
         ]},
        {'slug': 'tuyen-sinh', 'label': 'Tuyển sinh', 'teaser': 'Điều kiện, lịch tuyển sinh, hồ sơ',
         'h2': 'Thăng tiến sự nghiệp của bạn',
         'sub': 'Western MBA được thiết kế cho quản lý cấp trung đang đi làm, có từ 5 năm kinh nghiệm, muốn bước lên vai trò Senior Manager, Director và cần một tấm bằng MBA quốc tế để chứng minh năng lực – mà không phải tạm dừng công việc.',
         'comment': 'Source tab "Tuyển sinh".',
         'blocks': [
            {'type': 'rows', 'eyebrow': 'Điều kiện nhập học',
             'items': [{'k': 'Điều kiện học thuật', 'ps': ['Tốt nghiệp Cử nhân trở lên khối ngành Kinh tế tại trường đại học được Western Sydney Việt Nam công nhận. Tốt nghiệp ngành khác hoặc trường đại học nhóm 2: học bổ sung Khóa kiến thức nền trước khi vào chương trình chính.']},
                       {'k': 'Điều kiện tiếng Anh', 'list': ['Năm 1: IELTS Academic 5.5 (không kỹ năng nào dưới 5.0) hoặc tương đương: PTE 59, TOEFL iBT 62 (Writing từ 17), VSTEP B2, PEIC Level 3, Aptis ESOL B2',
                                                             'Năm 2: IELTS Academic 6.5 (không kỹ năng nào dưới 6.0) hoặc tương đương: PTE 59, TOEFL iBT 82 (W 21 · R 13 · S 18 · L 13), hoặc pass EAP5 / đạt 80% bài Placement Test của Western Sydney']},
                       {'k': 'Miễn điều kiện tiếng Anh', 'ps': ['Tốt nghiệp đại học ở nước ngoài, giảng dạy hoàn toàn bằng tiếng Anh, học hoàn toàn tại quốc gia cấp bằng (không gồm chương trình liên kết / học tại Việt Nam), tốt nghiệp không quá 2 năm tính đến lúc xét hồ sơ.']}]},
            {'type': 'intakes', 'eyebrow': 'Thời gian tuyển sinh', 'rows': [('Hạn nộp hồ sơ', PH), ('Nhập học (dự kiến)', PH)],
             # 2026-11-26 (user): same labels and "Kỳ gần nhất" badge as PSO MBA; "Nhập học (dự kiến)" on all four, as in the brief table
             # 2026-12-04 (user screenshot): 6 intakes a year, enrolment date only (the source gives no application deadline); 3 per row
             'kn': False, 'months': (1, 3, 5, 7, 9, 10), 'cols': 3, 'labels': {1: 'Tháng 01/2027', 3: 'Tháng 03/2027', 5: 'Tháng 05/2027', 7: 'Tháng 07/2027', 9: 'Tháng 09/2027', 10: 'Tháng 10/2027'},
             'start': {1: '2027-01-16', 3: '2027-03-20', 5: '2027-05-22', 7: '2027-07-17', 9: '2027-09-04', 10: '2027-10-23'},
             'per': {1: [('Nhập học (dự kiến)', '16/01/2027')], 3: [('Nhập học (dự kiến)', '20/03/2027')], 5: [('Nhập học (dự kiến)', '22/05/2027')], 7: [('Nhập học (dự kiến)', '17/07/2027')], 9: [('Nhập học (dự kiến)', '04/09/2027')], 10: [('Nhập học (dự kiến)', '23/10/2027')]}},
            {'type': 'checks', 'eyebrow': 'Thủ tục nhập học PSO MBA', 'title': 'Đánh dấu từng món khi bạn chuẩn bị xong', 'print': True,
             'comment': '⚠ The source heading says "PSO MBA" on the Western MBA page - kept verbatim, to confirm. Title is Claude\'s.',
             'items': ['Đơn đăng ký dự tuyển sau đại học (Postgraduate Application Form – theo mẫu)', '01 bản sao công chứng bằng Đại học (tiếng Anh + tiếng Việt)',
                       '01 bản sao công chứng bảng điểm Đại học (tiếng Anh + tiếng Việt)', 'Bản sao công chứng chứng chỉ ngoại ngữ IELTS Academic / TOEFL / PTE (nếu có)',
                       'Bản sao công chứng CCCD / hộ chiếu', '02 ảnh 4×6 chụp trong vòng 6 tháng, ghi họ tên, ngày sinh, nơi sinh ở mặt sau',
                       'Sơ yếu lý lịch có xác nhận địa phương (theo mẫu)', 'Giấy khám sức khỏe tổng quát theo mẫu cơ quan y tế']},
            {'type': 'band', 'variant': 'advisor', 'eyebrow': 'Nộp hồ sơ', 'title': 'Ứng tuyển / Đăng ký tư vấn', 'who': ('Đội ngũ tư vấn tuyển sinh', 'Hotline 0902 893 823 · admission@pso.edu.vn'),
             'acts': [('Ứng tuyển', WMBA_APPLY, 'deep'), ('Đăng ký tư vấn', '#dang-ky', 'secondary')], 'comment': 'Source buttons "Ứng tuyển" (application portal) + "Đăng ký tư vấn". Title is Claude\'s.'},
         ]},
        {'slug': 'hoc-phi-hoc-bong', 'label': 'Học phí & Học bổng', 'teaser': '396.000.000 VND, học bổng ~30%',
         'h2': 'Học bổng ~30%, xét cấp từ đầu khóa.', 'comment': 'Source tab "Học phí - Học bổng". Headline is Claude\'s (from the source figures).',
         'blocks': [
            {'type': 'figs', 'eyebrow': 'Học phí - Học bổng', 'cards': True,   # cards (user, 2026-11-26)
             'items': [{'l': 'Học phí toàn khóa', 'v': '396.000.000', 'unit': ' VND', 's': '(12 môn, 2 năm)'},
                       {'l': 'Học bổng ~30%', 'v': '120.000.000', 'unit': ' VND', 's': 'xét cấp từ đầu khóa'},
                       {'l': 'Học phí sau học bổng:', 'v': '276.000.000', 'unit': ' VND', 's': '(23.000.000 VND/môn)'}]},
            {'type': 'rows', 'eyebrow': 'Điều kiện học bổng', 'note': 'Ứng viên đồng thời phải đáp ứng đủ điều kiện nhập học của Western MBA.',
             'items': [{'k': 'Kinh nghiệm', 'ps': ['Ít nhất 5 năm tại doanh nghiệp hoặc tập đoàn lớn, trong đó tối thiểu 2 năm ở vị trí quản lý (Leader/Manager, Department Head, Director hoặc tương đương)']},
                       {'k': 'Minh chứng vị trí công tác', 'ps': ['Thư xác nhận của Phòng Nhân sự, quyết định / thư bổ nhiệm chính thức, hoặc giấy tờ tương đương được Hội đồng Tuyển sinh chấp thuận']},
                       {'k': 'Phỏng vấn', 'ps': ['Phỏng vấn học bổng với Scholarship Selection Board']},
                       {'k': 'Tiếng Anh', 'ps': ['IELTS Academic 5.5 trở lên hoặc tương đương được Western Sydney công nhận']}],
             'comment': 'Source list "Kinh nghiệm: … / Minh chứng …: … / Phỏng vấn … / Tiếng Anh: …" split into label + text; "Phỏng vấn" label is Claude\'s.'},
            {'type': 'band', 'variant': 'strip', 'tone': 'deep', 'ic': 'percent', 'title': 'Vay học MBA',   # C2 Fluted Deep (user, 2026-11-27)
            
             'ps': ['Đóng học phí theo 4 đợt, hỗ trợ tài chính khi mở thẻ tín dụng Shinhan và chương trình vay học MBA.'],
             'acts': [('Xem cách vay', R + 'Vay-hoc-thac-si/index.html', 'link'), ('Đăng ký tư vấn', '#dang-ky', 'primary')],
             'comment': 'Source nav item "Vay học MBA" (links out) - line from the FAQ answer.'},
         ]},
        {'slug': 'faqs', 'label': 'FAQs', 'teaser': '7 câu hỏi', 'h2': 'Câu hỏi thường gặp', 'comment': 'Source tab "FAQs" (7 questions). Headline is Claude\'s.',
         'blocks': [
            {'type': 'faq', 'items': WMBA_FAQ},
            {'type': 'band', 'variant': 'center', 'title': 'Sẵn sàng cho vai trò Senior Manager, Director với tấm bằng MBA từ Western Sydney University',
             'acts': [('Bắt đầu ngay', '#dang-ky', 'light'), ('Ứng tuyển', WMBA_APPLY, 'secondary')], 'comment': 'Source closing band "BẮT ĐẦU NGAY".'},
         ]},
    ],
}
_tab(WESTERN_MBA, 'tuyen-sinh')['img'] = (O2 + 'manager.avif', '50% 30%')
_tab(WESTERN_MBA, 'hoc-phi-hoc-bong')['img'] = (O2 + 'boardroom.avif', '50% 50%')
WESTERN_MBA['tabs'].append(loan_tab())   # Vay học thạc sĩ as the last section, like PSO MBA (user, 2026-11-26)

# PSO Global · Tổng quan: sub-tabs for the 6 main headings (user, 2026-12-01)
_tq = next(t for t in PSO_GLOBAL['tabs'] if t['slug'] == 'tong-quan'); _tq['subnav'] = True
for _b, (_a, _n) in zip(_tq['blocks'], [('tq-truong-doi-tac', 'Trường đối tác'), ('tq-lo-trinh', 'Lộ trình chuyển tiếp'), ('tq-tuyen-sinh', 'Tuyển sinh'),
                                         ('tq-cau-chuyen', 'Câu chuyện học viên'), ('tq-cam-nang', 'Cẩm nang du học'), ('tq-su-kien', 'Sự kiện')]):
    _b['anchor'], _b['nav'] = _a, _n

# PSO Global · each school: the same sticky sub-tabs (user, 2026-12-01)
_SCHOOL_NAV = [(0, 'tong-quan', 'Tổng quan'), (2, 'cau-truc', 'Cấu trúc chương trình'), (3, 'tuyen-sinh', 'Tuyển sinh'),
               (4, 'thu-tuc', 'Thủ tục nhập học'), (5, 'hoc-phi', 'Học phí & học bổng'), (6, 'faq', 'Câu hỏi thường gặp')]
for _t in PSO_GLOBAL['tabs']:
    if _t['slug'] in ('monash-university', 'western-sydney-university', 'university-of-waikato'):
        _t['subnav'] = True
        for _i, _k, _n in _SCHOOL_NAV:
            _t['blocks'][_i]['anchor'], _t['blocks'][_i]['nav'] = _t['slug'] + '-' + _k, _n

PROGRAMS = [PSO_MBA, MBA_TALENT, PSO_GLOBAL, WESTERN_MBA]
