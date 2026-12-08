#!/usr/bin/env python3
"""Chứng nhận học viên - build Chung-nhan-hoc-vien/index.html (2026-11-30).

Shell (head CSS, header, mobile sheet, footer, header JS) is taken from Tim-kiem/index.html
(light page, body.hd-solid docked header, same folder depth). The search page's own <main>
and its results script are swapped for this page's views; cn.css / data.js / cn.js hold the
flow. Run:  python3 Chung-nhan-hoc-vien/_build/build.py
"""
import re, pathlib

ROOT = pathlib.Path(__file__).resolve().parents[2]
OUT = ROOT / 'Chung-nhan-hoc-vien' / 'index.html'
src = (ROOT / 'Tim-kiem' / 'index.html').read_text(encoding='utf8')

CERT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.8l2.1 1.6 2.6-.3 1 2.4 2.4 1-.3 2.6 1.6 2.1-1.6 2.1.3 2.6-2.4 1-1 2.4-2.6-.3L12 21.2l-2.1-1.6-2.6.3-1-2.4-2.4-1 .3-2.6L2.6 12l1.6-2.1-.3-2.6 2.4-1 1-2.4 2.6.3z"/><path d="M8.6 12.2l2.3 2.3 4.5-4.8"/></svg>'
ARROW = '<svg viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>'

MAIN = '''<main id="main" class="cn">
  <section class="wrap cn-top">
    <!-- 1 · Search (home + results). Lead copy is Claude's: the live page only had the title. -->
    <div class="cn-search" id="cnSearch">
      <div class="cn-intro">
        <header class="cn-head" id="heroHead">
          <span class="eyebrow">Chứng nhận học viên</span>
          <h1 class="h1">Tra cứu chứng nhận đào tạo</h1>
          <p class="cn-lead">Xác thực chứng nhận Viện PSO cấp cho học viên các chương trình, khóa học và workshop. Xem, tải bản PDF hoặc chia sẻ chứng nhận chỉ trong vài bước.</p>
        </header>
        <div class="ptabs cn-modes" role="tablist" aria-label="Tra cứu theo">
          <button class="tab" role="tab" type="button" aria-selected="true" data-m="ten">Họ và tên</button>
          <button class="tab" role="tab" type="button" aria-selected="false" tabindex="-1" data-m="ma">Mã chứng nhận</button>
        </div>
        <form class="sr-form" id="cnForm" role="search" action="index.html" novalidate>
          <label class="sr-field" id="cnField">
            <svg class="sr-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/></svg>
            <span class="sr-only">Tra cứu chứng nhận</span>
            <input class="sr-input" id="cnInput" type="search" name="q" autocomplete="off" spellcheck="false" enterkeyhint="search">
            <button class="sr-clear" type="button" id="cnClear" aria-label="Xoá nội dung"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
            <button class="btn btn-primary sr-go" type="submit"><span class="btn-icon" aria-hidden="true">ARROW</span>Tra cứu</button>
          </label>
        </form>
      </div>
      <div class="cn-art" id="cnArt" aria-hidden="true">
        <div class="cn-chip"><span class="cn-chip-ic">CERT</span><span><b>Chứng nhận hợp lệ</b><span>Xác thực bởi Viện PSO</span></span></div>
      </div>
    </div>
    <div class="cn-results" id="cnResults" hidden>
      <p class="sr-sum" id="cnSum" role="status" aria-live="polite"></p>
      <div id="cnList"></div>
      <nav class="pager" id="cnPager" aria-label="Phân trang kết quả" hidden></nav>
    </div>
    <!-- 2 · Trainee profile -->
    <div id="cnTrainee" hidden></div>
    <!-- 3 · Certificate -->
    <div id="cnCert" hidden></div>
  </section>

  <!-- Support (live page: "Không tìm thấy chứng chỉ? Liên hệ hỗ trợ") -->
  <section class="wrap" aria-label="Hỗ trợ tra cứu" style="padding-bottom:var(--section)">
    <div class="cta-band cta-band--violet fade">
      <pso-pattern class="edge l" base="#EEE5F7" light="#A570E5" light-opacity="0.55"></pso-pattern>
      <pso-pattern class="edge r" base="#EEE5F7" light="#A570E5" light-opacity="0.55" flip></pso-pattern>
      <div class="eyebrow">Không tìm thấy chứng chỉ?</div>
      <h2 class="h3">Liên hệ đội ngũ PSO để được hỗ trợ tra cứu chứng nhận</h2>
      <div class="cta-band-row">
        <span class="who"><span class="avatar" aria-hidden="true">PSO</span><span><b>Đội ngũ hỗ trợ học viên</b><span>Hotline 0902 893 823</span></span></span>
        <a class="btn btn-primary btn-sm" href="../Lien-he/index.html"><span class="btn-icon" aria-hidden="true">ARROW</span>Liên hệ hỗ trợ</a>
      </div>
    </div>
  </section>
</main>
<div class="cn-toast" id="cnToast" role="status" aria-live="polite"><svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M5 10.5 8.5 14 15 6.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><span></span></div>
'''.replace('ARROW', ARROW).replace('CERT', CERT)

s = src
s = re.sub(r'<title>.*?</title>', '<title>Chứng nhận học viên · Viện Khoa học Ứng dụng PSO</title>', s, 1)
s = re.sub(r'<meta name="description"[^>]*>', '<meta name="description" content="Tra cứu và xác thực chứng nhận đào tạo do Viện Khoa học Ứng dụng PSO cấp cho học viên: tìm theo họ tên hoặc mã chứng nhận, tải PDF và chia sẻ.">', s, 1)
s = s.replace('</style>', '</style>\n<link rel="stylesheet" href="cn.css">', 1)
s = re.sub(r'<main id="main">.*?</main>\n', MAIN, s, 1, flags=re.S)
# drop the search page's own index + results script, keep shell scripts
s = re.sub(r'<script src="\.\./assets/search/index\.js"></script>\s*<script>.*?</script>\s*', '<script src="data.js"></script>\n<script src="cn.js"></script>\n', s, 1, flags=re.S)
# this page is the destination of the "Chứng nhận học viên" utility link
s = s.replace('href="https://certificate.pso.edu.vn/vi"', 'href="index.html"')
OUT.write_text(s, encoding='utf8')
print('wrote', OUT.relative_to(ROOT), len(s))
