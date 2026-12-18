import type { Course, QuizQuestion } from '../types';
import { courseById, lessonData, lessonKey, seededRand, shuffle } from './utils';

const LETTERS = ['A', 'B', 'C', 'D'];

function makeQuestion(
  rand: () => number,
  q: string,
  options: string[],
  correctIdx: number,
  why: string,
  codeOpt?: boolean[],
): QuizQuestion {
  const opts = options.map((text, i) => ({
    text,
    correct: i === correctIdx,
    code: codeOpt ? codeOpt[i] : undefined,
  }));
  const order = shuffle(opts.map((_, i) => i), rand);
  return {
    q,
    options: order.map((oi, pos) => ({
      letter: LETTERS[pos],
      text: opts[oi].text,
      correct: opts[oi].correct,
      code: opts[oi].code,
    })),
    why,
  };
}

function otherIndexes(course: Course, idx: number, rand: () => number, n: number): number[] {
  const pool: number[] = [];
  for (let i = 0; i < course.topics.length; i++) if (i !== idx) pool.push(i);
  return shuffle(pool, rand).slice(0, n);
}

/**
 * Builds the knowledge-check quiz for one lesson: hand-written extras first
 * (JavaScript course), then 5 generated questions derived from the lesson's
 * definition, code and common mistake. Seeded per lesson → stable per retry.
 */
export function quizFor(course: Course, idx: number): QuizQuestion[] {
  const rand = seededRand(`${course.id}:${idx}:quiz-v2`);
  const L = lessonData(course, idx);
  const others = otherIndexes(course, idx, rand, 3);
  const oDef = others.map((i) => lessonData(course, i).def);
  const oMis = others.map((i) => lessonData(course, i).mistake);
  const oCode = others.map((i) => lessonData(course, i).code);
  const oTitle = others.map((i) => lessonData(course, i).title);
  const qs: QuizQuestion[] = [];

  const hq = course.hq?.[String(idx + 1)];
  if (hq) {
    for (const h of hq) {
      qs.push(makeQuestion(rand, h[0], h[1], h[2], h[3]));
    }
  }

  qs.push(
    makeQuestion(rand, `What is the main idea of “${L.title}”?`, [L.def, ...oDef], 0, L.def),
    makeQuestion(
      rand,
      `Which concept does this describe?\n“${L.def}”`,
      [L.title, ...oTitle],
      0,
      `“${L.title}” is the concept described: ${L.def}`,
    ),
    makeQuestion(
      rand,
      `Which is a COMMON MISTAKE when working with “${L.title}”?`,
      [L.mistake, ...oMis],
      0,
      L.mistake,
    ),
    makeQuestion(
      rand,
      `Which code belongs to the lesson “${L.title}”?`,
      [L.code, ...oCode],
      0,
      `From the lesson example for ${L.title}:\n${L.code}`,
      [true, true, true, true],
    ),
    makeQuestion(
      rand,
      `A student is working on “${L.title}”. Which approach is correct?`,
      [L.def, ...oDef],
      0,
      `Correct approach: ${L.def}`,
    ),
  );
  return qs;
}

/** Final course exam: one generated question per lesson, deterministically shuffled. */
export function buildExam(course: Course, attempts: number): QuizQuestion[] {
  const rand = seededRand(`${course.id}:exam:${attempts}:v1`);
  const qs: QuizQuestion[] = [];
  for (let i = 0; i < course.topics.length; i++) {
    const all = quizFor(course, i);
    const pick = all[all.length - 1 - (i % 3)] ?? all[0];
    qs.push({ ...pick, lessonKey: lessonKey(course.id, i) });
  }
  return shuffle(qs, rand);
}

/* --------------------------- exam preparation --------------------------- */

export interface ExamCategory {
  id: string;
  name: string;
  courses: string[];
}

export const EXAM_CATEGORIES: ExamCategory[] = [
  { id: 'htmlcss', name: 'HTML and CSS', courses: ['html', 'css'] },
  { id: 'jsfund', name: 'JavaScript Fundamentals', courses: ['js', 'programming'] },
  { id: 'jsadv', name: 'JavaScript Advanced', courses: ['js', 'api'] },
  { id: 'ts', name: 'TypeScript', courses: ['ts'] },
  { id: 'react', name: 'React + Hooks + Router', courses: ['react', 'hooks', 'router'] },
  { id: 'api', name: 'API Integration', courses: ['api', 'storage'] },
  { id: 'forms', name: 'Forms and Validation', courses: ['forms'] },
  { id: 'styling', name: 'Styling Systems', courses: ['scss', 'cssmodules', 'tailwind', 'styled'] },
  { id: 'arch', name: 'Architecture + UX + A11y', courses: ['architecture', 'uiux', 'a11y', 'tools'] },
];

/** 12-question randomized topic mock exam. Each question knows its source lesson. */
export function buildMockExam(cat: ExamCategory, runNo: number, seedSuffix: string): QuizQuestion[] {
  const rand = seededRand(`prep:${cat.id}:${runNo + 1}:${seedSuffix}`);
  const pool: QuizQuestion[] = [];
  for (const cid of cat.courses) {
    const c = courseById(cid);
    if (!c) continue;
    c.topics.forEach((_, i) => {
      const qs = quizFor(c, i);
      const pick = qs[qs.length - 1 - (i % 3)] ?? qs[0];
      pool.push({ ...pick, lessonKey: lessonKey(cid, i) });
    });
  }
  return shuffle(pool, rand).slice(0, 12);
}
