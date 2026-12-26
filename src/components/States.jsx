// Trạng thái tải, lỗi và trống dùng chung cho mọi trang
import { Component } from 'react';
import { Link } from 'react-router-dom';

export function Loading({ label = 'Đang tải nội dung', lines = 6 }) {
  return (
    <div className="loading" role="status">
      <span className="visually-hidden">{label}</span>
      {Array.from({ length: lines }, (_, i) => <i key={i} style={{ width: `${[92, 100, 84, 96, 70, 58][i % 6]}%` }} />)}
    </div>
  );
}

export function Empty({ title, children, action }) {
  return <div className="empty"><h2>{title}</h2>{children}{action}</div>;
}

// Lỗi tải gói nội dung thường do mất mạng, hoặc do trang vừa có bản mới nên file cũ không còn
export class ErrorBoundary extends Component {
  state = { error: null };
  static getDerivedStateFromError(error) { return { error }; }
  componentDidUpdate(prev) { if (prev.resetKey !== this.props.resetKey && this.state.error) this.setState({ error: null }); }
  render() {
    const { error } = this.state;
    if (!error) return this.props.children;
    const network = /import|fetch|load|module/i.test(String(error.message));
    return (
      <div className="empty is-error" role="alert">
        <h2>{network ? 'Không tải được nội dung' : 'Phần này gặp lỗi khi hiển thị'}</h2>
        <p>{network
          ? 'Có thể mạng vừa chập chờn, hoặc trang vừa được cập nhật bản mới. Tiến độ của bạn vẫn còn nguyên trên máy này.'
          : 'Tiến độ của bạn vẫn còn nguyên. Tải lại trang thường là hết. Nếu vẫn lỗi, hãy mở bài khác và quay lại sau.'}</p>
        <div className="ex-actions">
          <button className="btn btn-main" type="button" onClick={() => location.reload()}>Tải lại trang</button>
          <Link className="btn" to="/lo-trinh" onClick={() => this.setState({ error: null })}>Về lộ trình</Link>
        </div>
      </div>
    );
  }
}
