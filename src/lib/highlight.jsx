// Tô màu cú pháp đơn giản cho Python, bash, JSON. Trả về mảng phần tử React.
const KW = /^(def|return|import|from|as|for|in|if|elif|else|while|class|with|try|except|finally|raise|assert|lambda|and|or|not|is|None|True|False|async|await|yield|pass|break|continue|global|del|const|let|var|function|export|new|null|true|false)$/;

export function highlight(code) {
  const re = /("""[\s\S]*?(?:"""|$)|'''[\s\S]*?(?:'''|$)|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|(#[^\n]*)|\b(\d[\d_]*(?:\.\d+)?)\b|\b([A-Za-z_]\w*)(?=\s*\()|\b([A-Za-z_]\w*)\b/g;
  const out = [];
  let last = 0, m, k = 0;
  while ((m = re.exec(code))) {
    if (m.index > last) out.push(code.slice(last, m.index));
    const [tok, str, com, n, fn, word] = m;
    const cls = str ? 'tok-s' : com ? 'tok-c' : n ? 'tok-n'
      : fn ? (KW.test(fn) ? 'tok-k' : 'tok-f') : word && KW.test(word) ? 'tok-k' : '';
    out.push(cls ? <span key={k++} className={cls}>{tok}</span> : tok);
    last = re.lastIndex;
  }
  if (last < code.length) out.push(code.slice(last));
  return out;
}
