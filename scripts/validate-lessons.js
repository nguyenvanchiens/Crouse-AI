// Kiểm tra nội dung khóa học. Chạy: npm run validate  (hoặc: node scripts/validate-lessons.js t1 t2)
// Lỗi (✗) làm lệnh thất bại. Cảnh báo (!) là chỗ nên xem lại bằng mắt.
import C from '../src/data/curriculum.js';
import MASTER from '../src/data/master.js';
import PROJECTS from '../src/data/projects.js';
import GLOSSARY from '../src/data/glossary.js';
import { LABS } from '../src/labs/index.js';
import samples from './samples.js';
import { readFileSync, readdirSync } from 'node:fs';

const only = process.argv.slice(2);
const tracks = C.filter(t => !only.length || only.includes(t.id));
const errors = [], warns = [];
const E = (at, m) => errors.push(`${at}: ${m}`);
const W = (at, m) => warns.push(`${at}: ${m}`);

const lessonIds = new Set(C.flatMap(t => t.lessons.map(l => l.id)));
const trackIds = new Set(C.map(t => t.id));
const strip = s => String(s ?? '').replace(/<[^>]+>/g, '');
const VOID = new Set(['br', 'img', 'hr']);
const TAGS = new Set(['a', 'strong', 'em', 'code', 'br', 'p', 'ul', 'ol', 'li', 'pre', 'sub', 'sup', 'table', 'thead', 'tbody', 'tr', 'th', 'td', 'div', 'span', 'kbd', 'blockquote']);

function html(at, s) {
  if (typeof s !== 'string') return;
  const stack = [];
  for (const m of s.matchAll(/<(\/?)([a-z][a-z0-9]*)\b([^>]*)>/gi)) {
    const [, close, tag] = m;
    if (!TAGS.has(tag)) { E(at, `thẻ <${tag}> không được dùng`); continue; }
    if (VOID.has(tag)) continue;
    if (!close) stack.push(tag);
    else if (stack.pop() !== tag) { E(at, `thẻ </${tag}> không khớp: ${s.slice(0, 80)}`); return; }
  }
  if (stack.length) E(at, `thiếu thẻ đóng </${stack.pop()}>: ${s.slice(0, 80)}`);
  for (const m of s.matchAll(/\[\[([^\]|]+)(\|[^\]]+)?\]\]/g)) if (!lessonIds.has(m[1]) && !trackIds.has(m[1])) E(at, `liên kết chéo hỏng [[${m[1]}]]`);
  if (!/resources/.test(at) && /\bbài \d\.\d|\bchương \d(?!\d)/i.test(strip(s).replace(/\[\[[^\]]*\]\]/g, ''))) W(at, `ghi số bài/chương bằng tay, nên dùng [[id]]: ${strip(s).match(/.{0,25}(bài \d\.\d|chương \d).{0,15}/i)?.[0]}`);
  if (/\btầng \d/i.test(s)) E(at, `còn chữ "Tầng": ${s.match(/.{0,20}tầng \d.{0,10}/i)[0]}`);
  if (/sẽ bổ sung|sắp ra mắt|lorem|todo\b|đang cập nhật/i.test(s)) E(at, `còn chữ giữ chỗ: ${s.slice(0, 80)}`);
}
// Đi qua mọi chuỗi trong một cấu trúc dữ liệu (trừ code và phép thử)
const SKIP = new Set(['code', 'tests', 'starter', 'solution', 'setup', 'files', 'good', 'bad', 'placeholder', 'type', 'url', 'id', 'lang', 'material']);
function walk(at, v, key) {
  if (typeof v === 'string') return html(at, v);
  if (Array.isArray(v)) return v.forEach((x, i) => walk(`${at}[${i}]`, x));
  if (v && typeof v === 'object') Object.entries(v).forEach(([k, x]) => { if (!(SKIP.has(k) && typeof x !== 'object') && !SKIP.has(k)) walk(`${at}.${k}`, x); });
}

