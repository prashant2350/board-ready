// Serves /juniors (both classes; /class-3 and /class-4 still work), and forwards /api/junior/* to FastAPI in the same container
const path = require('path');
module.exports = (app, rateLimit) => {
  app.get(['/juniors', '/class-3', '/class-4'], (req, res) => res.sendFile(path.join(__dirname, 'public/junior/index.html')));
  app.use('/api/junior/login', rateLimit({ windowMs: 15 * 60 * 1000, limit: 30, skipSuccessfulRequests: true, message: { detail: 'Too many attempts. Try again in 15 minutes.' } }));
  app.use('/api/junior', async (req, res) => {
    try {
      const r = await fetch('http://127.0.0.1:8000' + req.originalUrl, {
        method: req.method,
        headers: { 'content-type': 'application/json', authorization: req.headers.authorization || '' },
        body: ['GET', 'HEAD'].includes(req.method) ? undefined : JSON.stringify(req.body || {})
      });
      res.status(r.status).type('application/json').send(await r.text());
    } catch (e) {
      console.error('FastAPI unreachable:', e.message);
      res.status(503).json({ detail: 'The test service is starting. Try again in a minute.' });
    }
  });
};
