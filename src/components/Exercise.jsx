// Khung chung cho mọi bài tập: đề, tiêu chí đạt, phần làm bài, lời chấm, gợi ý, lời giải.
import { useEffect, useRef, useState } from 'react';
import { exercises, useStore } from '../lib/store.js';
import { Html, Ticks } from './Html.jsx';
import { CopyButton, CodeBlock } from './LessonBlocks.jsx';
import { ICheck, IClose } from './Icons.jsx';
import Cases from './ex/Cases.jsx';
import Spot from './ex/Spot.jsx';
import Order from './ex/Order.jsx';
import NumberFields from './ex/NumberFields.jsx';
import Paste from './ex/Paste.jsx';
import Python from './ex/Python.jsx';
import Write from './ex/Write.jsx';
import LabTask from './ex/LabTask.jsx';

const BODY = { cases: Cases, spot: Spot, order: Order, number: NumberFields, paste: Paste, python: Python, write: Write, lab: LabTask };

// Mức hỗ trợ giảm dần qua khóa học
const SUPPORT = {
  1: { name: 'Có mẫu', note: 'Xem mẫu rồi làm theo. Gợi ý mở sẵn khi cần.' },
  2: { name: 'Có gợi ý', note: 'Tự làm trước, bí thì mở từng gợi ý.' },
  3: { name: 'Tự làm', note: 'Gợi ý chỉ mở sau 2 lần thử chưa đạt.' }
};
const SOLUTION_AFTER = 3;

// plain: lời chấm sinh ra lúc chạy, có thể chứa chữ của người học, nên không bao giờ coi là HTML
function Items({ list, plain }) {
  const T = plain ? Ticks : Html;
  const p = s => (plain ? { text: s } : { html: s });
  return (
    <ul>
      {list.map((it, i) => (
        <li key={i} className={it.ok ? 'ok' : 'bad'}>
          <span className="visually-hidden">{it.ok ? 'Đúng: ' : 'Sai: '}</span>
          <span className="it-label"><T {...p(it.label)} /></span>
          {it.chose && !it.ok && <span className="it-chose">Bạn chọn: <T {...p(it.chose)} /></span>}
          {it.why && <span className="it-why"><T {...p(it.why)} /></span>}
        </li>
      ))}
    </ul>
  );
}

// Chỗ chưa đúng hiện trước, phần đã đúng gập lại để khỏi phải tìm
export function Verdict({ result }) {
  const ref = useRef(null);
  useEffect(() => { ref.current?.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }, [result]);
  if (!result) return null;
  const { ok, title, items = [], error, note, plain } = result;
  const bad = items.filter(i => !i.ok), good = items.filter(i => i.ok);
  return (
    <div className={`verdict ${ok ? 'is-ok' : 'is-bad'}`} role="status" ref={ref}>
      <p className="verdict-head"><span className="verdict-mark" aria-hidden="true">{ok ? <ICheck /> : <IClose />}</span><strong>{ok ? 'Đạt' : 'Chưa đạt'}</strong> <span>{title}</span></p>
      {error && <div className="verdict-error"><p><Ticks text={error.vi} /></p><details><summary>Thông báo gốc của Python</summary><code>{error.goc}</code></details></div>}
      {note && <Html as="p" html={note} />}
      {bad.length > 0 && <Items list={bad} plain={plain} />}
      {good.length > 0 && (bad.length === 0 ? <Items list={good} plain={plain} /> : <details className="verdict-good"><summary>{good.length} phần đã đúng</summary><Items list={good} plain={plain} /></details>)}
    </div>
  );
}

function Material({ m }) {
  return (
    <div className="material">
      <div className="material-bar"><strong>{m.title || 'Dữ liệu cho bài này'}</strong><CopyButton text={m.text} label="Chép toàn bộ" /></div>
      <pre tabIndex={0} aria-label={m.title || 'Dữ liệu'}>{m.text}</pre>
    </div>
  );
}

export default function Exercise({ ex, id, no, total }) {
  useStore();
  const saved = exercises.get(id);
  const [result, setResult] = useState(null);
  const [hints, setHints] = useState(saved.hints || 0);
  const [showSolution, setShowSolution] = useState(false);
  const tries = saved.tries || 0;
  const passed = !!saved.passedAt;
  const level = SUPPORT[ex.support] ? ex.support : 2;
  const Body = BODY[ex.type];

  function submit(res, ans) {
    exercises.attempt(id, res.ok, ans);
    setResult(res);
  }
  function openHint() {
    const n = hints + 1;
    setHints(n);
    exercises.save(id, { hints: Math.max(n, saved.hints || 0) });
  }
  function openSolution() {
    setShowSolution(true);
    if (!passed) exercises.save(id, { shown: Date.now() });
  }

  const hintList = ex.hints || [];
  const hintsLocked = level === 3 && tries < 2 && !passed;
  const canSolve = ex.solution && (passed || tries >= SOLUTION_AFTER);

  return (
    <section className={`ex${passed ? ' is-passed' : ''}`} id={id} aria-labelledby={`${id}-t`}>
      <header className="ex-head">
        <h3 id={`${id}-t`}>{total > 1 && <span className="ex-no">Bài {no}</span>} {ex.title}</h3>
        <span className="ex-level" title={SUPPORT[level].note}>{SUPPORT[level].name}</span>
        {passed && <span className="ex-ok"><ICheck />Đã đạt</span>}
      </header>
      <Html as="div" className="ex-brief" html={ex.brief} />
      {ex.demo && <details className="demo" open={level === 1 && !passed}><summary>Xem mẫu đã làm</summary><Html as="div" html={ex.demo} /></details>}
      {[].concat(ex.material || []).map((m, i) => <Material key={i} m={m} />)}
      <div className="ex-pass"><strong>Đạt khi:</strong> {ex.pass.length === 1 ? <Html html={ex.pass[0]} /> : <ul>{ex.pass.map((p, i) => <Html as="li" key={i} html={p} />)}</ul>}</div>

      <Body ex={ex} id={id} saved={saved} submit={submit} clear={() => setResult(null)} result={result} />
      <Verdict result={result} />

      {result?.ok && ex.after && <div className="ex-after"><strong>Rút ra</strong><Html as="div" html={ex.after} /></div>}

      {(hintList.length > 0 || ex.solution) && (
        <footer className="ex-help">
          {hintList.slice(0, hints).map((h, i) => <div className="hint" key={i}><strong>Gợi ý {i + 1}</strong> <Html html={h} /></div>)}
          <div className="ex-help-row">
            {hints < hintList.length && (
              hintsLocked
                ? <span className="muted">Gợi ý mở sau {2 - tries} lần thử nữa. Cứ thử, sai không mất gì.</span>
                : <button className="btn btn-quiet" type="button" onClick={openHint}>Xem gợi ý {hints + 1}/{hintList.length}</button>
            )}
            {canSolve && !showSolution && <button className="btn btn-quiet" type="button" onClick={openSolution}>Xem lời giải</button>}
          </div>
          {showSolution && (
            <div className="solution">
              <strong>Một lời giải</strong>
              {ex.type === 'python' ? <CodeBlock lang="python" code={ex.solution} /> : <Html as="div" html={ex.solution} />}
              {!passed && <p className="muted">Đóng lời giải lại rồi tự làm từ đầu. Chép y nguyên thì bài sau sẽ khó hơn, không dễ hơn.</p>}
              <button className="btn btn-quiet" type="button" onClick={() => setShowSolution(false)}>Đóng lời giải</button>
            </div>
          )}
        </footer>
      )}
    </section>
  );
}
