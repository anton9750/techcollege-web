import { useState, type ReactNode } from 'react';
import styled from 'styled-components';
import { useTechCollege } from '../lib/store';
import { LAB_KEY, LS_KEY, LEGACY_LAB_KEY, LEGACY_LS_KEY, removeLocal } from '../lib/gamification';
import { completedCourses, levelInfo, todayKey } from '../lib/utils';
import {
  Button,
  Card,
  Chip,
  FieldLabel,
  Grid,
  Input,
  LinkButton,
  PageSub,
  PageTitle,
  ProgressBar,
  Row,
  Spread,
  Table,
} from '../components/ui';

const StatGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(135px, 1fr));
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

const AVATARS = ['🧑‍💻', '👩‍💻', '👨‍💻', '🦊', '🐱', '🚀', '🤖', '🦉', '🐢', '🌟'];

export function ProfilePage(): ReactNode {
  const { state, update, toast, resetAll } = useTechCollege();
  const [name, setName] = useState(state.username);
  const [resetArmed, setResetArmed] = useState(false);

  const li = levelInfo(state.xp);
  const totalLessons = Object.keys(state.completed).length;
  const quizVals = Object.values(state.quizBest);
  const quizAvg = quizVals.length ? Math.round(quizVals.reduce((a, b) => a + b, 0) / quizVals.length) : 0;
  const hours = Object.values(state.activity).reduce((s, a) => s + (a.min || 0), 0) / 60;
  const doneCourses = completedCourses(state);

  const weekRows: Array<{ label: string; xp: number; lessons: number; min: number }> = [];
  for (let d = 6; d >= 0; d--) {
    const dt = new Date(Date.now() - d * 86400000);
    const a = state.activity[todayKey(dt)] ?? { xp: 0, lessons: 0, min: 0 };
    weekRows.push({
      label: `${dt.toLocaleDateString(undefined, { weekday: 'short' })} ${dt.getDate()}`,
      xp: a.xp || 0,
      lessons: a.lessons || 0,
      min: a.min || 0,
    });
  }

  const saveProfile = (): void => {
    const v = name.trim();
    if (!v) return;
    update((s) => {
      s.username = v.slice(0, 40);
    });
    toast('Profile saved ✓', 'green');
  };

  const exportData = (): void => {
    const blob = new Blob([JSON.stringify({ exportedAt: new Date().toISOString(), state }, null, 2)], {
      type: 'application/json',
    });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'techcollege-web-progress.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    toast('Backup downloaded ✓', 'green');
  };

  const handleReset = (): void => {
    if (!resetArmed) {
      setResetArmed(true);
      window.setTimeout(() => setResetArmed(false), 4000);
      return;
    }
    removeLocal(LS_KEY, LEGACY_LS_KEY, LAB_KEY, LEGACY_LAB_KEY);
    resetAll();
    window.location.hash = '#/dashboard';
    window.setTimeout(() => window.location.reload(), 60);
  };

  return (
    <div>
      <PageTitle>👤 Your Profile</PageTitle>
      <PageSub>
        Everything is stored locally in your browser — no account, no server. Export your data below any time.
      </PageSub>

      <Grid $min="320px">
        <Card>
          <Spread>
            <span style={{ fontSize: 44 }}>{state.avatar}</span>
            <Chip $tone="purple">
              Level {li.level} · {li.title}
            </Chip>
          </Spread>
          <FieldLabel style={{ marginTop: 12 }}>Display name</FieldLabel>
          <Input type="text" value={name} onChange={(e) => setName(e.target.value)} style={{ width: '100%' }} />
          <div className="flabel" style={{ marginTop: 14, fontSize: 12.5, fontWeight: 700, opacity: 0.8 }}>
            Avatar
          </div>
          <Row>
            {AVATARS.map((a) => (
              <Button
                key={a}
                type="button"
                $variant="ghost"
                $small
                aria-label={`Avatar ${a}`}
                style={{ fontSize: 18, padding: '8px 11px', borderColor: state.avatar === a ? '#8B5CF6' : undefined }}
                onClick={() =>
                  update((s) => {
                    s.avatar = a;
                  })
                }
              >
                {a}
              </Button>
            ))}
          </Row>
          <Row style={{ marginTop: 16 }}>
            <Button type="button" $variant="green" $small onClick={saveProfile}>
              Save profile
            </Button>
          </Row>
          <div style={{ marginTop: 18 }}>
            <ProgressBar pct={li.pct} />
            <div style={{ fontSize: 11.5, opacity: 0.8, marginTop: 5 }}>
              {state.xp.toLocaleString()} XP
              {li.next ? ` · ${(li.next - state.xp).toLocaleString()} to Level ${li.level + 1}` : ' · max level'}
            </div>
          </div>
        </Card>

        <div>
          <StatGrid>
            <StatBox><div className="num">{state.xp.toLocaleString()}</div><div className="lbl">Total XP</div></StatBox>
            <StatBox><div className="num">{totalLessons}</div><div className="lbl">Lessons done</div></StatBox>
            <StatBox><div className="num">{doneCourses.length}</div><div className="lbl">Courses finished</div></StatBox>
            <StatBox><div className="num">{quizAvg}%</div><div className="lbl">Avg quiz best</div></StatBox>
            <StatBox><div className="num">🔥 {state.streak.count}</div><div className="lbl">Streak · best {state.streak.longest}</div></StatBox>
            <StatBox><div className="num">{hours.toFixed(1)}h</div><div className="lbl">Study time logged</div></StatBox>
            <StatBox><div className="num">{Object.keys(state.challengesDone).length}</div><div className="lbl">Challenges solved</div></StatBox>
            <StatBox><div className="num">{state.notes.length}</div><div className="lbl">Notes written</div></StatBox>
          </StatGrid>

          <Card style={{ marginTop: 16 }}>
            <h3 style={{ marginTop: 0 }}>🎓 Completed courses</h3>
            {doneCourses.length ? (
              doneCourses.map((c) => (
                <Spread key={c.id} style={{ padding: '6px 0', borderBottom: '1px solid var(--border)' }}>
                  <span>
                    {c.icon} {c.title}
                  </span>
                  <span>
                    <Chip $tone={state.exams[c.id]?.passed ? 'green' : 'blue'}>
                      {state.exams[c.id]?.passed ? `🏅 ${state.exams[c.id].score}%` : 'Exam pending'}
                    </Chip>{' '}
                    <LinkButton $variant="ghost" $small href={`#/course/${c.id}`}>
                      Open
                    </LinkButton>
                  </span>
                </Spread>
              ))
            ) : (
              <p style={{ fontSize: 13.5, opacity: 0.85 }}>None yet — finish all 15 lessons of any course.</p>
            )}
          </Card>
        </div>
      </Grid>

      <Grid $min="320px" style={{ marginTop: 16 }}>
        <Card>
          <h3 style={{ marginTop: 0 }}>📊 This week</h3>
          <Table>
            <thead>
              <tr>
                <th>Day</th>
                <th>XP</th>
                <th>Lessons</th>
                <th>Study</th>
              </tr>
            </thead>
            <tbody>
              {weekRows.map((r) => (
                <tr key={r.label}>
                  <td>{r.label}</td>
                  <td>{r.xp} XP</td>
                  <td>{r.lessons}</td>
                  <td>{r.min} min</td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card>

        <Card>
          <h3 style={{ marginTop: 0 }}>💾 Your data</h3>
          <p style={{ fontSize: 13.5, opacity: 0.85 }}>
            Export a JSON backup of all progress, notes and settings — or reset everything to start fresh. Reset cannot
            be undone (export first!).
          </p>
          <Row>
            <Button type="button" $variant="blue" onClick={exportData}>
              ⬇ Download my data (JSON)
            </Button>
            <Button type="button" $variant="red" onClick={handleReset}>
              {resetArmed ? 'Click again to confirm reset' : 'Reset all progress'}
            </Button>
          </Row>
          <div style={{ fontSize: 11.5, opacity: 0.75, marginTop: 10 }}>
            Storage: localStorage on this device/browser profile. Clearing site data also erases progress.
          </div>
        </Card>
      </Grid>
    </div>
  );
}
