// Kế hoạch học theo tuần: xếp bài, dự án và bài thi vào từng tuần theo số phút người học có.
import { C, examUrl, lessonInfo, lessonNum, lessonUrl } from './course.js';
import { GOALS, PACES } from '../data/study-plan.js';
import PROJECTS from '../data/projects.js';
import { exams, projects } from './store.js';
import { lessonStatus, projectUrl } from './status.js';
import { startOfDay } from './review.js';

const DAY = 86400000;
const EXAM_MIN = 20;

export const goalById = id => GOALS.find(g => g.id === id) || GOALS[GOALS.length - 1];
export const paceById = id => PACES.find(p => p.id === id) || PACES[1];

export function planItems(goal) {
  return C.filter(t => goal.chapters.includes(t.id)).flatMap(t => [
    ...t.lessons.map(l => ({ key: l.id, kind: 'lesson', track: t, min: l.read + l.doMin, to: lessonUrl(l.id), title: `${lessonNum(lessonInfo(l.id))} ${l.title}`, done: () => lessonStatus(l.id).passed })),
    { key: `p-${t.id}`, kind: 'project', track: t, min: PROJECTS[t.id].minutes, to: projectUrl(t.id), title: `Dự án: ${PROJECTS[t.id].title}`, done: () => projects.passed(t.id) },
    { key: `x-${t.id}`, kind: 'exam', track: t, min: EXAM_MIN, to: examUrl(t.id), title: `Thi hết chương ${t.no}`, done: () => exams.passed(t.id) }
  ]);
}

// Dự án dài hơn một tuần thì trải ra nhiều tuần liên tiếp
export function buildWeeks(goalId, paceId) {
  const goal = goalById(goalId), pace = paceById(paceId);
  const weeks = [];
  let cur = { items: [], min: 0 };
  const push = () => { weeks.push({ no: weeks.length + 1, ...cur }); cur = { items: [], min: 0 }; };
  for (const it of planItems(goal)) {
    let left = it.min;
    if (cur.items.length && cur.min + Math.min(left, pace.minutes) > pace.minutes * 1.12) push();
    while (left > pace.minutes * 1.12) {
      cur.items.push({ ...it, part: true }); cur.min += pace.minutes; left -= pace.minutes; push();
    }
    cur.items.push(it); cur.min += left;
  }
  if (cur.items.length) push();
  return { goal, pace, weeks };
}

export function weekRange(start, no) {
  const from = startOfDay(start) + (no - 1) * 7 * DAY;
  return [new Date(from), new Date(from + 6 * DAY)];
}
export const fmtDate = d => d.toLocaleDateString('vi-VN', { day: 'numeric', month: 'numeric' });

export function planStatus(p, now = Date.now()) {
  const { weeks, goal, pace } = buildWeeks(p.goal, p.pace);
  const elapsed = Math.floor((startOfDay(now) - startOfDay(p.start)) / DAY);
  const current = Math.min(Math.max(1, Math.floor(elapsed / 7) + 1), weeks.length);
  const items = weeks.flatMap(w => w.items.filter(i => !i.part));
  const upTo = n => weeks.slice(0, n).flatMap(w => w.items.filter(i => !i.part));
  const doneN = list => list.filter(i => i.done()).length;
  const done = doneN(items), total = items.length;
  const before = upTo(current - 1).length, target = upTo(current).length;
  let state, text;
  if (done >= total) { state = 'done'; text = 'Bạn đã đạt mọi chặng trong kế hoạch.'; }
  else if (done >= target) { state = 'ahead'; text = `Bạn đang đi trước: xong cả phần của tuần ${current}.`; }
  else if (done >= before) { state = 'ok'; text = `Đúng nhịp. Tuần này còn ${target - done} chặng.`; }
  else { state = 'behind'; text = `Đang chậm ${before - done} chặng. Học bù dần, hoặc đổi sang nhịp nhẹ hơn cũng không sao.`; }
  const [, end] = weekRange(p.start, weeks.length);
  return { weeks, goal, pace, current, done, total, state, text, endDate: end };
}
