import { useState } from 'react';
import { Link } from 'react-router-dom';
import { C, flat, lessonNum, lessonUrl, totalEx, totalMinutes } from '../lib/course.js';
import { useStore } from '../lib/store.js';
import { hasStarted, nextAction } from '../lib/status.js';
import { gradeSpot } from '../lib/grade.js';
import { useTitle } from '../lib/ui.jsx';
import MASTER from '../data/master.js';
import { Bullet, Plate, Strip } from '../components/Route.jsx';
import { SpotText } from '../components/ex/Spot.jsx';
import { Verdict } from '../components/Exercise.jsx';

// Bài thử ngay trên trang chủ: đúng kiểu bài học trong khóa, không cần kiến thức trước
const TRY = {
  parts: [
    { t: 'Quý 3, cửa hàng Cầu Giấy bán 1.240 đơn, tăng 8% so với quý 2. ' },
    { t: 'Cửa hàng Hà Đông bán 910 đơn, tăng 3%. ', bad: 'Nguồn ghi giảm 3%. AI đổi chiều tăng giảm rất dễ, vì cả hai câu đều “nghe xuôi”.' },
    { t: 'Khách phàn nàn nhiều nhất về thời gian giao hàng. ' },
    { t: 'Nguyên nhân chính là thiếu nhân viên giao vào cuối tuần.', bad: 'Nguồn không nói gì về nguyên nhân. AI tự thêm một lý do hợp lý, và đây là kiểu bịa khó thấy nhất.' }
  ]
};

function TryIt() {
  const [marked, setMarked] = useState(() => new Set());
  const [result, setResult] = useState(null);
  const [tries, setTries] = useState(0);
  function toggle(i) { setResult(null); setMarked(m => { const n = new Set(m); n.has(i) ? n.delete(i) : n.add(i); return n; }); }
  return (
    <section className="try" aria-labelledby="try-h">
      <h2 id="try-h">Thử một bài: tìm 2 câu AI viết sai</h2>
      <div className="source"><strong>Báo cáo gốc</strong><div>Quý 3, cửa hàng Cầu Giấy bán 1.240 đơn, tăng 8% so với quý 2. Cửa hàng Hà Đông bán 910 đơn, giảm 3%. Khách phàn nàn nhiều nhất về thời gian giao hàng.</div></div>
      <p className="spot-lead"><strong>AI tóm tắt lại. Bấm vào câu không đúng với báo cáo gốc:</strong></p>
      <SpotText parts={TRY.parts} marked={marked} toggle={toggle} result={result} />
      <div className="ex-actions"><button className="btn btn-main" type="button" disabled={!marked.size} onClick={() => { setResult(gradeSpot(TRY, marked, tries)); setTries(tries + 1); }}>{marked.size ? 'Chấm bài' : 'Chọn ít nhất một câu'}</button></div>
      <Verdict result={result} />
      {result?.ok && <p>Đó là một kỹ năng của chương 2. <Link to={lessonUrl('t2-b4')}>Mở bài về ảo giác AI</Link></p>}
    </section>
  );
}

const FAQ = [
  ['Tôi chưa biết gì về công nghệ, học được không?', 'Được. Hai chương đầu chỉ cần biết dùng trình duyệt. Chương 3 dạy lập trình từ dòng code đầu tiên, chạy ngay trên trang, không cài đặt.'],
  ['Tôi chỉ muốn dùng AI cho công việc văn phòng?', 'Học chương 1 và 2, khoảng 7 giờ cộng hai dự án. Bạn không cần học lập trình cho mục tiêu này.'],
  ['Có phải trả tiền cho công cụ nào không?', 'Không bắt buộc. Chương 2 dùng bản miễn phí của ChatGPT, Claude hoặc Gemini. Bài tập lập trình chạy trong trình duyệt. Chương 6 dạy cả cách chạy mô hình mở miễn phí trên máy của bạn, nếu bạn không muốn trả tiền API.'],
  ['Học trên điện thoại được không?', 'Đọc, trắc nghiệm và phần lớn bài tập làm tốt trên điện thoại. Bài viết code vẫn làm được, nhưng nên dùng máy tính cho đỡ mỏi.'],
  ['Tiến độ của tôi lưu ở đâu?', 'Trên chính trình duyệt này, không gửi đi đâu. Trong trang Học của tôi có nút tải bản sao lưu để chuyển sang máy khác.']
];

