// Returns a reason if the text must be blocked, else null. Add words to BAD (whole words only).
const BAD = new Set(('fuck fucker fucking fuk shit bitch bastard asshole dick porn nude nudes slut whore ' +
  'madarchod maderchod behenchod bhenchod bhosdike bhosdi chutiya chutiye chut gandu gaand lund lauda lavde randi harami kamina kutta kutte saala sala ' +
  'मादरचोद बहनचोद भोसडीके चूतिया गांडू रंडी हरामी').split(' '));
const LEET = { 0: 'o', 1: 'i', 3: 'e', 4: 'a', 5: 's', '@': 'a', $: 's' };
exports.check = (raw) => {
  const s = String(raw).normalize('NFKC').toLowerCase().replace(/[\u200b-\u200d]/g, '');
  if (/(https?:|www\.|\.(com|in|me|gg)\b)/.test(s)) return 'links are not allowed';
  if (/\S+@\S+\.\S+/.test(s) || /(\+?91[\s-]?)?\b[6-9](?:[\s-]?\d){9}\b/.test(s)) return 'do not share phone numbers or email';
  if (/\b(insta(gram)?|snap(chat)?|whats ?app|telegram)\b/.test(s)) return 'do not share social media contacts';
  const plain = s.replace(/[a-z0-9@$]+/g, w => /[a-z]/.test(w) ? w.replace(/[013 45@$]/g, c => LEET[c] || c) : w)
    .replace(/\b(?:\p{L}[\s.*_-]+){2,}\p{L}\b/gu, w => w.replace(/[\s.*_-]/g, ''));
  const hit = plain.split(/[^\p{L}\p{M}]+/u).some(w => [w, w.replace(/(.)\1{2,}/g, '$1'), w.replace(/(.)\1{2,}/g, '$1$1')].some(x => BAD.has(x)));
  return hit ? 'offensive language' : null;
};
