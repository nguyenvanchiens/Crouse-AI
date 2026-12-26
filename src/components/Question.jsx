// Một câu trắc nghiệm. Thứ tự phương án được xáo trộn nên nhớ vị trí đáp án không giúp được gì.
import { useId } from 'react';
import { Link } from 'react-router-dom';
import { lessonInfo, lessonNum, lessonUrl } from '../lib/course.js';
import { shuffle } from '../lib/review.js';
import { Html, slug } from './Html.jsx';
import { ICheck, IClose } from './Icons.jsx';

export const optionOrder = q => shuffle(q.options.map((_, i) => i));

export function ReadAgain({ lesson, see }) {
  const l = lessonInfo(lesson);
  if (!l) return null;
  return <Link className="read-again" to={`${lessonUrl(l.id)}${see ? `#${slug(see)}` : ''}`}>Đọc lại {lessonNum(l)}{see ? `, mục “${see}”` : `: ${l.title}`}</Link>;
}

// reveal: '' chưa chấm | 'mine' chỉ nói phương án đã chọn đúng hay sai | 'full' hiện cả đáp án đúng
export default function Question({ q, order, value, onChange, reveal = '', lesson, autoFocus = false, showLink = true }) {
  const id = useId();
  const right = value === q.answer;
  return (
    <fieldset className="q" disabled={!!reveal}>
      <legend ref={el => { if (autoFocus && el) el.focus({ preventScroll: true }); }} tabIndex={-1}><Html html={q.q} /></legend>
      <div className="q-opts">
        {order.map(i => {
          const chosen = value === i;
          const good = reveal && ((chosen && right) || (reveal === 'full' && i === q.answer));
          const bad = reveal && chosen && !right;
          return (
            <label key={i} className={`q-opt${chosen ? ' on' : ''}${good ? ' good' : ''}${bad ? ' bad' : ''}`}>
              <input type="radio" name={id} checked={chosen} onChange={() => onChange(i)} />
              <Html html={q.options[i]} />
              {good && <span className="q-mark"><ICheck /><span className="visually-hidden">Đáp án đúng</span></span>}
              {bad && <span className="q-mark"><IClose /><span className="visually-hidden">Chưa đúng</span></span>}
            </label>
          );
        })}
      </div>
      {reveal && value !== undefined && (
        <div className={`q-why ${right ? 'ok' : 'bad'}`} role="status">
          <strong>{right ? 'Đúng.' : 'Chưa đúng.'}</strong>{' '}
          {!right && q.wrong?.[value] && <Html html={q.wrong[value]} />}
          {(right || reveal === 'full') && <> <Html html={q.explain} /></>}
          {!right && showLink && <div><ReadAgain lesson={lesson || q.lesson} see={q.see} /></div>}
        </div>
      )}
    </fieldset>
  );
}
