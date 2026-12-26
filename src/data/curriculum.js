// Mục lục khóa học: 6 chương (tuyến) × các bài (ga). File này nhẹ, luôn được tải.
// Nội dung bài nằm ở src/data/lessons, bài tập và câu hỏi ở src/data/practice, chỉ tải khi mở chương.
//
// id     : KHÔNG đổi id cũ, tiến độ của người học gắn với id. Số bài (2.3) suy ra từ vị trí.
// read   : phút đọc (khớp với duration trong file bài học)
// doMin  : phút làm bài tập và kiểm tra
// ex     : số bài tập bắt buộc, id là `${lessonId}-e1`..`-eN`
// can    : học xong bài này người học làm được gì
const CURRICULUM = [
  {
    id: 't1',
    name: 'Nhập môn',
    title: 'Hiểu đúng về AI',
    color: 'var(--line-1)',
    desc: 'AI là gì, đang ở đâu quanh bạn, làm được gì và chưa làm được gì. Không cần toán, không cần lập trình.',
    outcome: 'Nhìn vào công việc của mình và chỉ ra được việc nào nên giao cho AI, việc nào không.',
    lessons: [
      { id: 't1-b1', title: 'AI là gì và không là gì', read: 12, doMin: 12, ex: 2, can: 'Phân biệt hệ thống có học từ dữ liệu với phần mềm chạy theo luật viết sẵn.' },
      { id: 't1-b5', title: 'AI quanh ta mỗi ngày', read: 12, doMin: 12, ex: 2, can: 'Mô tả một ứng dụng AI bằng đầu vào, đầu ra, cái giá khi sai, và chọn mức kiểm soát phù hợp.' },
      { id: 't1-b3', title: 'AI, Machine Learning và Deep Learning', read: 13, doMin: 12, ex: 2, can: 'Chọn luật cố định, học máy hay AI tạo sinh cho một bài toán và nói được lý do.' },
      { id: 't1-b4', title: 'AI hẹp, AI tổng quát và những lầm tưởng', read: 14, doMin: 12, ex: 2, can: 'Đọc một tin về AI và chỉ ra chỗ nói quá.' },
      { id: 't1-b2', title: 'Lịch sử ngắn của AI: 1950 đến nay', read: 15, doMin: 10, ex: 1, can: 'Dùng bài học từ hai mùa đông AI để đánh giá một lời hứa hôm nay.' }
    ]
  },
  {
    id: 't2',
    name: 'Sử dụng',
    title: 'Dùng AI làm việc thật',
    color: 'var(--line-2)',
    desc: 'Giao việc cho ChatGPT, Claude, Gemini, kiểm tra kết quả và biến prompt thành quy trình dùng lại được.',
    outcome: 'Dựng một quy trình AI cho việc của bạn, thử trên ít nhất 10 đầu vào và biết nó sai ở đâu.',
    lessons: [
      { id: 't2-b1', title: 'Chatbot AI hoạt động ra sao', read: 16, doMin: 15, ex: 2, can: 'Dự đoán trước chatbot sẽ hỏng ở đâu dựa vào cách nó sinh chữ và cửa sổ ngữ cảnh.' },
      { id: 't2-b2', title: 'Viết prompt: các nguyên tắc nền tảng', read: 16, doMin: 25, ex: 2, can: 'Viết prompt trích xuất dữ liệu cho ra kết quả đúng ở mọi dòng.' },
      { id: 't2-b4', title: 'Ảo giác AI và cách kiểm chứng', read: 16, doMin: 20, ex: 2, can: 'Tìm ra chi tiết bịa trong một câu trả lời nghe rất hợp lý.' },
      { id: 't2-b3', title: 'Kỹ thuật prompt nâng cao', read: 18, doMin: 30, ex: 2, can: 'Dạy AI một cách phân loại riêng của công ty bằng luật và ví dụ, đạt từ 11/12 ca.' },
      { id: 't2-b6', title: 'Quyền riêng tư, bản quyền và đạo đức', read: 18, doMin: 20, ex: 2, can: 'Che dữ liệu cá nhân mà vẫn giữ đủ thông tin để AI làm việc.' },
      { id: 't2-b5', title: 'AI cho công việc và học tập', read: 16, doMin: 25, ex: 2, can: 'Biến biên bản họp lộn xộn thành bản tóm tắt dùng được, không có chi tiết bịa.' },
      { id: 't2-b7', title: 'Làm việc với file, bảng số liệu và hình ảnh', read: 15, doMin: 30, ex: 2, can: 'Phân tích một bảng số bẩn cùng AI và tự kiểm tra được con số.' },
      { id: 't2-b8', title: 'Biến prompt thành quy trình có bộ thử', read: 15, doMin: 30, ex: 2, can: 'Lập bộ thử, đo tỷ lệ đạt và so sánh hai phiên bản prompt.' }
    ]
  },
  {
    id: 't6',
    name: 'Python',
    title: 'Python đủ dùng',
    color: 'var(--line-3)',
    desc: 'Lập trình từ con số 0, chạy ngay trong trình duyệt, không cần cài gì. Chỉ học phần thật sự dùng ở ba chương sau.',
    outcome: 'Viết một công cụ nhỏ đọc file dữ liệu lộn xộn, làm sạch và in báo cáo.',
    lessons: [
      { id: 't6-b1', title: 'Dòng code đầu tiên: biến, số và chữ', read: 12, doMin: 30, ex: 4, can: 'Viết và chạy đoạn code tính toán, ghép chữ, và tự đọc được thông báo lỗi.' },
      { id: 't6-b2', title: 'Hàm và điều kiện', read: 12, doMin: 35, ex: 4, can: 'Đóng gói một quy tắc nghiệp vụ thành hàm trả về kết quả.' },
      { id: 't6-b3', title: 'Danh sách và vòng lặp', read: 13, doMin: 35, ex: 4, can: 'Duyệt, lọc và tính toán trên một danh sách dữ liệu.' },
      { id: 't6-b4', title: 'Từ điển và dữ liệu thật: CSV, JSON', read: 14, doMin: 40, ex: 4, can: 'Đọc file CSV và JSON, gom nhóm và tính tổng.' },
      { id: 't6-b5', title: 'Gỡ lỗi, viết phép thử và dùng AI viết code', read: 14, doMin: 40, ex: 4, can: 'Tìm lỗi trong code AI viết và chứng minh code đúng bằng phép thử.' }
    ]
  },
  {
    id: 't3',
    name: 'Học máy',
    title: 'Máy học như thế nào',
    color: 'var(--line-4)',
    desc: 'Dữ liệu, mô hình, hàm mất mát, cách máy học từ sai số và cách đánh giá không tự lừa mình. Chỉ cần toán cấp 2.',
    outcome: 'Đi từ file dữ liệu thô đến một mô hình được đánh giá trung thực trên dữ liệu chưa từng thấy.',
    lessons: [
      { id: 't3-b1', title: 'Dữ liệu: nguyên liệu của AI', read: 16, doMin: 30, ex: 2, can: 'Làm sạch dữ liệu và chia train, validation, test đúng cách.' },
      { id: 't3-b2', title: 'Ba kiểu học: giám sát, không giám sát, tăng cường', read: 13, doMin: 25, ex: 2, can: 'Nhận ra kiểu bài toán và tự viết thuật toán láng giềng gần nhất.' },
      { id: 't3-b3', title: 'Hồi quy tuyến tính và gradient descent', read: 16, doMin: 35, ex: 3, can: 'Tự viết vòng huấn luyện và chẩn đoán tốc độ học quá lớn hay quá nhỏ.' },
      { id: 't3-b4', title: 'Phân loại và đánh giá mô hình', read: 16, doMin: 35, ex: 3, can: 'Chọn chỉ số và ngưỡng theo cái giá của từng kiểu sai.' },
      { id: 't3-b5', title: 'Overfitting và khả năng tổng quát hóa', read: 13, doMin: 25, ex: 2, can: 'Đọc hai đường loss và quyết định bước xử lý tiếp theo.' },
      { id: 't3-b6', title: 'Quy trình trọn vẹn: cây quyết định, rò rỉ và kiểm định chéo', read: 17, doMin: 45, ex: 3, can: 'Dựng quy trình scikit-learn không rò rỉ và so với mốc cơ sở.' }
    ]
  },
  {
    id: 't4',
    name: 'Mô hình ngôn ngữ',
    title: 'Bên trong AI tạo sinh',
    color: 'var(--line-5)',
    desc: 'Từ một nơ-ron đến Transformer: vì sao ChatGPT, Claude, Gemini viết được, và vì sao chúng sai theo cách riêng.',
    outcome: 'Tự viết một mô hình ngôn ngữ tí hon và chọn đúng cách tùy biến mô hình lớn cho bài toán của mình.',
    lessons: [
      { id: 't4-b1', title: 'Nơ-ron nhân tạo và mạng nơ-ron', read: 15, doMin: 30, ex: 2, can: 'Tính tay và viết code cho một nơ-ron, giải thích vì sao cần lớp ẩn.' },
      { id: 't4-b2', title: 'Huấn luyện mạng: lan truyền ngược', read: 14, doMin: 30, ex: 2, can: 'Tính gradient bằng quy tắc chuỗi và tự kiểm tra lại bằng số.' },
      { id: 't4-b3', title: 'Embedding: biến chữ thành số', read: 14, doMin: 30, ex: 2, can: 'Viết hàm tìm kiếm theo độ gần nghĩa và biết khi nào nó thua tìm từ khóa.' },
      { id: 't4-b4', title: 'Transformer và cơ chế attention', read: 19, doMin: 35, ex: 2, can: 'Tự tính một lượt attention từ điểm số đến kết quả.' },
      { id: 't4-b5', title: 'LLM được huấn luyện như thế nào', read: 19, doMin: 20, ex: 2, can: 'Truy một hành vi lạ của chatbot về đúng giai đoạn huấn luyện.' },
      { id: 't4-b6', title: 'Sinh chữ, lấy mẫu và chọn cách tùy biến mô hình', read: 17, doMin: 35, ex: 3, can: 'Chọn giữa prompt, RAG, fine-tune và mô hình mở, kèm con số chi phí.' }
    ]
  },
  {
    id: 't5',
    name: 'Xây dựng',
    title: 'Xây ứng dụng AI',
    color: 'var(--line-6)',
    desc: 'Gọi mô hình từ code, cho AI đọc tài liệu riêng, xây agent, đo chất lượng, chặn tấn công và đưa sản phẩm lên mạng.',
    outcome: 'Tự xây, đo và triển khai một ứng dụng AI hoàn chỉnh cho bài toán của bạn.',
    lessons: [
      { id: 't5-b1', title: 'Môi trường làm việc thật: venv, Git và trợ lý code', read: 16, doMin: 30, ex: 2, can: 'Dựng dự án Python trên máy mình, không lộ khóa, có lịch sử thay đổi.' },
      { id: 't5-b2', title: 'Gọi API mô hình AI từ code', read: 17, doMin: 40, ex: 3, can: 'Viết chương trình hội thoại nhiều lượt có xử lý lỗi và câu trả lời bị cắt.' },
      { id: 't5-b7', title: 'Đầu ra có cấu trúc: từ câu chữ sang dữ liệu', read: 15, doMin: 40, ex: 3, can: 'Bắt mô hình trả JSON đúng khuôn, kiểm tra và xử lý khi sai.' },
      { id: 't5-b3', title: 'RAG: cho AI đọc tài liệu của bạn', read: 18, doMin: 45, ex: 3, can: 'Xây hệ thống hỏi đáp tài liệu có trích dẫn và biết nói “không có trong tài liệu”.' },
      { id: 't5-b4', title: 'AI Agent, tool use và MCP', read: 19, doMin: 45, ex: 3, can: 'Viết vòng lặp agent có giới hạn bước, xử lý công cụ lỗi.' },
      { id: 't5-b8', title: 'An toàn: prompt injection và giới hạn quyền', read: 15, doMin: 30, ex: 2, can: 'Tìm đường tấn công trong một thiết kế agent và chặn bằng code.' },
      { id: 't5-b5', title: 'Đo chất lượng, chi phí và quan sát', read: 18, doMin: 45, ex: 3, can: 'Viết bộ eval, so hai phiên bản và tính được hóa đơn tháng.' },
      { id: 't5-b9', title: 'Triển khai và vận hành', read: 15, doMin: 35, ex: 2, can: 'Đưa ứng dụng lên mạng có giới hạn lượt gọi, nhật ký và đường lùi.' },
      { id: 't5-b6', title: 'Dự án cuối khóa và con đường tiếp theo', read: 16, doMin: 20, ex: 1, can: 'Viết bản thiết kế một trang cho sản phẩm AI của mình và bảo vệ được từng lựa chọn.' }
    ]
  }
];

CURRICULUM.forEach((t, i) => { t.no = i + 1; });

export default CURRICULUM;
