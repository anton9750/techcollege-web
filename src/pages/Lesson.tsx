import { useEffect, useMemo, useState, type ReactNode } from 'react';
import styled from 'styled-components';
import { useTechCollege } from '../lib/store';
import { addActivity, bumpToday } from '../lib/gamification';
import { buildExam, quizFor } from '../lib/quiz';
import { htmlDoc, runJS } from '../lib/runner';
import { navigate } from '../lib/router';
import {
  DA_TERMS,
  courseById,
  courseCompletedCount,
  courseProgress,
  lessonData,
  lessonKey,
  lineExplain,
} from '../lib/utils';
import {
  Button,
  Callout,
  Card,
  Chip,
  CodeBlock,
  CodeEditor,
  ConsoleBox,
  EmptyState,
  LinkButton,
  PreviewFrame,
  ProgressBar,
  Row,
  Spread,
  Textarea,
} from '../components/ui';
import { Quiz } from '../components/Quiz';

/* ------------------------------- styled ------------------------------- */

const LessonLayout = styled.div`
  display: grid;
  grid-template-columns: 260px minmax(0, 1fr) 270px;
  gap: 18px;
  align-items: start;

  @media (max-width: 1180px) {
    grid-template-columns: 230px minmax(0, 1fr);
  }
  @media (max-width: 900px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const SideSticky = styled.div`
  position: sticky;
  top: 76px;
  max-height: calc(100vh - 92px);
  overflow: auto;
`;

const LessonLeft = styled(Card)<{ $open?: boolean }>`
  @media (max-width: 1180px) {
    /* right rail hidden instead */
  }
  @media (max-width: 900px) {
    display: ${({ $open }) => ($open ? 'block' : 'none')};
    ${({ $open }) =>
      $open &&
      `
      position: fixed;
      inset: 76px auto 0 0;
      width: 280px;
      z-index: 300;
      overflow: auto;
      `}
  }
`;

const LessonRight = styled.aside`
  display: flex;
  flex-direction: column;
  gap: 16px;

  @media (max-width: 1180px) {
    display: none;
  }
`;

const LessonNavItem = styled.a<{ $active?: boolean }>`
  display: flex;
  gap: 9px;
  align-items: center;
  padding: 8px 10px;
  border-radius: 9px;
  color: ${({ theme }) => theme.muted};
  text-decoration: none;
  font-size: 13.5px;
  font-weight: 600;
  background: ${({ $active }) => ($active ? '#2E2156' : 'transparent')};
  border: 1px solid ${({ $active }) => ($active ? '#4C3A8A' : 'transparent')};

  &:hover {
    background: ${({ theme }) => theme.card};
    color: ${({ theme }) => theme.text};
  }

  .ck {
    margin-left: auto;
    color: ${({ theme }) => theme.green};
    font-weight: 800;
  }
`;

const TocItem = styled.a`
  display: block;
  color: ${({ theme }) => theme.muted};
  text-decoration: none;
  font-size: 13px;
  padding: 4px 0;
  cursor: pointer;

  &:hover {
    color: ${({ theme }) => theme.purple2};
  }
`;

const LessonArticle = styled(Card)`
  h2 {
    font-size: 24px;
    margin: 0 0 4px;
    letter-spacing: -0.02em;
  }
  h3 {
    font-size: 17px;
    margin: 26px 0 8px;
  }
  p {
    color: ${({ theme }) => (theme.mode === 'light' ? '#334155' : '#CBD5E1')};
  }
`;

const ObjList = styled.ul`
  margin: 8px 0;
  padding-left: 20px;
  color: ${({ theme }) => (theme.mode === 'light' ? '#334155' : '#CBD5E1')};
`;

const LineExplain = styled.div`
  display: grid;
  gap: 6px;
  margin: 10px 0;

  .le {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.2fr);
    gap: 12px;
    background: ${({ theme }) => theme.bg2};
    border: 1px solid ${({ theme }) => theme.border};
    border-radius: 10px;
    padding: 9px 13px;
    font-size: 13px;

    @media (max-width: 560px) {
      grid-template-columns: 1fr;
    }
  }

  code {
    font-family: ui-monospace, Consolas, monospace;
    color: #7dd3fc;
    font-size: 12.5px;
    word-break: break-all;
  }

  .why {
    color: ${({ theme }) => theme.muted};
  }
