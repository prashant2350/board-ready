/* Username popup, profile card and doubt chat. Uses USER, api, esc, store, route from index.html. */
(function () {
  const ROOMS = [['general','General'],['maths','Maths'],['science','Science'],['english','English'],['hindi','Hindi'],['sst','SST'],['it','IT']];
  let room = 'general', timer = null, skipped = false;
  const $ = id => document.getElementById(id);
  const form = () => `<form class="cm-name" novalidate><label>Choose a username<span class="cm-at">@<input name="username" maxlength="20" autocomplete="off" placeholder="star_learner"></span></label>
    <small>Do not use your real name. It cannot be changed later. It is linked to your email, which other students never see.</small>
    <div class="cm-err" role="status"></div><button class="btn">Create username</button></form>`;
  window.usernameCard = () => `<section class="auth glass"><h2>Username</h2>${USER.username ? `<div class="cm-chip">@${esc(USER.username)}</div><a class="btn" href="#chat">Open doubt chat</a>` : form()}</section>`;
  window.chatView = () => !USER ? '<section class="auth glass"><h2>Doubt chat</h2><p>Sign in to join.</p><a class="btn" href="#account">Sign in</a></section>'
    : !USER.username ? usernameCard()
    : `<section class="glass cm-chat"><h2>Doubt chat</h2><div class="cm-rooms">${ROOMS.map(([i, n]) => `<button type="button" data-room="${i}" aria-pressed="${i === room}">${n}</button>`).join('')}</div>
      <div class="cm-list" id="cm-list" aria-live="polite">Loading…</div>
      <form id="cm-send"><input name="text" maxlength="500" placeholder="Ask your doubt…" autocomplete="off" aria-label="Message"><button class="btn">Send</button></form>
      <div class="cm-err" id="cm-msg" role="status"></div><small>Be kind. No abuse, links, phone numbers or social IDs. Moderators can see who sent a message. Messages are deleted after 90 days.</small></section>`;

  async function load() {
    const box = $('cm-list'); if (!box || document.hidden) return;
    const r = room;
    try {
      const { messages } = await api('/chat/' + r); if (r !== room || !box.isConnected) return;
      const bottom = box.scrollHeight - box.scrollTop - box.clientHeight < 60 || !box.dataset.ready;
      box.innerHTML = messages.map(m => `<div class="cm-m${m.mine ? ' me' : ''}"><b>@${esc(m.username)}</b><p>${esc(m.text)}</p>
        ${m.email ? `<small>${esc(m.email)} · ${m.reports} reports</small>` : ''}
        <button type="button" data-act="${m.mine || USER.isAdmin ? 'del' : 'report'}" data-id="${m.id}">${m.mine || USER.isAdmin ? 'Delete' : 'Report'}</button></div>`).join('') || '<p>No doubts yet. Ask the first one!</p>';
      box.dataset.ready = 1; if (bottom) box.scrollTop = box.scrollHeight;
    } catch (x) { box.textContent = x.status ? x.message : 'Cannot reach the server.'; }
  }
  window.community = h => {
    clearInterval(timer);
    if (h === 'chat' && $('cm-list')) { load(); timer = setInterval(load, 5000); }
    $('cm-pop')?.remove();
    if (USER && !USER.username && !skipped && h !== 'account' && h !== 'chat' && !document.querySelector('.wn-back'))
      document.body.insertAdjacentHTML('beforeend', `<div id="cm-pop" role="dialog" aria-modal="true" aria-label="Create username"><div><h2>Make your username 🎉</h2><p>New: ask doubts anonymously.</p>${form()}<button type="button" class="ghost" data-skip>Later</button></div></div>`);
  };
  document.addEventListener('click', async e => {
    const t = e.target;
    if (t.hasAttribute('data-skip')) { skipped = true; $('cm-pop').remove(); }
    if (t.dataset.room) { room = t.dataset.room; route(); }
    if (t.dataset.act) {
      const del = t.dataset.act === 'del';
      try { await api('/chat/message/' + t.dataset.id + (del ? '' : '/report'), { method: del ? 'DELETE' : 'POST' }); if (!del) $('cm-msg').textContent = 'Reported. Thank you.'; load(); }
      catch (x) { $('cm-msg').textContent = x.message; }
    }
  });
  document.addEventListener('submit', async e => {
    const f = e.target, send = f.id === 'cm-send';
    if (!send && !f.classList.contains('cm-name')) return;
    e.preventDefault();
    const body = Object.fromEntries(new FormData(f)), err = send ? $('cm-msg') : f.querySelector('.cm-err'), b = f.querySelector('.btn');
    err.textContent = ''; b.disabled = true;
    try {
      if (send) { await api('/chat/' + room, { method: 'POST', body: JSON.stringify(body) }); f.reset(); await load(); }
      else { const j = await api('/username', { method: 'PUT', body: JSON.stringify(body) }); USER.username = j.username; store(); $('cm-pop')?.remove(); route(); }
    } catch (x) { err.textContent = x.status ? x.message : 'Cannot reach the server.'; }
    b.disabled = false;
  });
  route();
})();
