// Cách học và kế hoạch tuần
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { GOALS, PACES, METHODS, PREP, STUCK } from '../data/study-plan.js';
import { C, fmtMin, trackById } from '../lib/course.js';
import { plan, useStore } from '../lib/store.js';
import { buildWeeks, fmtDate, planStatus, weekRange } from '../lib/plan.js';
import { useTitle, useUI } from '../lib/ui.jsx';
import { Bullet } from '../components/Route.jsx';
import { Html } from '../components/Html.jsx';
import { ICheck } from '../components/Icons.jsx';

const toInput = ms => { const d = new Date(ms); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };

export default function StudyGuide() {
  useStore();
  useTitle('Cách học và kế hoạch');
  const { toast } = useUI();
  const saved = plan.get();
  const [goal, setGoal] = useState(saved?.goal || 'dung');
  const [pace, setPace] = useState(saved?.pace || 'deu');
  const [start, setStart] = useState(() => toInput(saved?.start || Date.now()));
  const draft = buildWeeks(goal, pace);
  const same = saved && saved.goal === goal && saved.pace === pace && toInput(saved.start) === start;
  const st = saved && planStatus(saved);
  const startMs = new Date(`${start}T00:00:00`).getTime() || Date.now();
  const end = weekRange(startMs, draft.weeks.length)[1];

  return (
    <main id="main" className="wrap page">
      <header className="page-head"><h1>Cách học và kế hoạch</h1><p>Chọn đích đến và số giờ mỗi tuần, trang sẽ xếp bài, dự án và bài thi vào từng tuần.</p></header>
      <section id="ke-hoach">
        <form className="planner" onSubmit={e => { e.preventDefault(); plan.save(goal, pace, startMs); toast('Đã lưu kế hoạch.'); }}>
          <fieldset><legend>Bạn muốn đạt đến đâu?</legend><div className="choices">{GOALS.map(g => (
            <label key={g.id} className={goal === g.id ? 'on' : undefined}><input type="radio" name="goal" checked={goal === g.id} onChange={() => setGoal(g.id)} />
              <strong>{g.name}</strong><span className="choice-tracks">{g.chapters.map(id => <Bullet key={id} track={trackById(id)} size="sm" />)}</span><span>{g.result}</span><span className="muted">{g.needs}</span></label>))}</div></fieldset>
          <fieldset><legend>Mỗi tuần bạn có bao nhiêu thời gian?</legend><div className="choices">{PACES.map(p => (
            <label key={p.id} className={pace === p.id ? 'on' : undefined}><input type="radio" name="pace" checked={pace === p.id} onChange={() => setPace(p.id)} /><strong>{p.name}</strong><span>{p.note}</span></label>))}</div></fieldset>
          <div className="plan-save"><label htmlFor="start">Bắt đầu từ ngày</label><input id="start" type="date" value={start} onChange={e => setStart(e.target.value)} />
            <button className="btn btn-main" type="submit" disabled={same}>{same ? 'Đã lưu' : saved ? 'Cập nhật kế hoạch' : 'Lưu kế hoạch'}</button>
            <span className="muted">{draft.weeks.length} tuần, xong khoảng {end.toLocaleDateString('vi-VN')}</span></div>
        </form>
        {same && st && <p className={`plan-text ${st.state}`} role="status"><strong>Tuần {st.current}/{st.weeks.length}.</strong> {st.text}</p>}
        <ol className="weeks">{draft.weeks.map(w => {
          const [a, b] = weekRange(startMs, w.no); const now = same && st.current === w.no;
          return (
            <li key={w.no} className={now ? 'now' : undefined}>
              <div className="week-h"><strong>Tuần {w.no}</strong><span className="muted">{fmtDate(a)} đến {fmtDate(b)}, {fmtMin(w.min)}</span>{now && <span className="badge">Tuần này</span>}</div>
              <ul>{w.items.map((it, i) => <li key={i} className={it.done() ? 'ok' : undefined}><Bullet track={it.track} size="sm" /><Link to={it.to}>{it.title}{it.part ? ' (làm dần)' : ''}</Link>{it.done() && <ICheck />}</li>)}</ul>
            </li>);
        })}</ol>
      </section>
      <section><h2>Học sao cho nhớ và làm được</h2><dl className="methods">{METHODS.map(m => <div key={m.title}><dt>{m.title}</dt><Html as="dd" html={m.text} /></div>)}</dl></section>
      <section className="two"><div><h2>Chuẩn bị</h2><ul className="plain">{PREP.map(p => <li key={p.title}><strong>{p.title}.</strong> <Html html={p.text} /></li>)}</ul></div>
        <div><h2>Khi bị kẹt</h2><ol className="plain">{STUCK.map((s, i) => <Html as="li" key={i} html={s} />)}</ol></div></section>
      <p className="muted">Có {C.length} chương. Chương ngoài mục tiêu vẫn mở, chỉ là không nằm trong lịch.</p>
    </main>
  );
}
