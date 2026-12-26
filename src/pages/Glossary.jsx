import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import GLOSSARY from '../data/glossary.js';
import { C, lessonInfo, lessonNum, lessonUrl } from '../lib/course.js';
import { useTitle } from '../lib/ui.jsx';
import { Bullet } from '../components/Route.jsx';
import { Html } from '../components/Html.jsx';
import { noAccent } from '../lib/grade.js';

const trackOf = g => lessonInfo(g.l).track;

export default function Glossary() {
  useTitle('Từ điển thuật ngữ AI');
  const [q, setQ] = useState('');
  const [track, setTrack] = useState('');
  const items = useMemo(() => {
    const term = noAccent(q);        // gõ "hoc may" vẫn ra "Học máy"
    return GLOSSARY.filter(g => (!track || trackOf(g).id === track) && (!term || noAccent(`${g.vi} ${g.en} ${g.d}`).includes(term)))
      .sort((a, b) => a.vi.localeCompare(b.vi, 'vi'));
  }, [q, track]);
  return (
    <main id="main" className="wrap page narrow">
      <header className="page-head"><h1>Từ điển thuật ngữ</h1><p>Gặp từ lạ thì tra ở đây. Mỗi từ có đường dẫn tới bài giải thích kỹ nhất.</p></header>
      <div className="gl-tools">
        <label className="visually-hidden" htmlFor="gl-q">Tìm thuật ngữ</label>
        <input id="gl-q" type="search" value={q} onChange={e => setQ(e.target.value)} autoComplete="off" placeholder="Gõ tiếng Việt hoặc tiếng Anh, không cần dấu" />
        <div className="gl-filters" role="group" aria-label="Lọc theo chương">
          <button type="button" aria-pressed={!track} onClick={() => setTrack('')}>Tất cả</button>
          {C.map(t => <button key={t.id} type="button" aria-pressed={track === t.id} onClick={() => setTrack(t.id)}><Bullet track={t} size="sm" />{t.name}</button>)}
        </div>
      </div>
      <p className="muted" aria-live="polite">{items.length} thuật ngữ</p>
      {items.length
        ? <dl className="gl-list">{items.map(g => { const l = lessonInfo(g.l); return <div key={g.vi}><dt>{g.vi}{g.en !== g.vi && <span className="muted"> {g.en}</span>}</dt><dd><Html html={g.d} /> <Link to={lessonUrl(l.id)}>Bài {lessonNum(l)}</Link></dd></div>; })}</dl>
        : <p>Không có thuật ngữ nào khớp “{q}”. Thử từ ngắn hơn, hoặc bấm “Tất cả” để bỏ lọc chương.</p>}
    </main>
  );
}
