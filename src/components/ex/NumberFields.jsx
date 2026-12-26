// Điền số. Những con số sai thường gặp có lời giải thích riêng (traps)
import { useState } from 'react';
import { gradeNumber } from '../../lib/grade.js';
import { Html } from '../Html.jsx';

export default function NumberFields({ ex, id, saved, submit, clear, result }) {
  const [vals, setVals] = useState(() => (Array.isArray(saved.ans) ? saved.ans : ex.fields.map(() => '')));
  const set = (i, v) => { if (result) clear(); setVals(a => a.map((x, j) => (j === i ? v : x))); };
  return (
    <form className="nums" onSubmit={e => { e.preventDefault(); submit(gradeNumber(ex, vals), vals); }}>
      {ex.fields.map((f, i) => {
        const r = result?.items[i];
        return (
          <div className="num" key={i}>
            <label htmlFor={`${id}-n${i}`}><Html html={f.label} /></label>
            <span className={`num-in${r ? (r.ok ? ' ok' : ' bad') : ''}`}>
              <input id={`${id}-n${i}`} inputMode="decimal" autoComplete="off" value={vals[i] || ''} onChange={e => set(i, e.target.value)} />
              {f.unit && <span>{f.unit}</span>}
            </span>
          </div>
        );
      })}
      <div className="ex-actions"><button className="btn btn-main" type="submit" disabled={vals.every(v => !String(v || '').trim())}>Chấm bài</button></div>
    </form>
  );
}
