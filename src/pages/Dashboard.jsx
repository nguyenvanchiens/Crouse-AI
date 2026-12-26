// Học của tôi: việc tiếp theo, chỗ còn yếu, tiến độ từng chương, 5 năng lực, sao lưu.
import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { C, flat, lessonInfo, lessonNum, lessonUrl } from '../lib/course.js';
import { backup, exercises, get, learner, notes, plan, reading, useStore } from '../lib/store.js';
import { courseStatus, dueCount, hasStarted, masterStatus, nextAction, proofDone, proofInfo, trackStatus } from '../lib/status.js';
import { weakSpots } from '../lib/review.js';
import { goalById, planStatus } from '../lib/plan.js';
import { useTitle, useUI } from '../lib/ui.jsx';
import { Bullet, Strip } from '../components/Route.jsx';
import { Meter } from '../components/Visuals.jsx';
import { ReadAgain } from '../components/Question.jsx';
import { Empty } from '../components/States.jsx';
import { ICheck } from '../components/Icons.jsx';

function Next({ scope }) {
  const due = dueCount();
  const a = nextAction(scope);
  const title = a && (a.kind === 'lesson' ? `${lessonNum(a.info)} ${a.info.title}` : a.kind === 'project' ? `Dự án chương ${a.track.no}` : `Thi hết chương ${a.track.no}`);
  return (
    <section className="next" aria-labelledby="next-h">
      <h2 id="next-h">Việc tiếp theo</h2>
      {due > 0 && (
        <div className="next-row"><div><strong>Ôn {due} câu đến hạn</strong><p className="muted">Ôn trước khi học bài mới giúp nhớ lâu hơn hẳn. Khoảng {Math.max(2, Math.round(Math.min(due, 12) * 0.6))} phút.</p></div><Link className="btn btn-next" to="/on-tap">Ôn ngay</Link></div>
      )}
      {a ? (
        <div className="next-row"><div><strong>{title}</strong><p className="muted">{a.label}{a.kind === 'lesson' ? `. ${a.info.can}` : '.'}</p></div><Link className={`btn ${due > 0 ? 'btn-main' : 'btn-next'}`} to={a.to}>{a.kind === 'lesson' ? 'Học tiếp' : a.kind === 'project' ? 'Mở dự án' : 'Vào thi'}</Link></div>
      ) : (
        <div className="next-row"><div><strong>Bạn đã đạt mọi chặng</strong><p className="muted">Giữ kiến thức bằng lịch ôn, và làm tiếp một sản phẩm của riêng mình.</p></div><Link className="btn btn-next" to="/chung-nhan">Xem xác nhận</Link></div>
      )}
    </section>
  );
}

function Weak() {
  const spots = weakSpots(5);
  const peeked = Object.entries(get('ex', {})).filter(([id, e]) => e.shown && !e.passedAt && lessonInfo(id.replace(/-[ex]\d+$/, ''))).map(([id]) => lessonInfo(id.replace(/-[ex]\d+$/, ''))).slice(0, 3);
  const legacy = flat.filter(l => reading.legacy()[l.id] && !get('ex', {})[`${l.id}-e1`]).length;
  if (!spots.length && !peeked.length && !legacy) return null;
  return (
    <section><h2>Còn yếu</h2>
      <ul className="weak">
        {spots.map((w, i) => <li key={i}><ReadAgain lesson={w.lesson} see={w.see} /><span className="muted">sai {w.wrong} lần</span></li>)}
        {peeked.map(l => <li key={l.id}><Link to={lessonUrl(l.id, 'lam')}>Làm lại bài tập {lessonNum(l)}: {l.title}</Link><span className="muted">đã xem lời giải, chưa tự làm được</span></li>)}
      </ul>
      {legacy > 0 && <p className="muted">Bạn có {legacy} bài đánh dấu đã đọc từ phiên bản trước. Dấu đó vẫn được giữ, nhưng giờ cần làm bài tập và bài kiểm tra để tính là đạt.</p>}
    </section>
  );
}

function Skills() {
  const list = masterStatus();
  return (
    <section id="nang-luc"><h2>5 việc của người làm chủ AI</h2>
      <p className="muted">Mỗi việc cần đủ bằng chứng: bài tập được chấm, dự án có rubric và bài thi.</p>
      <ol className="skills">
        {list.map(m => (
          <li key={m.id}>
            <details>
              <summary><span><strong>{m.title}</strong><span className="muted">{m.done}/{m.total} bằng chứng</span></span><Meter pct={Math.round(m.done / m.total * 100)} label={m.title} /></summary>
              <p>{m.test}</p>
              <ul className="proofs">{m.proof.map(p => {
                const i = proofInfo(p), ok = proofDone(p);
                const text = i.kind === 'ex' ? `Bài tập ${lessonNum(i.lesson)}: ${i.lesson.title}` : i.kind === 'project' ? `Dự án chương ${i.track.no}` : `Thi chương ${i.track.no}`;
                return <li key={p} className={ok ? 'ok' : undefined}>{ok && <ICheck />}<Link to={i.to}>{text}</Link><span className="visually-hidden">{ok ? ', đã đạt' : ', chưa đạt'}</span></li>;
              })}</ul>
            </details>
          </li>
        ))}
      </ol>
    </section>
  );
}

