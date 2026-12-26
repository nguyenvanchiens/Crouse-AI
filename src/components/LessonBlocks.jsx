// Hiển thị các block nội dung bài học (định dạng: src/data/SCHEMA.md)
import { Suspense, useState } from 'react';
import { Html, slug, strip } from './Html.jsx';
import { highlight } from '../lib/highlight.jsx';
import { LABS } from '../labs/index.js';

export function CopyButton({ text, label = 'Sao chép' }) {
  const [state, setState] = useState('');
  async function copy() {
    try { await navigator.clipboard.writeText(text); setState('Đã sao chép'); }
    catch { setState('Không sao chép được, hãy bôi đen để chép'); }
    setTimeout(() => setState(''), 1800);
  }
  return <button className="copy" type="button" onClick={copy}><span aria-live="polite">{state || label}</span></button>;
}

const LANG = { python: 'Python', bash: 'Dòng lệnh', json: 'JSON', text: 'Văn bản', js: 'JavaScript' };

export function CodeBlock({ code: raw, lang, caption, out }) {
  const code = String(raw || '').replace(/^\n+|\s+$/g, '');
  return (
    <figure className="code">
      <div className="code-bar"><span>{LANG[lang] || lang || 'Code'}</span><CopyButton text={code} /></div>
      <pre tabIndex={0} aria-label="Đoạn code"><code>{lang === 'text' ? code : highlight(code)}</code></pre>
      {out && <div className="code-out"><span>In ra</span><pre tabIndex={0} aria-label="Kết quả in ra">{out}</pre></div>}
      {caption && <Html as="figcaption" html={caption} />}
    </figure>
  );
}

const TONE = { tip: 'Mẹo', warn: 'Cẩn thận', note: 'Ghi chú' };

function Table({ head, rows, caption }) {
  return (
    <div className="table-wrap" tabIndex={0} role="region" aria-label={caption ? strip(caption) : 'Bảng'}><table>
      {caption && <Html as="caption" html={caption} />}
      <thead><tr>{(head || []).map((h, i) => <Html as="th" scope="col" key={i} html={h} />)}</tr></thead>
      <tbody>{(rows || []).map((r, i) => <tr key={i}>{r.map((c, j) => <Html as="td" key={j} html={c} />)}</tr>)}</tbody>
    </table></div>
  );
}

function Lab({ name }) {
  const L = LABS[name];
  if (!L) return null;
  return <Suspense fallback={<div className="lab-wait" role="status">Đang mở phần thử nghiệm</div>}><L /></Suspense>;
}

export function Block({ b }) {
  switch (b.type) {
    case 'h': return <Html as="h2" id={slug(b.text)} html={b.text} />;
    case 'p': return <Html as="p" html={b.text} />;
    case 'list': {
      const Tag = b.ordered ? 'ol' : 'ul';
      return <Tag>{(b.items || []).map((it, i) => <Html as="li" key={i} html={it} />)}</Tag>;
    }
    case 'callout': {
      const tone = TONE[b.tone] ? b.tone : 'note';
      return <aside className={`note ${tone}`}><strong className="note-title">{b.title || TONE[tone]}</strong><Html as="div" html={b.text} /></aside>;
    }
    case 'example': return <div className="note example"><strong className="note-title">{b.title || 'Ví dụ'}</strong><Html as="div" html={b.text} /></div>;
    case 'analogy': return <Html as="blockquote" html={b.text} />;
    case 'code': return <CodeBlock {...b} />;
    case 'table': return <Table {...b} />;
    case 'prompt':
      return (
        <div className="prompt">
          {b.bad && <div className="prompt-bad"><strong>Prompt chưa tốt</strong><p>{b.bad}</p></div>}
          <div className="prompt-good"><strong>Prompt tốt hơn</strong><CopyButton text={b.good} /><p>{b.good}</p></div>
          {b.why && <p className="prompt-why"><strong>Vì sao tốt hơn:</strong> <Html html={b.why} /></p>}
        </div>
      );
    case 'steps':
      return <ol className="steps">{(b.items || []).map((s, i) => <li key={i}><Html as="strong" html={s.title} /><Html as="div" html={s.text} /></li>)}</ol>;
    case 'lab': return <Lab name={b.name} />;
    default: return b.text ? <Html as="p" html={b.text} /> : null;
  }
}

export default function LessonBlocks({ blocks }) {
  return <div className="prose">{blocks.map((b, i) => <Block key={i} b={b} />)}</div>;
}

export function Mistakes({ items }) {
  if (!items?.length) return null;
  return (
    <section className="mistakes" aria-labelledby="loi-hay-gap">
      <h2 id="loi-hay-gap">Lỗi hay gặp</h2>
      <dl>
        {items.map((m, i) => (
          <div key={i}><Html as="dt" html={m.wrong} /><Html as="dd" html={m.fix} /></div>
        ))}
      </dl>
    </section>
  );
}
