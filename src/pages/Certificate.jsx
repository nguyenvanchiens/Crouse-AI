// Xác nhận năng lực: chỉ mở cho chương đã đạt đủ bài, dự án và bài thi. Ghi kèm bằng chứng để người khác kiểm tra.
import { Link } from 'react-router-dom';
import { C, exIds, flat } from '../lib/course.js';
import { exams, exercises, learner, projects, reading, useStore } from '../lib/store.js';
import { masterStatus, nextAction, trackStatus } from '../lib/status.js';
import { useTitle } from '../lib/ui.jsx';
import PROJECTS from '../data/projects.js';
import { Bullet, Plate } from '../components/Route.jsx';
import { Empty } from '../components/States.jsx';

// 27 bài của phiên bản trước: ai đã đọc hết vẫn giữ giấy xác nhận của mình
const OLD = ['t1-b1', 't1-b2', 't1-b3', 't1-b4', 't1-b5', 't2-b1', 't2-b2', 't2-b3', 't2-b4', 't2-b5', 't2-b6', 't3-b1', 't3-b2', 't3-b3', 't3-b4', 't3-b5', 't4-b1', 't4-b2', 't4-b3', 't4-b4', 't4-b5', 't5-b1', 't5-b2', 't5-b3', 't5-b4', 't5-b5', 't5-b6'];
const date = ms => new Date(ms).toLocaleDateString('vi-VN', { day: 'numeric', month: 'long', year: 'numeric' });

export default function Certificate() {
  useStore();
  useTitle('Xác nhận năng lực');
  const done = C.filter(t => trackStatus(t).complete);
  const full = done.length === C.length;
  const old = reading.legacy();
  const readAll = OLD.every(id => old[id]);
  const name = learner.name();
  const next = nextAction();
  const at = done.length ? Math.max(...done.map(t => Math.max(exams.get(t.id).passedAt, projects.get(t.id).passedAt))) : 0;
  const masters = masterStatus().filter(m => m.complete);

  return (
    <main id="main" className="wrap page narrow">
      <header className="page-head no-print"><h1>Xác nhận năng lực</h1><p>Mở dần theo từng chương bạn đạt đủ ba phần: bài học, dự án và bài thi.</p></header>
      {done.length > 0 ? (
        <>
          <Plate as="article" className="cert">
            <p className="plate-top">Tuyến AI</p>
            <h2>{full ? 'Đã hoàn thành toàn bộ lộ trình AI' : `Đã hoàn thành ${done.length}/${C.length} chương lộ trình AI`}</h2>
            <p className="cert-name">{name || 'Chưa điền tên'}</p>
            <ul>{done.map(t => {
              const url = projects.get(t.id).vals?.[PROJECTS[t.id].link], link = /^https?:/.test(url || '') ? url : '';
              return <li key={t.id}><Bullet track={t} size="sm" /><span><strong>{t.title}</strong><br />Thi {Math.round(exams.get(t.id).best * 100)}%, {t.lessons.flatMap(exIds).filter(exercises.passed).length} bài tập đạt, dự án “{PROJECTS[t.id].title}”{link && <> <a href={link} target="_blank" rel="noopener noreferrer">{link.replace(/^https?:\/\//, '')}</a></>}</span></li>;
            })}</ul>
            {masters.length > 0 && <p>Đủ bằng chứng cho: {masters.map(m => m.title.toLowerCase()).join('; ')}.</p>}
            <p className="cert-date">{date(at)}</p>
          </Plate>
          <div className="ex-actions no-print"><button className="btn btn-main" type="button" onClick={() => print()}>In hoặc lưu PDF</button>{!name && <Link className="btn" to="/hoc-cua-toi">Điền tên</Link>}{next && <Link className="btn" to={next.to}>Học tiếp chương còn lại</Link>}</div>
          <p className="muted no-print">Đây là giấy tự xác nhận, không phải văn bằng. Bài tập có máy chấm, còn dự án do bạn tự chấm theo rubric. Với nhà tuyển dụng, đường dẫn tới dự án thuyết phục hơn tờ giấy này.</p>
        </>
      ) : (
        <Empty title="Chưa có chương nào hoàn thành" action={next && <Link className="btn btn-next" to={next.to}>{next.label}</Link>}>
          <p>Một chương hoàn thành khi mọi bài đều đạt, dự án đạt rubric và bài thi từ 80%. Gần nhất: {(() => { const t = [...C].sort((a, b) => trackStatus(b).pct - trackStatus(a).pct)[0]; const s = trackStatus(t); return `chương ${t.no}, ${s.done}/${s.total} chặng.`; })()}</p>
        </Empty>
      )}
      {readAll && (
        <section className="old-cert"><h2>Xác nhận đã đọc hết khóa học, phiên bản trước</h2>
          <p>{name || 'Bạn'} đã đọc đủ {OLD.length} bài của phiên bản cũ, hoàn tất ngày {date(Math.max(...OLD.map(id => old[id])))}. Ghi nhận này được giữ nguyên. Phiên bản hiện tại có {flat.length} bài và yêu cầu làm được bài tập, nên cần học tiếp để có xác nhận năng lực.</p></section>
      )}
    </main>
  );
}
