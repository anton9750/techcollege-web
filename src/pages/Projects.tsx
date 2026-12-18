import { useState, type ReactNode } from 'react';
import styled from 'styled-components';
import { DATA } from '../data';
import { useTechCollege } from '../lib/store';
import { bumpToday } from '../lib/gamification';
import { navigate } from '../lib/router';
import { formatDate, levelClass } from '../lib/utils';
import {
  Button,
  Card,
  CheckItem,
  Chip,
  EmptyState,
  Grid,
  LinkButton,
  PageSub,
  PageTitle,
  ProgressBar,
  Row,
  Select,
  Spread,
} from '../components/ui';

const ProjectGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
  gap: 16px;
`;

const ProjectCard = styled(Card)`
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

const ObjList = styled.ul`
  margin: 8px 0;
  padding-left: 20px;
  color: ${({ theme }) => (theme.mode === 'light' ? '#334155' : '#CBD5E1')};
`;

/* -------------------------------- projects -------------------------------- */

export function ProjectsPage(): ReactNode {
  const { state } = useTechCollege();
  const [lvl, setLvl] = useState('All levels');
  const doneCount = DATA.projects.filter((p) => state.projects[p.id]?.done).length;
  const list = DATA.projects.filter((p) => lvl === 'All levels' || p.lvl === lvl);

  return (
    <div>
      <PageTitle>🚀 Projects</PageTitle>
      <PageSub>
        15 portfolio-grade builds from beginner to advanced — each with objectives, tech, step-by-step plan and a
        completion checklist. Finishing all items earns <b>+300 XP</b> (once per project).
      </PageSub>
      <Row style={{ marginBottom: 16 }}>
        <Chip $tone="purple">
          Completed {doneCount} / {DATA.projects.length}
        </Chip>
        <Select value={lvl} onChange={(e) => setLvl(e.target.value)} aria-label="Difficulty">
          <option>All levels</option>
          <option>Beginner</option>
          <option>Intermediate</option>
          <option>Advanced</option>
        </Select>
      </Row>

      <ProjectGrid>
        {list.map((p) => {
          const st = state.projects[p.id] ?? { checks: {}, done: false };
          const doneN = p.checklist.filter((_, i) => st.checks[String(i)]).length;
          const pct = Math.round((100 * doneN) / p.checklist.length);
          return (
            <ProjectCard
              key={p.id}
              role="link"
              tabIndex={0}
              onClick={() => navigate(`/project/${p.id}`)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') navigate(`/project/${p.id}`);
              }}
            >
              <Spread>
                <CardIco>🛠️</CardIco>
                <Chip $tone={st.done ? 'green' : levelClass(p.lvl)}>{st.done ? '✓ Done' : p.lvl}</Chip>
              </Spread>
              <h3>{p.title}</h3>
              <p style={{ margin: 0, fontSize: 13.5, opacity: 0.85 }}>{p.desc}</p>
              <Row style={{ fontSize: 12.5, opacity: 0.85 }}>
                <span>⭐ +{p.xp} XP</span>
                <span>{p.tech.join(' · ')}</span>
              </Row>
              <ProgressBar pct={pct} />
              <div style={{ fontSize: 11.5, opacity: 0.75 }}>
                {doneN}/{p.checklist.length} checklist items · {pct}%
              </div>
            </ProjectCard>
          );
        })}
      </ProjectGrid>
    </div>
  );
}

