// Xếp các bước theo đúng thứ tự, dùng nút lên/xuống để bấm được trên điện thoại và bàn phím
import { useState } from 'react';
import { gradeOrder } from '../../lib/grade.js';
import { shuffle } from '../../lib/review.js';
import { Html } from '../Html.jsx';
import { IChev } from '../Icons.jsx';

const mixed = n => { let a; do { a = shuffle(Array.from({ length: n }, (_, i) => i)); } while (n > 1 && a.every((v, i) => v === i)); return a; };

export default function Order({ ex, submit, clear, result }) {
  const [order, setOrder] = useState(() => mixed(ex.items.length));
  function move(i, d) {
    clear();
    setOrder(o => { const n = [...o]; [n[i], n[i + d]] = [n[i + d], n[i]]; return n; });
  }
  return (
    <div>
      <ol className="order">
        {order.map((v, i) => (
          <li key={v}>
            <Html html={ex.items[v].t} />
            <span className="order-btns">
              <button type="button" aria-label="Chuyển lên" disabled={i === 0} onClick={() => move(i, -1)}><IChev style={{ transform: 'rotate(180deg)' }} /></button>
              <button type="button" aria-label="Chuyển xuống" disabled={i === order.length - 1} onClick={() => move(i, 1)}><IChev /></button>
            </span>
          </li>
        ))}
      </ol>
      <div className="ex-actions"><button className="btn btn-main" type="button" disabled={result?.ok} onClick={() => submit(gradeOrder(ex, order), order)}>Chấm thứ tự</button></div>
    </div>
  );
}
