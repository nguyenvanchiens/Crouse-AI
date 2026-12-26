import { lazy, Suspense, useEffect } from 'react';
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { UIProvider } from './lib/ui.jsx';
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import { ErrorBoundary, Loading } from './components/States.jsx';

// Trang chủ nằm trong gói chính, các trang khác tải khi cần
const Roadmap = lazy(() => import('./pages/Roadmap.jsx'));
const Learn = lazy(() => import('./pages/Learn.jsx'));
const Exam = lazy(() => import('./pages/Exam.jsx'));
const Review = lazy(() => import('./pages/Review.jsx'));
const Project = lazy(() => import('./pages/Project.jsx'));
const Projects = lazy(() => import('./pages/Project.jsx').then(m => ({ default: m.Projects })));
const Dashboard = lazy(() => import('./pages/Dashboard.jsx'));
const StudyGuide = lazy(() => import('./pages/StudyGuide.jsx'));
const Certificate = lazy(() => import('./pages/Certificate.jsx'));
const Glossary = lazy(() => import('./pages/Glossary.jsx'));
const NotFound = lazy(() => import('./pages/NotFound.jsx'));

// Cuộn lên đầu khi đổi trang hoặc đổi bước; cuộn tới mục khi URL có #hash.
// Nội dung bài tải sau một nhịp nên phải chờ mục đó xuất hiện.
function ScrollManager() {
  const { pathname, search, hash } = useLocation();
  useEffect(() => {
    if (!hash) { window.scrollTo(0, 0); return; }
    const id = decodeURIComponent(hash.slice(1));
    let n = 0, t;
    const look = () => { const el = document.getElementById(id); if (el) el.scrollIntoView(); else if (n++ < 40) t = setTimeout(look, 100); };
    look();
    return () => clearTimeout(t);
  }, [pathname, search, hash]);
  return null;
}

// Liên kết nội bộ nằm trong nội dung bài (HTML soạn sẵn) đi qua router, không tải lại trang
function InnerLinks() {
  const navigate = useNavigate();
  useEffect(() => {
    const onClick = e => {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest?.('a[href]');
      if (!a || a.target === '_blank' || a.hasAttribute('download')) return;
      const href = a.getAttribute('href');
      if (!href.startsWith('/') || href.startsWith('//')) return;
      e.preventDefault();
      navigate(href);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [navigate]);
  return null;
}

export default function App() {
  const { pathname } = useLocation();
  return (
    <UIProvider>
      <ScrollManager />
      <InnerLinks />
      <Routes>
        <Route element={<Layout />}>
          {[
            ['/', <Home />], ['lo-trinh', <Roadmap />], ['bai-hoc/:id', <Learn />], ['thi/:id', <Exam />], ['on-tap', <Review />],
            ['du-an', <Projects />], ['du-an/:id', <Project />], ['hoc-cua-toi', <Dashboard />], ['cach-hoc', <StudyGuide />],
            ['chung-nhan', <Certificate />], ['thuat-ngu', <Glossary />], ['*', <NotFound />]
          ].map(([path, el]) => (
            <Route key={path} path={path} element={<ErrorBoundary resetKey={pathname}><Suspense fallback={<div className="wrap page"><Loading label="Đang mở trang" /></div>}>{el}</Suspense></ErrorBoundary>} />
          ))}
          <Route path="bai-hoc" element={<Navigate to="/lo-trinh" replace />} />
          <Route path="thi" element={<Navigate to="/lo-trinh" replace />} />
        </Route>
      </Routes>
    </UIProvider>
  );
}
