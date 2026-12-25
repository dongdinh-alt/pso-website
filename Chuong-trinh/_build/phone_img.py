"""Phone copies for large local photos.
- `python3 Chuong-trinh/_build/phone_img.py` makes <name>-828.webp beside every local photo >= 1200px and >= 60KB that a page uses
  (plus a full-size .webp for .jpg/.png), records the widths in phone_img.json, and adds srcset to the hand-written pages.
- The build scripts call add_srcset() on their output. An <img> that already has a srcset is left alone.
sizes: 276px on phones, so a 3x screen asks for 828px; 1440px elsewhere, so tablets and desktops keep the full-size file."""
import glob, json, os, re, subprocess
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(HERE)); DB = os.path.join(HERE, 'phone_img.json')
SIZES = '(max-width: 767px) 276px, 1440px'
HAND = ['Trang-chu', 'Doi-tac', 'PSO-Connect', 'Ve-PSO', 'Vay-hoc-thac-si']
TALL = ('hero-mba', 'hero-avenir-home-b', 'campus-monash-hd', 'campus-wsu-hd', 'campus-waikato-hd', 'lifelong-banner')   # cropped tall on phones: an 828px copy looks soft there, so only the .webp conversion applies
SKIP = ('aicpa-cima',)   # logos: their width is auto, so sizes would change it
IMG = re.compile(r'<img\b[^>]*?\bsrc="([^"]+)"[^>]*>')

def key(src, page_dir): return os.path.normpath(os.path.join(page_dir, src.split('?')[0]))

def add_srcset(html, page_dir):
    """page_dir: folder of the page, relative to the project root"""
    db = json.load(open(DB, encoding='utf-8')) if os.path.exists(DB) else {}
    html = re.sub(r' srcset="[^"]*" sizes="' + re.escape(SIZES) + '"', '', html)   # drop our own first, so a re-run picks up changes
    def one(m):
        tag, src = m.group(0), m.group(1)
        if 'srcset=' in tag or 'frame-img' in tag or src.startswith(('http', 'data:')): return tag   # frame-img: tall phone crop, needs the full height
        e = db.get(key(src, page_dir))
        if not e: return tag
        stem = os.path.splitext(src)[0]
        small = f'{stem}-828.webp 828w, ' if e['small'] else ''
        return tag.replace(f'src="{src}"', f'src="{src}" srcset="{small}{stem}{e["ext"]} {e["w"]}w" sizes="{SIZES}"', 1)
    i = max(html.find('</header>'), 0)   # not the header: mega-images.js swaps src there, and a srcset would win over it
    return html[:i] + IMG.sub(one, html[i:])

def main():
    used = set()
    for p in glob.glob(os.path.join(ROOT, '*/*.html')) + glob.glob(os.path.join(ROOT, '*/*/*.html')):
        d = os.path.relpath(os.path.dirname(p), ROOT)
        if d.startswith(('design-system', 'MBA Stack')) or '/data' in d or '_build' in d: continue
        t = open(p, encoding='utf-8').read()
        for m in IMG.finditer(t[max(t.find('</header>'), 0):]):
            s = m.group(1)
            if 'frame-img' not in m.group(0) and not s.startswith(('http', 'data:')): used.add(key(s, d))
    db = {}
    for f in sorted(used):
        full = os.path.join(ROOT, f); stem, ext = os.path.splitext(full)
        if ext.lower() not in ('.webp', '.avif', '.jpg', '.jpeg', '.png') or not os.path.exists(full) or os.path.getsize(full) < 60000 or any(k in f for k in SKIP): continue
        w = int(subprocess.run(['sips', '-g', 'pixelWidth', full], capture_output=True, text=True).stdout.split()[-1])
        if w < 1200: continue
        small = stem + '-828.webp'; tall = any(k in f for k in TALL)
        if not tall and not os.path.exists(small): subprocess.run(['cwebp', '-quiet', '-m', '6', '-q', '80', '-resize', '828', '0', full, '-o', small], check=True)
        big = ext
        if ext.lower() in ('.jpg', '.jpeg', '.png'):
            if not os.path.exists(stem + '.webp'): subprocess.run(['cwebp', '-quiet', '-m', '6', '-q', '84', full, '-o', stem + '.webp'], check=True)
            if os.path.getsize(stem + '.webp') < os.path.getsize(full): big = '.webp'
        if tall and big == ext: continue   # nothing lighter to offer
        db[f] = {'w': w, 'ext': big, 'small': not tall}
        print(f'{os.path.getsize(full)//1024:>5} KB -> {os.path.getsize(stem+big)//1024:>4} full / {0 if tall else os.path.getsize(small)//1024:>3} phone  {f}')
    json.dump(db, open(DB, 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
    for d in HAND:
        p = os.path.join(ROOT, d, 'index.html'); s = open(p, encoding='utf-8').read(); o = add_srcset(s, d)
        if o != s: open(p, 'w', encoding='utf-8').write(o); print('srcset', d, o.count(SIZES))

if __name__ == '__main__': main()
