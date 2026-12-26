// Trạng thái người học lưu trong localStorage.
// useStore() đăng ký component để render lại mỗi khi dữ liệu thay đổi (kể cả từ tab khác).
//
// Khóa cũ vẫn giữ nguyên và không bao giờ bị xóa khi nâng cấp:
//   done   {lessonId: ts}  "đã đọc" theo cách cũ (người học tự bấm). Nay chỉ tính là đã đọc.
//   quiz   {lessonId: {score,total, best?, tries?, passedAt?}}
//   learner, last, notes, plan, skills, theme
// Khóa mới:
//   read   {lessonId: ts}
//   ex     {exerciseId: {tries, passedAt?, ans?, hints?, shown?}}
//   cards  {questionId: {b,d,n,w,l,s}}  lịch ôn, xem lib/review.js
//   exam   {trackId: {best, tries, passedAt?, last:{score,total,at,wrong[]}}}
//   proj   {projectId: {steps, notes, rubric, link, passedAt?}}
import { useSyncExternalStore } from 'react';

const P = 'tuyenai.';
export const PASS = 0.8;

const listeners = new Set();
let version = 0;
function emit() { version++; listeners.forEach(l => l()); }

// Đọc lại localStorage tốn kém khi trang gọi hàng trăm lần mỗi lượt render: nhớ theo chuỗi gốc
const memo = new Map();
export function get(key, fallback) {
  let raw = null;
  try { raw = localStorage.getItem(P + key); } catch { /* chế độ riêng tư */ }
  if (raw == null) return memoryOnly.has(key) ? memoryOnly.get(key) : fallback;
  const hit = memo.get(key);
  if (hit && hit.raw === raw) return hit.val;
  let val = fallback;
  try { val = JSON.parse(raw) ?? fallback; } catch { /* dữ liệu hỏng: dùng mặc định */ }
  memo.set(key, { raw, val });
  return val;
}

// Khi trình duyệt chặn localStorage, vẫn giữ tiến độ trong bộ nhớ cho tới lúc đóng trang
const memoryOnly = new Map();
export const storage = { blocked: false };
export function set(key, value) {
  try { localStorage.setItem(P + key, JSON.stringify(value)); storage.blocked = false; }
  catch { memoryOnly.set(key, value); storage.blocked = true; }
  emit();
}
const patch = (key, id, fields) => {
  const all = get(key, {});
  set(key, { ...all, [id]: { ...all[id], ...fields } });
};

if (typeof window !== 'undefined') {
  window.addEventListener('storage', e => { if (e.key === null || e.key.startsWith(P)) emit(); });
}

export function useStore() {
  return useSyncExternalStore(
    cb => { listeners.add(cb); return () => listeners.delete(cb); },
    () => version
  );
}

export const learner = {
  get: () => get('learner', null),
  name: () => get('learner', null)?.name || '',
  touch() { if (!get('learner', null)) set('learner', { name: '', since: Date.now() }); },
  setName(name) {
    const cur = get('learner', null) || {};
    set('learner', { ...cur, name: name.trim(), since: cur.since || Date.now() });
  }
};

// ---------- Bài học ----------
export const reading = {
  isRead: id => !!(get('read', {})[id] || get('done', {})[id]),
  mark(id) {
    if (get('read', {})[id]) return;
    learner.touch();
    set('read', { ...get('read', {}), [id]: Date.now() });
  },
  legacy: () => get('done', {}),          // những bài đã tick ở phiên bản cũ
  last: () => get('last', null),
  touch(id) { if (get('last', null) !== id) set('last', id); }
};

export const quizzes = {
  get: id => get('quiz', {})[id] || null,
  passed(id) {
    const q = get('quiz', {})[id];
    if (!q) return false;
    return !!q.passedAt || (q.total > 0 && q.score / q.total >= PASS);
  },
  save(id, score, total) {
    learner.touch();
    const cur = get('quiz', {})[id] || {};
    const ok = score / total >= PASS;
    const had = this.passed(id);   // kết quả đạt từ trước (kể cả bản cũ) không bị lượt sau xóa mất
    const best = Math.max(score / total, cur.best ?? (cur.total ? cur.score / cur.total : 0));
    patch('quiz', id, { score, total, best, tries: (cur.tries || 0) + 1, at: Date.now(), ...((ok || had) && !cur.passedAt ? { passedAt: Date.now() } : {}) });
    return ok;
  }
};

