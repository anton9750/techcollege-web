import { useEffect, useRef, useState, type ReactNode } from 'react';
import styled from 'styled-components';
import { useTechCollege } from '../lib/store';
import { addActivity, bumpToday } from '../lib/gamification';
import { courseById, todayKey } from '../lib/utils';
import type { StudyTask } from '../types';
import {
  Button,
  Card,
  CheckItem,
  Grid,
  Input,
  LinkButton,
  PageSub,
  PageTitle,
  Row,
  Select,
  Spread,
} from '../components/ui';

const PomoCard = styled(Card)`
  text-align: center;
`;

const TaskInputRow = styled.div`
  display: flex;
  gap: 8px;
  margin-top: 10px;

  input {
    flex: 1;
  }
`;

function TaskList({
  tasks,
  listKey,
}: {
  tasks: StudyTask[];
  listKey: 'daily' | 'weekly';
}): ReactNode {
  const { update } = useTechCollege();
  if (!tasks.length) return <p style={{ fontSize: 13.5, opacity: 0.85 }}>Nothing here yet — add your first item below.</p>;
  return (
    <div>
      {tasks.map((t) => (
        <CheckItem key={t.id} $done={t.done}>
          <input
            type="checkbox"
            checked={t.done}
            onChange={(e) =>
              update((s) => {
                const item = s.studyTasks[listKey].find((x) => x.id === t.id);
                if (item) item.done = e.target.checked;
              })
            }
          />
          <span style={{ flex: 1 }}>{t.text}</span>
          <Button
            type="button"
            $variant="ghost"
            $small
            aria-label="Delete task"
            onClick={() =>
              update((s) => {
                s.studyTasks[listKey] = s.studyTasks[listKey].filter((x) => x.id !== t.id);
              })
            }
          >
            ✕
          </Button>
        </CheckItem>
      ))}
    </div>
  );
}

