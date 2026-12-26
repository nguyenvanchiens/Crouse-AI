// Tra cứu mục lục và tải nội dung chương theo nhu cầu.
import CURRICULUM from '../data/curriculum.js';

export const C = CURRICULUM;
export const COURSE_TITLE = 'AI từ con số 0 đến làm được việc';

// Danh sách phẳng: mỗi bài kèm chương và vị trí trong chương
export const flat = [];
C.forEach(t => t.lessons.forEach((l, i) => flat.push({ ...l, track: t, index: i })));

const byId = new Map(flat.map((l, i) => [l.id, { ...l, order: i }]));

export const lessonInfo = id => byId.get(id) || null;
export const trackById = id => C.find(t => t.id === id) || null;
export const lessonNum = l => `${l.track.no}.${l.index + 1}`;
export const lessonUrl = (id, step) => `/bai-hoc/${id}${step && step !== 'doc' ? `?buoc=${step}` : ''}`;
export const examUrl = id => `/thi/${id}`;
export const exIds = l => Array.from({ length: l.ex }, (_, i) => `${l.id}-e${i + 1}`);

export const trackMinutes = t => t.lessons.reduce((s, l) => s + l.read + l.doMin, 0);
export const totalMinutes = () => C.reduce((s, t) => s + trackMinutes(t), 0);
export const totalEx = flat.reduce((s, l) => s + l.ex, 0);

export function fmtMin(m) {
  const h = Math.floor(m / 60), r = m % 60;
  return h ? `${h} giờ${r ? ` ${r} phút` : ''}` : `${m} phút`;
}

export const ytThumb = id => `https://i.ytimg.com/vi/${encodeURIComponent(id)}/hqdefault.jpg`;
export const ytEmbed = id => `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0&cc_load_policy=1`;
export const ytWatch = id => `https://www.youtube.com/watch?v=${encodeURIComponent(id)}`;

// ---------- Tải nội dung chương ----------
// Mỗi chương là một gói JS riêng: { lessons: {id: {...}}, exam: [...] }
const loaders = {
  t1: () => import('../data/chapters/t1.js'),
  t2: () => import('../data/chapters/t2.js'),
  t6: () => import('../data/chapters/t6.js'),
  t3: () => import('../data/chapters/t3.js'),
  t4: () => import('../data/chapters/t4.js'),
  t5: () => import('../data/chapters/t5.js')
};
const cache = new Map();

export function loadChapter(id) {
  if (!cache.has(id)) {
    const p = loaders[id]().then(m => m.default);
    p.catch(() => cache.delete(id)); // hỏng mạng: lần sau được thử lại
    cache.set(id, p);
  }
  return cache.get(id);
}

// Nhiều chương cùng lúc (trang ôn tập). Giữ nguyên promise cho cùng một bộ id để dùng được với use().
const groups = new Map();
export function loadChapters(ids) {
  const key = [...new Set(ids)].sort().join(',');
  if (!groups.has(key)) {
    const list = key ? key.split(',') : [];
    const p = Promise.all(list.map(loadChapter)).then(all => Object.fromEntries(list.map((id, i) => [id, all[i]])));
    p.catch(() => groups.delete(key));
    groups.set(key, p);
  }
  return groups.get(key);
}

// ---------- Mã câu hỏi ----------
// Câu của bài: "t2-b1:3". Câu của bài thi chương: "x-t2:5".
export const qid = (lessonId, n) => `${lessonId}:${n}`;
export const examQid = (trackId, n) => `x-${trackId}:${n}`;
export function parseQid(id) {
  const [src, n] = id.split(':');
  const exam = src.startsWith('x-');
  const trackId = exam ? src.slice(2) : src.split('-')[0];
  return { exam, trackId, lessonId: exam ? null : src, n: Number(n) };
}
export function questionOf(id, chapters) {
  const { exam, trackId, lessonId, n } = parseQid(id);
  const ch = chapters[trackId];
  if (!ch) return null;
  return (exam ? ch.exam[n] : ch.lessons[lessonId]?.quiz[n]) || null;
}
