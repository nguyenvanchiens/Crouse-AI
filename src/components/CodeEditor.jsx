// Ô viết code: textarea thật nằm trên lớp chữ đã tô màu, nên bàn phím điện thoại,
// hoàn tác và trình đọc màn hình hoạt động như bình thường.
import { useId, useRef } from 'react';
import { highlight } from '../lib/highlight.jsx';

const KEYS = [['    ', 'Tab'], [':', ':'], ['()', '( )'], ['[]', '[ ]'], ['{}', '{ }'], ['""', '" "'], ['=', '='], ['_', '_'], ['#', '#'], ['>', '>'], ['<', '<']];
// Bàn phím iOS/Android hay đổi nháy thẳng thành nháy cong, Python không hiểu
const straight = s => s.replace(/[\u201c\u201d\u201e\u00ab\u00bb]/g, '"').replace(/[\u2018\u2019\u201a]/g, "'").replace(/\u00a0/g, ' ');

export default function CodeEditor({ value, onChange, onRun, label = 'Code của bạn', minLines = 6 }) {
  const ref = useRef(null);
  const leaving = useRef(false);
  const helpId = useId();
  const lines = value.split('\n').length;

  // insertText giữ được lịch sử hoàn tác; trình duyệt không hỗ trợ thì ghi thẳng giá trị
  function insert(text, back = 0) {
    const el = ref.current;
    el.focus();
    if (!document.execCommand || !document.execCommand('insertText', false, text)) {
      const { selectionStart: a, selectionEnd: b } = el;
      onChange(value.slice(0, a) + text + value.slice(b));
      requestAnimationFrame(() => el.setSelectionRange(a + text.length - back, a + text.length - back));
      return;
    }
    if (back) el.setSelectionRange(el.selectionStart - back, el.selectionStart - back);
  }

  function shift(dir) {
    const el = ref.current;
    const { selectionStart: a, selectionEnd: b } = el;
    const from = value.lastIndexOf('\n', a - 1) + 1;
    const block = value.slice(from, b);
    const next = block.split('\n').map(l => dir > 0 ? `    ${l}` : l.replace(/^ {1,4}/, '')).join('\n');
    el.setSelectionRange(from, b);
    insert(next);
    el.setSelectionRange(from, from + next.length);
  }

  function onKeyDown(e) {
    const el = e.target;
    const { selectionStart: a, selectionEnd: b } = el;
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); onRun?.(); return; }
    if (e.key === 'Escape') { leaving.current = true; return; }     // Esc rồi Tab: rời khung bằng bàn phím
    if (e.key === 'Tab') {
      if (leaving.current) return;
      e.preventDefault();
      if (e.shiftKey) shift(-1);
      else if (a !== b && value.slice(a, b).includes('\n')) shift(1);
      else insert('    ');
      return;
    }
    leaving.current = false;
    if (e.isComposing) return;                                       // đang gõ dở tiếng Việt
    if (e.key === 'Enter') {
      const line = value.slice(value.lastIndexOf('\n', a - 1) + 1, a);
      const pad = line.match(/^ */)[0] + (/:\s*(#.*)?$/.test(line) ? '    ' : '');
      if (pad) { e.preventDefault(); insert(`\n${pad}`); }
    } else if (e.key === 'Backspace' && a === b) {
      const line = value.slice(value.lastIndexOf('\n', a - 1) + 1, a);
      if (line.length && /^ +$/.test(line)) {
        const cut = ((line.length - 1) % 4) + 1;
        if (cut > 1) { e.preventDefault(); el.setSelectionRange(a - cut, a); insert(''); if (el.selectionStart !== el.selectionEnd) onChange(value.slice(0, a - cut) + value.slice(a)); }
      }
    }
  }

  return (
    <div className="editor">
      <div className="editor-scroll" style={{ '--rows': Math.max(minLines, lines + 1) }}>
        <div className="editor-nums" aria-hidden="true">{Array.from({ length: Math.max(minLines, lines) }, (_, i) => <span key={i}>{i < lines ? i + 1 : ''}</span>)}</div>
        <div className="editor-pane">
          <pre aria-hidden="true"><code>{highlight(value)}{'\n'}</code></pre>
          <textarea ref={ref} value={value} aria-label={label} aria-describedby={helpId}
            onChange={e => onChange(straight(e.target.value))} onKeyDown={onKeyDown}
            spellCheck={false} autoCapitalize="off" autoCorrect="off" autoComplete="off" wrap="off" />
        </div>
      </div>
      <div className="editor-keys" aria-hidden="true">
        {KEYS.map(([t, l]) => (
          <button key={l} type="button" tabIndex={-1} onPointerDown={e => e.preventDefault()} onClick={() => insert(t, t.length === 2 ? 1 : 0)}>{l}</button>
        ))}
      </div>
      <span id={helpId} className="visually-hidden">Phím Tab thụt dòng. Nhấn Esc rồi Tab để rời khung code. Ctrl và Enter để chạy.</span>
    </div>
  );
}
