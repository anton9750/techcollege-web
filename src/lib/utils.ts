import { DATA } from '../data';
import type { AppState, Course, LessonData } from '../types';

/* ------------------------------ dates ------------------------------ */

export function todayKey(d: Date = new Date()): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

/** Days from a → b (b - a), using local-noon dates to avoid DST drift. */
export function dayDiff(a: string, b: string): number {
  const da = new Date(`${a}T12:00:00`).getTime();
  const db = new Date(`${b}T12:00:00`).getTime();
  return Math.round((db - da) / 86400000);
}

/* ---------------------------- randomness ---------------------------- */

/** Deterministic PRNG (FNV-1a hash + xorshift), identical to the original app. */
export function seededRand(seedStr: string): () => number {
  let h = 2166136261;
  for (let i = 0; i < seedStr.length; i++) {
    h ^= seedStr.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822519);
    h ^= h >>> 13;
    return ((h >>> 0) % 100000) / 100000;
  };
}

export function shuffle<T>(arr: readonly T[], rand: () => number): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    const t = a[i];
    a[i] = a[j];
    a[j] = t;
  }
  return a;
}

/* --------------------------- courses/lessons --------------------------- */

export const LANG_BY_COURSE: Record<string, string> = {
  html: 'HTML', css: 'CSS', js: 'JavaScript', ts: 'TypeScript', scss: 'SCSS',
  cssmodules: 'CSS', tailwind: 'HTML + Tailwind', styled: 'React (Styled Components)',
  react: 'React (JSX)', router: 'React Router', hooks: 'React Hooks', api: 'JavaScript',
  programming: 'JavaScript', forms: 'React', storage: 'JavaScript', uiux: 'Design',
  tools: 'Terminal / Git', architecture: 'TypeScript', python: 'Python', csharp: 'C#',
  cpp: 'C++', java: 'Java', php: 'PHP', sql: 'SQL', nodejs: 'Node.js', json: 'JSON',
  bash: 'Bash', a11y: 'HTML', performance: 'Web', seo: 'HTML', pwa: 'JavaScript',
  testing: 'TypeScript',
};

export function courseById(id: string | null | undefined): Course | undefined {
  if (!id) return undefined;
  return DATA.courses.find((c) => c.id === id);
}

export function lessonKey(courseId: string, idx: number): string {
  return `${courseId}:${idx}`;
}

export function lessonData(course: Course, idx: number): LessonData {
  const L = course.lessons[idx] ?? ['', '', ''];
  return {
    title: course.topics[idx] ?? '',
    def: L[0],
    code: L[1],
    mistake: L[2],
    lang: LANG_BY_COURSE[course.id] ?? 'Code',
    idx,
  };
}

export function courseCompletedCount(state: AppState, course: Course): number {
  let n = 0;
  for (let i = 0; i < course.topics.length; i++) {
    if (state.completed[lessonKey(course.id, i)]) n++;
  }
  return n;
}

export function courseProgress(state: AppState, course: Course): number {
  return Math.round((100 * courseCompletedCount(state, course)) / course.topics.length);
}

export function completedCourses(state: AppState): Course[] {
  return DATA.courses.filter((c) => courseCompletedCount(state, c) >= c.topics.length);
}

/* ------------------------------ levels ------------------------------ */

export interface LevelInfo {
  level: number;
  title: string;
  cur: number;
  next: number | null;
  pct: number;
  into: number;
  span: number;
}

/** Cumulative XP needed to reach `level` (level >= 1). */
export function xpForLevel(level: number): number {
  if (level <= 1) return 0;
  return Math.round((100 * (level - 1) * level) / 2);
}

export function levelFromXP(xp: number): number {
  let lvl = 1;
  while (lvl < 30 && xp >= xpForLevel(lvl + 1)) lvl++;
  return lvl;
}

export function levelInfo(xp: number): LevelInfo {
  const lvl = levelFromXP(xp);
  const cur = xpForLevel(lvl);
  const next = lvl >= 30 ? null : xpForLevel(lvl + 1);
  const pct = next ? Math.min(100, Math.round((100 * (xp - cur)) / (next - cur))) : 100;
  return {
    level: lvl,
    title: DATA.levelTitles[Math.min(lvl - 1, 29)],
    cur,
    next,
    pct,
    into: xp - cur,
    span: next ? next - cur : 0,
  };
}

/* ------------------------ syntax highlighting ------------------------ */

function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string);
}

/**
 * Tiny safe highlighter (same token approach as the original app):
 * escape first, then wrap comments/strings/numbers/keywords/functions.
 * Returns an HTML string safe for dangerouslySetInnerHTML.
 */
