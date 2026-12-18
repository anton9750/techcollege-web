import { useMemo, useState, type ReactNode } from 'react';
import styled from 'styled-components';
import { DATA } from '../data';
import { useTechCollege } from '../lib/store';
import { bumpToday } from '../lib/gamification';
import { compileSCSS, htmlDoc, loadBabel, reactPreviewDoc, runJS, transpileTS } from '../lib/runner';
import { navigate } from '../lib/router';
import { courseById, levelClass } from '../lib/utils';
import type { Challenge, ChallengeCheck } from '../types';
import {
  Button,
  Callout,
  Card,
  Chip,
  CodeBlock,
  CodeEditor,
  ConsoleBox,
  EmptyState,
  Grid,
  Input,
  LinkButton,
  PageSub,
  PageTitle,
  PreviewFrame,
  Row,
  Select,
  Spread,
} from '../components/ui';

/* ------------------------------- styled ------------------------------- */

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

const ChallengeCard = styled(Card)`
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 8px;

  &:hover {
    transform: translateY(-3px);
    box-shadow: ${({ theme }) => theme.shadow};
  }
`;

const CourseGridInternal = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
  gap: 16px;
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

function kindIcon(kind: Challenge['kind']): string {
  switch (kind) {
    case 'html': return '🌐';
    case 'js': return '⚡';
    case 'ts': return '🔷';
    case 'react': return '⚛️';
    default: return '🛠️';
  }
}

const KIND_LABEL: Record<Challenge['kind'], string> = {
  js: 'JavaScript (runs in sandbox)',
  html: 'HTML/CSS (preview + code checks)',
  ts: 'TypeScript (transpiled, then run)',
  react: 'React JSX (preview + code checks)',
  py: "Python (code checks — Python can't execute in the browser)",
  sql: 'SQL (code checks — no database in the browser)',
  scss: 'SCSS (code checks + compile preview where possible)',
};

/* ------------------------------- Practice ------------------------------- */

export function PracticePage(): ReactNode {
  const { state } = useTechCollege();
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('All challenges');
  const [lvl, setLvl] = useState('All levels');
  const [todoOnly, setTodoOnly] = useState(false);

  const cats = useMemo(() => {
    const arr = ['All challenges'];
    for (const c of DATA.challenges) if (!arr.includes(c.cat)) arr.push(c.cat);
    return arr;
  }, []);

  const weakEntries = Object.entries(state.weakTopics)
    .map(([k, n]) => ({ key: k, n }))
    .sort((a, b) => b.n - a.n)
    .slice(0, 5);

  const list = DATA.challenges.filter((ch) => {
    const needle = q.trim().toLowerCase();
    return (
      (cat === 'All challenges' || ch.cat === cat) &&
      (lvl === 'All levels' || ch.lvl === lvl) &&
      (!todoOnly || !state.challengesDone[ch.id]) &&
      (!needle || `${ch.title} ${ch.desc} ${ch.cat}`.toLowerCase().includes(needle))
    );
  });

  return (
    <div>
      <PageTitle>💪 Practice Room</PageTitle>
      <PageSub>
        Coding challenges across HTML, CSS, JavaScript, TypeScript and React — with runnable checks, hints and
        solutions. Passing a challenge for the first time awards its XP once.
      </PageSub>

      {weakEntries.length > 0 && (
        <Card style={{ marginBottom: 16, borderColor: '#92400E' }}>
          <h3 style={{ marginTop: 0 }}>🎯 Topics to revisit</h3>
          <p style={{ fontSize: 13.5, opacity: 0.85, marginTop: 0 }}>Based on quiz attempts below 60%:</p>
          {weakEntries.map((w) => {
            const [cid, idxStr] = w.key.split(':');
            const c = courseById(cid);
            if (!c) return null;
            const index = Number(idxStr);
            return (
              <Spread key={w.key} style={{ padding: '7px 0', borderBottom: '1px solid var(--border)' }}>
                <span>
                  <b>{c.topics[index]}</b>{' '}
                  <span style={{ fontSize: 12.5, opacity: 0.8 }}>
                    — {c.title} ({w.n} weak attempt{w.n > 1 ? 's' : ''})
                  </span>
                </span>
                <LinkButton $variant="amber" $small href={`#/lesson/${c.id}/${index}`}>
                  Revisit →
                </LinkButton>
              </Spread>
            );
          })}
        </Card>
      )}

      <Card style={{ marginBottom: 16 }}>
        <Spread>
          <div>
            <h3 style={{ margin: 0 }}>📝 Exam Preparation</h3>
            <p style={{ fontSize: 13.5, opacity: 0.85, margin: '4px 0 0' }}>
              Timed mock exams by topic, plus your weak-topic tracker.
            </p>
          </div>
          <LinkButton $variant="amber" href="#/exam-prep">
            Open Exam Prep →
          </LinkButton>
        </Spread>
      </Card>

      <FilterRow>
        <Input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search challenges…"
          aria-label="Search challenges"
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
        <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13.5 }}>
          <input type="checkbox" checked={todoOnly} onChange={(e) => setTodoOnly(e.target.checked)} /> Only not yet
          completed
        </label>
      </FilterRow>

      {list.length ? (
        <CourseGridInternal>
          {list.map((ch) => {
            const done = !!state.challengesDone[ch.id];
            return (
              <ChallengeCard
                key={ch.id}
                role="link"
                tabIndex={0}
                onClick={() => navigate(`/challenge/${ch.id}`)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') navigate(`/challenge/${ch.id}`);
                }}
              >
                <Spread>
                  <CardIco>{kindIcon(ch.kind)}</CardIco>
                  <Chip $tone={done ? 'green' : levelClass(ch.lvl)}>{done ? '✓ Done' : ch.lvl}</Chip>
                </Spread>
                <h3>{ch.title}</h3>
                <p style={{ margin: 0, fontSize: 13.5, opacity: 0.85 }}>{ch.desc}</p>
                <Row style={{ fontSize: 12.5, opacity: 0.8 }}>
                  <span>{ch.cat}</span>
                  <span>⭐ +{ch.xp} XP</span>
                </Row>
              </ChallengeCard>
            );
          })}
        </CourseGridInternal>
      ) : (
        <EmptyState>
          <div className="big">🔍</div>
          <h3>No challenges match</h3>
          <p>Adjust the filters.</p>
        </EmptyState>
      )}
    </div>
  );
}

