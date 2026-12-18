import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import styled from 'styled-components';
import { useTechCollege } from '../lib/store';
import { EXAM_CATEGORIES, buildMockExam } from '../lib/quiz';
import { navigate } from '../lib/router';
import { courseById } from '../lib/utils';
import type { QuizQuestion } from '../types';
import {
  Callout,
  Card,
  Chip,
  EmptyState,
  Grid,
  LinkButton,
  PageSub,
  PageTitle,
  Row,
  Select,
  Spread,
} from '../components/ui';
import { Quiz } from '../components/Quiz';

const CatGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
  gap: 16px;
`;

const CatCard = styled(Card)`
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 8px;

  &:hover {
    transform: translateY(-3px);
    box-shadow: ${({ theme }) => theme.shadow};
  }
`;

const CardIco = styled.span`
  width: 46px;
  height: 46px;
  border-radius: 12px;
  display: grid;
  place-items: center;
  font-size: 23px;
  background: ${({ theme }) => theme.card2};
  border: 1px solid ${({ theme }) => theme.border};
`;

function weakEntries(state: { weakTopics: Record<string, number> }): Array<{ key: string; n: number }> {
  return Object.entries(state.weakTopics)
    .map(([key, n]) => ({ key, n }))
    .sort((a, b) => b.n - a.n)
    .slice(0, 6);
}

function WeakList({ state }: { state: { weakTopics: Record<string, number> } }): ReactNode {
  const entries = weakEntries(state);
  if (!entries.length) {
    return (
      <p style={{ fontSize: 13.5, opacity: 0.85 }}>
        No weak topics flagged yet. Quiz attempts below 60% will appear here automatically.
      </p>
    );
  }
  return (
    <div>
      {entries.map((w) => {
        const [cid, idxStr] = w.key.split(':');
        const c = courseById(cid);
        if (!c) return null;
        const index = Number(idxStr);
        return (
          <Spread key={w.key} style={{ padding: '7px 0', borderBottom: '1px solid var(--border)' }}>
            <span>
              <b>{c.topics[index]}</b>{' '}
              <span style={{ fontSize: 12.5, opacity: 0.8 }}>
                — {c.title} · weak ×{w.n}
              </span>
            </span>
            <LinkButton $variant="amber" $small href={`#/lesson/${c.id}/${index}`}>
              Revisit →
            </LinkButton>
          </Spread>
        );
      })}
    </div>
  );
}

/* --------------------------------- list --------------------------------- */

export function ExamPrepPage(): ReactNode {
  const { state } = useTechCollege();
  const hist = state.examHistory.slice(0, 6);

  return (
    <div>
      <PageTitle>📝 Exam Preparation</PageTitle>
      <PageSub>
        Randomized topic exams (timed if you like), a weak-topic tracker fed by your lesson quizzes, and your
        course-exam history. Passing a topic mock (80%) earns +25 XP the first time per category.
      </PageSub>

      <CatGrid>
        {EXAM_CATEGORIES.map((c) => {
          const passed = !!state.examPrepPassed?.[c.id];
          const runs = state.examPrepRuns?.[c.id] ?? 0;
          const courseNames = c.courses
            .map((id) => courseById(id)?.title.replace('Complete ', '') ?? '')
            .filter(Boolean)
            .join(', ');
          return (
            <CatCard
              key={c.id}
              role="link"
              tabIndex={0}
              onClick={() => navigate(`/exam-prep/run/${c.id}`)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') navigate(`/exam-prep/run/${c.id}`);
              }}
            >
              <Spread>
                <CardIco>📝</CardIco>
                <Chip $tone={passed ? 'green' : 'purple'}>{passed ? 'Passed ✓' : runs ? `${runs} runs` : 'New'}</Chip>
              </Spread>
              <h3>{c.name}</h3>
              <p style={{ margin: 0, fontSize: 13.5, opacity: 0.85 }}>12 questions from {courseNames}.</p>
              <div style={{ fontSize: 11.5, opacity: 0.75 }}>Target: 80% · timed mode optional</div>
            </CatCard>
          );
        })}
      </CatGrid>

      <Grid $min="320px" style={{ marginTop: 16 }}>
        <Card>
          <h3 style={{ marginTop: 0 }}>🎯 Weak topics</h3>
          <WeakList state={state} />
        </Card>
        <Card>
          <h3 style={{ marginTop: 0 }}>📜 Course exam history</h3>
          {hist.length ? (
            hist.map((h, i) => {
              const c = courseById(h.courseId);
              return (
                <Spread key={i} style={{ padding: '7px 0', borderBottom: '1px solid var(--border)' }}>
                  <span>{c ? c.title : h.courseId}</span>
                  <Chip $tone={h.passed ? 'green' : 'amber'}>{h.score}% {h.passed ? 'passed' : 'failed'}</Chip>
                  <span style={{ fontSize: 11.5, opacity: 0.75 }}>{new Date(h.at).toLocaleDateString()}</span>
                </Spread>
              );
            })
          ) : (
            <p style={{ fontSize: 13.5, opacity: 0.85 }}>
              No course exams taken yet. Finish a course’s lessons, then open its page → Final examination.
            </p>
          )}
        </Card>
      </Grid>

      <Callout $tone="blue" style={{ marginTop: 16 }}>
        💡 <b>Study tip:</b> exam questions reuse lesson-quiz style. If a mock flags a topic (below 80%), open that
        lesson, re-read the “Common mistakes” section, retry its quiz until 60%+, then re-run the mock. Practical
        exam pillars: HTML/CSS structure, JS logic, TS types, React patterns, API handling, forms, architecture
        reasoning.
      </Callout>
    </div>
  );
}

