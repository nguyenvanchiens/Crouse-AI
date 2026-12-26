// Tính trạng thái học: bài nào đạt, bước tiếp theo là gì, năng lực nào đã có bằng chứng.
// Quy tắc duy nhất: ĐẠT = làm được bài tập + qua bài kiểm tra. Bấm "đã đọc" không tính là đạt.
import { C, exIds, flat, lessonInfo, lessonUrl, examUrl, trackById } from './course.js';
import { exams, exercises, projects, quizzes, reading } from './store.js';
import { due } from './review.js';
import MASTER from '../data/master.js';

export const projectUrl = trackId => `/du-an/${trackId}`;

export function lessonStatus(id) {
  const l = lessonInfo(id);
  const ids = exIds(l);
  const exDone = ids.filter(exercises.passed).length;
  // Thi đạt cả chương thì khỏi phải làm bài kiểm tra từng bài; bài tập vẫn phải làm
  const quizOk = quizzes.passed(id) || exams.passed(l.track.id);
  const read = reading.isRead(id);
  const passed = exDone === ids.length && quizOk;
  const started = read || exDone > 0 || !!quizzes.get(id) || ids.some(x => exercises.get(x).tries || exercises.get(x).ans);
  return { read, exDone, exTotal: ids.length, quizOk, passed, started, state: passed ? 'passed' : started ? 'doing' : 'new' };
}

export function nextStepOf(id) {
  const s = lessonStatus(id);
  if (s.passed) return null;
  if (!s.read && !s.exDone && !s.quizOk) return 'doc';
  if (s.exDone < s.exTotal) return 'lam';
  return 'kiem-tra';
}

export function trackStatus(t) {
  const passed = t.lessons.filter(l => lessonStatus(l.id).passed).length;
  const exam = exams.passed(t.id);
  const project = projects.passed(t.id);
  const total = t.lessons.length + 2;      // bài + dự án + bài thi
  const done = passed + (exam ? 1 : 0) + (project ? 1 : 0);
  return { passed, lessons: t.lessons.length, exam, project, done, total, complete: done === total, pct: Math.round(done / total * 100) };
}

export function courseStatus(trackIds = C.map(t => t.id)) {
  const list = C.filter(t => trackIds.includes(t.id)).map(trackStatus);
  const done = list.reduce((s, x) => s + x.done, 0);
  const total = list.reduce((s, x) => s + x.total, 0);
  return {
    done, total, pct: total ? Math.round(done / total * 100) : 0,
    lessons: list.reduce((s, x) => s + x.passed, 0),
    lessonsTotal: list.reduce((s, x) => s + x.lessons, 0),
    complete: total > 0 && done === total
  };
}

export const hasStarted = () => flat.some(l => lessonStatus(l.id).started);

// Việc nên làm tiếp theo trong phạm vi các chương đã chọn
export function nextAction(trackIds = C.map(t => t.id)) {
  for (const t of C.filter(x => trackIds.includes(x.id))) {
    const l = t.lessons.find(x => !lessonStatus(x.id).passed);
    if (l) {
      const step = nextStepOf(l.id);
      const s = lessonStatus(l.id);
      const label = step === 'doc' ? 'Đọc bài' : step === 'lam' ? `Làm bài tập (${s.exDone}/${s.exTotal} đạt)` : 'Làm bài kiểm tra';
      return { kind: 'lesson', id: l.id, step, to: lessonUrl(l.id, step), label, info: lessonInfo(l.id) };
    }
    if (!projects.passed(t.id)) return { kind: 'project', track: t, to: projectUrl(t.id), label: 'Làm dự án chương' };
    if (!exams.passed(t.id)) return { kind: 'exam', track: t, to: examUrl(t.id), label: 'Thi hết chương' };
  }
  return null;
}

export const dueCount = () => due().length;

// ---------- 5 năng lực ----------
// Mỗi bằng chứng: 'ex:<id bài tập>' | 'project:<chương>' | 'exam:<chương>'
export function proofDone(p) {
  const [kind, id] = p.split(':');
  if (kind === 'ex') return exercises.passed(id);
  if (kind === 'project') return projects.passed(id);
  return exams.passed(id);
}
export function proofInfo(p) {
  const [kind, id] = p.split(':');
  if (kind === 'ex') {
    const lesson = lessonInfo(id.replace(/-e\d+$/, ''));
    return { kind, lesson, to: lessonUrl(lesson.id, 'lam') };
  }
  const track = trackById(id);
  return { kind, track, to: kind === 'project' ? projectUrl(id) : examUrl(id) };
}
export function masterStatus() {
  return MASTER.map(m => {
    const done = m.proof.filter(proofDone).length;
    return { ...m, done, total: m.proof.length, complete: done === m.proof.length };
  });
}
