// Turns normally typed maths and science into proper formatting. Text that already has $...$ is left alone.
function pretty(text) {
  const s = String(text ?? '');
  if (s.includes('$')) return s;
  const low = d => [...d].map(n => '₀₁₂₃₄₅₆₇₈₉'[n]).join('');
  return s
    .replace(/(\d)\s*[x*]\s*(?=\d)/g, '$1 × ')
    .replace(/(\d)\s+\/\s+(?=\d)/g, '$1 ÷ ')
    .replace(/>=/g, '≥').replace(/<=/g, '≤').replace(/!=/g, '≠')
    .replace(/(\d)\s*deg(rees?)?\b/g, '$1°')
    .replace(/\b(H2O|CO2|O2|N2|H2)\b/g, f => f.replace(/\d/g, low))
    .replace(/\^2\b/g, '²').replace(/\^3\b/g, '³')
    .replace(/sqrt\(([^()]+)\)/g, (m, a) => `$\\sqrt{${a}}$`)
    .replace(/(^|[^\d\/])(\d+)\/(\d+)(?![\d\/])/g, (m, b, top, bottom) => `${b}$\\frac{${top}}{${bottom}}$`)
    .replace(/(\w+)\^(\d+)/g, (m, a, p) => `$${a}^{${p}}$`);
}
