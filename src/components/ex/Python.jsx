// Viết và chạy Python thật trong trình duyệt, chấm bằng phép thử
import { useEffect, useRef, useState } from 'react';
import { exercises } from '../../lib/store.js';
import { gradePython } from '../../lib/grade.js';
import { runPython, stopPython, usePython, warmPython } from '../../lib/python.js';
import CodeEditor from '../CodeEditor.jsx';
import { CopyButton } from '../LessonBlocks.jsx';

export default function Python({ ex, id, saved, submit, clear }) {
  const [code, setCode] = useState(typeof saved.ans === 'string' ? saved.ans : ex.starter);
  const [busy, setBusy] = useState('');            // '' | 'run' | 'test'
  const [out, setOut] = useState(null);            // { text, error }
  const [fail, setFail] = useState('');
  const py = usePython();
  const timer = useRef();
  const alive = useRef(true);

  useEffect(() => { alive.current = true; warmPython(); return () => { alive.current = false; clearTimeout(timer.current); }; }, []);

  function edit(v) {
    setCode(v);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => exercises.save(id, { ans: v }), 600);
  }

  async function go(kind) {
    if (busy) return;
    clearTimeout(timer.current);
    exercises.save(id, { ans: code });
    setBusy(kind); setFail(''); setOut(null); clear();
    try {
      const r = await runPython({ code, tests: kind === 'test' ? ex.tests : '', files: ex.files, setup: ex.setup, packages: ex.packages }, ex.limit);
      if (!alive.current) return;
      setOut({ text: r.ra, error: kind === 'run' ? r.loi : null });
      if (kind === 'test') submit(gradePython(ex, r), code);
    } catch (e) {
      if (alive.current) setFail(e.message);
    } finally {
      if (alive.current) setBusy('');
    }
  }

  return (
    <div className="py">
      {ex.files && (
        <details className="py-files"><summary>File có sẵn trong bài: {Object.keys(ex.files).join(', ')}</summary>
          {Object.entries(ex.files).map(([n, t]) => (
            <div className="material" key={n}><div className="material-bar"><strong>{n}</strong><CopyButton text={t} /></div><pre tabIndex={0} aria-label={n}>{t.length > 1500 ? `${t.slice(0, 1500)}\n…` : t}</pre></div>
          ))}
        </details>
      )}
      <CodeEditor value={code} onChange={edit} onRun={() => go('test')} label={`Code cho bài ${ex.title}`} minLines={ex.lines || 6} />
      <div className="ex-actions">
        <button className="btn btn-main" type="button" disabled={!!busy} onClick={() => go('test')}>{busy === 'test' ? 'Đang chấm' : 'Chấm bài'}</button>
        <button className="btn" type="button" disabled={!!busy} onClick={() => go('run')}>{busy === 'run' ? 'Đang chạy' : 'Chạy thử'}</button>
        {busy
          ? <button className="btn btn-quiet" type="button" onClick={stopPython}>Dừng</button>
          : code !== ex.starter && <button className="btn btn-quiet" type="button" onClick={() => { if (confirm('Xóa code đang viết và quay về bản ban đầu?')) edit(ex.starter); }}>Về bản đầu</button>}
        <span className="py-state" role="status">{busy && py.phase === 'loading' ? `${py.note}. Lần đầu mất khoảng 10 đến 30 giây.` : ''}</span>
      </div>
      {fail && <p className="field-error" role="alert">{fail}</p>}
      {out && (out.text || out.error) && (
        <div className="py-out">
          <strong>Chương trình in ra</strong>
          {out.text ? <pre tabIndex={0} aria-label="Kết quả in ra">{out.text}</pre> : <p className="muted">Không in ra gì.</p>}
          {out.error && <p className="field-error">{out.error.vi}</p>}
        </div>
      )}
      {out && !out.text && !out.error && busy === '' && <p className="muted">Code chạy xong, không lỗi, không in ra gì. Dùng print(...) để xem giá trị bên trong.</p>}
    </div>
  );
}
