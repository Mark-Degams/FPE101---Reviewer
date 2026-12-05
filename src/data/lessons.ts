import { Lesson } from '../types/study';
import { MODULE_3_LESSONS } from './lessonsMod3';
import { MODULE_4_LESSONS } from './lessonsMod4';
import { MODULE_5_LESSONS } from './lessonsMod5';

export const LESSONS: Lesson[] = [
  ...MODULE_3_LESSONS,
  ...MODULE_4_LESSONS,
  ...MODULE_5_LESSONS,
];
