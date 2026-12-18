/* ------------------------------------------------------------------ */
/* TechCollege Web — shared TypeScript types                          */
/* ------------------------------------------------------------------ */

/** One lesson's content: [definition/explanation, code example, common mistake]. */
export type LessonTuple = [definition: string, code: string, mistake: string];

/** Hand-written quiz question: [question, options, correctIndex, explanation]. */
export type HandwrittenQuestion = [question: string, options: string[], correctIndex: number, why: string];

export interface Course {
  id: string;
  title: string;
  cat: string;
  icon: string;
  color: string;
  lvl: 'Beginner' | 'Intermediate' | 'Advanced';
  hours: number;
  desc: string;
  topics: string[];
  lessons: LessonTuple[];
  /** Optional hand-written quiz extras, keyed by 1-based lesson number. */
  hq?: Record<string, HandwrittenQuestion[]>;
}

export interface LessonData {
  title: string;
  def: string;
  code: string;
  mistake: string;
  lang: string;
  idx: number;
}

export type ChallengeKind = 'js' | 'html' | 'ts' | 'react' | 'py' | 'sql' | 'scss';

export interface ChallengeCheck {
  containsAll?: string[];
  excludes?: string[];
  outputIncludes?: string[];
  outputExcludes?: string[];
  type?: string;
}

export interface Challenge {
  id: string;
  title: string;
  cat: string;
  lvl: 'Beginner' | 'Intermediate' | 'Advanced';
  xp: number;
  kind: ChallengeKind;
  desc: string;
  req: string[];
  starter: string;
  solution: string;
  hints: string[];
  check: ChallengeCheck;
}

export interface FunctionEntry {
  name: string;
  cat: string;
  lang: string;
  desc: string;
  syntax: string;
  params: string;
  ret: string;
  example: string;
  output: string;
  use: string;
  mistake: string;
}

export interface KbEntry {
  title: string;
  cat: string;
  def: string;
  whenUse: string;
  syntax: string;
  example: string;
  explain: string;
  mistake: string;
  related: string;
}

export interface Project {
  id: string;
  title: string;
  lvl: 'Beginner' | 'Intermediate' | 'Advanced';
  xp: number;
  tech: string[];
  desc: string;
  objectives: string[];
  steps: string[];
  checklist: string[];
}

export interface Achievement {
  id: string;
  icon: string;
  title: string;
  desc: string;
}

export interface LearningPath {
  name: string;
  desc: string;
  steps: string[];
}

export interface DailyMission {
  text: string;
  metric: string;
  target: number;
  xp: number;
}

export interface TechCollegeData {
  courses: Course[];
  challenges: Challenge[];
  functions: FunctionEntry[];
  kb: KbEntry[];
  projects: Project[];
  achievements: Achievement[];
  paths: LearningPath[];
  missionsPool: DailyMission[];
  levelTitles: string[];
}

/* ------------------------- persisted app state ------------------------- */

export interface Note {
  id: string;
  title: string;
  body: string;
  cat: string;
  tags: string[];
  pinned: boolean;
  lesson: string | null;
  courseId: string | null;
  created: number;
  updated: number;
}

export interface Snippet {
  id: string;
  title: string;
  code: string;
  lang: string;
  courseId: string | null;
  created: number;
}

export interface StudyTask {
  id: string;
  text: string;
  done: boolean;
}

export interface ActivityDay {
  xp: number;
  lessons: number;
  min: number;
}

export interface TodayStats {
  date: string;
  lessons: number;
  quizPass: number;
  quizTotal: number;
  challenges: number;
  xpToday: number;
  notes: number;
  codelab: number;
  studyMin: number;
  projects: number;
  snippets: number;
  perfectQuiz: number;
  claimed: string[];
}

export interface ExamRecord {
  score: number;
  lastScore?: number;
  passed: boolean;
  attempts: number;
  at: number;
}

export interface ExamHistoryEntry {
  courseId: string;
  score: number;
  passed: boolean;
  at: number;
}

export interface ChallengeAttempt {
  code: string;
  at: number;
  passed: boolean;
  tries: number;
}

export interface ProjectProgress {
  checks: Record<string, boolean>;
  done: boolean;
}

export interface AppNotification {
  title: string;
  body: string;
  at: number;
  read: boolean;
}

export interface StreakState {
  count: number;
  longest: number;
  last: string | null;
}

export interface AppState {
  v: number;
  username: string;
  avatar: string;
  xp: number;
  xpEver: number;
  completed: Record<string, { at: number }>;
  quizBest: Record<string, number>;
  quizAwarded: Record<string, boolean>;
  lessonAwarded: Record<string, boolean>;
  exerciseDone: Record<string, boolean>;
  exams: Record<string, ExamRecord>;
  examHistory: ExamHistoryEntry[];
  challengesDone: Record<string, { at: number }>;
  challengeAttempts: Record<string, ChallengeAttempt>;
  notes: Note[];
  snippets: Snippet[];
  bookmarks: string[];
  projects: Record<string, ProjectProgress>;
  achievements: Record<string, number>;
  notifications: AppNotification[];
  notifReadAt: number;
  streak: StreakState;
  activity: Record<string, ActivityDay>;
  today: TodayStats;
  studyTasks: { daily: StudyTask[]; weekly: StudyTask[]; dailyDate?: string };
  pomoSessions: number;
  codelabRuns: number;
  weakTopics: Record<string, number>;
  lastLesson: { courseId: string; idx: number } | null;
  settings: { theme: 'dark' | 'light' };
  examPrepRuns?: Record<string, number>;
  examPrepPassed?: Record<string, boolean>;
}

/* ------------------------------ quiz types ----------------------------- */

export interface QuizOption {
  letter: string;
  text: string;
  correct: boolean;
  code?: boolean;
}

export interface QuizQuestion {
  q: string;
  options: QuizOption[];
  why: string;
  /** Set for exam-prep mock questions so misses can feed the weak-topic tracker. */
  lessonKey?: string;
}
