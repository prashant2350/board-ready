#!/usr/bin/env node
// Builds the search-friendly pages, sitemap.xml and robots.txt from the same data the app uses.
// Run `npm run seo` after you change chapters, dates or insights, then commit the generated files in public/.
// If you move to your own domain, set SITE_URL (for example SITE_URL=https://boardready.in npm run seo).
const fs = require('fs'), vm = require('vm'), path = require('path');
const SITE = (process.env.SITE_URL || 'https://board-ready.onrender.com').replace(/\/$/, '');
const PUB = path.join(__dirname, '..', 'public');
const TODAY = new Date().toISOString().slice(0, 10);

// --- load the app's own data (index.html + insights files) ---
const lines = fs.readFileSync(path.join(PUB, 'index.html'), 'utf8').split('\n');
const a = lines.findIndex(l => l.startsWith('const CBSE=')), b = lines.findIndex((l, i) => i > a && l.startsWith('const SUBJECTS='));
let e = b; while (!lines[e].startsWith('];')) e++;
const ctx = {}; vm.createContext(ctx);
vm.runInContext(lines.slice(a, e + 1).join('\n').replace(/^const /gm, 'var '), ctx);
vm.runInContext(['insights-data.js', 'insights-data2.js'].map(f => fs.readFileSync(path.join(PUB, f), 'utf8')).join('\n').replace(/^const /gm, 'var ') + '\nthis.INS=INS;this.PAPERS=PAPERS;', ctx);
const { SUBJECTS, SCHED, SYL, SQP, CBSE, INS, PAPERS } = ctx;

const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const SLUG = { hindi: 'hindi', english: 'english', maths: 'maths', science: 'science', it: 'information-technology', sst: 'social-science' };
const NAME = { hindi: 'Hindi', english: 'English', maths: 'Maths', science: 'Science', it: 'Information Technology', sst: 'Social Science' };
const url = p => SITE + p;
const dateLong = d => new Date(d + 'T00:00:00Z').toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const TIER = { A: 'Must-do', B: 'High chance', C: 'Selective' };

const CSS = `:root{--bg:#eef0f3;--fg:#14161b;--muted:#5d6370;--ac:#23262d;--afg:#fff;--card:#fff;--line:rgba(20,22,27,.12)}
@media(prefers-color-scheme:dark){:root{--bg:#0e0f12;--fg:#eceef3;--muted:#9aa1ae;--ac:#e8eaf0;--afg:#10131c;--card:#17191e;--line:rgba(255,255,255,.14)}}
*{box-sizing:border-box}body{margin:0;font:16px/1.65 Inter,system-ui,-apple-system,sans-serif;background:var(--bg);color:var(--fg)}
a{color:inherit}header,main,footer{max-width:820px;margin:0 auto;padding:14px 18px}
header{display:flex;justify-content:space-between;align-items:center;gap:12px}header a.brand{font-weight:800;text-decoration:none;font-size:18px}
nav a{margin-left:14px;font-size:14px;color:var(--muted)}
.btn{display:inline-block;background:var(--ac);color:var(--afg);padding:12px 22px;border-radius:999px;font-weight:700;text-decoration:none}
h1{font-size:clamp(28px,6vw,42px);line-height:1.15;letter-spacing:-.02em;margin:18px 0 8px}h2{font-size:22px;margin:30px 0 10px}h3{font-size:17px;margin:18px 0 6px}
.lead{color:var(--muted);font-size:18px;margin:0 0 16px}.crumb{font-size:13px;color:var(--muted)}
.card{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:6px 18px;margin:10px 0;overflow-x:auto}
table{border-collapse:collapse;width:100%;font-size:14.5px}th,td{text-align:left;padding:9px 10px;border-bottom:1px solid var(--line);vertical-align:top}tr:last-child td{border:0}th{color:var(--muted);font-weight:600}
.tag{display:inline-block;font-size:12px;font-weight:700;padding:2px 9px;border-radius:999px;border:1px solid var(--line)}.tag.A{background:var(--ac);color:var(--afg)}
ul{padding-left:20px}li{margin:4px 0}.note{font-size:13.5px;color:var(--muted)}.cta{background:var(--card);border:1px solid var(--line);border-radius:22px;padding:22px;text-align:center;margin:28px 0}
.chips{display:flex;flex-wrap:wrap;gap:8px;padding:0;list-style:none}.chips a{display:block;padding:8px 14px;border:1px solid var(--line);border-radius:999px;text-decoration:none;font-size:14px;background:var(--card)}
footer{color:var(--muted);font-size:13.5px;padding-bottom:40px}`;

