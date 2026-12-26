// Nội dung trang "Cách học và kế hoạch": mục tiêu, nhịp học, phương pháp.

// Mỗi mục tiêu là một tập chương học theo thứ tự. Chương ngoài mục tiêu vẫn mở, chỉ không nằm trong kế hoạch.
export const GOALS = [
  {
    id: 'dung',
    name: 'Dùng AI làm việc thật',
    chapters: ['t1', 't2'],
    result: 'Giao việc cho ChatGPT, Claude, Gemini, nghiệm thu được kết quả và dựng quy trình cho cả nhóm dùng.',
    needs: 'Không cần biết gì trước. Không phải học lập trình.'
  },
  {
    id: 'hieu',
    name: 'Hiểu AI tận gốc',
    chapters: ['t1', 't2', 't6', 't3', 't4'],
    result: 'Tự huấn luyện và đánh giá mô hình, giải thích được vì sao mô hình ngôn ngữ giỏi việc này mà dở việc kia.',
    needs: 'Toán cấp 2. Lập trình được dạy từ đầu ở chương 3.'
  },
  {
    id: 'xay',
    name: 'Xây sản phẩm AI',
    chapters: ['t1', 't2', 't6', 't3', 't4', 't5'],
    result: 'Xây, đo và triển khai một ứng dụng AI: hỏi đáp tài liệu, agent dùng công cụ, bộ đánh giá, kiểm soát chi phí.',
    needs: 'Một máy tính cài được phần mềm cho chương 6. Lập trình được dạy từ đầu ở chương 3.'
  }
];

export const PACES = [
  { id: 'nhe', name: 'Nhẹ nhàng', minutes: 150, note: 'Khoảng 2 giờ rưỡi mỗi tuần, ví dụ 25 phút mỗi tối trong 6 ngày.' },
  { id: 'deu', name: 'Đều đặn', minutes: 270, note: 'Khoảng 4 giờ rưỡi mỗi tuần. Hợp với đa số người đi làm.' },
  { id: 'nhanh', name: 'Tăng tốc', minutes: 480, note: 'Khoảng 8 giờ mỗi tuần. Hợp khi bạn đang có thời gian rảnh.' }
];

export const METHODS = [
  { title: 'Học ít mà đều', text: '25 phút mỗi ngày hơn hẳn 3 tiếng dồn vào chủ nhật. Chọn một khung giờ cố định, ví dụ ngay sau bữa tối.' },
  { title: 'Ôn trước, học mới sau', text: 'Mở trang <a href="/on-tap">Ôn tập</a> đầu mỗi buổi. Cố nhớ ra câu trả lời trước khi nhìn đáp án: chính lúc phải cố nhớ là lúc trí nhớ được củng cố, đọc lại bài thì không.' },
  { title: 'Làm sai trước khi mở gợi ý', text: 'Mỗi bài tập, hãy nộp ít nhất một lần theo ý mình. Lời chấm chỉ ra đúng chỗ bạn hiểu nhầm, còn gợi ý mở sớm sẽ che mất chỗ đó.' },
  { title: 'Dùng việc thật của bạn', text: 'Bài tập có dữ liệu sẵn để chấm được, nhưng dự án thì nên dùng việc bạn đang làm hằng ngày. Bạn sẽ biết ngay kết quả có dùng được hay không.' },
  { title: 'Dùng AI làm gia sư, không làm thợ làm hộ', text: 'Khi không hiểu, hỏi chatbot: “Giải thích [khái niệm] cho người mới bằng một ví dụ đời thường, rồi hỏi lại tôi 2 câu để kiểm tra”. Đừng dán đề bài tập vào nhờ nó giải.' },
  { title: 'Dạy lại cho người khác', text: 'Giải thích bài vừa học cho một đồng nghiệp trong 3 phút. Chỗ nào bạn ấp úng là chỗ cần học lại.' }
];

export const PREP = [
  { title: 'Một tài khoản chatbot miễn phí', text: 'ChatGPT, Claude hoặc Gemini, cần từ [[t2]]. Có hai cái để so sánh thì càng tốt.' },
  { title: 'Trình duyệt mới', text: 'Chrome, Edge, Firefox hoặc Safari bản gần đây, để chạy Python ngay trên trang ở [[t6]], [[t3]] và [[t4]].' },
  { title: 'Máy tính cài được phần mềm', text: 'Chỉ cần từ [[t5]]. Windows, macOS hay Linux đều được. Bài [[t5-b1]] hướng dẫn cài từng thứ.' },
  { title: 'Một việc thật muốn làm nhanh hơn', text: 'Dự án của các chương nối tiếp nhau. Chọn từ đầu một việc bạn làm mỗi tuần và theo nó đến cuối khóa.' }
];

export const STUCK = [
  'Đọc lại lời chấm. Nó thường nói đúng điều đang sai.',
  'Mở từng gợi ý một, sau mỗi gợi ý thử lại.',
  'Quá 20 phút vẫn kẹt: viết ra bạn đang nghĩ gì vào phần ghi chú, nghỉ, hôm sau quay lại.',
  'Vẫn kẹt sau 3 lần thử: mở lời giải, đọc hiểu, đóng lại rồi tự viết từ đầu.',
  'Bài đó sẽ nằm trong mục <a href="/hoc-cua-toi">Còn yếu</a> để bạn làm lại sau vài ngày.'
];