const seen = new Map();
let longest = 0, questions = 0;
function question(at, q, heads) {
  questions++;
  if (!q.q || q.options?.length !== 4) return E(at, 'cần câu hỏi và đúng 4 phương án');
  if (!(q.answer >= 0 && q.answer < 4)) E(at, 'answer ngoài khoảng 0..3');
  if (new Set(q.options).size !== 4) E(at, 'phương án trùng nhau');
  if (!q.explain) E(at, 'thiếu explain');
  if (q.wrong?.length !== 4) E(at, 'wrong cần 4 phần tử');
  else q.wrong.forEach((w, i) => { if (i === q.answer ? w !== null : typeof w !== 'string' || w.length < 12) E(at, `wrong[${i}] ${i === q.answer ? 'phải là null (đây là đáp án đúng)' : 'thiếu lời giải thích vì sao sai'}`); });
  if (!heads.has(q.see)) E(at, `mục "${q.see}" không có trong bài`);
  const key = strip(q.q).toLowerCase();
  if (seen.has(key)) E(at, `trùng câu hỏi với ${seen.get(key)}`);
  seen.set(key, at);
  const len = q.options.map(o => strip(o).length);
  if (len[q.answer] === Math.max(...len) && len.filter(x => x === len[q.answer]).length === 1) longest++;
}

