// Chạy mọi bài tập Python bằng đúng bản Pyodide của trang web:
//   lời giải mẫu phải đạt, code khởi đầu và các bài làm sai trong samples.js phải trượt,
//   đoạn code trong bài đọc có ghi kết quả (out) phải in ra đúng như vậy.
// Dùng: npm run test:python            (mọi chương)
//       node scripts/test-python.mjs t6 (một chương)
import { loadPyodide } from 'pyodide';
import { readFileSync } from 'node:fs';
import C from '../src/data/curriculum.js';
import samples from './samples.js';

const only = process.argv.slice(2);
const read = f => readFileSync(new URL(`../src/py/${f}`, import.meta.url), 'utf8');
const errors = [];
let n = 0;

const py = await loadPyodide();
py.FS.mkdirTree('/home/pyodide/thu_vien');
py.FS.writeFile('/home/pyodide/thu_vien/khung.py', read('khung.py'));
py.FS.writeFile('/home/pyodide/thu_vien/anthropic.py', read('anthropic_gia_lap.py'));
py.runPython("import sys; sys.path.insert(0, '/home/pyodide/thu_vien'); import khung");
const loaded = new Set();
async function run(job) {
  const need = (job.packages || []).filter(p => !loaded.has(p));
  if (need.length) { await py.loadPackage(need, { messageCallback() {} }); need.forEach(p => loaded.add(p)); }
  py.globals.set('_viec', JSON.stringify(job));
  n++;
  return JSON.parse(py.runPython("sys.modules.pop('anthropic', None); khung.chay(_viec)"));
}
const passed = r => !r.loi && r.ca.length > 0 && r.ca.every(c => c.ok);
const say = r => (r.loi ? r.loi.goc : r.ca.filter(c => !c.ok).map(c => `${c.ten}: ${c.vi}`).join(' | ')).slice(0, 500);

async function exercise(id, x) {
  if (x.type !== 'python') return;
  const job = code => ({ code, tests: x.tests, files: x.files, setup: x.setup, packages: x.packages });
  const t0 = Date.now(), good = await run(job(x.solution)), ms = Date.now() - t0;
  if (!passed(good)) errors.push(`${id}: lời giải mẫu bị trượt: ${say(good)}`);
  if (ms > 8000) errors.push(`${id}: lời giải chạy ${ms} ms, quá chậm`);
  if (passed(await run(job(x.starter)))) errors.push(`${id}: code khởi đầu đã đạt sẵn`);
  for (const [i, bad] of (samples[id]?.bad || []).entries()) {
    const r = await run(job(bad));
    if (passed(r)) errors.push(`${id}: bài làm sai ${i + 1} lại được chấm đạt`);
    else if (process.env.XEM) console.log(`  ${id} sai ${i + 1}: ${say(r)}`);
  }
  for (const [i, ok] of (samples[id]?.good || []).entries()) { const r = await run(job(ok)); if (!passed(r)) errors.push(`${id}: bài làm đúng ${i + 1} bị trượt: ${say(r)}`); }
}

for (const t of C) {
  if (only.length && !only.includes(t.id)) continue;
  const ch = (await import(`../src/data/chapters/${t.id}.js`)).default;
  for (const l of t.lessons) {
    const d = ch.lessons[l.id];
    if (!d) continue;
    for (const [i, b] of (d.blocks || []).entries()) {
      if (b.type !== 'code' || b.out === undefined) continue;
      const r = await run({ code: b.code, files: b.files, packages: b.packages });
      const got = r.ra.trim() + (r.loi && b.fails ? `${r.ra.trim() ? '\n' : ''}${r.loi.goc}` : '');
      if (r.loi && !b.fails) errors.push(`${l.id}.blocks[${i}]: code trong bài bị lỗi: ${r.loi.goc}`);
      else if (got !== b.out.trim()) errors.push(`${l.id}.blocks[${i}]: bài ghi in ra\n${b.out.trim()}\nnhưng thật ra là\n${got}`);
    }
    for (const [i, x] of (d.exercises || []).entries()) await exercise(i < l.ex ? `${l.id}-e${i + 1}` : `${l.id}-x${i - l.ex + 1}`, x);
  }
  for (const [i, x] of (ch.project.exercises || []).entries()) await exercise(`da-${t.id}-e${i + 1}`, x);
}
errors.forEach(e => console.log(`✗ ${e}`));
console.log(errors.length ? `\n${errors.length} lỗi trong ${n} lượt chạy.` : `✓ ${n} lượt chạy Python, không lỗi.`);
process.exit(errors.length ? 1 : 0);
