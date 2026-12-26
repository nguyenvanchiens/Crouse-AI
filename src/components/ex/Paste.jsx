// Người học dùng chatbot thật ở ngoài, dán kết quả AI trả về vào đây. Trang chấm kết quả, không chấm câu chữ của prompt.
import { useState } from 'react';
import { exercises } from '../../lib/store.js';
import { Html } from '../Html.jsx';

const BOTS = [['ChatGPT', 'https://chatgpt.com/'], ['Claude', 'https://claude.ai/'], ['Gemini', 'https://gemini.google.com/']];

export default function Paste({ ex, id, saved, submit, clear }) {
  const [text, setText] = useState(typeof saved.ans === 'string' ? saved.ans : '');
  return (
    <div className="paste">
      {!ex.offline && (
        <p className="paste-bots">Mở một chatbot để làm: {BOTS.map(([n, u], i) => <span key={n}>{i > 0 && ', '}<a href={u} target="_blank" rel="noopener noreferrer">{n}</a></span>)}. Bản miễn phí là đủ.</p>
      )}
      <label htmlFor={`${id}-p`}>{ex.pasteLabel || 'Dán câu trả lời của AI vào đây'}</label>
      <textarea id={`${id}-p`} rows={ex.rows || 8} value={text} placeholder={ex.placeholder} spellCheck={false}
        onChange={e => { setText(e.target.value); clear(); }} onBlur={() => exercises.save(id, { ans: text })} />
      {ex.pasteNote && <Html as="p" className="muted" html={ex.pasteNote} />}
      <div className="ex-actions"><button className="btn btn-main" type="button" disabled={!text.trim()} onClick={() => submit({ ...ex.check(text), plain: true }, text)}>Chấm kết quả</button></div>
    </div>
  );
}
