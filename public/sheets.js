/* BoardReady · chapter sheets (formula sheets for Maths and Science, quick revision sheets for the rest).
   Data lives in sheets-data-<subject>.js and is written in a tiny text format:
     ## Chapter name     (must match the name in SUBJECTS exactly)
     # Section heading
     = formula (shown in a highlighted box)
     - normal point
     =* formula   /   -* point   (a star marks it as MORE IMPORTANT)
     Formulas containing \ ^ _ { } are typeset as LaTeX (KaTeX). In points and table cells wrap maths in $...$
     | col | col |      (table row, the first row is the header)
   Loaded after ui.js: it adds a "Sheet" button to every chapter row and opens the sheet in a pop-up. */
(function () {
  const RAW = () => window.SHEETRAW || {};
  const CACHE = {};
  const NOTES = { maths: 'Formula sheet', science: 'Formula and key-facts sheet' };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  function parse(txt) {
    const out = {};
    let ch = null, sec = null;
    String(txt).split('\n').forEach((raw) => {
      const l = raw.trim();
      if (!l) return;
      if (l.startsWith('## ')) { ch = l.slice(3).trim(); out[ch] = []; sec = null; return; }
      if (!ch) return;
      if (l.startsWith('# ')) { sec = { h: l.slice(2).trim(), r: [] }; out[ch].push(sec); return; }
      if (!sec) { sec = { h: '', r: [] }; out[ch].push(sec); }
      if (l[0] === '=') { let t = l.slice(1).trim(); const i = t[0] === '*'; if (i) t = t.slice(1).trim(); const [f, n] = t.split(' :: '); sec.r.push({ k: 'f', t: f, n, i }); }
      else if (l[0] === '|') sec.r.push({ k: 't', c: l.replace(/^\||\|$/g, '').split('|').map((x) => x.trim()) });
      else { let t = l.replace(/^-\s*/, ''); const i = t[0] === '*'; if (i) t = t.slice(1).trim(); sec.r.push({ k: 'p', t, i }); }
    });
    return out;
  }
  function sheetsOf(id) {
    if (!CACHE[id] && RAW()[id]) CACHE[id] = parse(RAW()[id]);
    return CACHE[id] || {};
  }
  window.hasSheet = (id, ch) => !!sheetsOf(id)[ch];
  window.sheetStats = () => Object.keys(RAW()).map((id) => [id, Object.keys(sheetsOf(id)).length]);

  /* maths: LaTeX via KaTeX (loaded once from cdnjs, with mhchem for chemical equations) */
  const isTex = (t) => /[\\^_{}]/.test(t);
  const inline = (s) => { const p = String(s).split('$'); return p.length % 2 === 0 ? esc(s) : p.map((x, i) => (i % 2 ? `<span data-tex="${esc(x)}">${esc(x)}</span>` : esc(x))).join(''); };
  let kt = null;
  function loadKatex() {
    if (window.katex) return Promise.resolve();
    if (kt) return kt;
    const B = 'https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.11/';
    kt = new Promise((ok) => {
      const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = B + 'katex.min.css'; document.head.append(l);
      const a = document.createElement('script'); a.src = B + 'katex.min.js';
      a.onload = () => { const m = document.createElement('script'); m.src = B + 'contrib/mhchem.min.js'; m.onload = ok; m.onerror = ok; document.head.append(m); };
      a.onerror = ok; document.head.append(a);
    });
    return kt;
  }
  function typeset(root) {
    if (!window.katex) return;
    root.querySelectorAll('[data-tex]').forEach((n) => { try { katex.render(n.dataset.tex, n, { displayMode: n.tagName === 'DIV', throwOnError: false, strict: 'ignore' }); } catch (e) {} });
  }

  /* shrink any formula or table that is wider than the screen, so nothing ever needs sideways scrolling */
  function fit(root) {
    root.querySelectorAll('.sh-x, .sh-tw, .sh-f small [data-tex], .sh-body p [data-tex]').forEach((box) => {
      const block = box.matches('.sh-x, .sh-tw'), el = box.querySelector('table') || box;
      el.style.fontSize = '';
      const limit = () => (block ? box.clientWidth : box.parentElement.clientWidth - 24);
      const width = () => (block ? box.scrollWidth : box.getBoundingClientRect().width);
      let size = parseFloat(getComputedStyle(el).fontSize);
      while (limit() > 0 && width() > limit() + 1 && size > 8) el.style.fontSize = (size -= 0.5) + 'px';
    });
  }
  const refit = () => { const el = document.getElementById('shmod'); if (el) fit(el); };
  addEventListener('resize', refit);
  if (document.fonts) document.fonts.addEventListener('loadingdone', refit);

  function body(secs) {
    return secs.map((s) => {
      let html = '', tbl = null;
      const flush = () => { if (tbl) { html += `<div class="sh-tw"><table>${tbl.map((r, i) => `<tr>${r.map((c) => `<${i ? 'td' : 'th'}>${inline(c)}</${i ? 'td' : 'th'}>`).join('')}</tr>`).join('')}</table></div>`; tbl = null; } };
      s.r.forEach((x) => {
        if (x.k === 't') { (tbl = tbl || []).push(x.c); return; }
        flush();
        if (x.k === 'f') { const tx = isTex(x.t); html += `<div class="sh-f ${tx ? 'tex' : 'plain'}${x.i ? ' imp' : ''}"><div class="sh-x"${tx ? ` data-tex="${esc(x.t)}"` : ''}>${esc(x.t)}</div>${x.n ? `<small>${inline(x.n)}</small>` : ''}</div>`; }
        else html += `<p${x.i ? ' class="imp"' : ''}>${inline(x.t)}</p>`;
      });
      flush();
      return `<section>${s.h ? `<h3>${esc(s.h)}</h3>` : ''}${html}</section>`;
    }).join('');
  }

  function openSheet(sid, ch) {
    const secs = sheetsOf(sid)[ch];
    if (!secs) return;
    const imp = secs.some((x) => x.r.some((y) => y.i));
    const sub = (typeof SUBJECTS !== 'undefined' ? SUBJECTS : []).find((x) => x.id === sid) || {};
    close();
    const el = document.createElement('div');
    el.id = 'shmod';
    el.className = 'sh-back';
    el.innerHTML = `<div class="sh" role="dialog" aria-modal="true" aria-label="${esc(ch)} sheet">
      <div class="sh-top"><div><small>${esc(NOTES[sid] || 'Quick revision sheet')} · ${esc(sub.name || '')}</small><h2 class="${sub.hi ? 'hi' : ''}">${esc(ch)}</h2></div>
      <div class="sh-btns">${imp ? '<button type="button" class="ghost" id="shimp" aria-pressed="false">★ Important only</button>' : ''}<button type="button" class="ghost" id="shprint">Print</button><button type="button" class="ghost" id="shx" aria-label="Close">✕</button></div></div>
      ${imp ? '<p class="sh-leg">★ marks the formulas and points that are asked most often in board exams.</p>' : ''}
      <div class="sh-body ${sub.hi ? 'hi' : ''}">${body(secs)}</div>
      <p class="sh-foot">Made for quick revision. Always cross-check with your NCERT book and teacher.</p></div>`;
    document.body.append(el);
    document.body.classList.add('sh-open');
    el.addEventListener('click', (e) => { if (e.target === el || e.target.id === 'shx') close(); });
    el.querySelector('#shprint').onclick = () => window.print();
    const ib = el.querySelector('#shimp');
    if (ib) ib.onclick = () => {
      const on = ib.getAttribute('aria-pressed') !== 'true';
      ib.setAttribute('aria-pressed', String(on)); ib.classList.toggle('on', on);
      const b = el.querySelector('.sh-body'); b.classList.toggle('only-imp', on);
      b.querySelectorAll('section').forEach((x) => { x.style.display = on && !x.querySelector('.imp') ? 'none' : ''; });
    };
    loadKatex().then(() => { typeset(el); fit(el); });
    el.querySelector('#shx').focus();
    try { if (window.track) window.track('open_chapter', sid + '|' + ch + '|sheet'); } catch (e) {}
  }
  function close() {
    const el = document.getElementById('shmod');
    if (el) el.remove();
    document.body.classList.remove('sh-open');
  }
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-sheet]');
    if (!b) return;
    e.preventDefault();
    openSheet(b.dataset.sid, b.dataset.sheet);
  });

  /* add a Sheet button to each chapter row of the subject page */
  const oSubject = subject;
  subject = function (s) {
    const html = oSubject(s);
    const have = sheetsOf(s.id);
    return html.replace(/(<div class="ch[^"]*" data-ch="([^"]*)"><div class="name[^"]*">)([^<]*)(<\/div>)/g, (m, a, enc, name, z) => {
      const raw = enc.replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
      if (!have[raw]) return m;
      return `${a}${name}<button type="button" class="shbtn" data-sid="${s.id}" data-sheet="${esc(raw)}" aria-label="Open sheet for ${esc(raw)}">${s.id === 'maths' || s.id === 'science' ? 'Formulas' : 'Notes'}</button>${z}`;
    });
  };

  /* the first page render happened before this file loaded, so draw it again */
  try { if (typeof route === 'function') route(); } catch (e) {}

  const css = document.createElement('style');
  css.textContent = `
.shbtn{margin-left:10px;vertical-align:middle;border:1px solid var(--line);background:var(--glass-strong);color:var(--fg);border-radius:999px;font:700 12px var(--f-head,inherit);padding:4px 12px;min-height:28px;cursor:pointer;white-space:nowrap}
.shbtn:hover{background:var(--accent);color:var(--accent-fg)}
.sh-back{position:fixed;inset:0;z-index:120;background:rgba(10,15,35,.6);display:grid;place-items:center;padding:12px;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}
.sh{width:100%;max-width:720px;max-height:92vh;overflow:auto;background:var(--bg);color:var(--fg);padding:20px 22px;border-radius:24px;overscroll-behavior:contain;border:1px solid var(--edge);box-shadow:var(--shadow)}
.sh-top{display:flex;justify-content:space-between;gap:12px;align-items:flex-start;position:sticky;top:-20px;background:var(--bg);padding:6px 0 10px;margin-top:-6px;z-index:1;border-bottom:1px solid var(--line)}
.sh-top small{color:var(--muted);font-size:12.5px}.sh-top h2{font-size:21px;line-height:1.25;margin:2px 0 0}
.sh-btns{display:flex;gap:8px;flex:none}.sh-btns .ghost{min-height:36px;padding:6px 14px;cursor:pointer}
.sh-body{display:grid;grid-template-columns:minmax(0,1fr);gap:14px;padding-top:12px}
.sh-body h3{font-size:14px;letter-spacing:.04em;text-transform:uppercase;color:var(--muted);margin:0 0 6px}
.sh-body section{display:grid;grid-template-columns:minmax(0,1fr);gap:6px}
.sh-body p{margin:0;padding-left:16px;position:relative;font-size:14.5px}
.sh-body p::before{content:"";position:absolute;left:3px;top:.62em;width:6px;height:6px;border-radius:50%;background:var(--accent)}
.sh-f{min-width:0;background:var(--glass-strong);border:1px solid var(--line);border-radius:12px;padding:10px 14px;overflow-wrap:anywhere}
.sh-x{overflow:hidden;padding:2px 0}.sh-f small{display:block;margin-top:4px;font:400 13px/1.6 var(--f-body,system-ui);color:var(--muted)}
.sh-f.plain{font:500 17px/1.6 "Cambria Math","STIX Two Math","Latin Modern Math","Times New Roman",serif}
.sh-f.tex{font-size:15.5px}.sh-f .katex-display{margin:0;text-align:left}.sh-f .katex-display>.katex{text-align:left}
.sh-f.imp{border-left:4px solid var(--accent)}
.sh-f.imp::before{content:"★ MORE IMPORTANT";display:block;font:700 10.5px var(--f-head,inherit);letter-spacing:.08em;color:var(--accent);margin-bottom:3px}
.sh-body p.imp{font-weight:600}.sh-body p.imp::before{content:"★";background:none;width:auto;height:auto;top:1px;left:0;color:var(--accent);font-size:13px;border-radius:0}
.sh-body p.imp{padding-left:20px}
.sh-leg{margin:10px 0 0;font-size:12.5px;color:var(--muted)}
.sh-btns .ghost.on{background:var(--accent);color:var(--accent-fg)}
.sh-body.only-imp .sh-tw,.sh-body.only-imp p:not(.imp),.sh-body.only-imp .sh-f:not(.imp){display:none}
.sh-body p .katex{font-size:1.05em}
.sh-tw{overflow-x:auto}.sh-tw table{border-collapse:collapse;font-size:13.5px;min-width:100%}
.sh-tw th,.sh-tw td{border:1px solid var(--line);padding:6px 9px;text-align:left;vertical-align:top}.sh-tw th{background:var(--glass-strong)}
.sh-foot{font-size:12px;color:var(--muted);margin:14px 0 0}
body.sh-open{overflow:hidden}
@media (max-width:640px){.sh-top{flex-wrap:wrap}.sh-tw th,.sh-tw td{padding:5px 3px;text-align:center}.sh{padding:16px;border-radius:20px;max-height:94vh}.shbtn{display:inline-block;margin:6px 0 0}}
@media print{body.sh-open>*:not(#shmod){display:none!important}.sh-back{position:static;background:none;display:block;padding:0;backdrop-filter:none}.sh{max-height:none;overflow:visible;box-shadow:none;border:0;background:#fff;color:#000}.sh *{color:#000!important;background:transparent!important}.sh-f{border:1px solid #999}.sh-btns{display:none}.sh-top{position:static}}
`;
  document.head.append(css);
  setTimeout(loadKatex, 1500);
})();
