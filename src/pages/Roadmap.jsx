// Lộ trình đầy đủ: 6 tuyến, mỗi ga nói rõ học xong làm được gì
import { Link } from 'react-router-dom';
import { C, flat, fmtMin, totalEx, totalMinutes, trackMinutes } from '../lib/course.js';
import { useStore } from '../lib/store.js';
import { nextAction, trackStatus } from '../lib/status.js';
import { useTitle } from '../lib/ui.jsx';
import { Bullet, Stations } from '../components/Route.jsx';

export default function Roadmap() {
  useStore();
  useTitle('Lộ trình học');
  const next = nextAction();
  return (
    <main id="main" className="wrap page">
      <header className="page-head">
        <h1>Lộ trình</h1>
        <p>{C.length} chương, {flat.length} bài, {totalEx} bài tập bắt buộc và {C.length} dự án. Phần bài học khoảng {Math.round(totalMinutes() / 60)} giờ, dự án thêm chừng 20 giờ nữa.</p>
        <p>Mọi bài đều mở, bạn vào bài nào cũng được. Nhưng một bài chỉ tính là <strong>đạt</strong> khi bạn làm được bài tập và qua bài kiểm tra. <Link to="/cach-hoc">Lập kế hoạch theo tuần</Link></p>
      </header>
      <nav className="track-jump" aria-label="Tới chương">{C.map(t => <a key={t.id} href={`#${t.id}`}><Bullet track={t} />{t.title}</a>)}</nav>
      {C.map(t => {
        const s = trackStatus(t);
        const cur = next && (next.info?.track.id === t.id ? next.id : next.track?.id === t.id ? next.kind : undefined);
        return (
          <section className="track" id={t.id} key={t.id} style={{ '--c': t.color }}>
            <header>
              <Bullet track={t} size="lg" />
              <div><h2>{t.title}</h2><p>{t.desc}</p><p className="track-out"><strong>Hết chương bạn sẽ:</strong> {t.outcome}</p>
                <p className="muted">{t.lessons.length} bài, {fmtMin(trackMinutes(t))}. {s.done ? `Đã đạt ${s.done}/${s.total} chặng.` : ''}</p></div>
            </header>
            <Stations track={t} current={cur} detail />
          </section>
        );
      })}
    </main>
  );
}