export function StudyPage(): ReactNode {
  const { state, update, addXP, toast, pushNotif, checkAchievementsNow } = useTechCollege();

  const [dailyNew, setDailyNew] = useState('');
  const [weeklyNew, setWeeklyNew] = useState('');

  const [focusMin, setFocusMin] = useState(25);
  const [breakMin, setBreakMin] = useState(5);
  const [mode, setMode] = useState<'focus' | 'break'>('focus');
  const [running, setRunning] = useState(false);
  const [remain, setRemain] = useState(25 * 60);
  const [total, setTotal] = useState(25 * 60);
  const awardedRef = useRef(false);
  const finishingRef = useRef(false);

  /* Daily checklist rolls over at midnight (uncheck yesterday's items). */
  useEffect(() => {
    const tk = todayKey();
    if (state.studyTasks.dailyDate !== tk) {
      update((s) => {
        if (s.studyTasks.dailyDate) {
          s.studyTasks.daily = s.studyTasks.daily.map((t) => ({ id: t.id, text: t.text, done: false }));
        }
        s.studyTasks.dailyDate = tk;
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const resetPomo = (fMin = focusMin, bMin = breakMin): void => {
    setRunning(false);
    finishingRef.current = false;
    awardedRef.current = false;
    setMode('focus');
    setRemain(fMin * 60);
    setTotal(fMin * 60);
    void bMin;
  };

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setRemain((r) => Math.max(0, r - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  useEffect(() => {
    if (!running || remain > 0 || finishingRef.current) return;
    finishingRef.current = true;
    setRunning(false);
    if (mode === 'focus') {
      update((s) => {
        s.pomoSessions++;
        bumpToday(s, 'studyMin', focusMin);
        addActivity(s, 0, { min: focusMin });
      });
      if (!awardedRef.current) {
        awardedRef.current = true;
        addXP(10, 'Focus session complete');
      }
      toast(`🍅 Focus session complete! Take a ${breakMin} minute break.`, 'green');
      pushNotif('🍅 Focus complete', `${focusMin} minutes of study logged.`);
      setMode('break');
      setRemain(breakMin * 60);
      setTotal(breakMin * 60);
    } else {
      toast('Break over — ready for the next focus session?');
      awardedRef.current = false;
      setMode('focus');
      setRemain(focusMin * 60);
      setTotal(focusMin * 60);
    }
    checkAchievementsNow();
    finishingRef.current = false;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [remain, running]);

  const addTask = (keyName: 'daily' | 'weekly', raw: string, clear: () => void): void => {
    const val = raw.trim();
    if (!val) return;
    update((s) => {
      s.studyTasks[keyName].push({ id: 't' + Date.now() + Math.random().toString(36).slice(2, 5), text: val, done: false });
    });
    clear();
  };

  const bookmarks = state.bookmarks.slice(0, 8);
  const recent = Object.keys(state.completed)
    .sort((a, b) => (state.completed[b].at || 0) - (state.completed[a].at || 0))
    .slice(0, 5);

  let weekXp = 0;
  let weekMin = 0;
  for (let d = 6; d >= 0; d--) {
    const a = state.activity[todayKey(new Date(Date.now() - d * 86400000))];
    if (a) {
      weekXp += a.xp || 0;
      weekMin += a.min || 0;
    }
  }

  const order = ['html', 'css', 'programming', 'js', 'ts', 'react'];
  let rec: { courseId: string; idx: number; title: string } | null = null;
  outer: for (const oid of order) {
    const oc = courseById(oid);
    if (!oc) continue;
    for (let oj = 0; oj < oc.topics.length; oj++) {
      if (!state.completed[`${oc.id}:${oj}`]) {
        rec = { courseId: oc.id, idx: oj, title: oc.topics[oj] };
        break outer;
      }
    }
  }
  const suggestions: Array<{ t: string; href: string }> = [];
  if (rec) suggestions.push({ t: `Study: ${rec.title}`, href: `#/lesson/${rec.courseId}/${rec.idx}` });
  suggestions.push({
    t: 'Take a lesson quiz (aim 60%+)',
    href: rec ? `#/lesson/${rec.courseId}/${rec.idx}` : '#/academy',
  });
  suggestions.push({ t: 'Solve one practice challenge', href: '#/practice' });
  suggestions.push({ t: 'Write one note about what you learned', href: '#/notes' });

  const mm = String(Math.floor(remain / 60)).padStart(2, '0');
  const ss = String(remain % 60).padStart(2, '0');
  const frac = total ? remain / total : 0;

  return (
    <div>
      <PageTitle>📚 Study Room</PageTitle>
      <PageSub>
        Organize your day: focus timer, checklists, saved lessons and your study rhythm. Consistency over perfection —
        missing a day never costs XP.
      </PageSub>

      <Grid $min="320px">
        <PomoCard>
          <h3 style={{ marginTop: 0 }}>🍅 Pomodoro timer</h3>
          <svg viewBox="0 0 120 120" width="190" height="190" role="timer" aria-label="Pomodoro timer">
            <circle cx="60" cy="60" r="52" fill="none" stroke="var(--border)" strokeWidth="9" />
            <circle
              cx="60"
              cy="60"
              r="52"
              fill="none"
              stroke={mode === 'focus' ? 'var(--purple)' : 'var(--green)'}
              strokeWidth="9"
              strokeLinecap="round"
              strokeDasharray="326.7"
              strokeDashoffset={String(326.7 * (1 - frac))}
              transform="rotate(-90 60 60)"
            />
            <text x="60" y="66" textAnchor="middle" fontSize="24" fontWeight="800" fill="var(--text)">
              {mm}:{ss}
            </text>
            <text x="60" y="86" textAnchor="middle" fontSize="11" fill="var(--muted)">
              {mode.toUpperCase()}
              {running ? ' · RUNNING' : ''}
            </text>
          </svg>
          <Row style={{ justifyContent: 'center', marginTop: 6 }}>
            <Button
              type="button"
              $variant="green"
              onClick={() => {
                if (remain <= 0) resetPomo();
                setRunning(true);
              }}
            >
              {running ? '● Running…' : remain < total ? '▶ Resume' : '▶ Start'}
            </Button>
            <Button type="button" $variant="ghost" onClick={() => setRunning(false)}>
              ⏸ Pause
            </Button>
            <Button type="button" $variant="ghost" onClick={() => resetPomo()}>
              ↺ Reset
            </Button>
          </Row>
          <Row style={{ justifyContent: 'center', marginTop: 14 }}>
            <label style={{ fontSize: 13.5 }}>
              Focus{' '}
              <Select
                aria-label="Focus minutes"
                value={focusMin}
                onChange={(e) => {
                  const v = Number(e.target.value);
                  setFocusMin(v);
                  resetPomo(v, breakMin);
                }}
              >
                <option value={15}>15 min</option>
                <option value={25}>25 min</option>
                <option value={50}>50 min</option>
              </Select>
            </label>
            <label style={{ fontSize: 13.5 }}>
              Break{' '}
              <Select
                aria-label="Break minutes"
                value={breakMin}
                onChange={(e) => {
                  const v = Number(e.target.value);
                  setBreakMin(v);
                  resetPomo(focusMin, v);
                }}
              >
                <option value={3}>3 min</option>
                <option value={5}>5 min</option>
                <option value={10}>10 min</option>
              </Select>
            </label>
          </Row>
          <p style={{ fontSize: 11.5, opacity: 0.75, marginTop: 12 }}>
            Sessions completed: <b>{state.pomoSessions}</b> · +10 XP per finished focus session. Study minutes are
            logged to your weekly stats.
          </p>
        </PomoCard>

        <Card>
          <h3 style={{ marginTop: 0 }}>☀️ Today’s checklist</h3>
          <TaskList tasks={state.studyTasks.daily} listKey="daily" />
          <TaskInputRow>
            <Input
              type="text"
              value={dailyNew}
              onChange={(e) => setDailyNew(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') addTask('daily', dailyNew, () => setDailyNew(''));
              }}
              placeholder="Add today’s task…"
              aria-label="New daily task"
            />
            <Button type="button" $small onClick={() => addTask('daily', dailyNew, () => setDailyNew(''))}>
              Add
            </Button>
          </TaskInputRow>

          <h3 style={{ margin: '22px 0 0' }}>📅 This week</h3>
          <TaskList tasks={state.studyTasks.weekly} listKey="weekly" />
          <TaskInputRow>
            <Input
              type="text"
              value={weeklyNew}
              onChange={(e) => setWeeklyNew(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') addTask('weekly', weeklyNew, () => setWeeklyNew(''));
              }}
              placeholder="Weekly goal…"
              aria-label="New weekly task"
            />
            <Button type="button" $small onClick={() => addTask('weekly', weeklyNew, () => setWeeklyNew(''))}>
              Add
            </Button>
          </TaskInputRow>
        </Card>
      </Grid>

      <Grid $min="320px" style={{ marginTop: 16 }}>
        <Card>
          <h3 style={{ marginTop: 0 }}>💡 Suggested routine (adapts to you)</h3>
          {suggestions.map((s, i) => (
            <Spread key={i} style={{ padding: '8px 0', borderBottom: '1px solid var(--border)' }}>
              <span>
                <b>Day step {i + 1}.</b> {s.t}
              </span>
              <LinkButton $variant="ghost" $small href={s.href}>
                Open
              </LinkButton>
            </Spread>
          ))}
          <p style={{ fontSize: 11.5, opacity: 0.75, marginTop: 10 }}>
            Checklist done today: {state.studyTasks.daily.filter((t) => t.done).length}/{state.studyTasks.daily.length}
            {' '}— ticking tasks earns no XP itself, but finishing study minutes does. Balance beats grinding.
          </p>
        </Card>

        <Card>
          <h3 style={{ marginTop: 0 }}>🔖 Saved lessons</h3>
          {bookmarks.length ? (
            bookmarks.map((k) => {
              const [cid, idxStr] = k.split(':');
              const c = courseById(cid);
              if (!c) return null;
              return (
                <a key={k} href={`#/lesson/${c.id}/${idxStr}`} style={{ display: 'block', padding: '4px 0', fontSize: 13 }}>
                  🔖 {c.topics[Number(idxStr)]}{' '}
                  <span style={{ opacity: 0.75 }}>— {c.title}</span>
                </a>
              );
            })
          ) : (
            <p style={{ fontSize: 13.5, opacity: 0.85 }}>No bookmarks yet — bookmark lessons from the lesson page.</p>
          )}
        </Card>

        <Card>
          <h3 style={{ marginTop: 0 }}>🕘 Recently completed</h3>
          {recent.length ? (
            recent.map((k) => {
              const [cid, idxStr] = k.split(':');
              const c = courseById(cid);
              if (!c) return null;
              return (
                <Spread key={k} style={{ padding: '6px 0', borderBottom: '1px solid var(--border)' }}>
                  <span>✅ {c.topics[Number(idxStr)]}</span>
                  <LinkButton $variant="ghost" $small href={`#/lesson/${c.id}/${idxStr}`}>
                    Review
                  </LinkButton>
                </Spread>
              );
            })
          ) : (
            <p style={{ fontSize: 13.5, opacity: 0.85 }}>Complete a lesson to see it here.</p>
          )}
          <Spread style={{ marginTop: 14, borderTop: '1px solid var(--border)', paddingTop: 10, fontSize: 12.5 }}>
            <span>
              This week: <b>{weekXp} XP</b>
            </span>
            <span>
              Study: <b>{Math.round(weekMin)} min</b>
            </span>
            <span>
              Streak: <b>🔥 {state.streak.count}</b>
            </span>
          </Spread>
        </Card>
      </Grid>
    </div>
  );
}
