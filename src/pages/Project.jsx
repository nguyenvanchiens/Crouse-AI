// Dự án chương: các bước, phần chấm tự động (nếu có), sản phẩm nộp và rubric tự chấm có bằng chứng.
import { Suspense, use, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { C, examUrl, loadChapter, trackById } from '../lib/course.js';
import { exercises, projects, useStore } from '../lib/store.js';
import { projectUrl, trackStatus } from '../lib/status.js';
import { words } from '../lib/grade.js';
import { useTitle } from '../lib/ui.jsx';
import PROJECTS from '../data/projects.js';
import Exercise from '../components/Exercise.jsx';
import { Html } from '../components/Html.jsx';
import { Block } from '../components/LessonBlocks.jsx';
import { Bullet, Plate } from '../components/Route.jsx';
import { ErrorBoundary, Loading } from '../components/States.jsx';
import { ICheck } from '../components/Icons.jsx';
import { TrackShell } from './Learn.jsx';

const LEVELS = ['Chưa đạt', 'Đạt', 'Tốt'];
const projEx = (t, i) => `da-${t}-e${i + 1}`;

function Work({ track }) {
  const p = { ...PROJECTS[track.id], ...use(loadChapter(track.id)).project };
  const saved = projects.get(track.id);
  const [vals, setVals] = useState(() => saved.vals || {});
  const [rub, setRub] = useState(() => saved.rubric || {});
  const [msg, setMsg] = useState(null);
  const steps = saved.steps || {};
  const auto = p.exercises || [];
  const autoOk = auto.every((_, i) => exercises.passed(projEx(track.id, i)));

  const keep = extra => projects.save(track.id, { vals, rubric: rub, ...extra });
  function setRow(i, v) { const n = { ...rub, [i]: v }; setRub(n); projects.save(track.id, { vals, rubric: n }); setMsg(null); }

  function finish() {
    keep();
    const short = p.deliver.find(d => (d.link ? !/^https?:\/\/\S+\.\S+/.test((vals[d.id] || '').trim()) && !d.optional : words(vals[d.id]) < (d.min || 1)));
    if (!autoOk) return setMsg({ ok: false, t: 'Phần chấm tự động ở trên chưa đạt. Làm xong phần đó trước.' });
    if (short) return setMsg({ ok: false, t: short.link ? `Mục “${short.label}” cần một đường dẫn bắt đầu bằng https://.` : `Mục “${short.label}” mới có ${words(vals[short.id])} từ, cần ít nhất ${short.min}. Rubric cần bằng chứng để đối chiếu.` });
    if (p.check) { const c = p.check(vals); if (c) return setMsg({ ok: false, t: c }); }
    const blank = p.rubric.findIndex((_, i) => rub[i] === undefined);
    if (blank >= 0) return setMsg({ ok: false, t: `Bạn chưa chấm tiêu chí ${blank + 1}: ${p.rubric[blank].t}.` });
    const fail = p.rubric.map((r, i) => ({ r, i })).filter(({ i }) => rub[i] === 0);
    if (fail.length) return setMsg({ ok: false, t: 'Còn tiêu chí chưa đạt. Sửa sản phẩm theo gợi ý bên cạnh rồi chấm lại:', list: fail.map(({ r }) => `${r.t}: ${r.fix}`) });
    if (!saved.passedAt) keep({ passedAt: Date.now() });
    setMsg({ ok: true, t: 'Dự án đạt.' });
  }

  return (
    <>
      <section><h2>Bạn sẽ làm ra gì</h2><Html as="p" html={p.goal} /><Html as="p" className="muted" html={p.why} /><p className="muted">Thời gian: {p.time}.</p></section>
      <section>
        <h2>Các bước</h2>
        <ol className="proj-steps">{p.steps.map((s, i) => (
          <li key={i} className={steps[i] ? 'done' : undefined}>
            <label><input type="checkbox" checked={!!steps[i]} onChange={e => projects.save(track.id, { steps: { ...steps, [i]: e.target.checked } })} /><strong>{s.t}</strong></label>
            <Html as="div" html={s.d} />
          </li>))}
        </ol>
      </section>
      {(p.blocks || []).length > 0 && <section className="prose">{p.blocks.map((b, i) => <Block key={i} b={b} />)}</section>}
      {auto.length > 0 && <section><h2>Phần chấm tự động</h2>{auto.map((ex, i) => <Exercise key={i} ex={ex} id={projEx(track.id, i)} no={i + 1} total={auto.length} />)}</section>}
      <section>
        <h2>Sản phẩm của bạn</h2>
        <p className="muted">Lưu trên máy này, không gửi đi đâu. Không dán dữ liệu mật hay thông tin cá nhân của người khác.</p>
        {p.deliver.map(d => (
          <div className="write-f" key={d.id}>
            <label htmlFor={`d-${d.id}`}>{d.label}{d.optional && <span className="muted"> (không bắt buộc)</span>}</label>
            {d.help && <Html as="p" className="muted" html={d.help} />}
            {d.link
              ? <input id={`d-${d.id}`} type="url" value={vals[d.id] || ''} placeholder="https://" onChange={e => setVals(v => ({ ...v, [d.id]: e.target.value }))} onBlur={() => keep()} />
              : <><textarea id={`d-${d.id}`} rows={d.rows || 6} value={vals[d.id] || ''} placeholder={d.placeholder} onChange={e => { setVals(v => ({ ...v, [d.id]: e.target.value })); setMsg(null); }} onBlur={() => keep()} />
                <span className="muted">{words(vals[d.id])} từ, cần từ {d.min}</span></>}
          </div>
        ))}
      </section>
      <section>
        <h2>Rubric</h2>
        <p>Đọc lại sản phẩm rồi chọn mức mô tả đúng nhất. Phân vân giữa hai mức thì chọn mức thấp hơn. Đạt dự án khi mọi tiêu chí từ mức “Đạt” trở lên.</p>
        {p.rubric.map((r, i) => (
          <fieldset className="rub" key={i}>
            <legend>{i + 1}. {r.t}</legend>
            <div className="rub-row">{LEVELS.map((name, v) => (
              <label key={v} className={rub[i] === v ? `on l${v}` : undefined}><input type="radio" name={`rub-${i}`} checked={rub[i] === v} onChange={() => setRow(i, v)} /><strong>{name}</strong><Html html={r.levels[v]} /></label>
            ))}</div>
          </fieldset>
        ))}
        <div className="ex-actions"><button className="btn btn-main" type="button" onClick={finish}>{saved.passedAt ? 'Chấm lại dự án' : 'Hoàn thành dự án'}</button></div>
        {msg && <div className={`verdict ${msg.ok ? 'is-ok' : 'is-bad'}`} role="status"><p className="verdict-head"><strong>{msg.t}</strong></p>{msg.list && <ul>{msg.list.map((t, i) => <li key={i}><Html html={t} /></li>)}</ul>}</div>}
      </section>
    </>
  );
}

export default function Project() {
  useStore();
  const { id } = useParams();
  const track = trackById(id);
  useTitle(track ? `Dự án: ${PROJECTS[track.id].title}` : 'Dự án');
  if (!track) return <Navigate to="/du-an" replace />;
  const p = PROJECTS[track.id];
  const ok = projects.passed(track.id);
  const ts = trackStatus(track);
  const next = C[track.no];
  return (
    <TrackShell track={track} current="project">
      <main id="main">
        <Plate as="header" className="lesson-plate"><p className="plate-top"><Bullet track={track} size="sm" /> {track.id === 't5' ? 'Dự án cuối khóa' : `Dự án chương ${track.no}`}</p><h1>{p.title}</h1><p className="plate-can">{p.product}</p></Plate>
        <div className="learn-body">
          {ts.passed < ts.lessons && !ok && <p className="resume">Còn {ts.lessons - ts.passed} bài trong chương chưa đạt. Bạn có thể đọc đề trước, nhưng làm xong bài học rồi quay lại sẽ dễ hơn nhiều.</p>}
          <ErrorBoundary resetKey={track.id}><Suspense fallback={<Loading label="Đang tải đề bài" />}><Work key={track.id} track={track} /></Suspense></ErrorBoundary>
          {ok && <div className="step-end"><p><ICheck /> <strong>Dự án đã đạt.</strong></p>{!ts.exam ? <Link className="btn btn-next" to={examUrl(track.id)}>Thi hết chương {track.no}</Link> : next ? <Link className="btn btn-next" to={`/lo-trinh#${next.id}`}>Sang chương {next.no}: {next.title}</Link> : <Link className="btn btn-next" to="/chung-nhan">Xem xác nhận năng lực</Link>}</div>}
        </div>
      </main>
    </TrackShell>
  );
}

export function Projects() {
  useStore();
  useTitle('Dự án');
  return (
    <main id="main" className="wrap page">
      <header className="page-head"><h1>Dự án</h1><p>Sáu sản phẩm, mỗi chương một cái. Đây là phần chứng minh bạn làm được việc, và là thứ để đưa cho người khác xem.</p></header>
      <ol className="proj-list">
        {C.map(t => {
          const p = PROJECTS[t.id], ok = projects.passed(t.id), begun = !!projects.get(t.id).vals;
          return (
            <li key={t.id}><Bullet track={t} /><div><h2><Link to={projectUrl(t.id)}>{p.title}</Link></h2><p>{p.product}</p><p className="muted">{ok ? 'Đã đạt' : begun ? 'Đang làm' : `${p.time}, cần học xong chương ${t.no}`}</p></div></li>
          );
        })}
      </ol>
    </main>
  );
}