/* ------------------------------- Challenge ------------------------------- */

interface CheckResult {
  label: string;
  pass: boolean;
}

function checkContains(code: string, check: ChallengeCheck): CheckResult[] {
  const results: CheckResult[] = [];
  for (const s of check.containsAll ?? []) {
    results.push({ label: `contains: ${s.slice(0, 40)}`, pass: code.includes(s) });
  }
  for (const s of check.excludes ?? []) {
    results.push({ label: `does not contain: ${s.slice(0, 40)}`, pass: !code.includes(s) });
  }
  return results;
}

export function ChallengePage({ challengeId }: { challengeId: string }): ReactNode {
  const { state, update, addXP, toast, checkAchievementsNow } = useTechCollege();
  const ch = DATA.challenges.find((c) => c.id === challengeId);

  const [code, setCode] = useState<string>(() => {
    if (!ch) return '';
    const last = state.challengeAttempts[ch.id];
    return last?.code ? last.code : ch.starter;
  });
  const [hintCount, setHintCount] = useState(0);
  const [showSolution, setShowSolution] = useState(false);
  const [results, setResults] = useState<CheckResult[] | null>(null);
  const [note, setNote] = useState('');
  const [outText, setOutText] = useState('Output appears here after Run/Check.');
  const [outTone, setOutTone] = useState<'err' | 'ok' | ''>('');
  const [previewDoc, setPreviewDoc] = useState<string | null>(null);
  const [checking, setChecking] = useState(false);

  if (!ch) {
    return (
      <EmptyState>
        <h2>Challenge not found</h2>
        <LinkButton href="#/practice">Practice Room</LinkButton>
      </EmptyState>
    );
  }

  const done = !!state.challengesDone[ch.id];

  const doPreview = async (): Promise<void> => {
    setPreviewDoc(null);
    if (ch.kind === 'html') {
      setPreviewDoc(htmlDoc(code));
    } else if (ch.kind === 'react') {
      try {
        const Babel = await loadBabel();
        const out = Babel.transform(code, {
          presets: [['react', { runtime: 'classic' }]],
          sourceType: 'module',
          filename: 'challenge.jsx',
        }).code;
        setPreviewDoc(reactPreviewDoc(out, '', null));
      } catch (e) {
        setPreviewDoc(
          reactPreviewDoc('', '', `Preview unavailable: ${e instanceof Error ? e.message : String(e)} (CDN blocked?) — code checks still work below.`),
        );
      }
    } else if (ch.kind === 'scss') {
      try {
        const css = await compileSCSS(code);
        const body =
          `<style>${css.replace(/<\/style>/gi, '<\\/style>')}</style>` +
          "<div class='hero' style='border:1px solid #263445;border-radius:12px;padding:24px'><h2>Preview box</h2><p>If your mixin/class applied, this is styled.</p></div>";
        setPreviewDoc(htmlDoc(body));
      } catch (e) {
        setPreviewDoc(
          htmlDoc(
            `<p style="color:#b91c1c">SCSS compile preview unavailable in this browser right now (${e instanceof Error ? e.message : String(e)}). Code checks still run below.</p>`,
          ),
        );
      }
    } else {
      toast('Preview is available for HTML/CSS and React challenges. Use Run & check for code output.');
    }
  };

  const runCheck = async (): Promise<void> => {
    setChecking(true);
    const check = ch.check ?? {};
    const res = checkContains(code, check);
    let checkNote = '';
    const runnable = ch.kind === 'js' || ch.kind === 'ts';
    setOutText('Checking…');
    setOutTone('');

    if (runnable && (check.outputIncludes || check.outputExcludes)) {
      try {
        const jsCode = ch.kind === 'ts' ? await transpileTS(code) : code;
        const r = await runJS(jsCode);
        setOutText(`${r.logs ? r.logs + '\n' : ''}${r.error ? `Error: ${r.error}` : 'Ran without errors ✓'}`);
        setOutTone(r.error ? 'err' : 'ok');
        for (const s of check.outputIncludes ?? []) {
          res.push({ label: `output contains: ${s}`, pass: (r.logs ?? '').includes(s) });
        }
        for (const s of check.outputExcludes ?? []) {
          if (s === '__noerror__') {
            res.push({ label: 'runs without errors', pass: !r.error });
          } else {
            res.push({ label: `output does not contain: ${s}`, pass: !(r.logs ?? '').includes(s) });
          }
        }
        if (!check.outputIncludes && !check.outputExcludes) {
          res.push({ label: 'runs without errors', pass: !r.error });
        }
        checkNote = 'Code executed in a sandboxed iframe — your code never runs in the main app.';
      } catch (e) {
        setOutText(`Could not run: ${e instanceof Error ? e.message : String(e)}`);
        setOutTone('err');
        checkNote = 'Execution failed to start (compiler/CDN issue?). Code checks above still apply.';
      }
    } else if (ch.kind === 'html') {
      setPreviewDoc(htmlDoc(code));
      setOutText('HTML preview rendered on the right. Checks inspect your markup/CSS text.');
      checkNote = 'Make sure the preview actually looks right — checks are necessary, not sufficient.';
    } else {
      setOutText(
        `This kind (${ch.kind}) is checked by requirements (it cannot execute in the browser). Python/SQL/SCSS logic is verified by code inspection here — practice the real execution in your own environment/Code Lab.`,
      );
    }

    const finalResults = res.length ? res : [{ label: 'no checks defined', pass: true }];
    const passed = finalResults.every((r) => r.pass);
    setResults(finalResults);
    setNote(checkNote);

    const wasDone = !!state.challengesDone[ch.id];
    const tries = (state.challengeAttempts[ch.id]?.tries ?? 0) + 1;
    update((s) => {
      s.challengeAttempts[ch.id] = { code, at: Date.now(), passed, tries };
      if (passed && !s.challengesDone[ch.id]) {
        s.challengesDone[ch.id] = { at: Date.now() };
        s.challengeAttempts[ch.id].passed = true;
        bumpToday(s, 'challenges');
      }
    });
    if (passed) {
      if (!wasDone) {
        addXP(ch.xp, `Challenge: ${ch.title}`);
      } else {
        toast('Passed again ✓ (XP already earned for this challenge).', 'green');
      }
      checkAchievementsNow();
      window.setTimeout(() => navigate('/practice'), 900);
    }
    setChecking(false);
  };

  const passedAll = results ? results.every((r) => r.pass) : null;

  return (
    <div>
      <p style={{ fontSize: 12.5, opacity: 0.75 }}>
        <a href="#/practice">💪 Practice</a> / {ch.cat} / {ch.lvl}
      </p>
      <Spread style={{ marginTop: 8 }}>
        <PageTitle style={{ margin: 0 }}>{ch.title}</PageTitle>
        {done ? (
          <Chip $tone="green" style={{ padding: '8px 14px' }}>
            ✓ Completed · +{ch.xp} XP earned
          </Chip>
        ) : (
          <Chip $tone="purple" style={{ padding: '8px 14px' }}>
            ⭐ +{ch.xp} XP
          </Chip>
        )}
      </Spread>
      <PageSub style={{ marginTop: 10 }}>{ch.desc}</PageSub>

      <Grid $min="320px">
        <div>
          <Card>
            <h3 style={{ marginTop: 0 }}>📋 Requirements</h3>
            <ul style={{ margin: '8px 0', paddingLeft: 20, opacity: 0.9 }}>
              {ch.req.map((r, i) => (
                <li key={i}>{r}</li>
              ))}
            </ul>
            <p style={{ fontSize: 11.5, opacity: 0.75 }}>Mode: {KIND_LABEL[ch.kind]}</p>
            <Row style={{ marginTop: 10 }}>
              <Button
                type="button"
                $variant="ghost"
                $small
                disabled={hintCount >= ch.hints.length}
                onClick={() => setHintCount((n) => Math.min(ch.hints.length, n + 1))}
              >
                💡 Show hint
              </Button>
              <Button type="button" $variant="ghost" $small onClick={() => setShowSolution(true)}>
                👀 Reveal solution
              </Button>
            </Row>
            {ch.hints.slice(0, hintCount).map((h, i) => (
              <Callout key={i} $tone="amber" style={{ margin: '8px 0' }}>
                💡 {h}
              </Callout>
            ))}
            {showSolution && (
              <div style={{ marginTop: 12 }}>
                <div style={{ fontSize: 13.5, fontWeight: 700, opacity: 0.85 }}>
                  SOLUTION (try to solve it yourself first!)
                </div>
                <CodeBlock code={ch.solution} lang={ch.cat} />
              </div>
            )}
          </Card>

          <Card style={{ marginTop: 16 }}>
            <h3 style={{ marginTop: 0 }}>🏁 Check my solution</h3>
            <p style={{ fontSize: 13.5, opacity: 0.85 }}>
              Runs your code in a sandbox (for runnable kinds) / checks requirements. Passing awards XP once.
            </p>
            <Row>
              <Button type="button" $variant="green" disabled={checking} onClick={() => void runCheck()}>
                ▶ {ch.kind === 'js' || ch.kind === 'ts' ? 'Run & check' : 'Check answer'}
              </Button>
              <Button type="button" $variant="ghost" onClick={() => void doPreview()}>
                👁 Preview
              </Button>
              <Button
                type="button"
                $variant="ghost"
                onClick={() => {
                  setCode(ch.starter);
                  setResults(null);
                  setOutText('Output appears here after Run/Check.');
                }}
              >
                Reset starter
              </Button>
            </Row>
            {results && (
              <Card $pad="14px" style={{ marginTop: 14, borderColor: passedAll ? '#166534' : '#991B1B' }}>
                <h3 style={{ marginTop: 0 }}>{passedAll ? '✅ Challenge passed!' : '🔍 Not yet — keep going'}</h3>
                {results.map((r, i) => (
                  <div key={i} style={{ fontSize: 13.5, padding: '3px 0' }}>
                    {r.pass ? '✅' : '❌'} {r.label}
                  </div>
                ))}
                {note && <p style={{ fontSize: 13.5, opacity: 0.85 }}>{note}</p>}
              </Card>
            )}
            <ConsoleBox style={{ marginTop: 12 }} aria-live="polite">
              {outTone ? <span className={outTone}>{outText}</span> : outText}
            </ConsoleBox>
          </Card>
        </div>

        <div>
          <h3 style={{ marginTop: 0, fontSize: 13.5, opacity: 0.8 }}>CODE</h3>
          <CodeEditor value={code} onChange={setCode} rows={14} ariaLabel="Challenge code" />
          {previewDoc && (
            <PreviewFrame title="Challenge preview" sandbox="allow-scripts allow-modals" style={{ marginTop: 14 }} srcDoc={previewDoc} />
          )}
        </div>
      </Grid>
    </div>
  );
}
