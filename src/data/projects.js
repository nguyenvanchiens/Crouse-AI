// Mục lục dự án (nhẹ, dùng ở danh sách, kế hoạch và trang xác nhận).
// Đề bài đầy đủ, phần chấm tự động và rubric nằm ở src/data/practice/<chương>.js.
// link: mã ô chứa đường dẫn sản phẩm, để hiện trên trang xác nhận năng lực
const PROJECTS = {
  t1: {
    title: 'Bản đồ việc của tôi',
    product: 'Bảng 10 việc bạn làm thường xuyên, mỗi việc có cách làm, mức rủi ro, mức kiểm soát, và 2 việc được chọn để thử với AI.',
    time: 'khoảng 1 giờ', minutes: 60
  },
  t2: {
    title: 'Một quy trình AI cho việc thật',
    product: 'Một quy trình AI cho việc của bạn, đã thử trên ít nhất 10 đầu vào, có tỷ lệ đạt trước và sau khi sửa, và danh sách chỗ phải kiểm tra bằng tay.',
    time: 'khoảng 2 giờ rưỡi', minutes: 150
  },
  t6: {
    title: 'Công cụ dọn file bán hàng',
    product: 'Một chương trình Python đọc file đơn hàng lộn xộn, làm sạch, gộp theo sản phẩm và in báo cáo, chạy đúng cả trên file bạn chưa thấy.',
    time: 'khoảng 2 giờ', minutes: 120
  },
  t3: {
    title: 'Dự đoán khách sắp rời đi',
    product: 'Một mô hình dự đoán khách ngừng mua, tốt hơn mốc cơ sở, được chấm trên dữ liệu bạn không biết đáp án, kèm báo cáo một trang cho người quyết định.',
    time: 'khoảng 3 giờ', minutes: 180
  },
  t4: {
    title: 'Mô hình ngôn ngữ tí hon',
    product: 'Một mô hình ngôn ngữ tự viết bằng Python thuần, sinh được câu tiếng Việt, đo được độ tốt, và bài giải thích LLM cho người không kỹ thuật.',
    time: 'khoảng 2 giờ rưỡi', minutes: 150
  },
  t5: {
    title: 'Trợ lý AI cho bài toán của bạn',
    product: 'Một ứng dụng AI chạy được trên mạng: trả lời theo tài liệu có trích dẫn, có công cụ, có bộ đánh giá, giới hạn chi phí, nhật ký và README.',
    time: '10 đến 15 giờ, chia nhiều buổi', minutes: 720, link: 'demo'
  }
};

export default PROJECTS;
