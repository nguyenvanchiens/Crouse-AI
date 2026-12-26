// Các mảnh ghép của "biển chỉ dẫn": số tuyến, biển tên, đường tuyến với các ga.
// Mỗi chi tiết đều mang thông tin: màu + số = chương, chấm tròn = trạng thái bài.
import { Link } from 'react-router-dom';
import { lessonNum, lessonUrl, examUrl } from '../lib/course.js';
import { exams, projects } from '../lib/store.js';
import { lessonStatus, projectUrl } from '../lib/status.js';
import { ICheck } from './Icons.jsx';

export function Bullet({ track, size = '' }) {
  return <span className={`bullet ${size}`} style={{ '--c': track.color }}><span className="visually-hidden">Chương </span>{track.no}</span>;
}

export function Plate({ children, className = '', as: Tag = 'div', ...rest }) {
  return <Tag className={`plate ${className}`} {...rest}><div className="plate-in">{children}</div></Tag>;
}

const STATE = { passed: 'đã đạt', doing: 'đang học', new: 'chưa học' };

export function Dot({ state, here }) {
  return <span className={`dot ${state}${here ? ' here' : ''}`} aria-hidden="true">{state === 'passed' && <ICheck />}</span>;
}

// Dải ga nằm ngang: vị trí của bài hiện tại trong chương
export function Strip({ track, current }) {
  return (
    <ol className="strip" style={{ '--c': track.color }} aria-label={`Các bài trong chương ${track.no}`}>
      {track.lessons.map((l, i) => {
        const st = lessonStatus(l.id).state;
        const here = l.id === current;
        const label = `${track.no}.${i + 1} ${l.title}, ${STATE[st]}`;
        return (
          <li key={l.id} className={here ? 'here' : undefined}>
            {here ? <span aria-current="page" aria-label={label}><Dot state={st} here /></span>
              : <Link to={lessonUrl(l.id)} aria-label={label} title={`${track.no}.${i + 1} ${l.title}`}><Dot state={st} /></Link>}
          </li>
        );
      })}
    </ol>
  );
}

// Danh sách ga dọc: dùng ở cột bên của bài học và trang lộ trình
export function Stations({ track, current, detail = false }) {
  const pj = projects.passed(track.id), xm = exams.passed(track.id);
  return (
    <ol className={`stations${detail ? ' detail' : ''}`} style={{ '--c': track.color }}>
      {track.lessons.map((l, i) => {
        const s = lessonStatus(l.id);
        const here = l.id === current;
        return (
          <li key={l.id} className={here ? 'here' : undefined}>
            <Link to={lessonUrl(l.id)} aria-current={here ? 'page' : undefined}>
              <Dot state={s.state} here={here} />
              <span className="st-main">
                <span className="st-title"><span className="st-no">{track.no}.{i + 1}</span> {l.title}</span>
                {detail && <span className="st-can">{l.can}</span>}
                <span className="st-meta">
                  <span className="visually-hidden">{STATE[s.state]}. </span>
                  {s.passed ? 'Đã đạt' : s.started ? `Bài tập ${s.exDone}/${s.exTotal}, kiểm tra ${s.quizOk ? 'đạt' : 'chưa đạt'}` : `${l.read + l.doMin} phút, ${l.ex} bài tập`}
                </span>
              </span>
            </Link>
          </li>
        );
      })}
      <li className={`stop${current === 'project' ? ' here' : ''}`}>
        <Link to={projectUrl(track.id)} aria-current={current === 'project' ? 'page' : undefined}><Dot state={pj ? 'passed' : 'new'} here={current === 'project'} />
          <span className="st-main"><span className="st-title">{track.id === 't5' ? 'Dự án cuối khóa' : 'Dự án chương'}</span><span className="st-meta">{pj ? 'Đã đạt' : 'Làm sản phẩm thật, chấm theo rubric'}</span></span></Link>
      </li>
      <li className={`stop${current === 'exam' ? ' here' : ''}`}>
        <Link to={examUrl(track.id)} aria-current={current === 'exam' ? 'page' : undefined}><Dot state={xm ? 'passed' : 'new'} here={current === 'exam'} />
          <span className="st-main"><span className="st-title">Thi hết chương</span><span className="st-meta">{xm ? 'Đã đạt' : '12 câu tình huống, đạt từ 80%'}</span></span></Link>
      </li>
    </ol>
  );
}

export { lessonNum };
