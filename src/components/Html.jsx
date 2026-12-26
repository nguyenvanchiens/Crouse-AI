// HTML inline biên soạn sẵn trong dữ liệu khóa học (strong, em, code, a) và liên kết chéo giữa các bài.
//   [[t5-b5]]            -> "bài 6.7" (số bài tự tính theo vị trí, không bao giờ lệch)
//   [[t5-b5|bộ eval]]    -> chữ tự chọn
//   [[t6]]               -> "chương 3"
import { lessonInfo, lessonNum, lessonUrl, trackById } from '../lib/course.js';

const REF = /\[\[([a-z0-9-]+)(?:\|([^\]]+))?\]\]/g;

export function expand(html) {
  return String(html ?? '').replace(REF, (m, id, text) => {
    const l = lessonInfo(id);
    if (l) return `<a href="${lessonUrl(id)}">${text || `bài ${lessonNum(l)}`}</a>`;
    const t = trackById(id);
    if (t) return `<a href="/lo-trinh#${id}">${text || `chương ${t.no}`}</a>`;
    return text || m;
  });
}

export function Html({ as: Tag = 'span', html, ...rest }) {
  return <Tag {...rest} dangerouslySetInnerHTML={{ __html: expand(html) }} />;
}

export const strip = s => String(s ?? '').replace(/<[^>]+>/g, '');

// "Ảo giác là gì" -> "ao-giac-la-gi": id cho các mục trong bài, dùng để trỏ lại đúng chỗ cần đọc
export const slug = s => strip(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// Lời chấm viết bằng chữ thường, có `code` trong dấu huyền: đổi thành phần tử React, không dùng innerHTML
export function Ticks({ text }) {
  return String(text ?? '').split(/(`[^`]+`)/g).map((s, i) =>
    s.startsWith('`') && s.endsWith('`') && s.length > 2 ? <code key={i}>{s.slice(1, -1)}</code> : s);
}
