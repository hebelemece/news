#!/usr/bin/env node
// Makes the 1200×630 share images, in the site's style.
//
//   NODE_PATH=$(npm root -g) node tools/og-image.js            all posts missing an image
//   NODE_PATH=$(npm root -g) node tools/og-image.js <ref>      one story (both languages)
//   NODE_PATH=$(npm root -g) node tools/og-image.js --site     the front page image (og.png)
//
// Reads each post's front matter (title, category, ref, date, lang) and writes
// assets/og/<ref>-<lang>.png, the path the post's `image:` should point at.

const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '..');
const COLORS = { ai: '#22d3a0', tech: '#ffd60a', cars: '#3866f0', agenda: '#ff5c8a', economy: '#ff8a3d', security: '#a98bff', science: '#5ce1e6', games: '#c5f23a', dev: '#ff6b4a', startups: '#19b3a6', mobile: '#9cc5ff', energy: '#e3b23c' };
const NAMES = {
  en: { ai: 'AI', tech: 'Tech', cars: 'Cars', agenda: 'Agenda', economy: 'Economy', security: 'Security', science: 'Science', games: 'Games', dev: 'Dev', startups: 'Startups', mobile: 'Mobile', energy: 'Energy', paper: 'Ufuk Daily', no: 'No.' },
  tr: { ai: 'Yapay Zekâ', tech: 'Teknoloji', cars: 'Otomobil', agenda: 'Gündem', economy: 'Ekonomi', security: 'Siber Güvenlik', science: 'Bilim', games: 'Oyun', dev: 'Yazılım', startups: 'Girişim', mobile: 'Mobil', energy: 'Enerji', paper: 'Ufuk Günlük', no: 'Sayı' },
};
const MONTHS = {
  en: ['January','February','March','April','May','June','July','August','September','October','November','December'],
  tr: ['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'],
};

function frontMatter(file) {
  const m = fs.readFileSync(file, 'utf8').match(/^---\n([\s\S]*?)\n---/);
  const out = {};
  if (!m) return out;
  for (const line of m[1].split('\n')) {
    const kv = line.match(/^(\w+):\s*(.*)$/);
    if (!kv) continue;
    let v = kv[2].trim();
    if (/^".*"$/.test(v)) v = JSON.parse(v);
    out[kv[1]] = v;
  }
  return out;
}

function launch() {
  const m = fs.readFileSync(path.join(ROOT, '_config.yml'), 'utf8').match(/^launch:\s*(\S+)/m);
  return new Date(m[1] + 'T00:00:00Z');
}

function posts() {
  const list = [];
  for (const lang of ['en', 'tr']) {
    const dir = path.join(ROOT, '_posts', lang);
    for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.md'))) {
      const fm = frontMatter(path.join(dir, f));
      fm.lang = lang;
      fm.day = f.slice(0, 10);
      list.push(fm);
    }
  }
  return list;
}

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const FONTS = '<link href="https://fonts.googleapis.com/css2?family=Archivo+Black&family=Space+Grotesk:wght@500;700&display=swap" rel="stylesheet">';
const BASE = `*{margin:0;box-sizing:border-box}body{width:1200px;height:630px;background:#fff8e1;font-family:"Space Grotesk",sans-serif;color:#141210;
  background-image:radial-gradient(rgba(20,18,16,.85) 1.4px,transparent 1.4px);background-size:26px 26px;position:relative;overflow:hidden}
  .box{border:5px solid #141210;border-radius:22px;box-shadow:12px 12px 0 #141210}`;