export function ProjectPage({ projectId }: { projectId: string }): ReactNode {
  const { state, update, addXP, pushNotif, checkAchievementsNow } = useTechCollege();
  const p = DATA.projects.find((x) => x.id === projectId);

  if (!p) {
    return (
      <EmptyState>
        <h2>Project not found</h2>
        <LinkButton href="#/projects">Projects</LinkButton>
      </EmptyState>
    );
  }

  const st = state.projects[p.id] ?? { checks: {}, done: false };
  const doneN = p.checklist.filter((_, i) => st.checks[String(i)]).length;
  const pct = Math.round((100 * doneN) / p.checklist.length);

  const toggle = (index: number, checked: boolean): void => {
    update((s) => {
      if (!s.projects[p.id]) s.projects[p.id] = { checks: {}, done: false };
      s.projects[p.id].checks[String(index)] = checked;
      if (checked) bumpToday(s, 'projects');
    });
  };

  const complete = (): void => {
    update((s) => {
      if (!s.projects[p.id]) s.projects[p.id] = { checks: {}, done: false };
      s.projects[p.id].done = true;
    });
    addXP(p.xp, `Project complete: ${p.title}`);
    pushNotif('🚀 Project complete!', `${p.title} (+${p.xp} XP)`);
    checkAchievementsNow();
  };

  return (
    <div>
      <p style={{ fontSize: 12.5, opacity: 0.75 }}>
        <a href="#/projects">🚀 Projects</a> / {p.lvl}
      </p>
      <PageTitle style={{ marginTop: 8 }}>{p.title}</PageTitle>
      <PageSub>{p.desc}</PageSub>
      <Row>
        <Chip $tone={levelClass(p.lvl)}>{p.lvl}</Chip>
        <Chip $tone="blue">⭐ +{p.xp} XP</Chip>
        {p.tech.map((t) => (
          <Chip key={t}>{t}</Chip>
        ))}
      </Row>

      <Grid $min="320px" style={{ marginTop: 16 }}>
        <div>
          <Card>
            <h3 style={{ marginTop: 0 }}>🎯 Learning objectives</h3>
            <ObjList>
              {p.objectives.map((o, i) => (
                <li key={i}>{o}</li>
              ))}
            </ObjList>
          </Card>
          <Card style={{ marginTop: 16 }}>
            <h3 style={{ marginTop: 0 }}>🪜 Step-by-step plan</h3>
            <ObjList>
              {p.steps.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ObjList>
            <p style={{ fontSize: 13.5, opacity: 0.85 }}>
              Suggested structure: <code>src/ (features, components, lib)</code> — adapt to the tech chosen. Build in
              small verified steps; screenshot progress for your portfolio README.
            </p>
          </Card>
        </div>

        <Card>
          <Spread>
            <h3 style={{ margin: 0 }}>✅ Completion checklist</h3>
            <Chip $tone={st.done ? 'green' : 'purple'}>
              {doneN}/{p.checklist.length}
            </Chip>
          </Spread>
          <div style={{ margin: '12px 0' }}>
            <ProgressBar pct={pct} tone={st.done ? 'green' : undefined} />
          </div>
          {p.checklist.map((item, i) => (
            <CheckItem key={i} $done={!!st.checks[String(i)]}>
              <input
                type="checkbox"
                checked={!!st.checks[String(i)]}
                onChange={(e) => toggle(i, e.target.checked)}
              />
              <span style={{ flex: 1 }}>{item}</span>
            </CheckItem>
          ))}
          <div style={{ marginTop: 16 }}>
            {st.done ? (
              <Chip $tone="green" style={{ padding: '9px 16px', fontSize: 13 }}>
                🎉 Project completed · +{p.xp} XP earned
              </Chip>
            ) : (
              <>
                <Button type="button" $variant="green" disabled={pct < 100} onClick={complete}>
                  🏁 Mark project complete (+{p.xp} XP)
                </Button>
                <div style={{ fontSize: 11.5, opacity: 0.75, marginTop: 8 }}>
                  Complete every checklist item to enable. Be honest — this is your portfolio.
                </div>
              </>
            )}
          </div>
        </Card>
      </Grid>
    </div>
  );
}

/* ------------------------------ achievements ------------------------------ */

const AchGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
  gap: 14px;
`;

const AchCard = styled(Card)<{ $unlocked?: boolean }>`
  text-align: center;
  opacity: ${({ $unlocked }) => ($unlocked ? 1 : 0.55)};

  .ico {
    width: 58px;
    height: 58px;
    border-radius: 50%;
    margin: 2px auto 10px;
    display: grid;
    place-items: center;
    font-size: 27px;
    background: ${({ theme, $unlocked }) => ($unlocked ? 'linear-gradient(135deg,#451A03,#92400E)' : theme.card2)};
    border: 2px solid ${({ theme, $unlocked }) => ($unlocked ? theme.amber : theme.border)};
  }
`;

export function AchievementsPage(): ReactNode {
  const { state } = useTechCollege();
  const unlocked = Object.keys(state.achievements).length;
  return (
    <div>
      <PageTitle>🏆 Achievements</PageTitle>
      <PageSub>
        {unlocked} of {DATA.achievements.length} unlocked. Every achievement is earned by real progress — lessons,
        quizzes, exams, challenges, projects, notes and streaks. Locked ones show you exactly what to do next.
      </PageSub>
      <div style={{ maxWidth: 560, marginBottom: 20 }}>
        <ProgressBar pct={Math.round((100 * unlocked) / DATA.achievements.length)} tone="amber" />
      </div>
      <AchGrid>
        {DATA.achievements.map((a) => {
          const un = !!state.achievements[a.id];
          return (
            <AchCard key={a.id} $unlocked={un}>
              <div className="ico">{un ? a.icon : '🔒'}</div>
              <h3 style={{ margin: '0 0 4px' }}>{a.title}</h3>
              <p style={{ fontSize: 13.5, opacity: 0.85, margin: 0 }}>{a.desc}</p>
              <div style={{ fontSize: 11.5, marginTop: 8, color: un ? '#22C55E' : undefined, opacity: un ? 1 : 0.7 }}>
                {un ? `Unlocked ${formatDate(state.achievements[a.id])}` : 'Locked'}
              </div>
            </AchCard>
          );
        })}
      </AchGrid>
    </div>
  );
}
