import { useMemo, useState, type ReactNode } from 'react';
import styled from 'styled-components';
import { DATA } from '../data';
import { useTechCollege } from '../lib/store';
import { bumpToday } from '../lib/gamification';
import { navigate } from '../lib/router';
import {
  courseById,
  courseCompletedCount,
  courseProgress,
  lessonKey,
  levelClass,
} from '../lib/utils';
import {
  Button,
  Card,
  Chip,
  EmptyState,
  Grid,
  Input,
  LinkButton,
  PageSub,
  PageTitle,
  ProgressBar,
  Row,
  Select,
  Spread,
} from '../components/ui';
import { CourseCard } from '../components/CourseCard';

const CourseGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
  gap: 16px;
`;

const FilterRow = styled.div`
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  margin-bottom: 18px;

  input[type='search'] {
    flex: 1;
    min-width: 200px;
  }
`;

const PathCard = styled(Card)`
  border-left: 4px solid ${({ theme }) => theme.purple};
`;

const PathStep = styled.div<{ $done?: boolean }>`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 5px 0;
  font-size: 13.5px;

  .n {
    width: 22px;
    height: 22px;
    border-radius: 50%;
    background: ${({ theme, $done }) => ($done ? theme.green : theme.card2)};
    border: 1px solid ${({ theme }) => theme.border};
    display: grid;
    place-items: center;
    font-size: 11px;
    font-weight: 800;
    flex: none;
    color: ${({ theme, $done }) => ($done ? '#fff' : theme.text)};
  }

  a {
    color: ${({ theme }) => theme.text};
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }
  }
`;

const LessonRow = styled.a<{ $active?: boolean }>`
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
  border: 1px solid ${({ theme, $active }) => ($active ? '#4C3A8A' : 'transparent')};

  &:hover {
    background: ${({ theme }) => theme.card};
    color: ${({ theme }) => theme.text};
  }
`;

const CourseIco = styled.span<{ $color: string }>`
  width: 46px;
  height: 46px;
  border-radius: 12px;
  display: grid;
  place-items: center;
  font-size: 23px;
  flex: none;
  background: ${({ $color }) => `${$color}22`};
  border: 1px solid ${({ $color }) => `${$color}66`};
`;

/* ------------------------------- Academy ------------------------------- */

export function AcademyPage(): ReactNode {
  const { state } = useTechCollege();
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('All');
  const [lvl, setLvl] = useState('All levels');

  const cats = useMemo(() => {
    const arr = ['All'];
    for (const c of DATA.courses) if (!arr.includes(c.cat)) arr.push(c.cat);
    return arr;
  }, []);

  const list = DATA.courses.filter((c) => {
    const needle = q.trim().toLowerCase();
    return (
      (cat === 'All' || c.cat === cat) &&
      (lvl === 'All levels' || c.lvl === lvl) &&
      (!needle || `${c.title} ${c.desc} ${c.cat}`.toLowerCase().includes(needle))
    );
  });

  return (
    <div>
      <PageTitle>🎓 The Academy</PageTitle>
      <PageSub>
        {DATA.courses.length} courses · {DATA.courses.length * 15} lessons · every lesson has real content, code
        examples, exercises and a quiz. Filter by category or difficulty, search by name.
      </PageSub>

      <FilterRow>
        <Input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search courses… (try “React” or “Python”)"
          aria-label="Search courses"
        />
        <Select value={cat} onChange={(e) => setCat(e.target.value)} aria-label="Category">
          {cats.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </Select>
        <Select value={lvl} onChange={(e) => setLvl(e.target.value)} aria-label="Difficulty">
          <option>All levels</option>
          <option>Beginner</option>
          <option>Intermediate</option>
          <option>Advanced</option>
        </Select>
      </FilterRow>

      {list.length ? (
        <CourseGrid>
          {list.map((c) => (
            <CourseCard key={c.id} course={c} state={state} />
          ))}
        </CourseGrid>
      ) : (
        <EmptyState>
          <div className="big">🔍</div>
          <h3>No courses match</h3>
          <p>Try a different search or filter.</p>
        </EmptyState>
      )}

      <h2 style={{ margin: '34px 0 6px', fontSize: 21 }}>🗺️ Learning paths — your route, step by step</h2>
      <p style={{ opacity: 0.85, marginTop: 0 }}>
        Follow a path for a guided order. You can still open any course — nothing is locked, prerequisites are just
        recommendations.
      </p>
      <Grid $min="300px">
        {DATA.paths.map((p) => (
          <PathCard key={p.name}>
            <h3 style={{ marginTop: 0 }}>{p.name}</h3>
            <p style={{ fontSize: 13.5, opacity: 0.85 }}>{p.desc}</p>
            {p.steps.map((id, i) => {
              const c = courseById(id);
              if (!c) return null;
              const done = courseCompletedCount(state, c) >= c.topics.length;
              return (
                <PathStep key={id} $done={done}>
                  <span className="n">{done ? '✓' : i + 1}</span>
                  <a href={`#/course/${c.id}`}>{c.title}</a>
                  <span style={{ marginLeft: 'auto', fontSize: 11.5, opacity: 0.7 }}>{courseProgress(state, c)}%</span>
                </PathStep>
              );
            })}
          </PathCard>
        ))}
      </Grid>
    </div>
  );
}

/* -------------------------------- Course -------------------------------- */

