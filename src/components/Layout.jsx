import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { C, lessonUrl, flat } from '../lib/course.js';
import { storage, theme, useStore } from '../lib/store.js';
import { courseStatus, dueCount, hasStarted, nextAction } from '../lib/status.js';
import { BrandMark } from './Visuals.jsx';
import { IClose, IMenu, IMoon, ISun } from './Icons.jsx';

const NAV = [
  ['/hoc-cua-toi', 'Học của tôi'],
  ['/lo-trinh', 'Lộ trình'],
  ['/on-tap', 'Ôn tập'],
  ['/du-an', 'Dự án'],
  ['/thuat-ngu', 'Thuật ngữ']
];

export function ThemeToggle() {
  useStore();
  const dark = theme.current() === 'dark';
  return (
    <button className="icon-btn" type="button" aria-label={dark ? 'Chuyển sang nền sáng' : 'Chuyển sang nền tối'} onClick={() => theme.toggle()}>
      {dark ? <ISun /> : <IMoon />}
    </button>
  );
}

export function Header() {
  useStore();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = e => { if (e.key === 'Escape') setOpen(false); };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [open]);

  const started = hasStarted();
  const next = started ? nextAction() : null;
  const due = dueCount();
  const inLesson = pathname.startsWith('/bai-hoc') || pathname.startsWith('/thi') || pathname.startsWith('/du-an/');

  return (
    <>
      <a className="skip-link" href="#main">Bỏ qua, tới nội dung chính</a>
      <header className="site-header">
        <div className="wrap">
          <Link className="brand" to="/" aria-label="Tuyến AI, trang chủ"><BrandMark /><span>Tuyến AI</span></Link>
          <nav className={`nav${open ? ' open' : ''}`} id="main-nav" aria-label="Điều hướng chính">
            {NAV.map(([to, label]) => (
              <NavLink key={to} to={to}>{label}{to === '/on-tap' && due > 0 && <span className="badge" aria-label={`${due} câu đến hạn`}>{due}</span>}</NavLink>
            ))}
          </nav>
          <div className="header-tools">
            {started && <span className="header-pct" title="Tiến độ khóa học">{courseStatus().pct}%</span>}
            <ThemeToggle />
            {!inLesson && (next
              ? <Link className="btn btn-next btn-sm header-cta" to={next.to}>Học tiếp</Link>
              : !started && <Link className="btn btn-next btn-sm header-cta" to={lessonUrl(flat[0].id)}>Vào học</Link>)}
            <button className="icon-btn menu-toggle" type="button" aria-controls="main-nav" aria-expanded={open} aria-label={open ? 'Đóng menu' : 'Mở menu'} onClick={() => setOpen(o => !o)}>
              {open ? <IClose /> : <IMenu />}
            </button>
          </div>
        </div>
      </header>
      {open && <div className="nav-scrim" onClick={() => setOpen(false)} aria-hidden="true" />}
      {storage.blocked && <p className="storage-warn" role="alert">Trình duyệt đang chặn lưu trữ (có thể do chế độ ẩn danh). Tiến độ sẽ mất khi bạn đóng trang.</p>}
    </>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div>
          <Link className="brand" to="/"><BrandMark /><span>Tuyến AI</span></Link>
          <p>Khóa học AI miễn phí bằng tiếng Việt. Không tài khoản, không quảng cáo. Tiến độ lưu trên trình duyệt của bạn.</p>
          <p>Nội dung rà soát lần cuối: tháng 12/2026.</p>
        </div>
        <nav aria-label="Chương trình"><h2>Chương trình</h2><ul>{C.map(t => <li key={t.id}><Link to={`/lo-trinh#${t.id}`}>Chương {t.no}: {t.title}</Link></li>)}</ul></nav>
        <nav aria-label="Học viên"><h2>Học viên</h2><ul>
          <li><Link to="/cach-hoc">Cách học và kế hoạch tuần</Link></li>
          <li><Link to="/hoc-cua-toi">Học của tôi</Link></li>
          <li><Link to="/on-tap">Ôn tập</Link></li>
          <li><Link to="/chung-nhan">Xác nhận năng lực</Link></li>
          <li><Link to="/thuat-ngu">Từ điển thuật ngữ</Link></li>
        </ul></nav>
        <div><h2>Nguồn nền</h2><ul>
          <li><a href="https://www.elementsofai.com/" target="_blank" rel="noopener">Elements of AI</a></li>
          <li><a href="https://developers.google.com/machine-learning/crash-course" target="_blank" rel="noopener">Google ML Crash Course</a></li>
          <li><a href="https://www.deeplearning.ai/" target="_blank" rel="noopener">DeepLearning.AI</a></li>
          <li><a href="https://www.3blue1brown.com/topics/neural-networks" target="_blank" rel="noopener">3Blue1Brown</a></li>
        </ul></div>
      </div>
    </footer>
  );
}

export default function Layout() {
  return <><Header /><Outlet /><Footer /></>;
}