export default function Home() {
  useStore();
  useTitle('Học AI đến mức tự làm được việc');
  const started = hasStarted();
  const next = started ? nextAction() : null;
  return (
    <main id="main" className="home">
      <div className="wrap hero">
        <Plate className="hero-plate">
          <h1>Học AI đến mức tự làm được việc</h1>
          <p>Khóa học tiếng Việt miễn phí, bắt đầu từ con số 0. {flat.length} bài, bài nào cũng có bài tập được chấm và nói rõ vì sao sai. Làm đạt mới tính là xong.</p>
          <div className="ex-actions">
            {next
              ? <Link className="btn btn-next btn-lg" to={next.to}>Học tiếp{next.info ? `: ${lessonNum(next.info)} ${next.info.title}` : ''}</Link>
              : <Link className="btn btn-next btn-lg" to={lessonUrl(flat[0].id)}>Vào bài đầu tiên</Link>}
            <Link className="btn btn-plate btn-lg" to="/lo-trinh">Xem lộ trình</Link>
          </div>
        </Plate>
        <TryIt />
      </div>

      <section className="wrap band-sec" aria-labelledby="lt">
        <h2 id="lt">Sáu tuyến, đi từ hiểu đến xây</h2>
        <p className="sec-sub">Mỗi chấm là một bài. Khoảng {Math.round(totalMinutes() / 60)} giờ học và {totalEx} bài tập, cộng sáu dự án.</p>
        <ol className="lines">
          {C.map(t => (
            <li key={t.id} style={{ '--c': t.color }}>
              <Bullet track={t} size="lg" />
              <div><h3><Link to={`/lo-trinh#${t.id}`}>{t.title}</Link></h3><p>{t.outcome}</p><Strip track={t} /></div>
            </li>
          ))}
        </ol>
      </section>

      <section className="wrap band-sec" aria-labelledby="m5">
        <h2 id="m5">Học xong, bạn tự làm được 5 việc này</h2>
        <p className="sec-sub">Đây là định nghĩa “làm chủ AI” của khóa học. Mỗi việc có bài dạy, bài tập được chấm và dự án để chứng minh.</p>
        <ol className="m5">{MASTER.map(m => <li key={m.id}><h3>{m.title}</h3><p>{m.test}</p></li>)}</ol>
      </section>

      <section className="wrap band-sec two" aria-labelledby="cach">
        <div>
          <h2 id="cach">Một bài học diễn ra thế nào</h2>
          <ol className="how">
            <li><strong>Đọc</strong><p>10 đến 20 phút, có ví dụ của Việt Nam và phần “lỗi hay gặp”. Đầu bài là 2 câu nhắc lại kiến thức cũ.</p></li>
            <li><strong>Làm</strong><p>Phân loại, tìm lỗi AI bịa, giao việc cho chatbot thật rồi dán kết quả vào chấm, hoặc viết Python chạy ngay trên trang. Càng về sau gợi ý càng ít.</p></li>
            <li><strong>Kiểm tra</strong><p>5 câu, đúng từ 4 câu là đạt. Câu nào sai sẽ quay lại trong lịch ôn sau 1, 3, 7, 16 rồi 35 ngày.</p></li>
          </ol>
        </div>
        <div>
          <h2>Khóa học không hứa điều gì</h2>
          <ul className="limits">
            <li>Không biến bạn thành nhà nghiên cứu AI. Muốn đi hướng đó cần thêm đại số tuyến tính, xác suất và nhiều tháng thực hành.</li>
            <li>Không có người chấm dự án thay bạn. Máy chấm bài tập, còn dự án bạn tự chấm theo rubric có ví dụ.</li>
            <li>Không cấp bằng. Thứ giá trị nhất bạn mang đi là sáu sản phẩm đã làm.</li>
          </ul>
        </div>
      </section>

      <section className="wrap band-sec faq" aria-labelledby="hoi"><h2 id="hoi">Câu hỏi thường gặp</h2>{FAQ.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</section>
    </main>
  );
}
