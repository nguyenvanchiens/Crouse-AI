// Bài kiểm tra cuối bài học: 5 câu rút từ ngân hàng của bài, đạt khi đúng từ 80%.
// Làm sai thì biết vì sao sai và đọc lại mục nào, nhưng không được cho sẵn đáp án đúng.
import { useMemo, useState } from 'react';
import { qid } from '../lib/course.js';
import { PASS, quizzes, useStore } from '../lib/store.js';
import { record, shuffle } from '../lib/review.js';
import Question, { ReadAgain, optionOrder } from './Question.jsx';

const DRAW = 5;

function draw(bank) {
  return shuffle(bank.map((_, i) => i)).slice(0, Math.min(DRAW, bank.length)).map(i => ({ i, order: optionOrder(bank[i]) }));
}

export default function Quiz({ lessonId, bank, onPassed }) {
  useStore();
  const [round, setRound] = useState(0);
  const set = useMemo(() => draw(bank), [bank, round]);
  const [at, setAt] = useState(0);
  const [answers, setAnswers] = useState([]);     // [{pick, ok}]
  const [pick, setPick] = useState();
  const [shown, setShown] = useState(false);
  const [started, setStarted] = useState(false);

  const saved = quizzes.get(lessonId);
  const passed = quizzes.passed(lessonId);
  const need = Math.ceil(set.length * PASS);

  function begin() { setRound(r => r + 1); setAt(0); setAnswers([]); setPick(undefined); setShown(false); setStarted(true); }

  if (!started) {
    return (
      <div className="quiz-intro">
        <p>{set.length} câu, đạt khi đúng từ {need} câu. Mỗi lần làm, câu hỏi được rút và xáo lại.</p>
        <p className="muted">Trả lời bằng những gì bạn nhớ, đừng mở lại bài đọc. Nhớ ra được mới là học được.</p>
        {passed
          ? <p><strong>Bạn đã đạt bài này</strong>{saved ? `, kết quả tốt nhất ${Math.round((saved.best ?? saved.score / saved.total) * 100)}%.` : ' nhờ thi đạt cả chương.'}</p>
          : saved && <p>Lần gần nhất: {saved.score}/{saved.total}, chưa đạt.</p>}
        <button className={`btn ${passed ? '' : 'btn-main'}`} type="button" onClick={begin}>{saved ? 'Làm lại bài kiểm tra' : 'Bắt đầu kiểm tra'}</button>
      </div>
    );
  }

  if (at >= set.length) {
    const score = answers.filter(a => a.ok).length;
    const ok = score / set.length >= PASS;
    const redo = [...new Map(set.filter((_, k) => !answers[k].ok).map(s => [bank[s.i].see, bank[s.i]])).values()];
    return (
      <div className={`quiz-end ${ok ? 'is-ok' : 'is-bad'}`} role="status">
        <p className="score"><strong>{score}/{set.length}</strong> {ok ? 'Đạt' : `Chưa đạt, cần từ ${need} câu`}</p>
        {redo.length > 0 && (
          <><p>{ok ? 'Còn chỗ này nên đọc lại:' : 'Đọc lại những mục này rồi làm lại:'}</p>
            <ul>{redo.map((q, i) => <li key={i}><ReadAgain lesson={lessonId} see={q.see} /></li>)}</ul></>
        )}
        <p className="muted">Các câu vừa làm đã vào lịch ôn tập, câu sai sẽ quay lại vào ngày mai.</p>
        <div className="ex-actions">
          {ok && onPassed}
          <button className={`btn ${ok ? '' : 'btn-main'}`} type="button" onClick={begin}>Làm lại</button>
        </div>
      </div>
    );
  }

  const cur = set[at];
  const q = bank[cur.i];
  function check() {
    const ok = pick === q.answer;
    const next = [...answers, { pick, ok }];
    setAnswers(next);
    setShown(true);
    record([{ id: qid(lessonId, cur.i), ok, lesson: lessonId, see: q.see }]);
    if (next.length === set.length) quizzes.save(lessonId, next.filter(a => a.ok).length, set.length);
  }
  function forward() { setAt(at + 1); setPick(undefined); setShown(false); }

  return (
    <div className="quiz">
      <div className="quiz-bar" role="progressbar" aria-valuemin={0} aria-valuemax={set.length} aria-valuenow={at + (shown ? 1 : 0)} aria-label="Tiến độ bài kiểm tra">
        {set.map((_, k) => <i key={k} className={answers[k] ? (answers[k].ok ? 'ok' : 'bad') : k === at ? 'cur' : ''} />)}
      </div>
      <p className="muted">Câu {at + 1}/{set.length}</p>
      <Question key={`${round}-${at}`} q={q} order={cur.order} value={pick} onChange={setPick} reveal={shown ? 'mine' : ''} lesson={lessonId} autoFocus={at > 0} />
      <div className="ex-actions">
        {shown
          ? <button className="btn btn-main" type="button" autoFocus onClick={forward}>{at + 1 < set.length ? 'Câu tiếp theo' : 'Xem kết quả'}</button>
          : <button className="btn btn-main" type="button" disabled={pick === undefined} onClick={check}>Trả lời</button>}
      </div>
    </div>
  );
}
