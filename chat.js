// Usernames + anonymous doubt rooms. Students see usernames only; admins can see emails for moderation.
const mongoose = require('mongoose');
const rateLimit = require('express-rate-limit');
const { check } = require('./moderation');
const ROOMS = ['general', 'hindi', 'english', 'maths', 'science', 'it', 'sst'];
const Msg = mongoose.model('Message', new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, index: true, required: true },
  username: String, room: { type: String, index: true }, text: String,
  reports: { type: [mongoose.Schema.Types.ObjectId], default: [] },
  at: { type: Date, default: Date.now, index: { expireAfterSeconds: 90 * 86400 } }
}));
module.exports = ({ app, User, auth, isAdmin, fail }) => {
  const limit = (n) => rateLimit({ windowMs: 60000, limit: n, keyGenerator: r => String(r.user._id), message: { error: 'Slow down a little.' } });
  const bad = (res, s, error) => res.status(s).json({ error });
  const named = (req, res, next) => req.user.username ? next() : bad(res, 403, 'Create a username first.');

  app.put('/api/username', auth, limit(10), async (req, res) => {
    try {
      const u = String(req.body.username || '').trim().toLowerCase();
      if (req.user.username) return bad(res, 409, 'Your username is already set.');
      if (!/^[a-z][a-z0-9_]{2,19}$/.test(u)) return bad(res, 400, 'Use 3–20 letters, numbers or _, starting with a letter.');
      if (check(u.replace(/[_0-9]+/g, ' ')) || check(u) || /admin|boardready|moderator/.test(u)) return bad(res, 400, 'Please choose another username.');
      req.user.username = u; await req.user.save();
      res.json({ username: u });
    } catch (e) { if (e.code === 11000) return bad(res, 409, 'That username is taken.'); fail(res, e); }
  });

  app.get('/api/chat/:room', auth, named, limit(40), async (req, res) => {
    try {
      const admin = isAdmin(req.user);
      let list = await Msg.find({ room: String(req.params.room) }).sort({ at: -1 }).limit(60).lean();
      if (!admin) list = list.filter(m => m.reports.length < 3);
      const emails = admin ? new Map((await User.find({ _id: { $in: list.map(m => m.user) } }, 'email').lean()).map(x => [String(x._id), x.email])) : null;
      res.json({ messages: list.reverse().map(m => ({ id: m._id, username: m.username, text: m.text, at: m.at, mine: String(m.user) === String(req.user._id),
        ...(admin && { email: emails.get(String(m.user)), reports: m.reports.length }) })) });
    } catch (e) { fail(res, e); }
  });

  app.post('/api/chat/:room', auth, named, limit(12), async (req, res) => {
    try {
      const u = req.user, room = String(req.params.room), text = String(req.body.text || '').trim();
      if (!ROOMS.includes(room) || !text || text.length > 500) return bad(res, 400, 'Write 1–500 characters.');
      if (u.mutedUntil > Date.now()) return bad(res, 403, 'You are muted for 24 hours for breaking the chat rules.');
      const why = check(text);
      if (why) {
        u.strikes = (u.strikes || 0) + 1;
        const mute = u.strikes >= 3;
        if (mute) { u.mutedUntil = new Date(Date.now() + 864e5); u.strikes = 0; }
        await u.save();
        return bad(res, 400, `Message blocked: ${why}. ${mute ? 'You are muted for 24 hours.' : `Warning ${u.strikes} of 3.`}`);
      }
      await Msg.create({ user: u._id, username: u.username, room, text });
      res.json({ ok: true });
    } catch (e) { fail(res, e); }
  });

  app.post('/api/chat/message/:id/report', auth, named, limit(10), async (req, res) => {
    try { await Msg.updateOne({ _id: req.params.id, user: { $ne: req.user._id } }, { $addToSet: { reports: req.user._id } }); res.json({ ok: true }); }
    catch (e) { fail(res, e); }
  });

  app.delete('/api/chat/message/:id', auth, async (req, res) => {
    try {
      await Msg.deleteOne({ _id: req.params.id, ...(!isAdmin(req.user) && { user: req.user._id }) });
      res.json({ ok: true });
    } catch (e) { fail(res, e); }
  });
};
