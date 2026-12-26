// Ôn tập cách quãng: các câu đã gặp quay lại sau 1, 3, 7, 16, 35 ngày. Trộn nhiều chương để tập nhận ra dùng kiến thức nào.
import { Suspense, use, useState } from 'react';
import { Link } from 'react-router-dom';
import { flat, lessonUrl, loadChapters, parseQid, questionOf } from '../lib/course.js';
import { useStore } from '../lib/store.js';
import { cards, due, forecast, memorized, record, shuffle, weakSpots } from '../lib/review.js';
import { useTitle } from '../lib/ui.jsx';
import Question, { ReadAgain, optionOrder } from '../components/Question.jsx';
import { Empty, ErrorBoundary, Loading } from '../components/States.jsx';

const SESSION = 12;

function Session({ ids, onEnd }) {
  const chapters = use(loadChapters(ids.map(i => parseQid(i).trackId)));
  const [set] = useState(() => ids.map(id => ({ id, q: questionOf(id, chapters) })).filter(x => x.q).map(x => ({ ...x, order: optionOrder(x.q) })));
  const [at, setAt] = useState(0);
  const [pick, setPick] = useState();
  const [shown, setShown] = useState(false);
  const [right, setRight] = useState(0);

  if (at >= set.length) {
    return (
      <div className="quiz-end is-ok" role="status">
        <p className="score"><strong>{right}/{set.length}</strong> nhớ đúng</p>
        <p>{right === set.length ? 'Các câu này sẽ quay lại sau một khoảng dài hơn.' : 'Câu sai quay lại vào ngày mai, câu đúng giãn ra xa hơn.'}</p>
        <button className="btn btn-main" type="button" onClick={onEnd}>Xong</button>
      </div>
    );
  }
  const { id, q, order } = set[at];
  const lesson = cards()[id]?.l || q.lesson || parseQid(id).lessonId;
  function check() {
    const ok = pick === q.answer;
    record([{ id, ok, lesson, see: q.see }]);
    if (ok) setRight(r => r + 1);
    setShown(true);
  }
  return (
    <div className="quiz">
      <p className="muted">Câu {at + 1}/{set.length}</p>
      <Question key={id} q={q} order={order} value={pick} onChange={setPick} reveal={shown ? 'full' : ''} lesson={lesson} autoFocus={at > 0} />
      <div className="ex-actions">
        {shown ? <button className="btn btn-main" type="button" autoFocus onClick={() => { setAt(at + 1); setPick(undefined); setShown(false); }}>{at + 1 < set.length ? 'Câu tiếp theo' : 'Xem kết quả'}</button>
          : <button className="btn btn-main" type="button" disabled={pick === undefined} onClick={check}>Trả lời</button>}
      </div>
    </div>
  );
}

const day = (at, i) => (i === 0 ? 'Hôm nay' : i === 1 ? 'Ngày mai' : new Date(at).toLocaleDateString('vi-VN', { weekday: 'long', day: 'numeric', month: 'numeric' }));

export default function Review() {
  useStore();
  useTitle('Ôn tập');
  const [ids, setIds] = useState(null);
  const now = due();
  const all = Object.keys(cards()).length;
  const next = forecast(7);
  const weak = weakSpots();
  const start = list => { setIds(shuffle(list.slice(0, SESSION))); scrollTo(0, 0); };
  const later = Object.entries(cards()).map(([id, c]) => ({ id, ...c })).filter(c => !now.some(d => d.id === c.id)).sort((a, b) => a.b - b.b || b.w - a.w);

  return (
    <main id="main" className="wrap page narrow">
      <header className="page-head"><h1>Ôn tập</h1><p>Mỗi câu bạn đã gặp quay lại sau 1, 3, 7, 16 rồi 35 ngày. Nhớ đúng thì giãn ra, quên thì gặp lại hôm sau.</p></header>
      {ids ? (
        <ErrorBoundary><Suspense fallback={<Loading label="Đang tải câu hỏi" lines={4} />}><Session key={ids.join()} ids={ids} onEnd={() => { setIds(null); scrollTo(0, 0); }} /></Suspense></ErrorBoundary>
      ) : !all ? (
        <Empty title="Chưa có gì để ôn" action={<Link className="btn btn-next" to={lessonUrl(flat[0].id)}>Học bài đầu tiên</Link>}>
          <p>Lịch ôn tự hình thành khi bạn làm bài kiểm tra cuối bài. Làm xong bài đầu tiên, 5 câu sẽ quay lại đây vào ngày mai.</p>
        </Empty>
      ) : (
        <>
          <section className="due">
            {now.length > 0
              ? <><p className="due-n"><strong>{now.length}</strong> câu đến hạn hôm nay</p><button className="btn btn-next" type="button" onClick={() => start(now.map(c => c.id))}>Ôn {Math.min(SESSION, now.length)} câu, khoảng {Math.max(2, Math.round(Math.min(SESSION, now.length) * 0.6))} phút</button></>
              : <><p className="due-n">Hôm nay không có câu nào đến hạn.</p><p className="muted">Học bài mới, hoặc ôn thêm những câu bạn chưa chắc.</p>{later.length > 0 && <button className="btn" type="button" onClick={() => start(later.map(c => c.id))}>Ôn thêm {Math.min(SESSION, later.length)} câu chưa chắc nhất</button>}</>}
          </section>
          <section><h2>Bảy ngày tới</h2><ul className="forecast">{next.map((d, i) => <li key={d.at}><span>{day(d.at, i)}</span><span>{d.n ? `${d.n} câu` : 'nghỉ'}</span></li>)}</ul><p className="muted">Bạn đang có {all} câu trong lịch ôn, {memorized()} câu đã nhớ qua ít nhất một tuần.</p></section>
          {weak.length > 0 && <section><h2>Đang yếu ở</h2><ul className="weak">{weak.map((w, i) => <li key={i}><ReadAgain lesson={w.lesson} see={w.see} /><span className="muted">sai {w.wrong} lần</span></li>)}</ul></section>}
        </>
      )}
    </main>
  );
}