const EX = {
  cases(at, x) {
    x.items.forEach((it, i) => {
      const o = it.options || x.options;
      if (!o?.[it.a]) E(`${at}.items[${i}]`, 'đáp án không có trong phương án');
      if (!it.why) E(`${at}.items[${i}]`, 'thiếu why');
      Object.keys(it.wrong || {}).forEach(k => { if (!o[k] || Number(k) === it.a) E(`${at}.items[${i}]`, `wrong[${k}] trỏ sai phương án`); });
      if (o.length > 2 && Object.keys(it.wrong || {}).length < o.length - 1) W(`${at}.items[${i}]`, 'chưa giải thích hết các lựa chọn sai');
    });
    if ((x.need ?? x.items.length) > x.items.length || (x.need ?? x.items.length) / x.items.length < 0.75) E(at, 'ngưỡng đạt (need) không hợp lý');
    if (!x.items.some(it => it.a !== x.items[0].a)) E(at, 'mọi ý cùng một đáp án');
  },
  spot(at, x) {
    const bad = x.parts.filter(p => p.bad).length;
    if (bad < 2 || x.parts.length - bad < 2) E(at, 'cần ít nhất 2 câu sai và 2 câu đúng');
    x.parts.forEach((p, i) => { if (!!p.bad === !!p.good) E(`${at}.parts[${i}]`, 'mỗi câu có đúng một trong hai: bad hoặc good'); });
  },
  order(at, x) { if (x.items.length < 4 || x.items.some(i => !i.t || !i.why)) E(at, 'cần từ 4 bước, mỗi bước có why'); },
  number(at, x) {
    x.fields.forEach((f, i) => {
      if (typeof f.answer !== 'number' || !f.how) E(`${at}.fields[${i}]`, 'cần answer (số) và how (cách tính)');
      if (!(f.traps || []).length && !f.hint) E(`${at}.fields[${i}]`, 'cần traps hoặc hint để giải thích khi sai');
      (f.traps || []).forEach(t => { if (Math.abs(t.v - f.answer) <= (f.tol || 0)) E(`${at}.fields[${i}]`, `trap ${t.v} trùng đáp án`); });
    });
  },
  paste(at, x, id) {
    if (typeof x.check !== 'function') return E(at, 'thiếu check');
    const s = samples[id];
    if (!s?.good?.length || !s?.bad?.length) return E(at, `thiếu mẫu thử trong scripts/samples.js cho ${id}`);
    s.good.forEach((t, i) => { const r = x.check(t); if (!r.ok) E(at, `mẫu tốt ${i + 1} bị chấm trượt: ${r.title} ${JSON.stringify((r.items || []).filter(y => !y.ok)).slice(0, 400)}`); });
    s.bad.forEach((t, i) => { const r = x.check(t); if (r.ok) E(at, `mẫu xấu ${i + 1} lại được chấm đạt`); if (!r.title) E(at, `mẫu xấu ${i + 1} không có lời chấm`); });
  },
  python(at, x) { ['starter', 'tests', 'solution'].forEach(k => { if (typeof x[k] !== 'string' || !x[k].trim()) E(at, `thiếu ${k}`); }); if ((x.tests.match(/@ca\(/g) || []).length < 2) E(at, 'cần ít nhất 2 phép thử'); },
  write(at, x) { if (!x.model || (x.rubric || []).length < 3 || x.rubric.some(r => !r.t || !r.fix)) E(at, 'cần bài mẫu và ít nhất 3 tiêu chí có fix'); },
  lab(at, x) { if (!LABS[x.lab]) E(at, `không có lab ${x.lab}`); }
};
function exercise(at, x, id) {
  if (!EX[x.type]) return E(at, `loại bài tập lạ: ${x.type}`);
  if (!x.title || !x.brief || !x.pass?.length) E(at, 'thiếu title, brief hoặc pass (tiêu chí đạt)');
  if (![1, 2, 3].includes(x.support)) E(at, 'thiếu support 1..3');
  if (!x.hints?.length) E(at, 'thiếu gợi ý');
  if (x.support < 3 && x.type === 'python' && x.hints.length < 2) W(at, 'bài Python nên có từ 2 gợi ý');
  EX[x.type](at, x, id);
  walk(at, x);
}

const supports = [], videos = new Map();
const BLOCKS = new Set(['h', 'p', 'list', 'callout', 'example', 'analogy', 'code', 'table', 'prompt', 'steps', 'lab']);
for (const t of tracks) {
  const ch = (await import(`../src/data/chapters/${t.id}.js`)).default;
  const headsOf = {};
  longest = 0; questions = 0;
  for (const l of t.lessons) {
    const d = ch.lessons[l.id], at = l.id;
    if (!d?.blocks) { E(at, 'chưa có nội dung'); continue; }
    if (d.duration !== l.read) E(at, `duration ${d.duration} khác read ${l.read} trong mục lục`);
    if (!d.summary || d.goals?.length < 3 || d.keyPoints?.length < 3) E(at, 'cần summary, từ 3 goals và từ 3 keyPoints');
    if (d.mistakes?.length < 2 || !d.mistakes) E(at, 'cần từ 2 lỗi hay gặp');
    if (!d.blocks.some(b => b.type === 'example' || b.type === 'code')) E(at, 'cần ít nhất một ví dụ');
    if ((d.exercises || []).length < l.ex) E(at, `mục lục ghi ${l.ex} bài tập, mới có ${(d.exercises || []).length}`);
    if ((d.quiz || []).length < 6) E(at, `cần từ 6 câu kiểm tra, mới có ${(d.quiz || []).length}`);
    (d.resources || []).forEach(r => { if (!/^https:\/\//.test(r.url) || !r.title) E(at, `tài liệu thiếu https: ${r.title}`); });
    const heads = headsOf[l.id] = new Set(d.blocks.filter(b => b.type === 'h').map(b => b.text));
    if (d.video) { if (videos.has(d.video.id)) E(at, `video trùng với ${videos.get(d.video.id)}`); videos.set(d.video.id, l.id); }
    d.blocks.forEach((b, i) => { if (!BLOCKS.has(b.type)) E(`${at}.blocks[${i}]`, `loại block lạ: ${b.type}`); });
    d.blocks.forEach((b, i) => { if (b.type === 'lab' && !LABS[b.name]) E(`${at}.blocks[${i}]`, `không có lab ${b.name}`); });
    ['summary', 'goals', 'blocks', 'keyPoints', 'mistakes', 'resources'].forEach(k => walk(`${at}.${k}`, d[k]));
    (d.quiz || []).forEach((q, i) => { question(`${at}:quiz[${i}]`, q, heads); walk(`${at}:quiz[${i}]`, q); });
    (d.exercises || []).forEach((x, i) => { const id = i < l.ex ? `${l.id}-e${i + 1}` : `${l.id}-x${i - l.ex + 1}`; exercise(id, x, id); if (i < l.ex) supports.push([id, x.support]); });
  }
  if ((ch.exam || []).length < 15) E(`thi ${t.id}`, `cần từ 15 câu, mới có ${(ch.exam || []).length}`);
  (ch.exam || []).forEach((q, i) => { const at = `thi ${t.id}[${i}]`; if (!headsOf[q.lesson]) return E(at, `lesson ${q.lesson} không thuộc chương`); question(at, q, headsOf[q.lesson]); walk(at, q); });
  t.lessons.forEach(l => { if (!(ch.exam || []).some(q => q.lesson === l.id)) E(`thi ${t.id}`, `không có câu nào cho ${l.id}`); });
  if (questions && longest / questions > 0.45) W(t.id, `đáp án đúng là phương án dài nhất ở ${Math.round(longest / questions * 100)}% câu, dễ đoán mò`);
  const p = ch.project, P = PROJECTS[t.id], at = `dự án ${t.id}`;
  if (!p || !P) { E(at, 'thiếu dự án'); continue; }
  if (!P.title || !P.product || !P.time || !P.minutes || !p.goal || !p.why || p.steps?.length < 4 || p.deliver?.length < 2) E(at, 'thiếu trường bắt buộc');
  if ((p.rubric || []).length < 4 || p.rubric.some(r => !r.t || r.levels?.length !== 3 || !r.fix)) E(at, 'rubric cần từ 4 tiêu chí, mỗi tiêu chí 3 mức và fix');
  (p.exercises || []).forEach((x, i) => exercise(`${at} e${i + 1}`, x, `da-${t.id}-e${i + 1}`));
  if (p.check) {
    const s = samples[`da-${t.id}`];
    if (!s) E(at, 'có check nhưng thiếu mẫu thử');
    else { s.good.forEach((v, i) => { const r = p.check(v); if (r) E(at, `mẫu tốt ${i + 1} bị chặn: ${r}`); }); s.bad.forEach((v, i) => { if (!p.check(v)) E(at, `mẫu xấu ${i + 1} lọt qua`); }); }
  }
  walk(at, { ...p, exercises: undefined });
}

// Năm tiêu chí "làm chủ": đều có bài dạy và có bằng chứng, trỏ tới thứ có thật
for (const m of MASTER) {
  if (m.teach.length < 2) E(m.id, 'cần ít nhất 2 bài dạy');
  m.teach.forEach(id => { if (!lessonIds.has(id)) E(m.id, `bài dạy không tồn tại: ${id}`); });
  const kinds = new Set();
  m.proof.forEach(p => {
    const [k, id] = p.split(':'); kinds.add(k);
    if (k === 'ex') { const [, lid, n] = id.match(/^(.+)-e(\d+)$/) || []; const l = C.flatMap(t => t.lessons).find(x => x.id === lid); if (!l || Number(n) > l.ex) E(m.id, `bằng chứng không tồn tại: ${p}`); }
    else if (!trackIds.has(id)) E(m.id, `bằng chứng không tồn tại: ${p}`);
  });
  if (!kinds.has('ex') || !kinds.has('project')) E(m.id, 'cần bằng chứng từ cả bài tập lẫn dự án');
}
// Gợi ý phải giảm dần: chương cuối không được dễ dãi hơn chương đầu
if (!only.length) {
  const avg = id => { const a = supports.filter(([x]) => x.startsWith(id)).map(x => x[1]); return a.reduce((s, x) => s + x, 0) / a.length; };
  if (avg('t5') < avg('t1')) E('hỗ trợ', `mức tự lập trung bình chương 6 (${avg('t5').toFixed(2)}) thấp hơn chương 1 (${avg('t1').toFixed(2)})`);
  GLOSSARY.forEach(g => { if (!g.term || !g.def || !lessonIds.has(g.l)) E(`từ điển "${g.term}"`, 'cần term, def và l là mã bài học có thật'); html(`từ điển ${g.term}`, g.def); });
  const dup = GLOSSARY.map(g => g.term.toLowerCase()).filter((x, i, a) => a.indexOf(x) !== i);
  if (dup.length) E('từ điển', `trùng: ${dup.join(', ')}`);
}
// Rác nhìn thấy được trong giao diện
for (const f of readdirSync(new URL('../src/pages/', import.meta.url))) if (/Tầng \d/.test(readFileSync(new URL(`../src/pages/${f}`, import.meta.url), 'utf8'))) E(f, 'còn chữ "Tầng"');

warns.forEach(w => console.log(`! ${w}`));
errors.forEach(e => console.log(`✗ ${e}`));
const n = tracks.flatMap(t => t.lessons).length;
console.log(errors.length ? `\n${errors.length} lỗi, ${warns.length} cảnh báo.` : `\n✓ ${n} bài, ${supports.length} bài tập bắt buộc, ${seen.size} câu hỏi hợp lệ. ${warns.length} cảnh báo.`);
process.exit(errors.length ? 1 : 0);