function PlanCard() {
  const p = plan.get();
  if (!p) return <section><h2>Kế hoạch</h2><p>Chọn mục tiêu và số giờ mỗi tuần để có lịch học cụ thể.</p><Link className="btn" to="/cach-hoc">Lập kế hoạch</Link></section>;
  const s = planStatus(p);
  return (
    <section><h2>Kế hoạch</h2>
      <p><strong>{s.goal.name}</strong>, {s.pace.name.toLowerCase()}. Tuần {s.current}/{s.weeks.length}.</p>
      <Meter pct={Math.round(s.done / s.total * 100)} label="Tiến độ kế hoạch" />
      <p className={`plan-text ${s.state}`}>{s.text}</p>
      <Link to="/cach-hoc#ke-hoach">Xem lịch từng tuần</Link>
    </section>
  );
}

function Data() {
  const { toast } = useUI();
  const file = useRef(null);
  const [name, setName] = useState(() => learner.name());
  const [err, setErr] = useState('');
  function save() {
    const blob = new Blob([JSON.stringify(backup.make(), null, 1)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `tuyen-ai-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }
  async function load(e) {
    const f = e.target.files[0]; e.target.value = '';
    if (!f) return;
    try { backup.restore(JSON.parse(await f.text())); setErr(''); setName(learner.name()); toast('Đã gộp tiến độ từ file sao lưu.'); }
    catch (x) { setErr(x instanceof SyntaxError ? 'File này không đọc được. Hãy chọn đúng file .json tải về từ Tuyến AI.' : x.message); }
  }
  return (
    <section><h2>Dữ liệu của bạn</h2>
      <p className="muted">Tiến độ chỉ nằm trên trình duyệt này. Tải bản sao lưu trước khi đổi máy hoặc xóa lịch sử duyệt web.</p>
      <div className="ex-actions"><button className="btn" type="button" onClick={save}>Tải bản sao lưu</button><button className="btn" type="button" onClick={() => file.current.click()}>Nhập từ file</button><input ref={file} type="file" accept="application/json,.json" hidden onChange={load} /></div>
      {err && <p className="field-error" role="alert">{err}</p>}
      <form className="name-form" onSubmit={e => { e.preventDefault(); learner.setName(name); toast('Đã lưu tên.'); }}><label htmlFor="ten">Tên trên giấy xác nhận</label><span><input id="ten" value={name} maxLength={60} autoComplete="name" onChange={e => setName(e.target.value)} /><button className="btn" type="submit">Lưu</button></span></form>
      <details className="danger"><summary>Xóa toàn bộ tiến độ</summary><p>Xóa bài đã đạt, bài tập, lịch ôn, ghi chú và dự án trên trình duyệt này. Không lấy lại được nếu chưa có bản sao lưu.</p><button className="btn btn-danger" type="button" onClick={() => { if (confirm('Xóa toàn bộ tiến độ, ghi chú và dự án trên trình duyệt này?')) { backup.wipe(); setName(''); toast('Đã xóa toàn bộ tiến độ.'); } }}>Xóa tất cả</button></details>
    </section>
  );
}

export default function Dashboard() {
  useStore();
  useTitle('Học của tôi');
  const p = plan.get();
  const scope = p ? goalById(p.goal).chapters : undefined;
  const cs = courseStatus(scope);
  const mine = Object.entries(notes.all()).filter(([id]) => lessonInfo(id));
  if (!hasStarted()) {
    return (
      <main id="main" className="wrap page narrow">
        <header className="page-head"><h1>Học của tôi</h1></header>
        <Empty title="Bạn chưa bắt đầu" action={<div className="ex-actions"><Link className="btn btn-next" to={lessonUrl(flat[0].id)}>Vào bài đầu tiên</Link><Link className="btn" to="/lo-trinh">Xem lộ trình</Link></div>}><p>Trang này sẽ cho bạn biết việc cần làm tiếp, phần nào còn yếu và câu nào đến hạn ôn. Đã học ở máy khác thì nhập file sao lưu ở dưới.</p></Empty>
        <Data />
      </main>
    );
  }
  return (
    <main id="main" className="wrap page">
      <header className="page-head"><h1>{learner.name() ? `Chào ${learner.name()}` : 'Học của tôi'}</h1><p>Đã đạt {cs.lessons}/{cs.lessonsTotal} bài{p ? ' trong mục tiêu của bạn' : ''}, làm được {exercises.countPassed()} bài tập.</p></header>
      <div className="dash">
        <div>
          <Next scope={scope} />
          <Weak />
          <section><h2>Tiến độ từng chương</h2><ul className="dash-tracks">{C.map(t => { const s = trackStatus(t); return (
            <li key={t.id}><Bullet track={t} /><div><Link to={`/lo-trinh#${t.id}`}><strong>{t.title}</strong></Link><Strip track={t} /><p className="muted">{s.passed}/{s.lessons} bài đạt. Dự án {s.project ? 'đạt' : 'chưa'}. Thi {s.exam ? 'đạt' : 'chưa'}.</p></div></li>); })}</ul></section>
          <Skills />
        </div>
        <div>
          <PlanCard />
          {mine.length > 0 && <section><h2>Ghi chú của bạn</h2><ul className="note-list">{mine.map(([id, t]) => <li key={id}><Link to={lessonUrl(id)}>{lessonNum(lessonInfo(id))} {lessonInfo(id).title}</Link><p>{t.length > 180 ? `${t.slice(0, 180)}…` : t}</p></li>)}</ul></section>}
          <Data />
        </div>
      </div>
    </main>
  );
}
