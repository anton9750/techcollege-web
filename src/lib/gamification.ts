import { DATA } from '../data';
import type { AppState, DailyMission, TodayStats } from '../types';
import {
  completedCourses,
  courseById,
  courseCompletedCount,
  dayDiff,
  levelFromXP,
  todayKey,
} from './utils';

export const LS_KEY = 'techcollege-web-v1';
export const LAB_KEY = 'techcollege-web-codelab-v1';
/* Legacy keys from the FlowNest era — read as a fallback so old progress still loads. */
export const LEGACY_LS_KEY = 'flownest-academy-v1';
export const LEGACY_LAB_KEY = 'flownest-codelab-v1';

export function readLocal(key: string, legacyKey?: string): string | null {
  try {
    return localStorage.getItem(key) ?? (legacyKey ? localStorage.getItem(legacyKey) : null);
  } catch {
    return null;
  }
}

export function removeLocal(...keys: string[]): void {
  try {
    keys.forEach((k) => localStorage.removeItem(k));
  } catch {
    /* ignore */
  }
}

export type TodayMetric =
  | 'lessons' | 'quizPass' | 'quizTotal' | 'challenges' | 'xpToday' | 'notes'
  | 'codelab' | 'studyMin' | 'projects' | 'snippets' | 'perfectQuiz';

export interface GameEvent {
  /** Toast kind → toast colour; 'notif' instead creates a notification. */
  kind: 'toast' | 'notif';
  tone?: 'green' | 'amber' | '';
  text: string;
  title?: string;
  body?: string;
}

/* ------------------------------ defaults ------------------------------ */

export function defaultToday(): TodayStats {
  return {
    date: todayKey(),
    lessons: 0,
    quizPass: 0,
    quizTotal: 0,
    challenges: 0,
    xpToday: 0,
    notes: 0,
    codelab: 0,
    studyMin: 0,
    projects: 0,
    snippets: 0,
    perfectQuiz: 0,
    claimed: [],
  };
}

export function defaultState(): AppState {
  return {
    v: 1,
    username: 'Web Developer',
    avatar: '🧑‍💻',
    xp: 0,
    xpEver: 0,
    completed: {},
    quizBest: {},
    quizAwarded: {},
    lessonAwarded: {},
    exerciseDone: {},
    exams: {},
    examHistory: [],
    challengesDone: {},
    challengeAttempts: {},
    notes: [],
    snippets: [],
    bookmarks: [],
    projects: {},
    achievements: {},
    notifications: [],
    notifReadAt: 0,
    streak: { count: 0, longest: 0, last: null },
    activity: {},
    today: defaultToday(),
    studyTasks: { daily: [], weekly: [] },
    pomoSessions: 0,
    codelabRuns: 0,
    weakTopics: {},
    lastLesson: null,
    settings: { theme: 'dark' },
    examPrepRuns: {},
    examPrepPassed: {},
  };
}

export function normalizeState(parsed: unknown): AppState {
  const base = defaultState();
  if (!parsed || typeof parsed !== 'object') return base;
  const p = parsed as Partial<AppState>;
  const merged: AppState = { ...base, ...p };
  merged.today = { ...base.today, ...(p.today ?? {}) };
  if (merged.today.date !== todayKey()) {
    merged.today = defaultToday();
  }
  merged.streak = { ...base.streak, ...(p.streak ?? {}) };
  merged.settings = { ...base.settings, ...(p.settings ?? {}) };
  merged.studyTasks = { daily: [], weekly: [], ...(p.studyTasks ?? {}) };
  merged.completed = p.completed ?? {};
  merged.quizBest = p.quizBest ?? {};
  merged.quizAwarded = p.quizAwarded ?? {};
  merged.lessonAwarded = p.lessonAwarded ?? {};
  merged.exerciseDone = p.exerciseDone ?? {};
  merged.exams = p.exams ?? {};
  merged.examHistory = p.examHistory ?? [];
  merged.challengesDone = p.challengesDone ?? {};
  merged.challengeAttempts = p.challengeAttempts ?? {};
  merged.notes = p.notes ?? [];
  merged.snippets = p.snippets ?? [];
  merged.bookmarks = p.bookmarks ?? [];
  merged.projects = p.projects ?? {};
  merged.achievements = p.achievements ?? {};
  merged.notifications = p.notifications ?? [];
  merged.activity = p.activity ?? {};
  merged.weakTopics = p.weakTopics ?? {};
  merged.examPrepRuns = p.examPrepRuns ?? {};
  merged.examPrepPassed = p.examPrepPassed ?? {};
  return merged;
}