`;

const CertBox = styled.div`
  background: linear-gradient(150deg, #1e1b4b, #082f49);
  border: 2px solid ${({ theme }) => theme.amber};
  border-radius: 18px;
  padding: 34px;
  text-align: center;
  color: #fff;
  margin-top: 18px;
`;

/* -------------------------------- lesson -------------------------------- */

const TOC: Array<[string, string]> = [
  ['sec-learn', 'What will you learn'],
  ['sec-why', 'Why it matters'],
  ['sec-simple', 'Simple explanation'],
  ['sec-detail', 'Detailed explanation'],
  ['sec-syntax', 'Syntax & example'],
  ['sec-lines', 'Line by line'],
  ['sec-mistakes', 'Common mistakes'],
  ['sec-exercise', 'Exercise'],
  ['sec-quiz', 'Knowledge check'],
  ['sec-summary', 'Summary'],
];

const RUNNABLE = new Set(['js', 'api', 'programming', 'html', 'css', 'tailwind']);

export function LessonPage({ courseId, idxStr }: { courseId: string; idxStr?: string }): ReactNode {
  const { state, update, addXP, toast, checkAchievementsNow } = useTechCollege();
  const course = courseById(courseId);
  const idx = Number.parseInt(idxStr ?? '0', 10);

  const [menuOpen, setMenuOpen] = useState(false);
  const [quickNote, setQuickNote] = useState('');
  const [exCode, setExCode] = useState('');
  const [exOut, setExOut] = useState<{ text: string; tone?: 'err' | 'ok' }>({ text: 'Output will appear here.' });
  const [exPreview, setExPreview] = useState<string | null>(null);
  const [exRanOk, setExRanOk] = useState(false);
  const [exInitializedFor, setExInitializedFor] = useState<string | null>(null);

  useEffect(() => {
    if (course && state.lastLesson && (state.lastLesson.courseId !== course.id || state.lastLesson.idx !== idx)) {
      update((s) => {
        s.lastLesson = { courseId: course.id, idx };
      });
    } else if (course && !state.lastLesson) {
      update((s) => {
        s.lastLesson = { courseId: course.id, idx };
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [courseId, idx]);

  const L = useMemo(() => (course ? lessonData(course, idx) : null), [course, idx]);
  const starter = useMemo(() => {
    if (!course || !L) return '';
    if (course.id === 'html' || course.id === 'css' || course.id === 'tailwind') return L.code;
    return `// Try modifying the example from the lesson:\n${L.code}`;
  }, [course, L]);

  const questions = useMemo(() => (course ? quizFor(course, idx) : []), [course, idx]);

  useEffect(() => {
    const key = `${courseId}:${idx}`;
    if (exInitializedFor !== key) {
      setExCode(starter);
      setExInitializedFor(key);
    }
  }, [courseId, idx, starter, exInitializedFor]);

  if (!course || !L || Number.isNaN(idx) || idx < 0 || idx >= course.topics.length) {
    return (
      <EmptyState>
        <div className="big">🧭</div>
        <h2>Lesson not found</h2>
        <LinkButton href="#/academy">Back to Academy</LinkButton>
      </EmptyState>
    );
  }

  const key = lessonKey(course.id, idx);
  const done = !!state.completed[key];
  const best = state.quizBest[key];
  const bookmarked = state.bookmarks.includes(key);
  const exerciseDone = !!state.exerciseDone[key];
  const pct = courseProgress(state, course);
  const runnable = RUNNABLE.has(course.id);

  const firstSentence = L.def.split(/(?<=[.!?])\s+/)[0] ?? L.def;
  const rest = L.def.slice(firstSentence.length).trim();
  const codeLines = L.code.split('\n').filter((x) => x.trim().length).slice(0, 14);
  const terms = DA_TERMS.filter((pair) =>
    `${L.title} ${L.def} ${L.code}`.toLowerCase().includes(pair[1].toLowerCase().split(' ')[0]),
  ).slice(0, 6);
  const courseNotes = state.notes.filter((n) => n.courseId === course.id || n.lesson === key).slice(0, 5);

  const saveSnippet = (): void => {
    update((s) => {
      s.snippets.unshift({
        id: 's' + Date.now(),
        title: `${L.title} (${course.title})`,
        code: L.code,
        lang: L.lang,
        courseId: course.id,
        created: Date.now(),
      });
      bumpToday(s, 'snippets');
    });
    toast('Snippet saved ✓ — find it in My Notes → Snippets.', 'green');
    checkAchievementsNow();
  };

  const onQuizSubmit = (scorePct: number): void => {
    let awarded = false;
    update((s) => {
      const prevBest = s.quizBest[key] ?? 0;
      if (scorePct > prevBest) s.quizBest[key] = scorePct;
      bumpToday(s, 'quizTotal');
      if (scorePct >= 60) {
        bumpToday(s, 'quizPass');
        if (scorePct >= 100) bumpToday(s, 'perfectQuiz');
        if (!s.quizAwarded[key]) {
          s.quizAwarded[key] = true;
          awarded = true;
        }
      } else {
        s.weakTopics[key] = (s.weakTopics[key] ?? 0) + 1;
      }
    });
    if (awarded) {
      addXP(25, `Quiz passed: ${L.title}`);
    } else if (scorePct >= 60) {
      toast(`Quiz passed again (${scorePct}%) — XP for this quiz already earned.`);
    } else {
      toast(`Quiz: ${scorePct}% — below 60%. Review the mistakes section and retry.`);
    }
    checkAchievementsNow();
  };

  const completeLesson = (): void => {
    if (done) return;
    let lessonAwardedNow = false;
    let courseBonus = false;
    update((s) => {
      s.completed[key] = { at: Date.now() };
      bumpToday(s, 'lessons');
      addActivity(s, 0, { lesson: true });
      if (!s.lessonAwarded[key]) {
        s.lessonAwarded[key] = true;
        lessonAwardedNow = true;
      }
      if (courseCompletedCount(s, course) >= course.topics.length) {
        const bonusKey = `courseBonus:${course.id}`;
        if (!s.lessonAwarded[bonusKey]) {
          s.lessonAwarded[bonusKey] = true;
          courseBonus = true;
        }
      }
    });
    if (lessonAwardedNow) addXP(50, `Lesson complete: ${L.title}`);
    if (courseBonus) {
      window.setTimeout(() => addXP(250, `Course complete: ${course.title} 🎓`), 350);
    }
    checkAchievementsNow();
  };

  const runExercise = async (): Promise<void> => {
    setExOut({ text: 'Running…' });
    setExPreview(null);
    if (course.id === 'html' || course.id === 'css' || course.id === 'tailwind') {
      setExPreview(htmlDoc(exCode));
      setExOut({ text: 'Rendered in the preview below.', tone: 'ok' });
      setExRanOk(true);
      return;
    }
    const r = await runJS(exCode);
    if (r.error) {
      setExOut({ text: `${r.logs ? r.logs + '\n' : ''}Error: ${r.error}`, tone: 'err' });
    } else {
      setExOut({ text: r.logs ? r.logs : 'Ran without errors (no output) ✓', tone: 'ok' });
      setExRanOk(true);
    }
  };

  const doneExercise = (): void => {
    if (exerciseDone) {
      toast('Exercise already counted for this lesson.');
      return;
    }
    update((s) => {
      s.exerciseDone[key] = true;
    });
    addXP(10, `Exercise done: ${L.title}`);
    checkAchievementsNow();
  };

  const saveQuickNote = (): void => {
    const txt = quickNote.trim();
    if (!txt) {
      toast('Write a quick note first.', 'amber');
      return;
    }
    update((s) => {
      s.notes.unshift({
        id: 'n' + Date.now(),
        title: `${L.title} — ${course.title}`,
        body: txt,
        cat: course.cat,
        tags: ['lesson'],
        pinned: false,
        lesson: key,
        courseId: course.id,
        created: Date.now(),
        updated: Date.now(),
      });
      bumpToday(s, 'notes');
    });
    toast('Note saved ✓ — find it in My Notes.', 'green');
    checkAchievementsNow();
    setQuickNote('');
  };

  const toggleBookmark = (): void => {
    const was = bookmarked;
    update((s) => {
      const i = s.bookmarks.indexOf(key);
      if (i >= 0) s.bookmarks.splice(i, 1);
      else s.bookmarks.push(key);
    });
    toast(was ? 'Bookmark removed.' : 'Lesson bookmarked 🔖');
  };

  const scrollTo = (id: string): void => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div>
      <Button type="button" $variant="ghost" $small onClick={() => setMenuOpen((v) => !v)} style={{ marginBottom: 10 }}>
        ☰ Chapters
      </Button>
      <LessonLayout>
        <LessonLeft $open={menuOpen}>
          <SideSticky>
            <Spread>
              <b>{course.title}</b>
            </Spread>
            <div style={{ margin: '10px 0' }}>
              <ProgressBar pct={pct} />
            </div>
            <div style={{ fontSize: 11.5, opacity: 0.75, marginBottom: 8 }}>
              {courseCompletedCount(state, course)}/15 · {pct}%
            </div>
            {course.topics.map((t, i) => {
              const d = !!state.completed[lessonKey(course.id, i)];
              return (
                <LessonNavItem key={i} href={`#/lesson/${course.id}/${i}`} $active={i === idx}>
                  <span>{d ? '✅' : `${i + 1}.`}</span>
                  <span style={{ flex: 1 }}>{t}</span>
                  {d && <span className="ck">✓</span>}
                </LessonNavItem>
              );
            })}
            <div style={{ marginTop: 12 }}>
              <LinkButton $variant="ghost" $small href={`#/course/${course.id}`}>
                Course overview
              </LinkButton>
            </div>
          </SideSticky>
        </LessonLeft>

        <LessonArticle>
          <p style={{ fontSize: 11.5, opacity: 0.75, margin: 0 }}>
            <a href="#/academy">Academy</a> / <a href={`#/course/${course.id}`}>{course.title}</a> / Lesson {idx + 1} of 15
          </p>
          <h2 id="sec-top">{L.title}</h2>
          <Row>
            <Chip $tone="purple">{course.cat}</Chip>
            <Chip $tone="blue">{L.lang}</Chip>
            {done && <Chip $tone="green">✓ Completed</Chip>}
            {best != null && <Chip $tone={best >= 60 ? 'green' : 'amber'}>Quiz best: {best}%</Chip>}
          </Row>

          <h3 id="sec-learn">1 · What will you learn?</h3>
          <ObjList>
            <li>
              Explain what <b>{L.title}</b> is, in your own words.
            </li>
            <li>{firstSentence.length < 170 ? firstSentence : `${L.title} — the core idea in ${course.title}`}</li>
            <li>Read, write and adapt the example code below.</li>
            <li>Avoid the classic mistake with this topic (see “Common mistakes”).</li>
          </ObjList>

          <h3 id="sec-why">2 · Why is this important?</h3>
          <p>
            {course.desc} “{L.title}” is a building block on that path — understanding it now makes later lessons (and
            real projects) markedly easier. Employers and exams alike expect you to be able to explain <i>why</i> you
            use a technique, not only <i>how</i>.
          </p>

          <h3 id="sec-simple">3 · Simple explanation</h3>
          <p>{firstSentence}</p>

          <h3 id="sec-detail">4 · Detailed explanation</h3>
          <p>{rest || L.def}</p>
          <p style={{ opacity: 0.85 }}>
            Keep this anchor in mind: <b>{L.title}</b> — {firstSentence}
          </p>

          <h3 id="sec-syntax">5 · Syntax &amp; example ({L.lang})</h3>
          <CodeBlock code={L.code} lang={L.lang} onSaveSnippet={saveSnippet} />

          <h3 id="sec-lines">6 · Line by line</h3>
          <LineExplain>
            {codeLines.map((cl, i) => (
              <div className="le" key={i}>
                <code>{cl}</code>
                <span className="why">{lineExplain(cl)}</span>
              </div>
            ))}
          </LineExplain>

          <h3 id="sec-mistakes">7 · Common mistakes</h3>
          <Callout $tone="red">
            ⚠️ <b>Watch out:</b> {L.mistake}
          </Callout>
          <Callout $tone="amber">
            💡 <b>Best practice:</b> when you use {L.title}, write the smallest correct version first, run/inspect it,
            then extend. Small verified steps beat big-bang code every time.
          </Callout>

          <h3 id="sec-exercise">8 · Practical exercise</h3>
          <p>
            Modify the example: change a value, add a line, or extend it with one new idea from this lesson.{' '}
            {runnable
              ? 'Run it in the editor below — JavaScript and web code execute in a sandbox; nothing runs in the main app.'
              : "This course's code is read-and-adapt practice: copy the example into your own project or the Code Lab and experiment there."}
          </p>
          {runnable ? (
            <>
              <CodeEditor value={exCode} onChange={setExCode} rows={8} ariaLabel="Lesson exercise code" />
              <Row style={{ marginTop: 12 }}>
                <Button type="button" $variant="blue" $small onClick={() => void runExercise()}>
                  ▶ Run
                </Button>
                <Button
                  type="button"
                  $variant="green"
                  $small
                  disabled={!exRanOk && !exerciseDone}
                  onClick={doneExercise}
                >
                  {exerciseDone ? '✓ Exercise counted' : '✓ I did the exercise (+10 XP)'}
                </Button>
                <Button
                  type="button"
                  $variant="ghost"
                  $small
                  onClick={() => {
                    setExCode(starter);
                    setExRanOk(false);
                    setExOut({ text: 'Output will appear here.' });
                    setExPreview(null);
                  }}
                >
                  Reset to example
                </Button>
              </Row>
              <ConsoleBox style={{ marginTop: 12 }} aria-live="polite">
                {exOut.tone ? <span className={exOut.tone}>{exOut.text}</span> : exOut.text}
              </ConsoleBox>
              {exPreview && (
                <PreviewFrame
                  title="Exercise preview"
                  sandbox="allow-scripts"
                  style={{ marginTop: 12 }}
                  srcDoc={exPreview}
                />
              )}
            </>
          ) : (
            <LinkButton
              $variant="blue"
              $small
              href={
                course.id === 'ts'
                  ? '#/codelab?tab=ts'
                  : course.id === 'react' || course.id === 'hooks' || course.id === 'forms'
                    ? '#/codelab?tab=react'
                    : '#/codelab'
              }
            >
              Open the Code Lab →
            </LinkButton>
          )}

          <h3 id="sec-quiz">9 · Knowledge check (quiz)</h3>
          <p style={{ fontSize: 12.5, opacity: 0.85 }}>
            Answer all questions correctly thinking first — immediate feedback explains every answer. <b>60%+</b>{' '}
            passes and unlocks lesson completion (+25 XP first pass).
          </p>
          <Quiz questions={questions} passPct={60} onSubmit={onQuizSubmit} />

          <h3 id="sec-summary">10 · Summary</h3>
          <Callout $tone="blue">
            📌 <b>{L.title}:</b> {L.def} Avoid: {L.mistake}
          </Callout>

          <Card $pad="16px" style={{ marginTop: 18 }}>
            <Spread>
              <div>
                <b>Lesson completion</b>
                <div style={{ fontSize: 13.5, opacity: 0.85 }}>
                  {done ? 'Completed ✓ — nice work!' : 'Pass the quiz (≥60%), then mark the lesson complete for +50 XP.'}
                </div>
              </div>
              <Button type="button" $variant={done ? 'ghost' : undefined} disabled={done || !(best != null && best >= 60)} onClick={completeLesson}>
                {done ? '✓ Completed' : 'Mark lesson complete'}
              </Button>
            </Spread>
            <Spread style={{ marginTop: 14, fontSize: 13 }}>
              {idx > 0 ? (
                <a href={`#/lesson/${course.id}/${idx - 1}`}>← Previous: {course.topics[idx - 1]}</a>
              ) : (
                <span />
              )}
              {idx < 14 ? (
                <a href={`#/lesson/${course.id}/${idx + 1}`}>Next: {course.topics[idx + 1]} →</a>
              ) : (
                <a href={`#/exam/${course.id}`}>Take the final exam →</a>
              )}
            </Spread>
          </Card>
        </LessonArticle>

        <LessonRight>
          <Card>
            <h3 style={{ marginTop: 0 }}>On this page</h3>
            {TOC.map(([id, label]) => (
              <TocItem key={id} onClick={() => scrollTo(id)}>
                {label}
              </TocItem>
            ))}
          </Card>
          {terms.length > 0 && (
            <Card>
              <h3 style={{ marginTop: 0 }}>🇩🇰 Danske udtryk</h3>
              {terms.map(([da, en]) => (
                <Spread key={da} style={{ padding: '5px 0', borderBottom: '1px solid var(--border)' }}>
                  <span>{da}</span>
                  <span style={{ fontSize: 12.5, opacity: 0.75 }}>{en}</span>
                </Spread>
              ))}
            </Card>
          )}
          <Card>
            <h3 style={{ marginTop: 0 }}>📝 My note for this lesson</h3>
            <Textarea
              rows={4}
              value={quickNote}
              onChange={(e) => setQuickNote(e.target.value)}
              placeholder={`Write a note about ${L.title}… (saved locally)`}
              aria-label="Quick note for this lesson"
            />
            <Row style={{ marginTop: 10 }}>
              <Button type="button" $small onClick={saveQuickNote}>
                Save note
              </Button>
              <Button type="button" $variant="ghost" $small onClick={toggleBookmark}>
                {bookmarked ? '🔖 Bookmarked' : '🔖 Bookmark'}
              </Button>
            </Row>
            {courseNotes.length ? (
              <div style={{ marginTop: 12 }}>
                <div style={{ fontSize: 11.5, opacity: 0.75, fontWeight: 700 }}>NOTES FOR THIS COURSE</div>
                {courseNotes.map((n) => (
                  <div key={n.id} style={{ fontSize: 13.5, padding: '4px 0', borderBottom: '1px solid var(--border)' }}>
                    {n.pinned ? '📌 ' : ''}
                    {n.title}
                  </div>
                ))}
                <LinkButton $variant="ghost" $small href="#/notes" style={{ marginTop: 8 }}>
                  Open My Notes
                </LinkButton>
              </div>
            ) : (
              <p style={{ fontSize: 11.5, opacity: 0.75 }}>No notes yet for this course.</p>
            )}
          </Card>
          <Card>
            <h3 style={{ marginTop: 0 }}>🔗 Related lessons</h3>
            {[0, 1, 2].map((o) => {
              let ri = (idx + o + 1) % 15;
              if (ri === idx) ri = (ri + 1) % 15;
              return (
                <TocItem key={ri} href={`#/lesson/${course.id}/${ri}`}>
                  {ri + 1}. {course.topics[ri]}
                </TocItem>
              );
            })}
            <TocItem href="#/practice">
              💪 Practice challenges →
            </TocItem>
            <TocItem href="#/kb">
              📚 Knowledge Base →
            </TocItem>
          </Card>
        </LessonRight>
      </LessonLayout>
    </div>
  );
}

