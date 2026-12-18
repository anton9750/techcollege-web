import type { ReactNode } from 'react';
import styled from 'styled-components';
import { DATA } from '../data';
import { useTechCollege } from '../lib/store';
import { dailyMissions, missionProgress } from '../lib/gamification';
import {
  completedCourses,
  courseById,
  courseCompletedCount,
  courseProgress,
  levelInfo,
  lessonKey,
  todayKey,
} from '../lib/utils';
import { Card, Chip, Grid, LinkButton, PageSub, PageTitle, ProgressBar, Row, Spread } from '../components/ui';

/* ------------------------------- styled ------------------------------- */

const Hero = styled.section`
  background: linear-gradient(120deg, #1e1b4b, #2e1065 45%, #0c4a6e);
  border: 1px solid #4c3a8a;
  border-radius: 18px;
  padding: 26px;
  color: #fff;
  position: relative;
  overflow: hidden;
  margin-bottom: 16px;

  &::after {
    content: '';
    position: absolute;
    right: -60px;
    top: -60px;
    width: 240px;
    height: 240px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(139, 92, 246, 0.5), transparent 70%);
  }
`;

const HeroInner = styled.div`
  position: relative;
  z-index: 1;
  display: flex;
  gap: 18px;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
`;

const StatGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 14px;
`;

const StatBox = styled.div`
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 14px;
  padding: 16px;

  .num {
    font-size: 26px;
    font-weight: 800;
    letter-spacing: -0.02em;
  }
  .lbl {
    color: ${({ theme }) => theme.muted};
    font-size: 12.5px;
    font-weight: 600;
  }
`;

const MissionRow = styled.div<{ $done?: boolean }>`
  display: flex;
  gap: 12px;
  align-items: flex-start;
  padding: 12px 0;
  border-bottom: 1px solid ${({ theme }) => theme.border};

  &:last-child {
    border-bottom: none;
  }

  .box {
    width: 24px;
    height: 24px;
    border-radius: 7px;
    border: 2px solid ${({ theme }) => theme.border};
    display: grid;
    place-items: center;
    flex: none;
    color: #fff;
    font-size: 14px;
    margin-top: 2px;
    background: ${({ theme, $done }) => ($done ? theme.green : 'transparent')};
    border-color: ${({ theme, $done }) => ($done ? theme.green : theme.border)};
  }

  .mt {
    font-weight: 600;
    color: ${({ theme, $done }) => ($done ? theme.muted : theme.text)};
    text-decoration: ${({ $done }) => ($done ? 'line-through' : 'none')};
  }