export function highlightCode(code: string): string {
  const KEYWORDS =
    /\b(const|let|var|function|return|if|else|for|while|do|switch|case|break|continue|new|class|extends|import|from|export|default|async|await|try|catch|finally|throw|typeof|instanceof|in|of|interface|type|enum|public|private|protected|static|void|null|undefined|true|false|this|print|def|lambda|True|False|None|and|or|not|pass|raise|with|as|int|float|double|bool|boolean|string|char|long|short|byte|decimal|using|namespace|include|package|throws|final|abstract|implements|super|func|go|defer|echo|foreach|endforeach|endif|endwhile)\b/g;
  const tokens: string[] = [];
  const hold = (html: string): string => {
    tokens.push(html);
    return `\u0001${tokens.length - 1}\u0002`;
  };
  let s = escapeHtml(code);
  s = s.replace(/(&lt;!--[\s\S]*?--&gt;)|(\/\/[^\n]*)|(\/\*[\s\S]*?\*\/)|((?:^|\n)\s*#[^\n]*)/g, (m) =>
    hold(`<span class="tok-c">${m}</span>`),
  );
  s = s.replace(/(&quot;(?:\\.|[^&]|&(?!quot;))*?&quot;|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`)/g, (m) =>
    hold(`<span class="tok-s">${m}</span>`),
  );
  s = s.replace(/\b(\d[\d_]*(\.\d+)?([eE][+-]?\d+)?)\b/g, (m) => hold(`<span class="tok-n">${m}</span>`));
  s = s.replace(KEYWORDS, '<span class="tok-k">$1</span>');
  s = s.replace(/\b([A-Za-z_$][\w$]*)\s*(?=\()/g, '<span class="tok-f">$1</span>');
  s = s.replace(/\u0001(\d+)\u0002/g, (_m, i: string) => tokens[Number(i)]);
  return s;
}

/* ------------------------- lesson line explain ------------------------- */

export function lineExplain(line: string): string {
  const t = line.trim();
  if (!t) return 'Blank line (keeps the code readable).';
  if (/^\s*(\/\/|#|\/\*|<!--)/.test(line)) return 'Comment — explains the code for humans; ignored by the machine.';
  if (/^\s*(import|export|from)\b/.test(t)) return 'Loads or exposes code so other files can use it (modules).';
  if (/^\s*(const|let|var|int|float|double|string|bool|decimal|char|long|auto)\b/.test(t) && /=/.test(t))
    return 'Declares a variable and stores a value in it.';
  if (/^\s*function\b|=>|\bdef\s|\bfunc\s/.test(t)) return 'Defines a reusable function.';
  if (/^\s*return\b/.test(t)) return 'Returns a value from the function to the caller.';
  if (/^\s*(if|else|for|while|switch|case)\b/.test(t)) return 'Control flow: decides which code runs / repeats it.';
  if (/console\.log|System\.out|print\(|echo\s/.test(t)) return 'Prints output (debugging, demos, console exercises).';
  if (/^<(\/?)(html|head|body|main|header|footer|nav|section|article|div|form|table|ul|ol|figure|button|input)\b/.test(t))
    return 'Structural HTML element (page skeleton / landmark).';
  if (/^<\//.test(t)) return 'Closes an HTML element.';
  if (/^</.test(t)) return 'HTML markup element/content.';
  if (/\{|\}/.test(t) && t.length < 40) return 'Block boundary (grouping statements).';
  if (/^[.#\w\[]/.test(t) && /:/.test(t)) return 'CSS rule/declaration: property: value.';
  if (/@media|@mixin|@include|@use|@import/.test(t)) return 'SCSS directive (preprocessor instruction).';
  if (/addEventListener|onClick|onChange|onSubmit/.test(t)) return 'Event handling: reacts when the user interacts.';
  if (/useState|useEffect|useRef|useContext|useReducer/.test(t)) return 'React hook: state/effect logic inside a component.';
  if (/fetch\(|await\s/.test(t)) return 'Asynchronous operation (waits without blocking the UI).';
  if (/=>|map\(|filter\(|reduce\(|forEach\(/.test(t)) return 'Higher-order operation (transform/iterate a collection).';
  if (/^[\w.]+\s*\(/.test(t)) return 'Calls a function/method.';
  if (/=\s*[^=]/.test(t)) return 'Assignment/update of a value.';
  return 'Part of the example — read it in context with the explanation above.';
}

/** [Danish term, English term] pairs shown on lesson pages when relevant. */
export const DA_TERMS: Array<[string, string]> = [
  ['Komponent', 'Component'], ['Tilstand', 'State'], ['Egenskaber', 'Props'],
  ['Hændelseshåndtering', 'Event Handling'], ['Funktion', 'Function'], ['Objekt', 'Object'],
  ['Array', 'Array'], ['Streng', 'String'], ['Tal', 'Number'], ['Sand/falsk', 'Boolean'],
  ['Betingelse', 'Condition'], ['Løkke', 'Loop'], ['Hændelse', 'Event'], ['API-kald', 'API Call'],
  ['Variabel', 'Variable'], ['Konstant', 'Constant'], ['Klasse', 'Class'], ['Metode', 'Method'],
  ['Nøgle', 'Key'], ['Værdi', 'Value'],
];

/* ------------------------------ misc ------------------------------ */

export function slugify(s: string): string {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function formatDate(ts: number): string {
  return new Date(ts).toLocaleDateString();
}

export function levelClass(lvl: string): 'blue' | 'purple' | 'amber' {
  return lvl === 'Beginner' ? 'blue' : lvl === 'Intermediate' ? 'purple' : 'amber';
}
