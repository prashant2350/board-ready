/* "What's new" popup. The text is written in the Admin panel (Popup tab). Each time the admin presses Publish the popup gets a
   new version, and every logged-in student sees it once. Nothing needs to be edited here or redeployed. */
(function () {
  const css = `.wn-back{position:fixed;inset:0;z-index:100;background:rgba(10,15,35,.55);display:grid;place-items:center;padding:16px;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}
.wn{max-width:460px;width:100%;max-height:90vh;overflow:auto;padding:24px;display:flex;flex-direction:column;gap:14px;background:var(--bg);color:var(--fg);border:1px solid var(--edge);border-radius:22px;box-shadow:var(--shadow)}
.wn h2{font-size:24px;margin:0}.wn p{margin:0;color:var(--muted)}.wn ul{list-style:none;margin:0;padding:0;display:grid;gap:10px}
.wn li{display:grid;grid-template-columns:34px 1fr;gap:10px;align-items:start;font-size:14px}.wn li i{font-style:normal;font-size:24px;line-height:1.2}.wn li b{display:block;font-family:var(--f-head)}.wn li span{color:var(--muted)}
.wn .acts{display:flex;gap:8px;flex-wrap:wrap}.wn .acts>*{flex:1;text-align:center;border:0;cursor:pointer;min-height:44px}`;
  let shown = false;
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const k = () => 'boardready.whatsnew.' + ((typeof USER !== 'undefined' && USER && USER.email) || '');
  const seen = v => { try { return localStorage.getItem(k()) === v; } catch (e) { return false; } };
  const mark = v => { try { localStorage.setItem(k(), v); } catch (e) {} };

  function show(W) {
    const st = document.createElement('style'); st.textContent = css; document.head.append(st);
    const back = document.createElement('div'); back.className = 'wn-back';
    back.innerHTML = `<div class="wn" role="dialog" aria-modal="true" aria-labelledby="wn-t"><h2 id="wn-t">${esc(W.title)}</h2>${W.lead ? `<p>${esc(W.lead)}</p>` : ''}
      <ul>${(W.items || []).map(i => `<li><i aria-hidden="true">${esc(i.icon)}</i><div><b>${esc(i.title)}</b><span>${esc(i.text)}</span></div></li>`).join('')}</ul>
      <div class="acts">${W.button ? `<button class="btn" type="button" id="wn-go">${esc(W.button)}</button>` : ''}<button class="ghost" type="button" id="wn-later">${esc(W.button ? (W.later || 'Maybe later') : 'Got it')}</button></div></div>`;
    const prev = document.activeElement;
    const close = go => { mark(W.version); back.remove(); document.removeEventListener('keydown', onKey); if (go && W.link) location.hash = W.link; else if (prev && prev.focus) prev.focus(); };
    const onKey = e => { if (e.key === 'Escape') close(false); };
    back.addEventListener('click', e => { if (e.target === back) close(false); });
    const go = back.querySelector('#wn-go'); if (go) go.onclick = () => close(true);
    back.querySelector('#wn-later').onclick = () => close(false);
    document.addEventListener('keydown', onKey);
    document.body.append(back); (go || back.querySelector('#wn-later')).focus();
  }

  window.maybeWhatsNew = function () {
    if (shown || typeof USER === 'undefined' || !USER) return;
    shown = true;
    fetch('/api/announcement', { cache: 'no-store' }).then(r => r.json())
      .then(d => { if (d && d.active && d.version && !seen(d.version)) show(d); }).catch(() => {});
  };
})();
