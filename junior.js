// Class 3 and 4 tests. Data lives in the junior_* collections of the same MongoDB as the rest of the site.
const path = require('path');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');

module.exports = ({ app, rateLimit, JWT_SECRET }) => {
  const SECRET = JWT_SECRET + ':junior', PANEL = JWT_SECRET + ':panel'; // PANEL is what admin.js signs with
  const students = () => mongoose.connection.db.collection('junior_students');
  const tests = () => mongoose.connection.db.collection('junior_tests');
  const questions = () => mongoose.connection.db.collection('junior_questions');
  const attempts = () => mongoose.connection.db.collection('junior_attempts');
  const P = '/api/junior';

  const stop = (status, detail) => { throw { status, detail }; };
  const run = fn => async (req, res) => {
    try { res.json(await fn(req)); }
    catch (e) {
      if (e.status) return res.status(e.status).json({ detail: e.detail });
      if (e.code === 11000) return res.status(409).json({ detail: 'That id or username already exists.' });
      console.error(e); res.status(500).json({ detail: 'Server error. Please try again.' });
    }
  };
  const readToken = (req, secret) => { try { return jwt.verify((req.headers.authorization || '').replace('Bearer ', ''), secret); } catch { return null; } };
  const text = v => typeof v === 'string' && v.trim() ? v.trim() : stop(400, 'Please fill in every box.');
  const int = v => Number.isInteger(v) ? v : stop(400, 'A number is missing.');
  const admin = req => { if (readToken(req, PANEL)?.role !== 'panel') stop(403, 'Please log in to the admin panel again.'); };
  const student = async req => {
    const t = readToken(req, SECRET);
    const s = t && await students().findOne({ _id: new mongoose.Types.ObjectId(t.sub) });
    return s || stop(401, 'Please log in again.');
  };

  app.get(['/juniors', '/class-3', '/class-4'], (req, res) => res.sendFile(path.join(__dirname, 'public/junior/index.html')));

  // ---------- admin ----------
  app.post(P + '/students', run(async req => {
    admin(req);
    const b = req.body, username = text(b.username);
    await students().createIndex({ username: 1 }, { unique: true });
    await students().insertOne({ username, name: text(b.name), class_level: int(b.class_level), password_hash: await bcrypt.hash(text(b.password), 10) });
    return 'student added successfully';
  }));
  app.post(P + '/tests', run(async req => {
    admin(req);
    const b = req.body;
    await tests().insertOne({ _id: int(b.id), class_level: int(b.class_level), subject: text(b.subject), title: text(b.title), minutes: int(b.minutes ?? 30) });
    return 'test added';
  }));
  const questionDoc = b => {
    const options = Array.isArray(b.options) ? b.options.map(text) : [];
    const correct = int(b.correct);
    if (options.length < 2 || correct < 0 || correct >= options.length) stop(400, 'Give at least two options and mark the correct one.');
    return { test_id: int(b.test_id), question: text(b.question), options, correct, explanation: String(b.explanation || '') };
  };
  app.post(P + '/questions', run(async req => {
    admin(req);
    await questions().insertOne({ _id: int(req.body.id), ...questionDoc(req.body) });
    return 'question added';
  }));
  app.put(P + '/questions/:id', run(async req => {
    admin(req);
    const r = await questions().updateOne({ _id: Number(req.params.id) }, { $set: questionDoc(req.body) });
    return r.matchedCount ? 'question updated' : stop(404, 'Question not found.');
  }));

  // ---------- students ----------
  const limit = rateLimit({ windowMs: 15 * 60 * 1000, limit: 30, skipSuccessfulRequests: true, message: { detail: 'Too many attempts. Try again in 15 minutes.' } });
  app.post(P + '/login', limit, run(async req => {
    const s = await students().findOne({ username: String(req.body.username || '') });
    if (!s || !(await bcrypt.compare(String(req.body.password || ''), s.password_hash))) stop(401, 'Wrong username or password.');
    return { token: jwt.sign({ sub: String(s._id) }, SECRET, { expiresIn: '8h' }), name: s.name, class_level: s.class_level };
  }));

  const questionsOf = testId => questions().find({ test_id: testId }).sort({ _id: 1 }).toArray();
  const attemptId = (s, testId) => `${s._id}:${testId}`;
  // creates the attempt only the first time, so the timer never restarts
  const openTest = async req => {
    const s = await student(req), id = Number(req.params.id);
    const t = await tests().findOne({ _id: id, class_level: s.class_level });
    if (!t) stop(404, 'Test not found.');
    const _id = attemptId(s, id);
    await attempts().updateOne({ _id }, { $setOnInsert: { student_id: s._id, test_id: id, started_at: Date.now() / 1000, score: null } }, { upsert: true });
    const a = await attempts().findOne({ _id });
    if (a.score !== null) stop(409, 'You already submitted this test.');
    return { t, a, left: Math.floor(t.minutes * 60 - (Date.now() / 1000 - a.started_at)) };
  };

  app.get(P + '/tests', run(async req => {
    const s = await student(req);
    const list = await tests().find({ class_level: s.class_level }).sort({ _id: 1 }).toArray();
    return Promise.all(list.map(async t => {
      const a = await attempts().findOne({ _id: attemptId(s, t._id) });
      return { id: t._id, title: t.title, subject: t.subject, minutes: t.minutes, question_count: (await questionsOf(t._id)).length,
        submitted: !!a && a.score !== null, score: a ? a.score : null };
    }));
  }));
  app.get(P + '/tests/:id', run(async req => {
    const { t, left } = await openTest(req);
    return { title: t.title, seconds_left: Math.max(0, left), questions: (await questionsOf(t._id)).map(q => ({ id: q._id, question: q.question, options: q.options })) };
  }));
  app.post(P + '/tests/:id/submit', run(async req => {
    const { t, a, left } = await openTest(req);
    const answers = left > -60 ? req.body.answers || {} : {}; // 1 minute grace
    const qs = await questionsOf(t._id);
    const clean = Object.fromEntries(qs.filter(q => Number.isInteger(answers[q._id])).map(q => [String(q._id), answers[q._id]]));
    const score = qs.filter(q => clean[q._id] === q.correct).length;
    // score: null in the filter stops a second submission overwriting the first
    const r = await attempts().updateOne({ _id: a._id, score: null }, { $set: { answers: clean, score } });
    if (!r.modifiedCount) stop(409, 'You already submitted this test.');
    return { score, total: qs.length };
  }));
  app.get(P + '/questions', run(async req => {
    const s = await student(req);
    const done = await attempts().find({ student_id: s._id, score: { $ne: null } }).toArray();
    const rows = await Promise.all(done.map(async a => (await questionsOf(a.test_id)).map(q => (
      { id: q._id, question: q.question, options: q.options, correct: q.correct, explanation: q.explanation, chosen: (a.answers || {})[q._id] }))));
    return rows.flat();
  }));
};