export function cloneState(s: AppState): AppState {
  return JSON.parse(JSON.stringify(s)) as AppState;
}

/* --------------------------- streak / activity --------------------------- */

export function touchStreak(s: AppState): void {
  const tk = todayKey();
  if (s.streak.last === tk) {
    if (!s.activity[tk]) s.activity[tk] = { xp: 0, lessons: 0, min: 0 };
    return;
  }
  if (s.streak.last && dayDiff(s.streak.last, tk) === 1) {
    s.streak.count++;
  } else {
    s.streak.count = 1;
  }
  s.streak.last = tk;
  if (s.streak.count > s.streak.longest) s.streak.longest = s.streak.count;
  if (!s.activity[tk]) s.activity[tk] = { xp: 0, lessons: 0, min: 0 };
}

export function addActivity(s: AppState, xpAmt: number, opts?: { lesson?: boolean; min?: number }): void {
  const tk = todayKey();
  if (!s.activity[tk]) s.activity[tk] = { xp: 0, lessons: 0, min: 0 };
  s.activity[tk].xp += xpAmt;
  if (opts?.lesson) s.activity[tk].lessons++;
  if (opts?.min) s.activity[tk].min += opts.min;
}

export function bumpToday(s: AppState, metric: TodayMetric, by = 1): void {
  if (s.today.date !== todayKey()) s.today = defaultToday();
  s.today[metric] = (s.today[metric] ?? 0) + by;
  touchStreak(s);
}

/* ------------------------------- missions ------------------------------- */

export function dailyMissions(): DailyMission[] {
  const tk = todayKey();
  const days = Math.floor(new Date(`${tk}T12:00:00`).getTime() / 86400000);
  const pool = DATA.missionsPool;
  const picks: DailyMission[] = [];
  const seen = new Set<number>();
  let seed = days;
  while (picks.length < 3) {
    const i = Math.abs(seed * 7 + picks.length * 3) % pool.length;
    if (!seen.has(i)) {
      seen.add(i);
      picks.push(pool[i]);
    }
    seed++;
  }
  return picks;
}

export function missionProgress(s: AppState, m: DailyMission): number {
  const v = (s.today as unknown as Record<string, unknown>)[m.metric];
  return Math.min(typeof v === 'number' ? v : 0, m.target);
}

function collectMissions(s: AppState, events: GameEvent[]): void {
  for (const m of dailyMissions()) {
    const v = (s.today as unknown as Record<string, unknown>)[m.metric];
    const val = typeof v === 'number' ? v : 0;
    if (val >= m.target && !s.today.claimed.includes(m.text)) {
      s.today.claimed.push(m.text);
      s.xp += m.xp;
      s.xpEver += m.xp;
      s.today.xpToday += m.xp;
      addActivity(s, m.xp);
      events.push({ kind: 'toast', tone: 'amber', text: `🎯 Daily mission complete: ${m.text} +${m.xp} XP` });
      events.push({ kind: 'notif', title: '🎯 Mission complete', body: `${m.text} (+${m.xp} XP)` });
    }
  }
}

/* ----------------------------- achievements ----------------------------- */

