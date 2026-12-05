import { ChapterDefinition } from './types';
import { CHAPTER_0 } from './ch0';
import { CHAPTER_1 } from './ch1';
import { CHAPTER_2 } from './ch2';
import { CHAPTER_3 } from './ch3';
import { CHAPTER_4 } from './ch4';
import { CHAPTER_5 } from './ch5';
import { CHAPTER_6 } from './ch6';

export const CHAPTERS: ChapterDefinition[] = [
  CHAPTER_0,
  CHAPTER_1,
  CHAPTER_2,
  CHAPTER_3,
  CHAPTER_4,
  CHAPTER_5,
  CHAPTER_6,
];

export function getChapterById(chapterId: string): ChapterDefinition {
  return CHAPTERS.find((c) => c.id === chapterId) ?? CHAPTERS[0];
}