export const exercises = {
  get: id => get('ex', {})[id] || {},
  passed: id => !!get('ex', {})[id]?.passedAt,
  save: (id, fields) => patch('ex', id, fields),
  attempt(id, ok, ans) {
    learner.touch();
    const cur = get('ex', {})[id] || {};
    patch('ex', id, { tries: (cur.tries || 0) + 1, ...(ans !== undefined ? { ans } : {}), ...(ok && !cur.passedAt ? { passedAt: Date.now() } : {}) });
  },
  countPassed: () => Object.values(get('ex', {})).filter(e => e.passedAt).length
};

// ---------- Thi chương ----------
export const exams = {
  get: id => get('exam', {})[id] || null,
  passed: id => !!get('exam', {})[id]?.passedAt,
  save(id, score, total, wrong) {
    learner.touch();
    const cur = get('exam', {})[id] || {};
    const ok = score / total >= PASS;
    patch('exam', id, {
      best: Math.max(cur.best || 0, score / total),
      tries: (cur.tries || 0) + 1,
      last: { score, total, at: Date.now(), wrong },
      ...(ok && !cur.passedAt ? { passedAt: Date.now() } : {})
    });
    return ok;
  }
};

// ---------- Dự án ----------
export const projects = {
  get: id => get('proj', {})[id] || {},
  passed: id => !!get('proj', {})[id]?.passedAt,
  save: (id, fields) => { learner.touch(); patch('proj', id, fields); }
};

// ---------- Ghi chú ----------
export const notes = {
  all: () => get('notes', {}),
  get: id => get('notes', {})[id] || '',
  set(id, text) {
    const n = { ...get('notes', {}) };
    if (text && text.trim()) n[id] = text; else delete n[id];
    set('notes', n);
  }
};

// ---------- Kế hoạch học: { goal, pace, start } ----------
export const plan = {
  get: () => get('plan', null),
  save(goal, pace, start) { set('plan', { goal, pace, start }); },
  clear() { try { localStorage.removeItem(P + 'plan'); } catch { /* bỏ qua */ } memoryOnly.delete('plan'); emit(); }
};

// ---------- Sao lưu ----------
// Tiến độ chỉ nằm trên trình duyệt này, nên phải có đường mang đi máy khác.
const DATA_KEYS = ['learner', 'done', 'read', 'quiz', 'ex', 'cards', 'exam', 'proj', 'notes', 'plan', 'skills', 'last'];

export const backup = {
  make() {
    const data = {};
    DATA_KEYS.forEach(k => { const v = get(k, undefined); if (v !== undefined && v !== null) data[k] = v; });
    return { app: 'tuyen-ai', version: 3, at: new Date().toISOString(), data };
  },
  // Gộp vào dữ liệu đang có, không ghi đè mất kết quả đã đạt. Trả về số mục đọc được.
  restore(json) {
    if (!json || json.app !== 'tuyen-ai' || typeof json.data !== 'object') throw new Error('Đây không phải file sao lưu của Tuyến AI.');
    let n = 0;
    for (const k of DATA_KEYS) {
      const inc = json.data[k];
      if (inc === undefined || inc === null) continue;
      const cur = get(k, null);
      const isMap = v => v && typeof v === 'object' && !Array.isArray(v);
      if (!isMap(inc) || !isMap(cur) || k === 'learner' || k === 'plan') {
        if (cur === null || (k === 'learner' && !cur.name)) { set(k, inc); n++; }
        continue;
      }
      const out = { ...cur };
      for (const [id, v] of Object.entries(inc)) {
        if (!(id in out)) out[id] = v;
        else if (isMap(v) && isMap(out[id])) {
          const mineWins = k === 'cards' ? (out[id].n || 0) >= (v.n || 0) : !!out[id].passedAt || !v.passedAt;
          out[id] = mineWins ? { ...v, ...out[id] } : { ...out[id], ...v };
        }
      }
      set(k, out); n++;
    }
    return n;
  },
  // Người học tự bấm xóa trong trang Học của tôi (có hỏi lại)
  wipe() {
    DATA_KEYS.forEach(k => { try { localStorage.removeItem(P + k); } catch { /* bỏ qua */ } });
    memoryOnly.clear();
    memo.clear();
    emit();
  }
};

// ---------- Giao diện sáng/tối ----------
export const theme = {
  current() {
    return document.documentElement.getAttribute('data-theme') ||
      (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  },
  toggle() {
    const next = this.current() === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    set('theme', next);
  }
};
