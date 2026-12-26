// Ôn tập cách quãng kiểu Leitner: đúng thì giãn ra, sai thì quay lại hôm sau.
// Thẻ ôn = một câu hỏi. {b: hộp, d: ngày đến hạn (ms), n: số lần gặp, w: số lần sai, l: bài, s: mục cần đọc lại, t: lần gặp cuối}
import { get, set } from './store.js';

const DAY = 86400000;
export const STEPS = [1, 3, 7, 16, 35];       // số ngày chờ sau mỗi hộp

export const startOfDay = ms => { const d = new Date(ms); d.setHours(0, 0, 0, 0); return d.getTime(); };
export const cards = () => get('cards', {});

// Ghi nhận một lần trả lời. Câu gặp lần đầu trong bài kiểm tra cũng vào lịch ôn.
export function record(items, now = Date.now()) {
  const all = { ...cards() };
  for (const { id, ok, lesson, see } of items) {
    const c = all[id] || { b: 0, n: 0, w: 0 };
    // Trả lời đúng trước hạn không được tính là đã nhớ lâu hơn
    const early = c.d && startOfDay(now) < c.d;
    const box = ok ? (early ? c.b : Math.min(c.b + 1, STEPS.length)) : 0;
    const wait = ok ? STEPS[Math.max(0, box - 1)] : 1;
    all[id] = {
      ...c, b: box, n: c.n + 1, w: c.w + (ok ? 0 : 1), t: now, ok: !!ok,
      d: ok && early ? c.d : startOfDay(now) + wait * DAY,
      l: lesson || c.l, s: see || c.s
    };
  }
  set('cards', all);
}

export function due(now = Date.now()) {
  const day = startOfDay(now);
  return Object.entries(cards())
    .filter(([, c]) => c.d <= day)
    .sort((a, b) => (a[1].b - b[1].b) || (a[1].d - b[1].d))
    .map(([id, c]) => ({ id, ...c }));
}

// Số câu đến hạn trong từng ngày tới, để người học thấy trước lịch ôn
export function forecast(days = 7, now = Date.now()) {
  const day = startOfDay(now);
  const out = Array.from({ length: days }, (_, i) => ({ at: day + i * DAY, n: 0 }));
  Object.values(cards()).forEach(c => {
    const i = Math.max(0, Math.round((c.d - day) / DAY));
    if (i < days) out[i].n++;
  });
  return out;
}

// Các mục còn yếu: lần gần nhất trả lời sai, hoặc sai nhiều lần. Gộp theo bài + mục.
export function weakSpots(limit = 6) {
  const by = new Map();
  Object.values(cards()).forEach(c => {
    if (!c.l || !c.w) return;
    const weak = c.ok === false || (c.w >= 2 && c.b <= 2);
    if (!weak) return;
    const key = `${c.l}|${c.s || ''}`;
    const g = by.get(key) || { lesson: c.l, see: c.s || '', wrong: 0 };
    g.wrong += c.w;
    by.set(key, g);
  });
  return [...by.values()].sort((a, b) => b.wrong - a.wrong).slice(0, limit);
}

export const memorized = () => Object.values(cards()).filter(c => c.b >= 3).length;

// Xáo trộn ổn định trong một lượt làm bài
export function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