/* --------------------------------- exam --------------------------------- */

export function ExamPage({ courseId }: { courseId: string }): ReactNode {
  const { state, update, addXP, toast, pushNotif, checkAchievementsNow } = useTechCollege();
  const course = courseById(courseId);
  const [attemptsAtMount] = useState(() => state.exams[courseId]?.attempts ?? 0);
  const questions = useMemo(() => (course ? buildExam(course, attemptsAtMount) : []), [course, attemptsAtMount]);

  if (!course) {
    return (
      <EmptyState>
        <h2>Exam not found</h2>
        <LinkButton href="#/academy">Academy</LinkButton>
      </EmptyState>
    );
  }

  const prev = state.exams[course.id];

  const onSubmit = (pct: number): void => {
    let firstPass = false;
    const passedNow = pct >= 80;
    update((s) => {
      const p = s.exams[course.id];
      const wasPassed = !!p?.passed;
      s.exams[course.id] = {
        score: p?.passed ? Math.max(p.score, pct) : pct,
        lastScore: pct,
        passed: passedNow || wasPassed,
        attempts: (p?.attempts ?? 0) + 1,
        at: Date.now(),
      };
      s.examHistory.unshift({ courseId: course.id, score: pct, passed: passedNow, at: Date.now() });
      s.examHistory = s.examHistory.slice(0, 50);
      if (passedNow && !wasPassed) firstPass = true;
      bumpToday(s, 'quizTotal');
    });
    if (firstPass) {
      addXP(150, `Exam passed: ${course.title}`);
      pushNotif('🏅 Exam passed!', `${course.title} — ${pct}%. Your certificate is ready.`);
      window.setTimeout(() => navigate(`/certificate/${course.id}`), 900);
    } else if (passedNow) {
      toast(`Exam passed again (${pct}%) — certificate retained. XP already awarded.`, 'green');
    } else {
      toast(`Exam: ${pct}% — need 80%. Focus on the questions you missed, then retake.`, 'amber');
    }
    checkAchievementsNow();
  };

  return (
    <div>
      <p style={{ fontSize: 12.5, opacity: 0.75 }}>
        <a href={`#/course/${course.id}`}>{course.title}</a> / Final examination
      </p>
      <h1 style={{ fontSize: 28, margin: '4px 0' }}>📝 Final Examination</h1>
      <p style={{ opacity: 0.85, maxWidth: 760 }}>
        {course.title} — 15 questions drawn from all 15 lessons. Passing score: <b>80%</b> (12/15). Passing awards
        +150 XP (once) and your certificate. Retakes are unlimited; XP is awarded only the first time you pass.
      </p>
      {prev && (
        <Callout $tone={prev.passed ? 'green' : 'amber'}>
          {prev.passed ? (
            <>
              🏅 You passed with <b>{prev.score}%</b>.
            </>
          ) : (
            <>
              Last attempt: <b>{prev.score}%</b> — below 80%. Review the flagged topics and retry.
            </>
          )}
        </Callout>
      )}
      <Quiz
        questions={questions}
        passPct={80}
        onSubmit={onSubmit}
        passedText="Passed (80%+) — certificate earned! Redirecting you to it…"
        failedText="Below 80% — review each explanation, revisit the lessons you missed, then retake."
      />
    </div>
  );
}

