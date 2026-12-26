// Bài tập trên phần thử nghiệm tương tác: lab tự báo khi đạt mục tiêu
import { Suspense, useCallback, useRef } from 'react';
import { LABS } from '../../labs/index.js';

export default function LabTask({ ex, submit, saved }) {
  const L = LABS[ex.lab];
  const done = useRef(false);
  const report = useCallback(res => {
    if (res.ok && done.current) return;      // đã đạt trong lần mở này, không ghi trùng
    if (res.ok) done.current = true;
    submit({ ...res, plain: true });
  }, [submit]);
  return (
    <Suspense fallback={<div className="lab-wait" role="status">Đang mở phần thử nghiệm</div>}>
      <L task onResult={report} passed={!!saved.passedAt} {...(ex.props || {})} />
    </Suspense>
  );
}
