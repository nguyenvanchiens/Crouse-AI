// Phân loại từng tình huống: mỗi ý chọn một phương án
import { useState } from 'react';
import { gradeCases } from '../../lib/grade.js';
import { shuffle } from '../../lib/review.js';
import { Html } from '../Html.jsx';

export default function Cases({ ex, id, submit, clear, result }) {
  const [order, setOrder] = useState(() => shuffle(ex.items.map((_, i) => i)));
  const [picks, setPicks] = useState({});
  const left = ex.items.length - Object.keys(picks).length;
  const graded = !!result;

  function redo() { setPicks({}); setOrder(shuffle(ex.items.map((_, i) => i))); clear(); }

  return (
    <form className="cases" onSubmit={e => { e.preventDefault(); submit(gradeCases(ex, picks), picks); }}>
      <ol>
        {order.map((i, k) => {
          const it = ex.items[i];
          const opts = it.options || ex.options;
          return (
            <li key={i}>
              <fieldset disabled={graded}>
                <legend><Html html={it.t} /></legend>
                <div className="seg">
                  {opts.map((o, j) => (
                    <label key={j} className={picks[i] === j ? 'on' : undefined}>
                      <input type="radio" name={`${id}-${i}`} checked={picks[i] === j} onChange={() => setPicks(p => ({ ...p, [i]: j }))} />
                      <Html html={o} />
                    </label>
                  ))}
                </div>
              </fieldset>
            </li>
          );
        })}
      </ol>
      <div className="ex-actions">
        {graded
          ? <button className="btn" type="button" onClick={redo}>Làm lại</button>
          : <button className="btn btn-main" type="submit" disabled={left > 0}>{left > 0 ? `Còn ${left} ý chưa chọn` : 'Chấm bài'}</button>}
      </div>
    </form>
  );
}