/* ------------------------------ certificate ------------------------------ */

export function CertificatePage({ courseId }: { courseId: string }): ReactNode {
  const { state } = useTechCollege();
  const course = courseById(courseId);
  const exam = course ? state.exams[course.id] : undefined;

  if (!course || !exam?.passed) {
    return (
      <EmptyState>
        <div className="big">🏅</div>
        <h2>No certificate yet</h2>
        <p>Pass the final examination (80%+) to earn your certificate.</p>
        {course && <LinkButton href={`#/exam/${course.id}`}>Take the exam</LinkButton>}
      </EmptyState>
    );
  }

  return (
    <div>
      <CertBox>
        <div style={{ fontSize: 52 }}>🏅</div>
        <div style={{ fontSize: 11.5, letterSpacing: '.18em', opacity: 0.8, fontWeight: 800 }}>
          TECHCOLLEGE WEB · CERTIFICATE OF COMPLETION
        </div>
        <h1 style={{ margin: '10px 0', fontSize: 32 }}>{state.username}</h1>
        <p style={{ opacity: 0.9 }}>has successfully completed</p>
        <h2 style={{ margin: '4px 0 10px', fontSize: 26, color: '#FDE68A' }}>{course.title}</h2>
        <p style={{ opacity: 0.9 }}>
          Final examination score: <b>{exam.score}%</b> · {new Date(exam.at).toLocaleDateString()}
        </p>
        <p style={{ fontSize: 12.5, opacity: 0.75 }}>
          15 lessons completed · knowledge-check quizzes passed · TechCollege Web
        </p>
      </CertBox>
      <Row style={{ justifyContent: 'center', marginTop: 18 }}>
        <Button type="button" onClick={() => window.print()}>
          🖨️ Print / Save as PDF
        </Button>
        <LinkButton $variant="ghost" href={`#/course/${course.id}`}>
          Back to course
        </LinkButton>
        <LinkButton $variant="ghost" href="#/academy">
          More courses
        </LinkButton>
      </Row>
    </div>
  );
}
