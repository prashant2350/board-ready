// Admin panel API (separate admin ID + password from the environment, not tied to student accounts).
// Set ADMIN_USER and ADMIN_PASSWORD in .env / Render. If either is empty the admin site stays switched off.
const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const rateLimit = require('express-rate-limit');
const mongoose = require('mongoose');

// chapter counts match the SUBJECTS list in public/index.html
const SUBJ = [['hindi', 'Hindi', 28], ['english', 'English', 32], ['maths', 'Mathematics', 14], ['science', 'Science', 13], ['it', 'Information Technology', 12], ['sst', 'Social Science', 23]]
  .map(([id, name, chapters]) => ({ id, name, chapters }));
const ONLINE_MS = 5 * 60 * 1000;
const sha = s => crypto.createHash('sha256').update(String(s)).digest();
const same = (a, b) => crypto.timingSafeEqual(sha(a), sha(b));

function stats(u) {
  let d = {}; try { d = JSON.parse(u.progress || '{}'); } catch {}
  const per = Object.fromEntries(SUBJ.map(s => [s.id, { ticks: 0, full: 0, started: 0 }]));
  const chapters = [];
  for (const [k, v] of Object.entries(d)) {
    const [sid, ...rest] = k.split('|');
    if (!per[sid] || !Array.isArray(v)) continue;
    const t = v.filter(Boolean).length;
    per[sid].ticks += t; if (t === 3) per[sid].full++; if (t) { per[sid].started++; chapters.push({ subject: sid, chapter: rest.join('|'), steps: v }); }
  }
  SUBJ.forEach(s => { per[s.id].pct = Math.round(per[s.id].ticks / (s.chapters * 3) * 100); per[s.id].total = s.chapters; });
  const mine = (u.subjects && u.subjects.length ? SUBJ.filter(s => u.subjects.includes(s.id)) : SUBJ);
  const ticks = mine.reduce((a, s) => a + per[s.id].ticks, 0), max = mine.reduce((a, s) => a + s.chapters * 3, 0);
  return { per, chapters, ticks, pct: max ? Math.round(ticks / max * 100) : 0 };
}
const row = u => {
  const s = stats(u), seen = u.lastSeen || u.updatedAt;
  return { id: String(u._id), name: u.name, email: u.email, school: u.school || '', picture: u.picture || '', subjects: u.subjects || [], target: u.target ?? null,
    exam: u.exam || '', google: !!u.googleId, joined: u.createdAt, lastSeen: seen, online: !!seen && Date.now() - new Date(seen) < ONLINE_MS,
    pct: s.pct, ticks: s.ticks, done: SUBJ.reduce((a, x) => a + s.per[x.id].full, 0), per: s.per };
};

