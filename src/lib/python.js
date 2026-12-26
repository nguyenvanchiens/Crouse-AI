// Cầu nối giữa giao diện và worker chạy Python: một worker dùng chung cho cả trang.
import { useSyncExternalStore } from 'react';

const BOOT_LIMIT = 120000;    // tải Python lần đầu, mạng chậm vẫn đủ
let worker = null;
let seq = 0;
const waiting = new Map();

let state = { phase: 'idle', note: '' };     // idle | loading | ready | error
const subs = new Set();
const setState = s => { state = s; subs.forEach(f => f()); };

export const usePython = () => useSyncExternalStore(cb => { subs.add(cb); return () => subs.delete(cb); }, () => state);

function kill(reason) {
  if (worker) worker.terminate();
  worker = null;
  waiting.forEach(w => { clearTimeout(w.timer); w.reject(reason); });
  waiting.clear();
}

export class PyError extends Error {
  constructor(kind, message) { super(message); this.kind = kind; }   // boot | timeout | stopped | run
}

function ensure() {
  if (worker) return worker;
  worker = new Worker(new URL('./py.worker.js', import.meta.url), { type: 'module' });
  worker.onmessage = ({ data }) => {
    const w = waiting.get(data.id);
    if (data.type === 'phase') setState({ phase: data.phase, note: data.note });
    else if (data.type === 'started' && w) {
      clearTimeout(w.timer);
      w.timer = setTimeout(() => {
        kill(new PyError('timeout', `Code chạy quá ${Math.round(w.limit / 1000)} giây nên đã bị dừng. Thường là do vòng lặp while không bao giờ kết thúc.`));
        setState({ phase: 'idle', note: '' });
      }, w.limit);
    } else if (data.type === 'done' && w) {
      clearTimeout(w.timer); waiting.delete(data.id); w.resolve(data.result);
    } else if (data.type === 'fail') {
      if (data.stage === 'boot') setState({ phase: 'error', note: data.message });
      if (w) {
        clearTimeout(w.timer); waiting.delete(data.id);
        w.reject(new PyError(data.stage, data.stage === 'boot'
          ? 'Không tải được Python về trình duyệt. Kiểm tra mạng rồi bấm chạy lại.'
          : data.message));
      }
    }
  };
  worker.onerror = () => {
    kill(new PyError('boot', 'Trình duyệt chặn hoặc không tải được phần chạy Python. Thử tải lại trang, tắt tiện ích chặn quảng cáo, hoặc đổi trình duyệt.'));
    setState({ phase: 'error', note: '' });
  };
  return worker;
}

export function runPython(job, limit = 20000) {
  const id = ++seq;
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      kill(new PyError('boot', 'Tải Python quá lâu. Kiểm tra mạng rồi bấm chạy lại.'));
      setState({ phase: 'error', note: '' });
    }, BOOT_LIMIT);
    waiting.set(id, { resolve, reject, timer, limit });
    if (state.phase !== 'ready') setState({ phase: 'loading', note: 'Đang chuẩn bị Python' });
    ensure().postMessage({ id, job });
  });
}

export function stopPython() {
  kill(new PyError('stopped', 'Đã dừng chương trình.'));
  setState({ phase: 'idle', note: '' });
}

// Tải trước khi người học mở bài có code, để lần bấm chạy đầu tiên không phải chờ
export function warmPython() {
  if (worker || state.phase !== 'idle') return;
  if (navigator.connection?.saveData) return;
  setState({ phase: 'loading', note: 'Đang chuẩn bị Python' });
  ensure().postMessage({ id: 0, job: null });
}