/* ---------------------------------- run ---------------------------------- */

export function ExamPrepRunPage({ categoryId }: { categoryId: string }): ReactNode {
  const { state, update, addXP, toast, checkAchievementsNow } = useTechCollege();
  const cat = EXAM_CATEGORIES.find((c) => c.id === categoryId);
  const [runNoAtMount] = useState(() => state.examPrepRuns?.[categoryId] ?? 0);
  const [questions] = useState<QuizQuestion[]>(() =>
    cat ? buildMockExam(cat, runNoAtMount, String(Date.now() % 997)) : [],
  );
  const [mins, setMins] = useState(0);
  const [remain, setRemain] = useState(0);
  const timedOutRef = useRef(false);

  useEffect(() => {
    if (!mins) return undefined;
    setRemain(mins * 60);
    timedOutRef.current = false;
    const id = window.setInterval(() => {
      setRemain((r) => {
        if (r <= 0) return 0;
        if (r - 1 <= 0 && !timedOutRef.current) {
          timedOutRef.current = true;
          toast('⏱ Time is up! Submit your answers now.', 'amber');
        }
        return Math.max(0, r - 1);
      });
    }, 1000);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mins]);

  const timerLabel = useMemo(() => {
    if (!mins) return '⏱ No timer';
    if (remain <= 0) return "⏱ Time's up — submit now!";
    return `⏱ ${String(Math.floor(remain / 60)).padStart(2, '0')}:${String(remain % 60).padStart(2, '0')} left`;
  }, [mins, remain]);

  if (!cat) {
    return (
      <EmptyState>
        <h2>Exam category not found</h2>
        <LinkButton href="#/exam-prep">Exam Preparation</LinkButton>
      </EmptyState>
    );
  }

  const onSubmit = (pct: number, _correct: number, answers: Record<number, number>): void => {
    void _correct;
    let firstPass = false;
    update((s) => {
      s.examPrepRuns = s.examPrepRuns ?? {};
      s.examPrepRuns[cat.id] = (s.examPrepRuns[cat.id] ?? 0) + 1;
      s.examPrepPassed = s.examPrepPassed ?? {};
      if (pct >= 80 && !s.examPrepPassed[cat.id]) {
        s.examPrepPassed[cat.id] = true;
        firstPass = true;
      }
      // Missed questions feed the weak-topic tracker.
      s.weakTopics = s.weakTopics ?? {};
      questions.forEach((qq, qi) => {
        const picked = qq.options[answers[qi]];
        if (qq.lessonKey && picked && !picked.correct) {
          s.weakTopics[qq.lessonKey] = (s.weakTopics[qq.lessonKey] ?? 0) + 1;
        }
      });
    });
    if (firstPass) addXP(25, `Exam prep passed: ${cat.name}`);
    checkAchievementsNow();
    if (pct >= 80 && !firstPass) toast(`Mock passed again (${pct}%) — first-pass XP already earned.`, 'green');
  };

  return (
    <div>
      <p style={{ fontSize: 12.5, opacity: 0.75 }}>
        <a href="#/exam-prep">📝 Exam Preparation</a> / {cat.name} (mock {runNoAtMount + 1})
      </p>
      <Spread style={{ marginTop: 8 }}>
        <PageTitle style={{ margin: 0 }}>{cat.name} — Mock Exam</PageTitle>
        <Chip $tone="amber" style={{ padding: '8px 14px' }}>
          {timerLabel}
        </Chip>
      </Spread>
      <PageSub>
        12 questions · passing 80% earns +25 XP (first pass per category).{' '}
        <label style={{ fontSize: 13.5 }}>
          Timed mode:{' '}
          <Select aria-label="Timer minutes" value={mins} onChange={(e) => setMins(Number(e.target.value))}>
            <option value={0}>Off</option>
            <option value={5}>5 min</option>
            <option value={10}>10 min</option>
          </Select>
        </label>
      </PageSub>
      <Quiz
        questions={questions}
        passPct={80}
        onSubmit={onSubmit}
        passedText="Passed (80%+) — first category pass awards +25 XP."
        failedText="Below 80% — missed lessons are added to your weak topics. Revisit them, then re-run the mock."
      />
      <Row style={{ marginTop: 16 }}>
        <LinkButton $variant="ghost" href="#/exam-prep">
          ← Back to Exam Preparation
        </LinkButton>
      </Row>
    </div>
  );
}
