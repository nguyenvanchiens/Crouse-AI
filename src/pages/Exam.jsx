// Thi hết chương: 12 câu tình huống rút từ ngân hàng riêng, nộp một lần mới biết kết quả.
import { Suspense, use, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { C, examQid, lessonInfo, lessonNum, lessonUrl, loadChapter, trackById } from '../lib/course.js';
import { PASS, exams, useStore } from '../lib/store.js';
import { projectUrl, trackStatus } from '../lib/status.js';
import { record, shuffle } from '../lib/review.js';
import { useTitle } from '../lib/ui.jsx';
import Question, { optionOrder } from '../components/Question.jsx';
import { Bullet, Plate } from '../components/Route.jsx';
import { ErrorBoundary, Loading } from '../components/States.jsx';
import { TrackShell } from './Learn.jsx';

export const EXAM_SIZE = 12;

// Rút đều các bài trong chương để không dồn hết vào một chủ đề
function draw(bank) {
  const byLesson = new Map();
  shuffle(bank.map((_, i) => i)).forEach(i => { const k = bank[i].lesson; byLesson.set(k, [...(byLesson.get(k) || []), i]); });
  const piles = shuffle([...byLesson.values()]);
  const out = [];
  while (out.length < Math.min(EXAM_SIZE, bank.length)) for (const p of piles) if (p.length && out.length < EXAM_SIZE) out.push(p.pop());
  return shuffle(out).map(i => ({ i, order: optionOrder(bank[i]) }));
}

// Bài đang làm dở giữ trong phiên này, lỡ tải lại trang không mất
const draftKey = id => `tuyenai.thi.${id}`;
const readDraft = (id, bank) => {
  try { const d = JSON.parse(sessionStorage.getItem(draftKey(id))); return d && d.set.every(s => bank[s.i]) ? d : null; } catch { return null; }
};
const writeDraft = (id, d) => { try { d ? sessionStorage.setItem(draftKey(id), JSON.stringify(d)) : sessionStorage.removeItem(draftKey(id)); } catch { /* bỏ qua */ } };

function Run({ track, bank }) {
  const [draft, setDraft] = useState(() => readDraft(track.id, bank));
  const [result, setResult] = useState(null);
  const saved = exams.get(track.id);
  const ts = trackStatus(track);
  const size = Math.min(EXAM_SIZE, bank.length);
  const need = Math.ceil(size * PASS);

  function begin() { const d = { set: draw(bank), a: {} }; writeDraft(track.id, d); setDraft(d); setResult(null); scrollTo(0, 0); }
  function pick(k, v) { setDraft(d => { const n = { ...d, a: { ...d.a, [k]: v } }; writeDraft(track.id, n); return n; }); }
  function submit() {
    const rows = draft.set.map((s, k) => ({ k, s, q: bank[s.i], ok: draft.a[k] === bank[s.i].answer }));
    const score = rows.filter(r => r.ok).length;
    const wrong = rows.filter(r => !r.ok).map(r => r.q.lesson);
    const ok = exams.save(track.id, score, rows.length, wrong);
    record(rows.map(r => ({ id: examQid(track.id, r.s.i), ok: r.ok, lesson: r.q.lesson, see: r.q.see })));
    writeDraft(track.id, null);
    setResult({ ok, score, rows });
    scrollTo(0, 0);
  }

  if (result) {
    const { ok, score, rows } = result;
    const per = track.lessons.map(l => { const r = rows.filter(x => x.q.lesson === l.id); return { l, n: r.length, right: r.filter(x => x.ok).length }; }).filter(x => x.n);
    const weak = per.filter(x => x.right < x.n);
    return (
      <>
        <div className={`quiz-end ${ok ? 'is-ok' : 'is-bad'}`} role="status">
          <p className="score"><strong>{score}/{rows.length}</strong> {ok ? `Đạt bài thi chương ${track.no}` : `Chưa đạt, cần từ ${need} câu`}</p>
          {weak.length > 0 && <><p>{ok ? 'Còn hổng ở:' : 'Học lại những bài này trước khi thi lại:'}</p><ul>{weak.map(x => <li key={x.l.id}><Link to={lessonUrl(x.l.id)}>{lessonNum(lessonInfo(x.l.id))} {x.l.title}</Link>, đúng {x.right}/{x.n}</li>)}</ul></>}
          <div className="ex-actions">
            {ok && !ts.project && <Link className="btn btn-next" to={projectUrl(track.id)}>Làm dự án chương</Link>}
            {ok && ts.project && <Link className="btn btn-next" to="/hoc-cua-toi">Về trang học của tôi</Link>}
            <button className={`btn ${ok ? '' : 'btn-main'}`} type="button" onClick={begin}>Thi lại với đề khác</button>
          </div>
        </div>
        <h2>Xem lại từng câu</h2>
        {!ok && <p className="muted">Lời chấm nói vì sao lựa chọn của bạn sai. Đáp án đúng chỉ hiện khi bạn đạt, để lần thi sau vẫn có nghĩa.</p>}
        <ol className="exam-list">{rows.map(r => <li key={r.k}><Question q={r.q} order={r.s.order} value={draft.a[r.k]} onChange={() => {}} reveal={ok ? 'full' : 'mine'} lesson={r.q.lesson} /></li>)}</ol>
      </>
    );
  }

  if (!draft) {
    const left = ts.lessons - ts.passed;
    return (
      <div className="exam-intro">
        <ul>
          <li>{size} câu tình huống, rút từ ngân hàng {bank.length} câu không có trong bài học.</li>
          <li>Đạt khi đúng từ {need} câu. Nộp xong mới biết kết quả. Không giới hạn thời gian, đa số làm trong 15 đến 20 phút.</li>
          <li>Thi lại bao nhiêu lần cũng được, mỗi lần một đề khác.</li>
        </ul>
        {left > 0 && <p>Bạn còn {left} bài chưa đạt trong chương này. Đã biết trước nội dung thì cứ thi: đạt bài thi thì không phải làm bài kiểm tra cuối từng bài nữa, chỉ còn phần bài tập.</p>}
        {saved && <p>Lần gần nhất: {saved.last.score}/{saved.last.total}. Tốt nhất: {Math.round(saved.best * 100)}%.{saved.passedAt ? ' Bạn đã đạt.' : ''}</p>}
        <button className="btn btn-next" type="button" onClick={begin}>{saved ? 'Thi lại với đề mới' : 'Bắt đầu thi'}</button>
      </div>
    );
  }

  const n = Object.keys(draft.a).length;
  return (
    <form onSubmit={e => { e.preventDefault(); submit(); }}>
      <ol className="exam-list">{draft.set.map((s, k) => <li key={k}><Question q={bank[s.i]} order={s.order} value={draft.a[k]} onChange={v => pick(k, v)} /></li>)}</ol>
      <div className="exam-bar"><span>Đã trả lời {n}/{draft.set.length}</span><button className="btn btn-main" type="submit" disabled={n < draft.set.length}>Nộp bài</button></div>
    </form>
  );
}

function Loaded({ track }) {
  const { exam } = use(loadChapter(track.id));
  return <Run key={track.id} track={track} bank={exam} />;
}

export default function Exam() {
  useStore();
  const { id } = useParams();
  const track = trackById(id);
  useTitle(track ? `Thi chương ${track.no}` : 'Thi chương');
  if (!track) return <Navigate to={`/thi/${C[0].id}`} replace />;
  return (
    <TrackShell track={track} current="exam">
      <main id="main">
        <Plate as="header" className="lesson-plate"><p className="plate-top"><Bullet track={track} size="sm" /> {track.title}</p><h1>Thi hết chương {track.no}</h1><p className="plate-can">{track.outcome}</p></Plate>
        <div className="learn-body"><ErrorBoundary resetKey={id}><Suspense fallback={<Loading label="Đang tải đề thi" />}><Loaded track={track} /></Suspense></ErrorBoundary></div>
      </main>
    </TrackShell>
  );
}