`;

const Chart = styled.div`
  display: flex;
  align-items: flex-end;
  gap: 10px;
  height: 130px;
  padding-top: 10px;

  .col {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    height: 100%;
    justify-content: flex-end;
  }

  .b {
    width: 100%;
    max-width: 44px;
    border-radius: 8px 8px 3px 3px;
    background: linear-gradient(180deg, ${({ theme }) => theme.purple2}, ${({ theme }) => theme.purple});
    min-height: 4px;
    transition: height 0.5s ease;

    &.today {
      background: linear-gradient(180deg, #4ade80, #16a34a);
    }
  }

  .d {
    font-size: 11px;
    color: ${({ theme }) => theme.muted2};
    font-weight: 700;
  }
`;

const StreakCal = styled.div`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 6px;

  .day {
    aspect-ratio: 1;
    border-radius: 8px;
    background: ${({ theme }) => theme.card2};
    border: 1px solid ${({ theme }) => theme.border};
    display: grid;
    place-items: center;
    font-size: 11px;
    color: ${({ theme }) => theme.muted2};
    font-weight: 700;

    &.on {
      background: linear-gradient(135deg, #7c3aed, #2563eb);
      color: #fff;
      border-color: transparent;
    }
    &.today {
      outline: 2px solid ${({ theme }) => theme.green};
      outline-offset: 1px;
    }
  }
`;

/* -------------------------------- page -------------------------------- */

export function DashboardPage(): ReactNode {
  const { state } = useTechCollege();
  const li = levelInfo(state.xp);
  const firstName = (state.username || 'Web Developer').split(' ')[0];

  const lastCourse = state.lastLesson ? courseById(state.lastLesson.courseId) : undefined;
  let continueNextIdx = 0;
  if (lastCourse) {
    for (let i = 0; i < lastCourse.topics.length; i++) {
      if (!state.completed[lessonKey(lastCourse.id, i)]) {
        continueNextIdx = i;
        break;
      }
      if (i === lastCourse.topics.length - 1) continueNextIdx = lastCourse.topics.length - 1;
    }
  }

  const recOrder = ['html', 'css', 'programming', 'js', 'ts', 'react', 'api', 'tailwind', 'scss'];
  let recCourseId: string | null = null;
  let recIdx = 0;
  for (const oid of recOrder) {
    const oc = courseById(oid);
    if (!oc) continue;
    const found = oc.topics.findIndex((_, oj) => !state.completed[lessonKey(oc.id, oj)]);
    if (found >= 0) {
      recCourseId = oc.id;
      recIdx = found;
      break;
    }
  }
  const recCourse = recCourseId ? courseById(recCourseId) : undefined;

  const missions = dailyMissions();

  const days: Array<{ k: string; label: string; xp: number; today: boolean }> = [];
  for (let d = 6; d >= 0; d--) {
    const dt = new Date(Date.now() - d * 86400000);
    const k = todayKey(dt);
    const act = state.activity[k];
    days.push({
      k,
      label: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][dt.getDay()],
      xp: act?.xp ?? 0,
      today: d === 0,
    });
  }
  const maxXp = Math.max(10, ...days.map((x) => x.xp));
  const weekXp = days.reduce((s, x) => s + x.xp, 0);
  const weekLessons = days.reduce((s, x) => s + (state.activity[x.k]?.lessons ?? 0), 0);
  const weekMin = days.reduce((s, x) => s + (state.activity[x.k]?.min ?? 0), 0);

  const calDays: Array<{ k: string; on: boolean; today: boolean; day: number }> = [];
  for (let cd = 34; cd >= 0; cd--) {
    const cdt = new Date(Date.now() - cd * 86400000);
    const ck = todayKey(cdt);
    const a = state.activity[ck];
    calDays.push({
      k: ck,
      on: !!a && (a.xp > 0 || a.lessons > 0 || a.min > 0),
      today: cd === 0,
      day: cdt.getDate(),
    });
  }

  const tracks = ['html', 'css', 'js', 'ts', 'react']
    .map((id) => courseById(id))
    .filter((c): c is NonNullable<typeof c> => !!c);
  const recentAch = Object.keys(state.achievements)
    .sort((a, b) => state.achievements[b] - state.achievements[a])
    .slice(0, 4)
    .map((id) => DATA.achievements.find((a) => a.id === id))
    .filter((a): a is NonNullable<typeof a> => !!a);

  const totalLessonsDone = Object.keys(state.completed).length;
  const doneCourses = completedCourses(state).length;

  return (
    <div>
      <PageTitle>👋 Welcome back, {firstName}</PageTitle>
      <PageSub>Your dashboard — pick up where you left off, clear today’s missions and keep the streak alive.</PageSub>

      <Hero>
        <HeroInner>
          <div style={{ maxWidth: 520 }}>
            <Chip $tone="purple">Level {li.level} · {li.title}</Chip>
            <h2 style={{ margin: '12px 0 6px', fontSize: 24 }}>{state.xp.toLocaleString()} XP earned</h2>
            <p style={{ margin: 0, opacity: 0.85 }}>
              {li.next
                ? `${(li.next - state.xp).toLocaleString()} XP to Level ${li.level + 1}`
                : 'Max level reached — TechCollege Web Master! 🏆'}
            </p>
          </div>
          <div style={{ minWidth: 220, flex: 1, maxWidth: 340 }}>
            <ProgressBar pct={li.pct} />
            <div style={{ marginTop: 8, fontSize: 12.5 }}>
              {li.into.toLocaleString()} / {li.span.toLocaleString()} XP in this level · 🔥 {state.streak.count}-day streak
            </div>
          </div>
        </HeroInner>
      </Hero>

      <StatGrid>
        <StatBox><div className="num">{totalLessonsDone}</div><div className="lbl">Lessons completed</div></StatBox>
        <StatBox><div className="num">{doneCourses}</div><div className="lbl">Courses finished</div></StatBox>
        <StatBox><div className="num">{state.xp.toLocaleString()}</div><div className="lbl">Total XP</div></StatBox>
        <StatBox><div className="num">🔥 {state.streak.count}</div><div className="lbl">Day streak · best {state.streak.longest}</div></StatBox>
        <StatBox><div className="num">{weekXp}</div><div className="lbl">XP this week</div></StatBox>
      </StatGrid>

      <Grid $min="320px" style={{ marginTop: 16 }}>
        {lastCourse ? (
          <Card>
            <Spread>
              <h3 style={{ margin: 0 }}>▶ Continue learning</h3>
              <Chip $tone="purple">{lastCourse.lvl}</Chip>
            </Spread>
            <p style={{ margin: '8px 0 2px', fontWeight: 700 }}>{lastCourse.title}</p>
            <p style={{ margin: '0 0 10px', fontSize: 13.5, opacity: 0.8 }}>
              Next: {lastCourse.topics[continueNextIdx]} · {courseCompletedCount(state, lastCourse)}/15 lessons ·{' '}
              {courseProgress(state, lastCourse)}%
            </p>
            <ProgressBar pct={courseProgress(state, lastCourse)} />
            <Row style={{ marginTop: 14 }}>
              <LinkButton href={`#/lesson/${lastCourse.id}/${continueNextIdx}`}>Continue →</LinkButton>
              <LinkButton $variant="ghost" href={`#/course/${lastCourse.id}`}>
                Course overview
              </LinkButton>
            </Row>
          </Card>
        ) : (
          <Card>
            <h3 style={{ marginTop: 0 }}>▶ Start learning</h3>
            <p>Pick your first course and finish your first lesson to earn <b>50 XP</b> + <b>25 XP</b> for the quiz.</p>
            <LinkButton href="#/academy">Browse the Academy →</LinkButton>
          </Card>
        )}

        {recCourse && (
          <Card style={{ borderColor: '#4C3A8A' }}>
            <h3 style={{ marginTop: 0 }}>🌟 Recommended next lesson</h3>
            <p style={{ margin: '4px 0' }}>
              <b>{recCourse.topics[recIdx]}</b> <span style={{ opacity: 0.75 }}>in {recCourse.title}</span>
            </p>
            <p style={{ fontSize: 13.5, opacity: 0.85, margin: '0 0 12px' }}>{recCourse.desc}</p>
            <LinkButton $variant="blue" $small href={`#/lesson/${recCourse.id}/${recIdx}`}>
              Start lesson →
            </LinkButton>
          </Card>
        )}
      </Grid>

      <Grid $min="320px" style={{ marginTop: 16 }}>
        <Card>
          <h3 style={{ marginTop: 0 }}>🎯 Today’s missions</h3>
          {missions.map((m) => {
            const prog = missionProgress(state, m);
            const done = prog >= m.target;
            const claimed = state.today.claimed.includes(m.text);
            return (
              <MissionRow key={m.text} $done={done}>
                <span className="box">{done ? '✓' : ''}</span>
                <div style={{ flex: 1 }}>
                  <div className="mt">{m.text}</div>
                  <div style={{ fontSize: 11.5, opacity: 0.75 }}>
                    {Math.min(prog, m.target)} / {m.target} · +{m.xp} XP{claimed ? ' · claimed ✓' : done ? ' · complete!' : ''}
                  </div>
                </div>
              </MissionRow>
            );
          })}
        </Card>

        <Card>
          <h3 style={{ marginTop: 0 }}>📈 This week</h3>
          <Chart>
            {days.map((x) => (
              <div className="col" key={x.k}>
                <div style={{ fontSize: 11, opacity: 0.75 }}>{x.xp || ''}</div>
                <div
                  className={`b${x.today ? ' today' : ''}`}
                  style={{ height: `${Math.max(4, Math.round((100 * x.xp) / maxXp))}%` }}
                  title={`${x.k}: ${x.xp} XP`}
                />
                <div className="d">{x.label}</div>
              </div>
            ))}
          </Chart>
          <div style={{ fontSize: 12.5, opacity: 0.8, marginTop: 6 }}>
            {weekLessons} lessons · {Math.round(weekMin)} study minutes this week
          </div>
        </Card>

        <Card>
          <h3 style={{ marginTop: 0 }}>🔥 35-day activity</h3>
          <StreakCal>
            {calDays.map((cd) => (
              <div key={cd.k} className={`day${cd.on ? ' on' : ''}${cd.today ? ' today' : ''}`} title={cd.k}>
                {cd.day}
              </div>
            ))}
          </StreakCal>
          <p style={{ fontSize: 12.5, opacity: 0.8, margin: '10px 0 0' }}>
            Longest streak: {state.streak.longest} days. Missing a day never takes away XP.
          </p>
        </Card>
      </Grid>

      <Grid $min="320px" style={{ marginTop: 16 }}>
        <Card>
          <h3 style={{ marginTop: 0 }}>🧭 Learning overview</h3>
          {tracks.map((tc) => {
            const p = courseProgress(state, tc);
            return (
              <div key={tc.id} style={{ marginBottom: 12 }}>
                <Spread style={{ marginBottom: 4 }}>
                  <span style={{ fontSize: 13 }}>
                    <b>{tc.title.replace('Complete ', '').replace(' Academy', '')}</b>
                  </span>
                  <span style={{ fontSize: 12, opacity: 0.8 }}>
                    {p}% · {courseCompletedCount(state, tc)}/15
                  </span>
                </Spread>
                <ProgressBar pct={p} />
              </div>
            );
          })}
          <LinkButton $variant="ghost" $small href="#/academy">
            All {DATA.courses.length} courses →
          </LinkButton>
        </Card>

        <Card>
          <h3 style={{ marginTop: 0 }}>🏆 Recent achievements</h3>
          {recentAch.length ? (
            recentAch.map((a) => (
              <Row key={a.id} style={{ padding: '6px 0' }}>
                <span style={{ fontSize: 22 }}>{a.icon}</span>
                <span>
                  <b>{a.title}</b>
                  <div style={{ fontSize: 12, opacity: 0.8 }}>{a.desc}</div>
                </span>
              </Row>
            ))
          ) : (
            <p style={{ fontSize: 13.5 }}>
              No achievements yet — complete a lesson to unlock <b>First Steps 🌱</b>.
            </p>
          )}
          <LinkButton $variant="ghost" $small href="#/achievements" style={{ marginTop: 8 }}>
            View all achievements
          </LinkButton>
        </Card>
      </Grid>
    </div>
  );
}
