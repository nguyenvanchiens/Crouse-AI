// Ghép phần đọc (lessons) với phần làm (practice): lỗi hay gặp, bài tập, câu hỏi kiểm tra
export const merge = (lessons, practice, exam, project) => ({
  lessons: Object.fromEntries(Object.keys(practice).map(id => [id, { ...lessons[id], ...practice[id] }])),
  exam,
  project
});
