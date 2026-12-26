import lessons from '../lessons/level-1.js';
import { practice, exam, project } from '../practice/t1.js';
import { merge } from './merge.js';

export default merge(lessons, practice, exam, project);