function page({ path: p, title, desc, h1, lead, body, crumbs, ogType = 'article' }) {
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'WebPage', name: title, description: desc, url: url(p), dateModified: TODAY, inLanguage: 'en-IN', isPartOf: { '@type': 'WebSite', name: 'BoardReady', url: SITE + '/' } },
    { '@type': 'BreadcrumbList', itemListElement: crumbs.map(([n, u], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: url(u) })) }] };
  return `<!doctype html><html lang="en-IN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}"><link rel="canonical" href="${url(p)}">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${url(p)}"><meta property="og:type" content="${ogType}"><meta property="og:site_name" content="BoardReady"><meta name="twitter:card" content="summary">
<meta name="theme-color" content="#23262d"><style>${CSS}</style><script type="application/ld+json">${JSON.stringify(ld)}</script></head><body>
<header><a class="brand" href="/">BoardReady</a><nav><a href="/class-10-date-sheet-2027/">Date sheet</a><a href="/#welcome">About</a></nav></header>
<main><p class="crumb">${crumbs.map(([n, u], i) => i < crumbs.length - 1 ? `<a href="${u}">${esc(n)}</a>` : esc(n)).join(' › ')}</p>
<h1>${esc(h1)}</h1><p class="lead">${esc(lead)}</p>${body}</main>
<footer><p>BoardReady is an independent study tracker and is not run by CBSE. Details can change, so always confirm on <a href="${CBSE}" rel="noopener">cbseacademic.nic.in</a> and <a href="https://www.cbse.gov.in/" rel="noopener">cbse.gov.in</a>. Last updated ${dateLong(TODAY)}.</p>
<p><a href="/privacy.html">Privacy</a> · <a href="/terms.html">Terms</a> · <a href="/">Open the app</a></p></footer></body></html>`;
}
const write = (p, html) => { const f = path.join(PUB, p.replace(/^\//, ''), 'index.html'); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, html); };
const subjectLinks = cur => `<ul class="chips">${SUBJECTS.filter(s => s.id !== cur).map(s => `<li><a href="/class-10-${SLUG[s.id]}/">${NAME[s.id]}</a></li>`).join('')}</ul>`;
const first = SCHED[0], last = SCHED[SCHED.length - 1];

// ---------- one page per subject ----------
const urls = [['/', '1.0'], ['/class-10-date-sheet-2027/', '0.9']];
for (const s of SUBJECTS) {
  const d = INS[s.id], P = PAPERS[s.id], ex = SCHED.find(r => r[0] === s.id), n = s.groups.reduce((a, g) => a + g.i.length, 0), nm = NAME[s.id];
  const path_ = `/class-10-${SLUG[s.id]}/`, hi = s.hi ? ' lang="hi"' : '';
  const metaOf = {}; (d.ch || []).forEach(c => metaOf[c.n] = c);
  const musts = (d.ch || []).filter(c => c.t === 'A');
  const body = `
<p><a class="btn" href="/#${s.id}">Track ${esc(nm)} chapters free</a></p>
<h2>CBSE Class 10 ${esc(nm)} exam date 2027</h2>
<p>The ${esc(ex[3])} paper is on <strong>${dateLong(ex[1])}</strong>, ${esc(ex[2])}. See the <a href="/class-10-date-sheet-2027/">full Class 10 date sheet</a>.</p>
<h2>Class 10 ${esc(nm)} chapter list (${n} chapters)</h2>
<p class="note">Marks are typical ranges from recent papers, not official figures. Priority: Must-do chapters have been asked almost every year.</p>
${s.groups.map(g => `<h3${hi}>${esc(g.t)}</h3><div class="card"><table><thead><tr><th>Chapter</th><th>Typical marks</th><th>Priority</th></tr></thead><tbody>${g.i.map(c => { const m = metaOf[c]; return `<tr><td${hi}>${esc(c)}</td><td>${m ? esc(m.m) : '–'}</td><td>${m ? `<span class="tag ${m.t}">${TIER[m.t] || ''}</span>` : ''}</td></tr>`; }).join('')}</tbody></table></div>`).join('')}
${d.pattern ? `<h2>${esc(nm)} question paper pattern</h2><p>${esc(d.pattern.note)}</p><div class="card"><table><thead><tr><th>Section</th><th>Type of question</th><th>Questions × marks</th><th>Marks</th></tr></thead><tbody>${d.pattern.rows.map(r => `<tr>${r.map(x => `<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
<h3>Marks by unit (approximate)</h3><div class="card"><table><tbody>${d.pattern.units.map(u => `<tr><td${hi}>${esc(u[0])}</td><td>${esc(u[1])}</td></tr>`).join('')}</tbody></table></div>` : ''}
${musts.length ? `<h2>Most important ${esc(nm)} topics for boards</h2><p>These topics appeared in nearly every recent paper. No one can promise a particular question, so still cover the whole syllabus.</p>
${musts.map(c => { const h = c.hot.filter(t => t.f === 3); const list = (h.length ? h : c.hot.filter(t => t.f >= 2)); return `<h3${hi}>${esc(c.n)} <span class="note">(${esc(c.m)} marks)</span></h3><ul>${list.map(t => `<li${hi}>${esc(t.t)}</li>`).join('')}</ul>${c.tip ? `<p class="note"><strong>How to prepare:</strong> ${esc(c.tip)}</p>` : ''}`; }).join('')}` : ''}
${d.trend && d.trend.length ? `<h2>Trends from recent ${esc(nm)} papers</h2><ul>${d.trend.map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}
<h2>Official ${esc(nm)} syllabus and sample papers</h2><ul><li><a href="${SYL[s.id]}" rel="noopener">Class 10 ${esc(nm)} syllabus 2026-27 (CBSE PDF)</a></li>
${P && P.sqp ? P.sqp.map(([t, p, m]) => `<li><a href="${p}" rel="noopener">${esc(t)} sample paper</a> and <a href="${m}" rel="noopener">marking scheme</a></li>`).join('') : `<li><a href="${SQP}" rel="noopener">CBSE sample papers</a></li>`}</ul>
<div class="cta"><h2 style="margin-top:0">Track every ${esc(nm)} chapter</h2><p>Tick Study, Practise and Revise for each chapter, follow a plan for your exam date and keep a study streak. Free.</p><a class="btn" href="/#${s.id}">Open ${esc(nm)} in BoardReady</a></div>
<h2>Other Class 10 subjects</h2>${subjectLinks(s.id)}`;
  write(path_, page({ path: path_, title: `CBSE Class 10 ${nm} 2027: Chapters, Weightage and Important Topics | BoardReady`,
    desc: `CBSE Class 10 ${nm} for 2027 boards: all ${n} chapters with typical marks, paper pattern, must-do topics, exam date and official syllabus and sample paper links.`,
    h1: `CBSE Class 10 ${nm} 2027: chapters, weightage and important topics`, lead: `${n} chapters, the paper pattern and the topics that come up most, plus a free tracker to revise them.`, body,
    crumbs: [['Home', '/'], ['Class 10 date sheet', '/class-10-date-sheet-2027/'], [`${nm}`, path_]] }));
  urls.push([path_, '0.8']);
}

// ---------- date sheet ----------
{
  const p = '/class-10-date-sheet-2027/';
  const rows = SCHED.map(([id, d, t, label], i) => { const prev = i ? Math.round((new Date(d) - new Date(SCHED[i - 1][1])) / 864e5) - 1 : 0; return `<tr><td><a href="/class-10-${SLUG[id]}/">${esc(label)}</a></td><td>${dateLong(d)}</td><td>${esc(t)}</td><td>${prev > 0 ? prev + ' free day' + (prev > 1 ? 's' : '') : '–'}</td></tr>`; }).join('');
  const body = `<p><a class="btn" href="/">Start your free countdown</a></p><h2>Class 10 board exam dates</h2><div class="card"><table><thead><tr><th>Subject</th><th>Date</th><th>Time</th><th>Gap before</th></tr></thead><tbody>${rows}</tbody></table></div>
<p class="note">Dates follow the CBSE Class 10 date sheet released in November 2026. IT is a 2-hour paper. Papers start at 10:30 AM. Always confirm on <a href="https://www.cbse.gov.in/" rel="noopener">cbse.gov.in</a>.</p>
<h2>How to use the gaps</h2><p>Use free days for the next subject's weakest chapters, and keep the last two days before each paper light. BoardReady builds a study roadmap from your first exam date and shows how many chapters per week you need.</p>
<h2>Subject-wise chapters and important topics</h2><ul class="chips">${SCHED.map(r => `<li><a href="/class-10-${SLUG[r[0]]}/">${NAME[r[0]]}</a></li>`).join('')}</ul>
<div class="cta"><h2 style="margin-top:0">Be board ready</h2><p>Track all ${SUBJECTS.reduce((a, s) => a + s.groups.reduce((x, g) => x + g.i.length, 0), 0)} chapters across six subjects, with a countdown to your first paper.</p><a class="btn" href="/">Open BoardReady</a></div>`;
  write(p, page({ path: p, title: 'CBSE Class 10 Board Exam Date Sheet 2027 (All Subjects) | BoardReady', desc: `CBSE Class 10 board exams 2027 run from ${dateLong(first[1])} to ${dateLong(last[1])}. See every subject date, timing and the free days between papers.`,
    h1: 'CBSE Class 10 date sheet 2027', lead: `Boards start on ${dateLong(first[1])} with ${NAME[first[0]]} and end on ${dateLong(last[1])} with ${NAME[last[0]]}.`, body, crumbs: [['Home', '/'], ['Class 10 date sheet 2027', p]] }));
}

// ---------- sitemap and robots ----------
fs.writeFileSync(path.join(PUB, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(([u, pr]) => `  <url><loc>${url(u)}</loc><lastmod>${TODAY}</lastmod><priority>${pr}</priority></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(PUB, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /admin/\nDisallow: /api/\n\nSitemap: ${url('/sitemap.xml')}\n`);
console.log(`Built ${urls.length} pages for ${SITE}`);
