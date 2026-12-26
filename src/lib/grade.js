// Chấm bài tập (thuần JS, không phụ thuộc giao diện) để vừa chạy trên trang vừa kiểm thử được bằng Node.
// Kết quả: { ok, title, items: [{ ok, label, why }], plain }
// Lời chấm soạn sẵn trong dữ liệu là HTML; lời chấm sinh lúc chạy (Python, dán kết quả, lab) đặt plain: true để hiện như chữ thường.

// "1.240.000", "1,5", "12,5%", "3 tỷ" ... -> số. Người Việt dùng dấu chấm ngăn nghìn, dấu phẩy thập phân.
export function parseNumber(raw) {
  let s = String(raw ?? '').trim().replace(/[\s\u00a0_]/g, '').replace(/(đ|₫|vnd|vnđ|%|usd|\$)/gi, '').replace(/^\+/, '').replace(/−/g, '-');
  if (!/^-?[\d.,]+$/.test(s) || !/\d/.test(s)) return NaN;
  const neg = s.startsWith('-');
  if (neg) s = s.slice(1);
  const dot = s.lastIndexOf('.'), com = s.lastIndexOf(',');
  if (dot >= 0 && com >= 0) {
    const dec = dot > com ? '.' : ',';
    s = s.replace(dec === '.' ? /,/g : /\./g, '').replace(dec, '.');
  } else if (dot >= 0 || com >= 0) {
    const sep = dot >= 0 ? '.' : ',';
    const grouped = new RegExp(`^[1-9]\\d{0,2}(\\${sep}\\d{3})+$`).test(s);
    s = grouped ? s.split(sep).join('') : s.replace(sep, '.');
    if ((s.match(/\./g) || []).length > 1) return NaN;
  }
  const n = Number(s);
  return neg ? -n : n;
}

export const fmt = (n, d = 2) => Number(n).toLocaleString('vi-VN', { maximumFractionDigits: d });

export function gradeCases(ex, picks) {
  const need = ex.need ?? ex.items.length;
  const items = ex.items.map((it, i) => {
    const opts = it.options || ex.options;
    const ok = picks[i] === it.a;
    const own = !ok && it.wrong && it.wrong[picks[i]];
    return { ok, label: it.t, why: ok ? it.why : own || it.why, chose: opts[picks[i]] };
  });
  const right = items.filter(x => x.ok).length;
  const ok = right >= need;
  return { ok, title: `Đúng ${right}/${items.length}. ${ok ? '' : `Cần ít nhất ${need}.`}`.trim(), items, right };
}

export function gradeSpot(ex, marked, tries = 0) {
  const bad = ex.parts.map((p, i) => (p.bad ? i : -1)).filter(i => i >= 0);
  const found = bad.filter(i => marked.has(i));
  const falseHits = [...marked].filter(i => !ex.parts[i].bad);
  const allow = ex.maxFalse ?? 0;
  const ok = found.length === bad.length && falseHits.length <= allow;
  const missed = bad.length - found.length;
  const items = [
    ...found.map(i => ({ ok: true, label: ex.parts[i].t, why: ex.parts[i].bad })),
    ...falseHits.map(i => ({ ok: false, label: ex.parts[i].t, why: ex.parts[i].good || 'Câu này đúng với nguồn. Đọc lại nguồn trước khi gạch.' }))
  ];
  // Chỉ nói còn thiếu bao nhiêu, không chỉ chỗ, để người học tự tìm lại. Sau 3 lần thì chỉ rõ.
  if (missed && tries >= 3) bad.filter(i => !marked.has(i)).forEach(i => items.push({ ok: false, label: ex.parts[i].t, why: `Bạn bỏ sót chỗ này. ${ex.parts[i].bad}` }));
  return {
    ok, items, missed,
    title: ok ? `Tìm đủ ${bad.length} chỗ sai.` : [
      missed ? `Còn ${missed} chỗ sai bạn chưa thấy.` : '',
      falseHits.length > allow ? `Bạn gạch nhầm ${falseHits.length} câu đúng.` : ''
    ].filter(Boolean).join(' ')
  };
}

export function gradeOrder(ex, order) {
  const wrongAt = order.findIndex((v, i) => v !== i);
  if (wrongAt < 0) return { ok: true, title: 'Đúng thứ tự.', items: ex.items.map(it => ({ ok: true, label: it.t, why: it.why })) };
  const placed = ex.items[order[wrongAt]];
  return {
    ok: false,
    title: wrongAt ? `${wrongAt} bước đầu đã đúng. Bước ${wrongAt + 1} chưa đúng chỗ.` : 'Bước đầu tiên chưa đúng.',
    items: [{ ok: false, label: placed.t, why: placed.early || placed.why }]
  };
}

export function gradeNumber(ex, values) {
  const items = ex.fields.map((f, i) => {
    const v = parseNumber(values[i]);
    if (Number.isNaN(v)) return { ok: false, label: f.label, why: values[i]?.trim() ? `“${values[i].replace(/[<>&]/g, '')}” không đọc được thành số. Chỉ nhập số, ví dụ 1250000 hoặc 0,82.` : 'Bạn chưa điền ô này.' };
    const tol = f.tol ?? 0;
    if (Math.abs(v - f.answer) <= tol + 1e-9) return { ok: true, label: f.label, why: f.how || '' };
    const trap = (f.traps || []).find(t => Math.abs(v - t.v) <= (t.tol ?? tol) + 1e-9);
    return { ok: false, label: f.label, why: trap ? trap.why : f.hint || 'Chưa đúng. Tính lại từng bước rồi so với cách làm trong bài.' };
  });
  const right = items.filter(x => x.ok).length;
  return { ok: right === items.length, title: `Đúng ${right}/${items.length} ô.`, items };
}

export function gradePython(ex, r) {
  if (r.loi) return { ok: false, title: 'Chương trình dừng vì lỗi.', error: r.loi, items: [], plain: true };
  const items = r.ca.map(c => ({ ok: c.ok, label: c.ten, why: c.vi }));
  const right = items.filter(x => x.ok).length;
  return { ok: items.length > 0 && right === items.length, title: `Qua ${right}/${items.length} phép thử.`, items, plain: true };
}

// ---------- Công cụ cho bài "dán kết quả AI vào đây" ----------
export const words = s => (String(s).trim().match(/[^\s]+/g) || []).length;
export const plain = s => String(s ?? '').normalize('NFC').toLowerCase().replace(/\s+/g, ' ').trim();
export const noAccent = s => plain(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');

// Đọc bảng AI trả về: chấp nhận bảng Markdown, dấu |, tab hoặc chấm phẩy; bỏ dòng kẻ và dòng tiêu đề
export function parseRows(text, isHeader) {
  return String(text).split('\n')
    .map(l => l.trim().replace(/^```\w*$/, ''))
    .filter(l => l && !/^[|\s:-]+$/.test(l))
    .map(l => {
      const sep = l.includes('|') ? '|' : l.includes('\t') ? '\t' : ';';
      return l.replace(/^\||\|$/g, '').split(sep).map(c => c.trim().replace(/^\*\*|\*\*$/g, ''));
    })
    .filter(r => r.length > 1 && !(isHeader && isHeader(r)));
}

export function findJson(text) {
  const s = String(text).replace(/```(?:json)?/gi, '');
  const a = s.search(/[[{]/);
  const b = Math.max(s.lastIndexOf(']'), s.lastIndexOf('}'));
  if (a < 0 || b < a) return null;
  try { return JSON.parse(s.slice(a, b + 1)); } catch { return null; }
}
