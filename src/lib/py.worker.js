// Chạy Python trong Web Worker để trang không bị đứng, và để dừng được khi code lặp vô hạn.
import khung from '../py/khung.py?raw';
import anthropicMock from '../py/anthropic_gia_lap.py?raw';
import { PYODIDE_URL } from './pyodide-version.js';

let py = null;
let booting = null;
const say = msg => self.postMessage(msg);

async function boot() {
  say({ type: 'phase', phase: 'loading', note: 'Đang tải Python về trình duyệt' });
  const { loadPyodide } = await import(/* @vite-ignore */ `${PYODIDE_URL}pyodide.mjs`);
  py = await loadPyodide({ indexURL: PYODIDE_URL });
  py.FS.mkdirTree('/home/pyodide/thu_vien');
  py.FS.writeFile('/home/pyodide/thu_vien/khung.py', khung);
  py.FS.writeFile('/home/pyodide/thu_vien/anthropic.py', anthropicMock);
  py.runPython("import sys; sys.path.insert(0, '/home/pyodide/thu_vien'); import khung");
}

self.onmessage = async ({ data }) => {
  const { id, job } = data;
  try {
    booting = booting || boot();
    await booting;
    if (job?.packages?.length) {
      say({ type: 'phase', phase: 'loading', note: `Đang tải thư viện ${job.packages.join(', ')}` });
      await py.loadPackage(job.packages, { messageCallback() {}, errorCallback() {} });
    }
    say({ type: 'phase', phase: 'ready', note: '' });
    if (!job) return;
    say({ type: 'started', id });
    py.globals.set('_viec', JSON.stringify(job));
    // Nạp lại thư viện giả lập ở mỗi lượt để kịch bản lần trước không ảnh hưởng lần này
    const out = py.runPython("sys.modules.pop('anthropic', None); khung.chay(_viec)");
    say({ type: 'done', id, result: JSON.parse(out) });
  } catch (e) {
    if (!py) booting = null;   // tải hỏng: lần bấm sau thử lại từ đầu
    say({ type: 'fail', id, stage: py ? 'run' : 'boot', message: String(e && e.message || e).slice(0, 400) });
  }
};
