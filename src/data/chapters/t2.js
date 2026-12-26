import lessons from '../lessons/level-2.js';
import { practice, exam, project } from '../practice/t2.js';
import { merge } from './merge.js';
export default merge(lessons, practice, exam, project);