function achievementMet(s: AppState, id: string): boolean {
  const doneIn = (courseId: string): number => {
    const c = courseById(courseId);
    return c ? courseCompletedCount(s, c) : 0;
  };
  switch (id) {
    case 'first-lesson': return Object.keys(s.completed).length >= 1;
    case 'first-quiz': return Object.keys(s.quizBest).length >= 1;
    case 'quiz-perfect': return Object.values(s.quizBest).some((v) => v >= 100);
    case 'quiz-champion': return Object.values(s.quizBest).filter((v) => v >= 100).length >= 5;
    case 'html-hero': return doneIn('html') >= 15;
    case 'css-architect': return doneIn('css') >= 15;
    case 'js-explorer': return doneIn('js') >= 15;
    case 'react-builder': return doneIn('react') >= 15;
    case 'ts-master': return doneIn('ts') >= 15;
    case 'api-specialist': return doneIn('api') >= 15;
    case 'course-1': return completedCourses(s).length >= 1;
    case 'course-5': return completedCourses(s).length >= 5;
    case 'fullstack-10': return completedCourses(s).length >= 10;
    case 'exam-1': return Object.keys(s.exams).length >= 1;
    case 'exam-perfect': return Object.values(s.exams).some((e) => e.score >= 100);
    case 'challenge-1': return Object.keys(s.challengesDone).length >= 1;
    case 'challenge-25': return Object.keys(s.challengesDone).length >= 25;
    case 'project-1': return Object.values(s.projects).filter((p) => p.done).length >= 1;
    case 'project-5': return Object.values(s.projects).filter((p) => p.done).length >= 5;
    case 'notes-10': return s.notes.length >= 10;
    case 'snippets-10': return s.snippets.length >= 10;
    case 'xp-1000': return s.xpEver >= 1000;
    case 'xp-5000': return s.xpEver >= 5000;
    case 'level-10': return levelFromXP(s.xp) >= 10;
    case 'streak-7': return s.streak.longest >= 7;
    case 'streak-30': return s.streak.longest >= 30;
    case 'pomo-1': return s.pomoSessions >= 1;
    case 'codelab-1': return s.codelabRuns >= 1;
    default: return false;
  }
}

export function collectAchievements(s: AppState, events: GameEvent[]): void {
  for (const a of DATA.achievements) {
    if (!s.achievements[a.id] && achievementMet(s, a.id)) {
      s.achievements[a.id] = Date.now();
      events.push({ kind: 'toast', tone: 'amber', text: `🏆 Achievement unlocked: ${a.title}` });
      events.push({ kind: 'notif', title: `🏆 ${a.title}`, body: a.desc });
    }
  }
}

/* ---------------------------------- XP ---------------------------------- */

/**
 * Mutates the draft state to award XP (including level-up, mission and
 * achievement side-effects) and returns the events the store should surface.
 */
export function applyAddXP(s: AppState, amount: number, label?: string): GameEvent[] {
  const events: GameEvent[] = [];
  const before = levelFromXP(s.xp);
  if (s.today.date !== todayKey()) s.today = defaultToday();
  s.xp += amount;
  s.xpEver += amount;
  s.today.xpToday += amount;
  addActivity(s, amount);
  touchStreak(s);
  const after = levelFromXP(s.xp);
  if (label) events.push({ kind: 'toast', tone: 'green', text: `+${amount} XP — ${label}` });
  if (after > before) {
    const title = DATA.levelTitles[Math.min(after - 1, 29)];
    events.push({ kind: 'toast', tone: 'amber', text: `🎉 Level up! You reached Level ${after}: ${title}` });
    events.push({ kind: 'notif', title: '🎉 Level up!', body: `You reached Level ${after} — ${title}` });
  }
  collectMissions(s, events);
  collectAchievements(s, events);
  return events;
}

export function pushNotification(s: AppState, title: string, body: string): void {
  s.notifications.unshift({ title, body, at: Date.now(), read: false });
  s.notifications = s.notifications.slice(0, 30);
}
