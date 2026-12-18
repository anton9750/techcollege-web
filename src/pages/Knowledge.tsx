import { useEffect, useMemo, useState, type ReactNode } from 'react';
import styled from 'styled-components';
import { DATA } from '../data';
import { runJS } from '../lib/runner';
import { slugify } from '../lib/utils';
import type { FunctionEntry, KbEntry } from '../types';
import {
  Button,
  Callout,
  Card,
  CodeBlock,
  ConsoleBox,
  EmptyState,
  Input,
  Kbd,
  PageSub,
  PageTitle,
  Row,
  Select,
  TabButton,
  Table,
  Tabs,
} from '../components/ui';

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

const EntryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(360px, 1fr));
  gap: 16px;
`;

const EntryMeta = styled.div`
  font-size: 11.5px;
  font-weight: 800;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  opacity: 0.75;
`;

export function KnowledgePage({ func, topic }: { func?: string; topic?: string }): ReactNode {
  const [mode, setMode] = useState<'func' | 'kb'>(topic ? 'kb' : 'func');
  const [search, setSearch] = useState('');
  const [cat, setCat] = useState('All');
  const [runOut, setRunOut] = useState<Record<string, { text: string; tone?: 'err' | 'ok' }>>({});
  const [target] = useState<string>(() => (topic ? topic : func ?? ''));

  const cats = useMemo(() => {
    const arr = ['All'];
    const list = mode === 'func' ? DATA.functions : DATA.kb;
    for (const f of list) if (!arr.includes(f.cat)) arr.push(f.cat);
    return arr;
  }, [mode]);

  useEffect(() => {
    setCat('All');
  }, [mode]);

  const filteredFuncs = useMemo(() => {
    const needle = search.trim().toLowerCase();
    return DATA.functions.filter(
      (f) =>
        (cat === 'All' || f.cat === cat) &&
        (!needle || `${f.name} ${f.cat} ${f.desc} ${f.example}`.toLowerCase().includes(needle)),
    );
  }, [search, cat]);

  const filteredKb = useMemo(() => {
    const needle = search.trim().toLowerCase();
    return DATA.kb.filter(
      (f) =>
        (cat === 'All' || f.cat === cat) &&
        (!needle || `${f.title} ${f.cat} ${f.def} ${f.example}`.toLowerCase().includes(needle)),
    );
  }, [search, cat]);

  useEffect(() => {
    if (!target) return;
    const el = document.getElementById(`entry-${slugify(target)}`);
    if (el) {
      const t = window.setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'center' }), 120);
      return () => window.clearTimeout(t);
    }
    return undefined;
  }, [target, mode, filteredFuncs, filteredKb]);

  const runExample = async (f: FunctionEntry): Promise<void> => {
    setRunOut((prev) => ({ ...prev, [f.name]: { text: 'Running…' } }));
    const ex = f.example;
    const code =
      /^\s*(const|let|var)\b/.test(ex) || /;\s*\S/.test(ex)
        ? `${ex}\nconsole.log('— example finished —');`
        : `console.log(${ex});`;
    const r = await runJS(code);
    setRunOut((prev) => ({
      ...prev,
      [f.name]: {
        text: r.logs ? r.logs : r.error ? `Error: ${r.error}` : '(no console output — the example returns a value; see Output above)',
        tone: r.error ? 'err' : undefined,
      },
    }));
  };

  const funcCard = (f: FunctionEntry): ReactNode => (
    <Card key={f.name} id={`entry-${slugify(f.name)}`} style={target === f.name ? { borderColor: '#8B5CF6' } : undefined}>
      <EntryMeta>
        {f.cat} · {f.lang}
      </EntryMeta>
      <h3 style={{ margin: '6px 0 4px', fontFamily: 'ui-monospace, Consolas, monospace' }}>{f.name}</h3>
      <p style={{ fontSize: 13.5, margin: 0 }}>{f.desc}</p>
      <div style={{ fontSize: 11.5, fontWeight: 700, opacity: 0.75, marginTop: 12 }}>SYNTAX</div>
      <CodeBlock code={f.syntax} lang={f.lang} />
      <Table>
        <tbody>
          <tr>
            <th style={{ width: 110 }}>Parameters</th>
            <td>{f.params}</td>
          </tr>
          <tr>
            <th>Returns</th>
            <td>{f.ret}</td>
          </tr>
          <tr>
            <th>Example</th>
            <td style={{ fontFamily: 'ui-monospace, Consolas, monospace' }}>{f.example}</td>
          </tr>
          <tr>
            <th>Output</th>
            <td style={{ fontFamily: 'ui-monospace, Consolas, monospace' }}>{f.output}</td>
          </tr>
        </tbody>
      </Table>
      <p style={{ fontSize: 13.5, marginTop: 10 }}>
        <b>Use it for:</b> {f.use}
      </p>
      <Callout $tone="amber" style={{ marginBottom: 0 }}>
        ⚠️ <b>Common mistake:</b> {f.mistake}
      </Callout>
      {f.lang === 'JavaScript' && (
        <>
          <Row style={{ marginTop: 12 }}>
            <Button type="button" $variant="blue" $small onClick={() => void runExample(f)}>
              ▶ Run example
            </Button>
          </Row>
          {runOut[f.name] && (
            <ConsoleBox aria-live="polite" style={{ marginTop: 10, minHeight: 60 }}>
              {runOut[f.name].tone ? <span className={runOut[f.name].tone}>{runOut[f.name].text}</span> : runOut[f.name].text}
            </ConsoleBox>
          )}
        </>
      )}
    </Card>
  );

  const kbCard = (f: KbEntry): ReactNode => (
    <Card key={f.title} id={`entry-${slugify(f.title)}`} style={target === f.title ? { borderColor: '#8B5CF6' } : undefined}>
      <EntryMeta>{f.cat}</EntryMeta>
      <h3 style={{ margin: '6px 0 4px' }}>{f.title}</h3>
      <p style={{ fontSize: 13.5, margin: 0 }}>{f.def}</p>
      <p style={{ fontSize: 13.5 }}>
        <b>When to use:</b> {f.whenUse}
      </p>
      <CodeBlock code={f.syntax} lang={f.cat} />
      <p style={{ fontSize: 13.5 }}>
        <b>Example:</b> {f.example}
      </p>
      <p style={{ fontSize: 13.5, opacity: 0.85 }}>{f.explain}</p>
      <Callout $tone="amber" style={{ marginBottom: 0 }}>
        ⚠️ <b>Common mistake:</b> {f.mistake}
      </Callout>
      <p style={{ fontSize: 11.5, opacity: 0.75 }}>Related: {f.related}</p>
    </Card>
  );

  const empty = mode === 'func' ? filteredFuncs.length === 0 : filteredKb.length === 0;

  return (
    <div>
      <PageTitle>📚 Knowledge Base</PageTitle>
      <PageSub>
        Quick-reference encyclopedia for concepts, plus the developer Function Library — every method with syntax,
        parameters, return values, examples, outputs and common mistakes. <Kbd>Ctrl+K</Kbd> searches everything.
      </PageSub>

      <Tabs>
        <TabButton type="button" $active={mode === 'func'} onClick={() => setMode('func')}>
          ƒ Function Library
        </TabButton>
        <TabButton type="button" $active={mode === 'kb'} onClick={() => setMode('kb')}>
          📖 Concepts
        </TabButton>
      </Tabs>

      <FilterRow>
        <Input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search entries… (e.g. map, reduce, closure)"
          aria-label="Search knowledge base"
        />
        <Select value={cat} onChange={(e) => setCat(e.target.value)} aria-label="Category">
          {cats.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </Select>
      </FilterRow>

      {empty ? (
        <EmptyState>
          <div className="big">📚</div>
          <h3>No entries match</h3>
          <p>Try another search.</p>
        </EmptyState>
      ) : (
        <EntryGrid>{mode === 'func' ? filteredFuncs.map(funcCard) : filteredKb.map(kbCard)}</EntryGrid>
      )}
    </div>
  );
}
