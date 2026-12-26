// Trang bài học: Đọc -> Làm -> Kiểm tra. Đạt = làm được bài tập và qua bài kiểm tra.
import { Suspense, use, useEffect, useRef, useState } from 'react';
import { Link, Navigate, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { flat, lessonInfo, lessonNum, lessonUrl, loadChapter, loadChapters, parseQid, qid, questionOf, ytEmbed, ytThumb, ytWatch } from '../lib/course.js';
import { notes, reading, useStore } from '../lib/store.js';
import { lessonStatus, nextStepOf, projectUrl, trackStatus } from '../lib/status.js';
import { cards, due, record, shuffle } from '../lib/review.js';
import { useTitle } from '../lib/ui.jsx';
import { Html, slug, strip } from '../components/Html.jsx';
import LessonBlocks, { Mistakes } from '../components/LessonBlocks.jsx';
import Exercise from '../components/Exercise.jsx';
import Question, { optionOrder } from '../components/Question.jsx';
import Quiz from '../components/Quiz.jsx';
import { Bullet, Plate, Stations, Strip } from '../components/Route.jsx';
import { ErrorBoundary, Loading } from '../components/States.jsx';
import { ICheck, IClose, IMenu, IPlay } from '../components/Icons.jsx';

// Khung hai cột dùng chung cho bài học, dự án và bài thi: cột trái luôn cho biết đang ở đâu trong chương
export function TrackShell({ track, current, children }) {
  useStore();
  const dlg = useRef(null);
  const close = () => dlg.current?.close();
  useEffect(close, [current]);
  const list = (
    <>
      <Link className="side-head" to={`/lo-trinh#${track.id}`}><Bullet track={track} /><span><strong>{track.title}</strong><span className="muted">{trackStatus(track).done}/{trackStatus(track).total} chặng đã đạt</span></span></Link>
      <Stations track={track} current={current} />
      <Link className="side-all" to="/lo-trinh">Xem cả 6 chương</Link>
    </>
  );
  return (
    <div className="learn">
      <aside className="learn-side" aria-label={`Chương ${track.no}`}>{list}</aside>
      <div className="learn-main">
        <button className="btn btn-quiet learn-menu" type="button" onClick={() => dlg.current.showModal()}><IMenu />Các bài trong chương {track.no}</button>
        {children}
      </div>
      <dialog className="sheet" ref={dlg} aria-label={`Các bài trong chương ${track.no}`} onClick={e => { if (e.target === dlg.current || e.target.closest('a')) close(); }}>
        <div className="sheet-in"><button className="icon-btn sheet-close" type="button" aria-label="Đóng" onClick={close}><IClose /></button>{list}</div>
      </dialog>
    </div>
  );
}

const STEPS = [['doc', 'Đọc'], ['lam', 'Làm'], ['kiem-tra', 'Kiểm tra']];

function StepNav({ id, step }) {
  const s = lessonStatus(id);
  const state = { doc: s.read, lam: s.exDone === s.exTotal, 'kiem-tra': s.quizOk };
  return (
    <nav className="steps-nav" aria-label="Các bước của bài học">
      {STEPS.map(([k, label], i) => (
        <Link key={k} to={lessonUrl(id, k)} aria-current={k === step ? 'step' : undefined} className={state[k] ? 'done' : undefined}>
          <span className="step-no" aria-hidden="true">{state[k] ? <ICheck /> : i + 1}</span>
          <span>{label}{k === 'lam' && <span className="step-count"> {s.exDone}/{s.exTotal}</span>}<span className="visually-hidden">{state[k] ? ', đã xong' : ''}</span></span>
        </Link>
      ))}
    </nav>
  );
}

// Nhớ lại 2 câu từ các bài trước ngay đầu bài mới: ưu tiên câu đến hạn, rồi tới câu ít chắc nhất
function pickWarm(lessonId) {
  const mine = c => c.l && c.l !== lessonId && !parseQid(c.id).exam;
  const d = due().filter(mine);
  if (d.length >= 2) return d.slice(0, 2).map(c => c.id);
  const rest = shuffle(Object.entries(cards()).map(([id, c]) => ({ id, ...c })).filter(c => mine(c) && !d.some(x => x.id === c.id))).sort((a, b) => a.b - b.b);
  return [...d, ...rest].slice(0, 2).map(c => c.id);
}

function WarmUp({ lessonId }) {
  const [ids] = useState(() => pickWarm(lessonId));
  const chapters = use(loadChapters(ids.map(i => parseQid(i).trackId)));
  const [state, setState] = useState({});
  const [orders] = useState(() => ids.map(i => { const q = questionOf(i, chapters); return q ? optionOrder(q) : null; }));
  const list = ids.map((id, k) => ({ id, q: questionOf(id, chapters), order: orders[k] })).filter(x => x.q);
  if (!list.length) return null;
  const answer = (id, q) => {
    const pick = state[id]?.pick;
    record([{ id, ok: pick === q.answer, lesson: parseQid(id).lessonId, see: q.see }]);
    setState(s => ({ ...s, [id]: { pick, done: true } }));
  };
  const allDone = list.every(x => state[x.id]?.done);
  return (
    <details className="warm" open>
      <summary><strong>Nhớ lại trước khi học</strong> <span className="muted">{list.length} câu từ bài trước, khoảng 1 phút</span></summary>
      {list.map(({ id, q, order }) => (
        <div key={id}>
          <Question q={q} order={order} value={state[id]?.pick} onChange={v => setState(s => ({ ...s, [id]: { pick: v } }))} reveal={state[id]?.done ? 'full' : ''} lesson={parseQid(id).lessonId} />
          {!state[id]?.done && <button className="btn" type="button" disabled={state[id]?.pick === undefined} onClick={() => answer(id, q)}>Trả lời</button>}
        </div>
      ))}
      {allDone && <p className="muted">Xong phần nhớ lại. Vào bài mới bên dưới.</p>}
    </details>
  );
}

function Video({ v }) {
  const [on, setOn] = useState(false);
  return (
    <div className="video">
      {on
        ? <iframe src={ytEmbed(v.id)} title={v.title} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
        : <button type="button" onClick={() => setOn(true)} aria-label={`Phát video: ${v.title}`}><img src={ytThumb(v.id)} alt="" loading="lazy" /><span className="play"><IPlay /></span></button>}
      <div><strong>{v.title}</strong><p className="muted">{v.channel}, {v.minutes} phút, {v.lang === 'vi' ? 'tiếng Việt' : 'tiếng Anh, bật được phụ đề tự dịch'}. <a href={ytWatch(v.id)} target="_blank" rel="noopener noreferrer">Mở trên YouTube</a></p></div>
    </div>
  );
}

function Notes({ id }) {
  const [text, setText] = useState(() => notes.get(id));
  const [saved, setSaved] = useState(false);
  return (
    <section className="my-notes">
      <h2><label htmlFor="ghi-chu">Ghi chú của bạn</label></h2>
      <p className="muted" id="ghi-chu-m">Viết lại ý chính bằng lời của mình, không chép bài. Tự lưu trên máy này.</p>
      <textarea id="ghi-chu" rows={4} value={text} aria-describedby="ghi-chu-m" onChange={e => { setText(e.target.value); setSaved(false); }} onBlur={() => { notes.set(id, text); setSaved(true); }} />
      <span className="muted" role="status">{saved && text.trim() ? 'Đã lưu' : ''}</span>
    </section>
  );
}

function Read({ info, data }) {
  const heads = data.blocks.filter(b => b.type === 'h');
  const navigate = useNavigate();
  return (
    <>
      <ErrorBoundary resetKey={info.id}><Suspense fallback={null}><WarmUp key={info.id} lessonId={info.id} /></Suspense></ErrorBoundary>
      <section className="goals"><h2>Học xong bài này bạn sẽ</h2><ul>{data.goals.map((g, i) => <Html as="li" key={i} html={g} />)}</ul></section>
      <nav className="toc" aria-label="Trong bài này"><strong>Trong bài này</strong><ol>{heads.map((h, i) => <li key={i}><a href={`#${slug(h.text)}`}>{strip(h.text)}</a></li>)}</ol></nav>
      <LessonBlocks blocks={data.blocks} />
      <Mistakes items={data.mistakes} />
      <section className="keys"><h2>Nhớ những điều này</h2><ul>{data.keyPoints.map((k, i) => <Html as="li" key={i} html={k} />)}</ul></section>
      <div className="step-end">
        <p>Đọc hiểu chưa phải là làm được. Phần tiếp theo có {info.ex} bài tập được chấm.</p>
        <button className="btn btn-next" type="button" onClick={() => { reading.mark(info.id); navigate(lessonUrl(info.id, 'lam')); }}>Đọc xong, sang phần làm</button>
      </div>
      <Notes key={info.id} id={info.id} />
      <section className="more">
        <h2>Xem thêm nếu muốn</h2>
        <p className="muted">Không bắt buộc, không ảnh hưởng đến việc đạt bài.</p>
        {data.video && <Video key={data.video.id} v={data.video} />}
        <ul className="res">{(data.resources || []).map((r, i) => <li key={i}><a href={r.url} target="_blank" rel="noopener noreferrer">{r.title}</a>{r.note && <span className="muted"> {r.note}</span>}</li>)}</ul>
        {data.updated && <p className="muted">Rà soát lần cuối: {data.updated}.</p>}
      </section>
    </>
  );
}

function NextLink({ info }) {
  const nxt = flat[info.order + 1];
  const same = nxt && nxt.track.id === info.track.id;
  if (same) return <Link className="btn btn-next" to={lessonUrl(nxt.id)}>Bài tiếp theo: {nxt.title}</Link>;
  const ts = trackStatus(info.track);
  if (!ts.project || !ts.exam) return <Link className="btn btn-next" to={projectUrl(info.track.id)}>{info.track.id === 't5' ? 'Sang dự án cuối khóa' : 'Sang dự án chương'}</Link>;
  return nxt ? <Link className="btn btn-next" to={lessonUrl(nxt.id)}>Chương tiếp theo: {nxt.track.title}</Link> : <Link className="btn btn-next" to="/chung-nhan">Xem xác nhận năng lực</Link>;
}

function Do({ info, data }) {
  const s = lessonStatus(info.id);
  const main = data.exercises.slice(0, info.ex), extra = data.exercises.slice(info.ex);
  const allDone = s.exDone === s.exTotal;
  return (
    <>
      <p className="lead-in">Tự làm trước khi mở gợi ý. Sai ở đây không bị trừ gì, và lời chấm sẽ nói vì sao sai.</p>
      {main.map((ex, i) => <Exercise key={`${info.id}-e${i + 1}`} ex={ex} id={`${info.id}-e${i + 1}`} no={i + 1} total={main.length} />)}
      {extra.length > 0 && <><h2 className="extra-h">Thử thách thêm</h2><p className="muted">Không bắt buộc. Dành cho bạn muốn đi xa hơn.</p>{extra.map((ex, i) => <Exercise key={i} ex={ex} id={`${info.id}-x${i + 1}`} no={i + 1} total={extra.length} />)}</>}
      <div className="step-end">
        {allDone
          ? <><p>Xong phần bài tập.</p>{s.quizOk ? <NextLink info={info} /> : <Link className="btn btn-next" to={lessonUrl(info.id, 'kiem-tra')}>Sang bài kiểm tra</Link>}</>
          : <p>Còn {s.exTotal - s.exDone} bài tập chưa đạt. Bạn vẫn có thể <Link to={lessonUrl(info.id, 'kiem-tra')}>làm bài kiểm tra</Link> trước rồi quay lại.</p>}
      </div>
    </>
  );
}

function Test({ info, data }) {
  const s = lessonStatus(info.id);
  return (
    <>
      <Quiz key={info.id} lessonId={info.id} bank={data.quiz}
        onPassed={s.passed ? <NextLink info={info} /> : <Link className="btn btn-next" to={lessonUrl(info.id, 'lam')}>Làm nốt bài tập ({s.exDone}/{s.exTotal})</Link>} />
      {s.passed && <div className="step-end"><p><strong>Bài {lessonNum(info)} đã đạt.</strong> Bạn đã làm được {s.exTotal} bài tập và qua bài kiểm tra.</p><NextLink info={info} /></div>}
    </>
  );
}

function Body({ info, step }) {
  const data = use(loadChapter(info.track.id)).lessons[info.id];
  return step === 'lam' ? <Do info={info} data={data} /> : step === 'kiem-tra' ? <Test info={info} data={data} /> : <Read info={info} data={data} />;
}

const LEGACY_TAB = { 'kiem-tra': 'kiem-tra' };

export default function Learn() {
  useStore();
  const { id } = useParams();
  const [params] = useSearchParams();
  const info = lessonInfo(id);
  const asked = params.get('buoc') || LEGACY_TAB[params.get('tab')];
  const step = STEPS.some(s => s[0] === asked) ? asked : 'doc';
  useTitle(info ? `${lessonNum(info)} ${info.title}` : 'Bài học');
  useEffect(() => { if (info) reading.touch(info.id); }, [info]);
  if (!info) return <Navigate to="/lo-trinh" replace />;
  const next = nextStepOf(id);

  return (
    <TrackShell track={info.track} current={id}>
      <main id="main">
        <Plate as="header" className="lesson-plate">
          <p className="plate-top"><Bullet track={info.track} size="sm" /> {info.track.title}, bài {info.index + 1}/{info.track.lessons.length}</p>
          <h1>{info.title}</h1>
          <p className="plate-can">{info.can}</p>
          <Strip track={info.track} current={id} />
        </Plate>
        <StepNav id={id} step={step} />
        <div className="learn-body">
          <ErrorBoundary resetKey={`${id}${step}`}>
            <Suspense fallback={<Loading label="Đang tải bài học" />}><Body info={info} step={step} /></Suspense>
          </ErrorBoundary>
          {next && next !== step && step === 'doc' && lessonStatus(id).read && (
            <p className="resume">Bạn đã đọc bài này. <Link to={lessonUrl(id, next)}>{next === 'lam' ? 'Tới phần bài tập' : 'Tới bài kiểm tra'}</Link></p>
          )}
        </div>
      </main>
    </TrackShell>
  );
}

export { qid };
