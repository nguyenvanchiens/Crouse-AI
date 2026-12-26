// "Làm chủ AI" trong khóa học này nghĩa là tự làm được 5 việc dưới đây, không có hướng dẫn từng bước.
// teach : bài dạy    proof : thứ chứng minh (bài tập được chấm, dự án có rubric, bài thi)
// scripts/validate-lessons.js kiểm tra mọi tiêu chí đều có đủ cả hai.
const MASTER = [
  {
    id: 'M1',
    title: 'Giao việc cho AI và nghiệm thu được kết quả',
    test: 'Nhận một việc chưa từng làm với AI, viết hướng dẫn, thử trên ít nhất 10 đầu vào, đạt tiêu chí đặt ra từ trước và chỉ ra được mọi chỗ AI bịa.',
    teach: ['t2-b1', 't2-b2', 't2-b4', 't2-b3', 't2-b5', 't2-b7', 't2-b8'],
    proof: ['ex:t2-b2-e2', 'ex:t2-b4-e1', 'ex:t2-b3-e2', 'ex:t2-b5-e2', 'ex:t2-b7-e2', 'ex:t2-b8-e2', 'project:t2', 'exam:t2']
  },
  {
    id: 'M2',
    title: 'Chọn đúng cách làm cho một bài toán',
    test: 'Với một bài toán nghiệp vụ, quyết định dùng luật cố định, học máy, mô hình ngôn ngữ, RAG, agent hay không dùng AI, và bảo vệ được lựa chọn bằng rủi ro, dữ liệu và chi phí.',
    teach: ['t1-b1', 't1-b5', 't1-b3', 't2-b6', 't4-b6', 't5-b4'],
    proof: ['ex:t1-b5-e2', 'ex:t1-b3-e1', 'ex:t2-b6-e1', 'ex:t4-b6-e3', 'ex:t5-b6-e1', 'project:t1', 'exam:t1']
  },
  {
    id: 'M3',
    title: 'Huấn luyện và đánh giá mô hình một cách trung thực',
    test: 'Đi từ file dữ liệu thô đến mô hình tốt hơn mốc cơ sở, không rò rỉ dữ liệu, chọn chỉ số theo cái giá của sai lầm, đạt ngưỡng trên bộ dữ liệu giấu đáp án.',
    teach: ['t6-b4', 't3-b1', 't3-b2', 't3-b3', 't3-b4', 't3-b5', 't3-b6'],
    proof: ['ex:t3-b1-e2', 'ex:t3-b4-e3', 'ex:t3-b6-e2', 'ex:t3-b6-e3', 'project:t3', 'exam:t3']
  },
  {
    id: 'M4',
    title: 'Xây ứng dụng dùng mô hình ngôn ngữ',
    test: 'Viết bằng Python một ứng dụng chạy được: đầu ra có cấu trúc, trả lời theo tài liệu có trích dẫn, biết từ chối, agent có giới hạn bước, lỗi được xử lý.',
    teach: ['t6-b2', 't6-b4', 't5-b2', 't5-b7', 't5-b3', 't5-b4'],
    proof: ['ex:t5-b2-e3', 'ex:t5-b7-e3', 'ex:t5-b3-e3', 'ex:t5-b4-e3', 'project:t6', 'project:t5', 'exam:t5']
  },
  {
    id: 'M5',
    title: 'Đo, vận hành và cải tiến sản phẩm AI',
    test: 'Lập bộ đánh giá, so sánh hai phiên bản bằng số, tính chi phí tháng, triển khai có giới hạn và nhật ký, sửa hệ thống từ lỗi thật.',
    teach: ['t2-b8', 't5-b8', 't5-b5', 't5-b9'],
    proof: ['ex:t2-b8-e2', 'ex:t5-b8-e2', 'ex:t5-b5-e2', 'ex:t5-b5-e3', 'ex:t5-b9-e2', 'project:t5', 'exam:t5']
  }
];

export default MASTER;