export function CoursePage({ courseId }: { courseId: string }): ReactNode {
  const { state, update, checkAchievementsNow } = useTechCollege();
  const course = courseById(courseId);

  if (!course) {
    return (
      <EmptyState>
        <div className="big">🧭</div>
        <h2>Course not found</h2>
        <LinkButton href="#/academy">Back to Academy</LinkButton>
      </EmptyState>
    );
  }

  const pct = courseProgress(state, course);
  const exam = state.exams[course.id];
  const doneCount = courseCompletedCount(state, course);
  const nextIdx = course.topics.findIndex((_, i) => !state.completed[lessonKey(course.id, i)]);

  const newNote = (): void => {
    const noteId = 'n' + Date.now();
    update((s) => {
      s.notes.unshift({
        id: noteId,
        title: 'Notes: ' + course.title,
        body: '',
        cat: course.cat,
        tags: [],
        pinned: false,
        lesson: null,
        courseId: course.id,
        created: Date.now(),
        updated: Date.now(),
      });
      bumpToday(s, 'notes');
    });
    checkAchievementsNow();
    navigate(`/notes?edit=${noteId}`);
  };

  return (
    <div>
      <p style={{ fontSize: 12.5, opacity: 0.75 }}>
        <a href="#/academy">🎓 Academy</a> / {course.cat}
      </p>
      <Card style={{ marginTop: 10 }}>
        <Spread>
          <Row>
            <CourseIco $color={course.color}>{course.icon}</CourseIco>
            <div>
              <h1 style={{ fontSize: 24, margin: 0 }}>{course.title}</h1>
              <p style={{ margin: '2px 0 0', fontSize: 13.5, opacity: 0.85 }}>{course.desc}</p>
            </div>
          </Row>
          <Chip $tone={levelClass(course.lvl)}>{course.lvl}</Chip>
        </Spread>
        <Row style={{ margin: '12px 0', fontSize: 12.5, opacity: 0.85 }}>
          <span>📚 15 lessons</span>
          <span>⏱ ~{course.hours} hours</span>
          <span>⭐ Course bonus +250 XP</span>
          <span>📝 Exam +150 XP · Certificate at 80%+</span>
        </Row>
        <ProgressBar pct={pct} tone={pct === 100 ? 'green' : undefined} />
        <Spread style={{ marginTop: 6, fontSize: 12.5 }}>
          <span>{doneCount}/15 lessons complete</span>
          <span>{pct}%</span>
        </Spread>
        <Row style={{ marginTop: 16 }}>
          {nextIdx >= 0 ? (
            <LinkButton href={`#/lesson/${course.id}/${nextIdx}`}>
              ▶ {doneCount === 0 ? 'Start course' : 'Continue'}
            </LinkButton>
          ) : (
            <Chip $tone="green" style={{ padding: '8px 14px' }}>
              🎉 All lessons complete!
            </Chip>
          )}
          <LinkButton $variant={exam?.passed ? 'green' : 'amber'} href={`#/exam/${course.id}`}>
            📝 Final examination{exam ? ` (${exam.score}%)` : ''}
          </LinkButton>
          {exam?.passed && (
            <LinkButton $variant="ghost" href={`#/certificate/${course.id}`}>
              🏅 View certificate
            </LinkButton>
          )}
          <Button type="button" $variant="ghost" onClick={newNote}>
            ✍️ New note for this course
          </Button>
        </Row>
      </Card>

      <Grid $min="300px" style={{ marginTop: 16 }}>
        <Card>
          <h3 style={{ marginTop: 0 }}>Lessons</h3>
          {course.topics.map((t, i) => {
            const done = !!state.completed[lessonKey(course.id, i)];
            const best = state.quizBest[lessonKey(course.id, i)];
            const bm = state.bookmarks.includes(lessonKey(course.id, i));
            return (
              <LessonRow key={i} href={`#/lesson/${course.id}/${i}`} $active={i === nextIdx}>
                <span>{done ? '✅' : `${i + 1}.`}</span>
                <span style={{ flex: 1 }}>{t}</span>
                {best != null && (
                  <Chip $tone={best >= 60 ? 'green' : 'amber'}>{best}%</Chip>
                )}
                {bm && <span title="Bookmarked">🔖</span>}
              </LessonRow>
            );
          })}
        </Card>
        <div>
          <Card>
            <h3 style={{ marginTop: 0 }}>How this course works</h3>
            <ul style={{ margin: '8px 0', paddingLeft: 20, opacity: 0.9 }}>
              <li>Each lesson teaches one subtopic with explanations, syntax and worked code.</li>
              <li>Answer the lesson quiz (≥60%) to complete the lesson.</li>
              <li>
                Finish all 15, then pass the final exam at <b>80%+</b> for the certificate.
              </li>
              <li>Your notes can link to any lesson — open a lesson and use the right sidebar.</li>
            </ul>
          </Card>
          <Card style={{ marginTop: 16 }}>
            <h3 style={{ marginTop: 0 }}>Exam status</h3>
            {exam ? (
              <p style={{ fontSize: 13.5 }}>
                Last score: <b>{exam.score}%</b> —{' '}
                {exam.passed ? (
                  <span style={{ color: '#22C55E' }}>passed ✓ certificate earned</span>
                ) : (
                  <span style={{ color: '#F59E0B' }}>below 80% — retake anytime</span>
                )}
              </p>
            ) : (
              <p style={{ fontSize: 13.5, opacity: 0.85 }}>No exam attempt yet. The exam mixes questions from all 15 lessons.</p>
            )}
            <LinkButton $variant="amber" $small href={`#/exam/${course.id}`}>
              Take the exam
            </LinkButton>
          </Card>
        </div>
      </Grid>
    </div>
  );
}
