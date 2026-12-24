/* BoardReady · chapter sheets (formula sheets for Maths and Science, quick revision sheets for the rest).
   Data lives in sheets-data-<subject>.js and is written in a tiny text format:
     ## Chapter name     (must match the name in SUBJECTS exactly)
     # Section heading
     = formula (shown in a highlighted box)
     - normal point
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
      if (l[0] === '=') sec.r.push({ k: 'f', t: l.slice(1).trim() });
      else if (l[0] === '|') sec.r.push({ k: 't', c: l.replace(/^\||\|$/g, '').split('|').map((x) => x.trim()) });
      else sec.r.push({ k: 'p', t: l.replace(/^-\s*/, '') });
    });
    return out;
  }
  function sheetsOf(id) {
    if (!CACHE[id] && RAW()[id]) CACHE[id] = parse(RAW()[id]);
    return CACHE[id] || {};
  }
  window.hasSheet = (id, ch) => !!sheetsOf(id)[ch];
  window.sheetStats = () => Object.keys(RAW()).map((id) => [id, Object.keys(sheetsOf(id)).length]);

  function body(secs, hi) {
    return secs.map((s) => {
      let html = '', tbl = null;
      const flush = () => { if (tbl) { html += `<div class="sh-tw"><table>${tbl.map((r, i) => `<tr>${r.map((c) => `<${i ? 'td' : 'th'}>${esc(c)}</${i ? 'td' : 'th'}>`).join('')}</tr>`).join('')}</table></div>`; tbl = null; } };
      s.r.forEach((x) => {
        if (x.k === 't') { (tbl = tbl || []).push(x.c); return; }
        flush();
        html += x.k === 'f' ? `<div class="sh-f">${esc(x.t)}</div>` : `<p>${esc(x.t)}</p>`;
      });
      flush();
      return `<section>${s.h ? `<h3>${esc(s.h)}</h3>` : ''}${html}</section>`;
    }).join('');
  }

  function openSheet(sid, ch) {
    const secs = sheetsOf(sid)[ch];
    if (!secs) return;
    const sub = (typeof SUBJECTS !== 'undefined' ? SUBJECTS : []).find((x) => x.id === sid) || {};
    close();
    const el = document.createElement('div');
    el.id = 'shmod';
    el.className = 'sh-back';
    el.innerHTML = `<div class="sh" role="dialog" aria-modal="true" aria-label="${esc(ch)} sheet">
      <div class="sh-top"><div><small>${esc(NOTES[sid] || 'Quick revision sheet')} · ${esc(sub.name || '')}</small><h2 class="${sub.hi ? 'hi' : ''}">${esc(ch)}</h2></div>
      <div class="sh-btns"><button type="button" class="ghost" id="shprint">Print</button><button type="button" class="ghost" id="shx" aria-label="Close">✕</button></div></div>
      <div class="sh-body ${sub.hi ? 'hi' : ''}">${body(secs)}</div>
      <p class="sh-foot">Made for quick revision. Always cross-check with your NCERT book and teacher.</p></div>`;
    document.body.append(el);
    document.body.classList.add('sh-open');
    el.addEventListener('click', (e) => { if (e.target === el || e.target.id === 'shx') close(); });
    el.querySelector('#shprint').onclick = () => window.print();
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
.sh-body{display:grid;gap:14px;padding-top:12px}
.sh-body h3{font-size:14px;letter-spacing:.04em;text-transform:uppercase;color:var(--muted);margin:0 0 6px}
.sh-body section{display:grid;gap:6px}
.sh-body p{margin:0;padding-left:16px;position:relative;font-size:14.5px}
.sh-body p::before{content:"";position:absolute;left:3px;top:.62em;width:6px;height:6px;border-radius:50%;background:var(--accent)}
.sh-f{background:var(--glass-strong);border:1px solid var(--line);border-radius:12px;padding:9px 13px;font:600 14.5px/1.5 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;overflow-wrap:anywhere}
.sh-tw{overflow-x:auto}.sh-tw table{border-collapse:collapse;font-size:13.5px;min-width:100%}
.sh-tw th,.sh-tw td{border:1px solid var(--line);padding:6px 9px;text-align:left;vertical-align:top}.sh-tw th{background:var(--glass-strong)}
.sh-foot{font-size:12px;color:var(--muted);margin:14px 0 0}
body.sh-open{overflow:hidden}
@media (max-width:640px){.sh{padding:16px;border-radius:20px;max-height:94vh}.shbtn{display:inline-block;margin:6px 0 0}}
@media print{body.sh-open>*:not(#shmod){display:none!important}.sh-back{position:static;background:none;display:block;padding:0;backdrop-filter:none}.sh{max-height:none;overflow:visible;box-shadow:none;border:0;background:#fff;color:#000}.sh *{color:#000!important;background:transparent!important}.sh-f{border:1px solid #999}.sh-btns{display:none}.sh-top{position:static}}
`;
  document.head.append(css);
})();
