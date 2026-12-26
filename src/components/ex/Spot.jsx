// Tìm câu sai: bấm vào những câu không đúng với nguồn hoặc không đáng tin
import { useState } from 'react';
import { exercises } from '../../lib/store.js';
import { gradeSpot } from '../../lib/grade.js';
import { Html } from '../Html.jsx';

export function SpotText({ parts, marked, toggle, result }) {
  return (
    <div className="spot">
      {parts.map((p, i) => {
        const on = marked.has(i);
        const cls = result ? (on ? (p.bad ? 'hit' : 'miss') : '') : on ? 'on' : '';
        return <button key={i} type="button" className={cls} aria-pressed={on} onClick={() => toggle(i)}><Html html={p.t} /></button>;
      })}
    </div>
  );
}

export default function Spot({ ex, id, submit, clear, result }) {
  const [marked, setMarked] = useState(() => new Set());
  function toggle(i) {
    if (result) clear();
    setMarked(m => { const n = new Set(m); n.has(i) ? n.delete(i) : n.add(i); return n; });
  }
  return (
    <div>
      {ex.source && <div className="source"><strong>{ex.sourceTitle || 'Nguồn'}</strong><Html as="div" html={ex.source} /></div>}
      {ex.lead && <p className="spot-lead"><strong>{ex.lead}</strong></p>}
      <SpotText parts={ex.parts} marked={marked} toggle={toggle} result={result} />
      <div className="ex-actions">
        <button className="btn btn-main" type="button" disabled={!marked.size}
          onClick={() => submit(gradeSpot(ex, marked, exercises.get(id).tries || 0), [...marked])}>
          {marked.size ? `Chấm ${marked.size} câu đã gạch` : 'Bấm vào câu bạn cho là sai'}
        </button>
      </div>
    </div>
  );
}