function storyHtml(p) {
  const n = NAMES[p.lang], c = COLORS[p.category] || '#ffd60a';
  const [y, mo, d] = p.day.split('-').map(Number);
  const issue = Math.round((Date.UTC(y, mo - 1, d) - launch()) / 864e5) + 1;
  const date = p.lang === 'tr' ? `${d} ${MONTHS.tr[mo - 1]} ${y}` : `${MONTHS.en[mo - 1]} ${d}, ${y}`;
  const len = p.title.length;
  const size = len > 70 ? 60 : len > 52 ? 68 : 78;
  const onDark = p.category === 'cars';
  return `<!doctype html><html><head><meta charset="utf-8">${FONTS}<style>${BASE}
  .card{position:absolute;left:46px;top:46px;right:58px;bottom:58px;background:${c};color:${onDark ? '#fff' : '#141210'};padding:44px 52px;display:flex;flex-direction:column}
  .top{display:flex;gap:14px;align-items:center}
  .k{background:#fff;color:#141210;border:4px solid #141210;border-radius:12px;padding:4px 16px;font-weight:700;font-size:28px}
  .paper{font-family:"Archivo Black";font-size:28px}
  h1{font-family:"Archivo Black";font-size:${size}px;line-height:1.02;letter-spacing:-.02em;margin-top:auto;max-width:960px}
  .foot{display:flex;justify-content:space-between;margin-top:28px;font-weight:700;font-size:26px}
  .stamp{position:absolute;right:30px;top:20px;width:150px;height:150px;border-radius:50%;background:#ff5c8a;color:#141210;border:5px solid #141210;
    display:grid;place-content:center;text-align:center;transform:rotate(-10deg);box-shadow:6px 6px 0 #141210}
  .stamp span{font-weight:700;font-size:22px;line-height:1}.stamp b{font-family:"Archivo Black";font-size:58px;line-height:1}
  ${['agenda','economy','games'].includes(p.category) ? '.stamp{background:#ffd60a}' : ''}
  </style></head><body>
  <div class="card box"><div class="top"><span class="k">${esc(n[p.category])}</span><span class="paper">${esc(n.paper)}</span></div>
  <h1>${esc(p.title)}</h1><div class="foot"><span>${esc(date)}</span><span>news.ufukozdemir.dev</span></div></div>
  <div class="stamp"><span>${n.no}</span><b>${issue}</b></div></body></html>`;
}

function siteHtml() {
  return `<!doctype html><html><head><meta charset="utf-8">${FONTS}<style>${BASE}
  .mast{position:absolute;left:46px;top:40px;right:58px;height:300px;background:#fff;padding:34px 52px}
  .site{font-weight:700;font-size:28px;opacity:.7}
  h1{font-family:"Archivo Black";font-size:116px;line-height:.95;letter-spacing:-.03em;margin-top:22px}
  .tag{font-weight:700;font-size:30px;margin-top:22px;max-width:640px}
  .row{position:absolute;left:46px;right:58px;bottom:58px;display:grid;grid-template-columns:repeat(4,1fr);gap:16px 20px}
  .c{height:72px;padding:0 20px;font-family:"Archivo Black";font-size:28px;display:flex;align-items:center;border-radius:16px!important;box-shadow:7px 7px 0 #141210!important}
  .cal{position:absolute;right:96px;top:92px;width:200px;background:#fff;border:5px solid #141210;border-radius:16px;box-shadow:8px 8px 0 #141210;transform:rotate(4deg);text-align:center;overflow:hidden}
  .cal i{display:block;height:26px;background:#ffd60a;border-bottom:4px dashed #141210}
  .cal b{display:block;font-family:"Archivo Black";font-size:62px;line-height:1.3}.cal span{display:block;font-weight:700;font-size:24px;padding-bottom:10px}
  </style></head><body>
  <div class="mast box"><div class="site">news.ufukozdemir.dev</div><h1>Ufuk Daily</h1><p class="tag">Every morning. TR and EN.</p></div>
  <div class="cal"><i></i><span>TR / EN</span><b>07:00</b><span>every morning</span></div>
  <div class="row">${['ai','tech','cars','economy','security','science','games','agenda'].map(k=>`<div class="c box" style="background:${COLORS[k]};${k==='cars'?'color:#fff':''}">${NAMES.en[k]}</div>`).join('')}</div></body></html>`;
}

async function shoot(page, html, out) {
  await page.setContent(html, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  await page.screenshot({ path: out, type: 'png' });
  console.log('wrote', path.relative(ROOT, out));
}

(async () => {
  const arg = process.argv[2];
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  if (arg === '--site') {
    await shoot(page, siteHtml(), path.join(ROOT, 'og.png'));
  } else {
    for (const p of posts()) {
      if (!p.ref || (arg && p.ref !== arg)) continue;
      const out = path.join(ROOT, 'assets/og', `${p.ref}-${p.lang}.png`);
      if (!arg && fs.existsSync(out)) continue;
      await shoot(page, storyHtml(p), out);
    }
  }
  await browser.close();
})();