module.exports = function ({ app, User, Activity, JWT_SECRET, fail }) {
  const enabled = !!(process.env.ADMIN_USER && process.env.ADMIN_PASSWORD);
  const SECRET = JWT_SECRET + ':panel'; // different secret from student tokens, so a student token can never open the panel
  const loginLimit = rateLimit({ windowMs: 15 * 60 * 1000, limit: 10, message: { error: 'Too many attempts. Try again in 15 minutes.' } });

  app.post('/api/panel/login', loginLimit, (req, res) => {
    if (!enabled) return res.status(503).json({ error: 'Admin login is not set up. Add ADMIN_USER and ADMIN_PASSWORD on the server.' });
    const ok = same(req.body.id || '', process.env.ADMIN_USER) & same(req.body.password || '', process.env.ADMIN_PASSWORD);
    if (!ok) return res.status(401).json({ error: 'Wrong admin ID or password.' });
    res.json({ token: jwt.sign({ role: 'panel' }, SECRET, { expiresIn: '8h' }), id: process.env.ADMIN_USER });
  });

  const gate = (req, res, next) => {
    try { if (!enabled) throw 0; jwt.verify((req.headers.authorization || '').replace('Bearer ', ''), SECRET); next(); }
    catch { res.status(401).json({ error: 'Please log in again.' }); }
  };
  const P = '/api/panel';

  // ---- Class 3 and 4 (collections written by junior-api)
  app.get(P + '/juniors', gate, async (req, res) => {
    try {
      const all = name => mongoose.connection.db.collection(name).find({}, { projection: { password_hash: 0 } }).toArray();
      const [students, tests, questions, attempts] = await Promise.all(['junior_students', 'junior_tests', 'junior_questions', 'junior_attempts'].map(all));
      res.json({
        students: students.map(s => ({ name: s.name, username: s.username, level: s.class_level,
          results: attempts.filter(a => String(a.student_id) === String(s._id)).map(a => ({ test: (tests.find(t => t._id === a.test_id) || {}).title || 'Test ' + a.test_id, score: a.score,
            total: questions.filter(q => q.test_id === a.test_id).length })) })),
        questions: questions.map(({ _id, ...q }) => ({ id: _id, ...q })),
        tests: tests.map(t => ({ id: t._id, title: t.title, level: t.class_level, subject: t.subject, questions: questions.filter(q => q.test_id === t._id).length }))
      });
    } catch (e) { fail(res, e); }
  });

  // ---- Student popup ("What's new"): written in the Admin panel, shown to each student once per publish
  const Announce = mongoose.models.Announcement || mongoose.model('Announcement', new mongoose.Schema({
    _id: { type: String, default: 'current' },
    title: String, lead: String, button: String, link: String,
    items: [{ _id: false, icon: String, title: String, text: String }],
    active: { type: Boolean, default: false }, version: String, publishedAt: Date
  }, { versionKey: false }));
  const clip = (s, n) => String(s == null ? '' : s).trim().slice(0, n);
  const okLink = l => l === '' || /^(#[\w\-\/]*|\/[\w\-\/.]*|https:\/\/[^\s"'<>]+)$/.test(l);
  const shape = a => ({ title: (a && a.title) || '', lead: (a && a.lead) || '', button: (a && a.button) || '', link: (a && a.link) || '',
    items: ((a && a.items) || []).map(i => ({ icon: i.icon || '', title: i.title || '', text: i.text || '' })),
    active: !!(a && a.active), version: (a && a.version) || '', publishedAt: (a && a.publishedAt) || null });

  app.get('/api/announcement', async (req, res) => {           // public: students read the live popup here
    res.set('Cache-Control', 'no-store');
    try { const a = await Announce.findById('current'); res.json(a && a.active ? { ...shape(a), later: 'Maybe later' } : { active: false }); }
    catch (e) { res.json({ active: false }); }
  });
  app.get(P + '/announcement', gate, async (req, res) => {
    try { res.json(shape(await Announce.findById('current'))); } catch (e) { res.status(500).json({ error: 'Could not load the popup.' }); }
  });
  app.put(P + '/announcement', gate, async (req, res) => {     // save, and publish when publish:true
    try {
      const b = req.body || {}, title = clip(b.title, 80), link = clip(b.link, 200);
      const items = (Array.isArray(b.items) ? b.items : []).slice(0, 8)
        .map(i => ({ icon: clip(i && i.icon, 8), title: clip(i && i.title, 60), text: clip(i && i.text, 240) })).filter(i => i.title);
      if (b.publish && !title) return res.status(400).json({ error: 'Add a title before publishing.' });
      if (!okLink(link)) return res.status(400).json({ error: 'The link must start with # (a page of the site, for example #chat) or https://' });
      const set = { title, lead: clip(b.lead, 200), items, button: clip(b.button, 40), link };
      if (b.publish) Object.assign(set, { active: true, version: new Date().toISOString(), publishedAt: new Date() });
      res.json(shape(await Announce.findByIdAndUpdate('current', { $set: set }, { upsert: true, new: true, setDefaultsOnInsert: true })));
    } catch (e) { console.error(e); res.status(500).json({ error: 'Could not save. Please try again.' }); }
  });
  app.post(P + '/announcement/off', gate, async (req, res) => {
    try { await Announce.findByIdAndUpdate('current', { $set: { active: false } }, { upsert: true, setDefaultsOnInsert: true }); res.json({ ok: true }); }
    catch (e) { res.status(500).json({ error: 'Could not switch it off.' }); }
  });

  app.get(P + '/overview', gate, async (req, res) => {
    try {
      const day = 864e5, now = Date.now(), at = n => new Date(now - n * day);
      const users = await User.find({}).select('-password').lean();
      const rows = users.map(row);
      const since = u => new Date(u.lastSeen);
      const days = [...Array(14)].map((_, i) => new Date(now - (13 - i) * day).toISOString().slice(0, 10));
      const acts = await Activity.find({ at: { $gte: at(14) } }).select('at user').lean();
      const perDay = Object.fromEntries(days.map(d => [d, { events: 0, users: new Set(), joined: 0 }]));
      acts.forEach(a => { const b = perDay[new Date(a.at).toISOString().slice(0, 10)]; if (b) { b.events++; b.users.add(String(a.user)); } });
      rows.forEach(r => { const b = perDay[new Date(r.joined).toISOString().slice(0, 10)]; if (b) b.joined++; });
      res.json({
        total: rows.length, online: rows.filter(r => r.online).length,
        active24h: rows.filter(r => r.lastSeen && since(r) > at(1)).length, active7d: rows.filter(r => r.lastSeen && since(r) > at(7)).length,
        new7: rows.filter(r => new Date(r.joined) > at(7)).length, started: rows.filter(r => r.ticks).length,
        avgPct: rows.length ? Math.round(rows.reduce((a, r) => a + r.pct, 0) / rows.length) : 0,
        google: rows.filter(r => r.google).length,
        days: days.map(d => ({ day: d, events: perDay[d].events, active: perDay[d].users.size, joined: perDay[d].joined })),
        subjects: SUBJ.map(s => { const f = rows.filter(r => !r.subjects.length || r.subjects.includes(s.id)); return { id: s.id, name: s.name, students: f.length, avg: f.length ? Math.round(f.reduce((a, r) => a + r.per[s.id].pct, 0) / f.length) : 0 }; }),
        latest: await Activity.find({}).sort({ _id: -1 }).limit(8).lean().then(a => a.map(feed))
      });
    } catch (e) { fail(res, e); }
  });

  const feed = a => ({ id: String(a._id), user: String(a.user), name: a.name, email: a.email, type: a.type, detail: a.detail, at: a.at });

  app.get(P + '/students', gate, async (req, res) => {
    try {
      const q = String(req.query.q || '').trim().toLowerCase(), sort = String(req.query.sort || 'seen');
      let rows = (await User.find({}).select('-password').lean()).map(row);
      if (q) rows = rows.filter(r => (r.name + ' ' + r.email + ' ' + r.school).toLowerCase().includes(q));
      if (req.query.online === '1') rows = rows.filter(r => r.online);
      const by = { seen: (a, b) => new Date(b.lastSeen || 0) - new Date(a.lastSeen || 0), progress: (a, b) => b.pct - a.pct, joined: (a, b) => new Date(b.joined) - new Date(a.joined), name: (a, b) => a.name.localeCompare(b.name) };
      rows.sort(by[sort] || by.seen);
      const size = 25, pages = Math.max(1, Math.ceil(rows.length / size)), page = Math.min(Math.max(1, +req.query.page || 1), pages);
      res.json({ count: rows.length, page, pages, students: rows.slice((page - 1) * size, page * size) });
    } catch (e) { fail(res, e); }
  });

  app.get(P + '/students/:id', gate, async (req, res) => {
    try {
      if (!/^[a-f\d]{24}$/i.test(req.params.id)) return res.status(400).json({ error: 'Bad student id.' });
      const u = await User.findById(req.params.id).select('-password').lean();
      if (!u) return res.status(404).json({ error: 'Student not found.' });
      const s = stats(u);
      res.json({ student: row(u), chapters: s.chapters, subjects: SUBJ, activity: (await Activity.find({ user: u._id }).sort({ _id: -1 }).limit(150).lean()).map(feed) });
    } catch (e) { fail(res, e); }
  });

  app.get(P + '/activity', gate, async (req, res) => {
    try {
      const f = {};
      if (req.query.type && /^[a-z_]{1,20}$/.test(req.query.type)) f.type = req.query.type;
      if (/^[a-f\d]{24}$/i.test(req.query.user || '')) f.user = req.query.user;
      if (/^[a-f\d]{24}$/i.test(req.query.before || '')) f._id = { $lt: req.query.before };
      const list = await Activity.find(f).sort({ _id: -1 }).limit(51).lean();
      res.json({ events: list.slice(0, 50).map(feed), more: list.length > 50 });
    } catch (e) { fail(res, e); }
  });

  // ---- chat monitor. Message model lives in chat.js, so it is looked up at request time.
  const Msg = () => require('mongoose').model('Message');
  const isId = v => /^[a-f\d]{24}$/i.test(v || '');
  const owners = async ids => new Map((await User.find({ _id: { $in: ids } }).select('name email school picture mutedUntil').lean()).map(u => [String(u._id), u]));
  const who = (u, id) => ({ user: String(id), name: u ? u.name : 'Deleted account', email: u ? u.email : '', school: u?.school || '', picture: u?.picture || '', muted: !!u && u.mutedUntil > Date.now() });

  app.get(P + '/chat', gate, async (req, res) => {
    try {
      const f = {}, { room, user, before, flagged } = req.query;
      if (room && /^[a-z]{1,20}$/.test(room)) f.room = room;
      if (isId(user)) f.user = user;
      if (isId(before)) f._id = { $lt: before };
      if (flagged === '1') f['reports.0'] = { $exists: true };
      const q = String(req.query.q || '').trim().slice(0, 60);
      if (q) { const rx = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i'); f.$or = [{ text: rx }, { username: rx }]; }
      const list = await Msg().find(f).sort({ _id: -1 }).limit(101).lean();
      const page = list.slice(0, 100), map = await owners(page.map(m => m.user));
      const rooms = await Msg().aggregate([{ $group: { _id: '$room', n: { $sum: 1 } } }]);
      res.json({ more: list.length > 100, rooms: Object.fromEntries(rooms.map(r => [r._id, r.n])),
        messages: page.map(m => ({ ...who(map.get(String(m.user)), m.user), id: String(m._id), username: m.username, room: m.room, text: m.text, at: m.at, reports: (m.reports || []).length })) });
    } catch (e) { fail(res, e); }
  });

  // everyone who has chatted, most recent first
  app.get(P + '/chat-people', gate, async (req, res) => {
    try {
      const g = await Msg().aggregate([
        { $group: { _id: '$user', username: { $last: '$username' }, n: { $sum: 1 }, last: { $max: '$at' }, reported: { $sum: { $cond: [{ $gt: [{ $size: { $ifNull: ['$reports', []] } }, 0] }, 1, 0] } } } },
        { $sort: { last: -1 } }]);
      const map = await owners(g.map(x => x._id));
      res.json({ people: g.map(x => ({ ...who(map.get(String(x._id)), x._id), username: x.username, n: x.n, last: x.last, reported: x.reported })) });
    } catch (e) { fail(res, e); }
  });

  app.delete(P + '/chat/:id', gate, async (req, res) => {
    try {
      if (!isId(req.params.id)) return res.status(400).json({ error: 'Bad message id.' });
      await Msg().deleteOne({ _id: req.params.id });
      res.json({ ok: true });
    } catch (e) { fail(res, e); }
  });

  app.put(P + '/students/:id/mute', gate, async (req, res) => {
    try {
      if (!isId(req.params.id)) return res.status(400).json({ error: 'Bad student id.' });
      await User.updateOne({ _id: req.params.id }, { mutedUntil: req.body.mute ? new Date(Date.now() + 864e5) : null, strikes: 0 });
      res.json({ ok: true });
    } catch (e) { fail(res, e); }
  });

  app.delete(P + '/students/:id', gate, async (req, res) => {
    try {
      if (!/^[a-f\d]{24}$/i.test(req.params.id)) return res.status(400).json({ error: 'Bad student id.' });
      await User.findByIdAndDelete(req.params.id); await Activity.deleteMany({ user: req.params.id });
      await Msg().deleteMany({ user: req.params.id });
      res.json({ ok: true });
    } catch (e) { fail(res, e); }
  });

  app.get(P + '/export.csv', gate, async (req, res) => {
    try {
      const cell = v => '"' + String(v ?? '').replace(/"/g, '""').replace(/^([=+\-@])/, "'$1") + '"';
      const rows = (await User.find({}).select('-password').lean()).map(row);
      const head = ['Name', 'Email', 'School', 'Subjects', 'Target %', 'Overall %', 'Steps ticked', 'Chapters fully revised', 'Joined', 'Last seen', ...SUBJ.map(s => s.name + ' %')];
      const out = [head, ...rows.map(r => [r.name, r.email, r.school, r.subjects.join(' ') || 'all', r.target, r.pct, r.ticks, r.done, r.joined && new Date(r.joined).toISOString(), r.lastSeen && new Date(r.lastSeen).toISOString(), ...SUBJ.map(s => r.per[s.id].pct)])];
      res.type('text/csv').send(out.map(r => r.map(cell).join(',')).join('\n'));
    } catch (e) { fail(res, e); }
  });
};
