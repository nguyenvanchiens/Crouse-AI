import { Link } from 'react-router-dom';
import { useTitle } from '../lib/ui.jsx';
import { Empty } from '../components/States.jsx';

export default function NotFound() {
  useTitle('Không tìm thấy trang');
  return (
    <main id="main" className="wrap page narrow">
      <Empty title="Không có trang này" action={<div className="ex-actions"><Link className="btn btn-main" to="/lo-trinh">Mở lộ trình</Link><Link className="btn" to="/">Về trang chủ</Link></div>}>
        <p>Đường dẫn có thể bị gõ sai, hoặc trang đã đổi địa chỉ. Mọi bài học đều nằm trong lộ trình.</p>
      </Empty>
    </main>
  );
}
