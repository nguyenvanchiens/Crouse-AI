// Tự viết câu trả lời, rồi tự chấm theo từng tiêu chí bên cạnh bài mẫu.
// Phần máy chấm được (độ dài, ý bắt buộc) thì chấm trước; phần còn lại người học tự đối chiếu.
import { useState } from 'react';
import { exercises } from '../../lib/store.js';
import { words } from '../../lib/grade.js';
import { Html } from '../Html.jsx';

export default function Write({ ex, id, saved, submit, clear }) {
  const fields = ex.fields || [{ label: ex.label || 'Câu trả lời của bạn', rows: ex.rows || 6, min: ex.minWords || 30 }];
  const init = Array.isArray(saved.ans) ? saved.ans : [];
  const [vals, setVals] = useState(() => fields.map((_, i) => init[i] || ''));
  const [step, setStep] = useState(saved.passedAt ? 'compare' : 'write');
  const [marks, setMarks] = useState({});
  const [note, setNote] = useState('');

  const save = () => exercises.save(id, { ans: vals });
  function edit(i, v) { setVals(a => a.map((x, j) => (j === i ? v : x))); setNote(''); }

  function compare() {
    save();
    const short = fields.findIndex((f, i) => words(vals[i]) < (f.min ?? 15));
    if (short >= 0) { setNote(`Mục “${fields[short].label}” mới có ${words(vals[short])} từ, cần ít nhất ${fields[short].min ?? 15} từ để đủ ý.`); return; }
    const all = vals.join('\n');
    const miss = (ex.must || []).find(m => !m.re.test(all));
    if (miss) { setNote(miss.why); return; }
    setStep('compare');
  }
  function grade() {
    const items = ex.rubric.map((r, i) => ({ ok: marks[i] === 1, label: r.t, why: marks[i] === 1 ? '' : r.fix }));
    const need = ex.need ?? ex.rubric.length;
    const right = items.filter(x => x.ok).length;
    submit({ ok: right >= need, title: `Bạn tự chấm ${right}/${items.length} tiêu chí. ${right >= need ? '' : 'Sửa bài theo các ý dưới đây rồi chấm lại.'}`.trim(), items }, vals);
    if (right < need) { setStep('write'); setMarks({}); }
  }

  return (
    <div className="write">
      {fields.map((f, i) => (
        <div className="write-f" key={i}>
          <label htmlFor={`${id}-w${i}`}><Html html={f.label} /></label>
          {f.help && <Html as="p" className="muted" html={f.help} />}
          <textarea id={`${id}-w${i}`} rows={f.rows || 3} value={vals[i]} readOnly={step === 'compare'} placeholder={f.placeholder}
            onChange={e => { edit(i, e.target.value); clear(); }} onBlur={save} />
          <span className="muted">{words(vals[i])} từ{(f.min ?? 15) > 0 && step === 'write' ? `, cần từ ${f.min ?? 15}` : ''}</span>
        </div>
      ))}
      {step === 'write' ? (
        <div className="ex-actions">
          <button className="btn btn-main" type="button" disabled={vals.every(v => !v.trim())} onClick={compare}>Viết xong, đối chiếu với bài mẫu</button>
          {note && <p className="field-error" role="alert">{note}</p>}
        </div>
      ) : (
        <div className="compare">
          <div className="model"><strong>Bài mẫu</strong><Html as="div" html={ex.model} /></div>
          <fieldset className="rubric">
            <legend>Bài của bạn đã có những ý này chưa? Chấm thật tay, bài này chỉ có bạn xem.</legend>
            {ex.rubric.map((r, i) => (
              <div className="rubric-row" key={i}>
                <Html html={r.t} />
                <span className="seg">
                  {[[1, 'Có'], [0, 'Chưa']].map(([v, l]) => (
                    <label key={v} className={marks[i] === v ? 'on' : undefined}><input type="radio" name={`${id}-r${i}`} checked={marks[i] === v} onChange={() => setMarks(m => ({ ...m, [i]: v }))} />{l}</label>
                  ))}
                </span>
              </div>
            ))}
          </fieldset>
          <div className="ex-actions">
            <button className="btn btn-main" type="button" disabled={Object.keys(marks).length < ex.rubric.length} onClick={grade}>Ghi nhận kết quả</button>
            <button className="btn" type="button" onClick={() => { setStep('write'); setMarks({}); clear(); }}>Sửa bài viết</button>
          </div>
        </div>
      )}
    </div>
  );
}
