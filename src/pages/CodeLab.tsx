import { useEffect, useState, type ReactNode } from 'react';
import styled from 'styled-components';
import { useTechCollege } from '../lib/store';
import { bumpToday, LAB_KEY, LEGACY_LAB_KEY, readLocal } from '../lib/gamification';
import {
  compileSCSS,
  htmlDoc,
  loadBabel,
  reactPreviewDoc,
  runJS,
  transpileTS,
} from '../lib/runner';
import {
  Button,
  Callout,
  CodeBlock,
  CodeEditor,
  ConsoleBox,
  FieldLabel,
  Grid,
  Input,
  PageSub,
  PageTitle,
  PreviewFrame,
  Row,
  Select,
  TabButton,
  Tabs,
  Textarea,
} from '../components/ui';

type LabTab = 'web' | 'js' | 'ts' | 'react' | 'scss' | 'tailwind' | 'json' | 'api';

const LAB_TABS: Array<{ id: LabTab; label: string }> = [
  { id: 'web', label: '🌐 Web (HTML+CSS+JS)' },
  { id: 'js', label: '⚡ JavaScript' },
  { id: 'ts', label: '🔷 TypeScript' },
  { id: 'react', label: '⚛️ React (JSX)' },
  { id: 'scss', label: '💅 SCSS' },
  { id: 'tailwind', label: '🌊 Tailwind' },
  { id: 'json', label: '{ } JSON' },
  { id: 'api', label: '🔌 API Playground' },
];

interface LabDrafts {
  webHtml: string;
  webCss: string;
  webJs: string;
  js: string;
  ts: string;
  react: string;
  reactCss: string;
  scss: string;
  tailwind: string;
  json: string;
}

const LAB_DEFAULTS: LabDrafts = {
  webHtml: "<h1>Hello, TechCollege!</h1>\n<p>Edit the three panes, then hit Run.</p>\n<button id=\"btn\">Click me</button>",
  webCss: 'body { font-family: system-ui, sans-serif; padding: 16px; }\nbutton { background: #8B5CF6; color: #fff; border: 0; padding: 10px 16px; border-radius: 10px; cursor: pointer; }',
  webJs: "document.getElementById('btn').addEventListener('click', () => {\n  document.body.style.background = '#EEF2FF';\n});",
  js: "// JavaScript playground — console.log your experiments\nconst prices = [120, 45, 300];\nconsole.log(prices.filter(p => p < 100).map(p => p * 0.8));",
  ts: '// TypeScript playground — types are checked away at compile time\ninterface Course { id: number; title: string }\nfunction label(c: Course): string {\n  return c.title + " (#" + c.id + ")";\n}\nconsole.log(label({ id: 1, title: "HTML" }));',
  react: "function App() {\n  const [count, setCount] = React.useState(0);\n  return (\n    <div style={{ fontFamily: 'system-ui', padding: 16 }}>\n      <h2>Count: {count}</h2>\n      <button onClick={() => setCount(c => c + 1)}>+1</button>{' '}\n      <button onClick={() => setCount(c => c - 1)}>−1</button>\n    </div>\n  );\n}",
  reactCss: 'button { background: #8B5CF6; color: #fff; border: 0; padding: 8px 14px; border-radius: 8px; cursor: pointer; }',
  scss: '$brand: #8B5CF6;\n$radius: 12px;\n\n@mixin flex-center {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n\n.hero {\n  @include flex-center;\n  background: $brand;\n  color: white;\n  border-radius: $radius;\n  padding: 40px;\n}',
  tailwind:
    '<div class="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-6">\n  <div class="max-w-md text-center">\n    <h1 class="text-4xl font-extrabold tracking-tight">Tailwind Playground</h1>\n    <p class="mt-3 text-slate-400">Edit the HTML — utilities compile in the browser.</p>\n    <button class="mt-6 px-5 py-2.5 bg-violet-600 hover:bg-violet-500 rounded-lg font-semibold transition">Get started</button>\n  </div>\n</div>',
  json: '{\n  "course": "TechCollege",\n  "lessons": 15,\n  "tags": ["html", "css", "js"]\n}',
};

function loadDrafts(): LabDrafts {
  try {
    const raw = JSON.parse(readLocal(LAB_KEY, LEGACY_LAB_KEY) ?? '{}') as Partial<LabDrafts>;
    return { ...LAB_DEFAULTS, ...raw };
  } catch {
    return { ...LAB_DEFAULTS };
  }
}

const ApiGrid = styled.div`
  display: grid;
  grid-template-columns: 130px 1fr;
  gap: 10px;
`;

export function CodeLabPage({ initialTab }: { initialTab?: string }): ReactNode {
  const { state, update, toast, checkAchievementsNow } = useTechCollege();
  const startTab: LabTab = LAB_TABS.some((t) => t.id === initialTab) ? (initialTab as LabTab) : 'web';

  const [tab, setTab] = useState<LabTab>(startTab);
  const [drafts, setDrafts] = useState<LabDrafts>(loadDrafts);
  const [previewDoc, setPreviewDoc] = useState<string | null>(null);
  const [output, setOutput] = useState<{ text: string; tone?: 'err' | 'ok' }>({ text: 'Output appears here.' });
  const [tsOut, setTsOut] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const [apiMethod, setApiMethod] = useState('GET');
  const [apiUrl, setApiUrl] = useState('https://jsonplaceholder.typicode.com/users/1');
  const [apiBody, setApiBody] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(LAB_KEY, JSON.stringify(drafts));
    } catch {
      /* ignore */
    }
  }, [drafts]);

  const setDraft = (keyName: keyof LabDrafts, value: string): void => {
    setDrafts((prev) => ({ ...prev, [keyName]: value }));
  };

  const bumpRun = (): void => {
    update((s) => {
      s.codelabRuns++;
      bumpToday(s, 'codelab');
    });
    checkAchievementsNow();
  };

  const switchTab = (next: LabTab): void => {
    setTab(next);
    setPreviewDoc(null);
    setTsOut(null);
    setOutput({ text: 'Output appears here.' });
    window.history.replaceState(null, '', `#/codelab?tab=${next}`);
  };

  const copyText = async (text: string): Promise<void> => {
    try {
      await navigator.clipboard.writeText(text);
      toast('Copied ✓', 'green');
    } catch {
      toast('Copy failed — select and copy manually.', 'amber');
    }
  };

  const saveSnippet = (kind: string): void => {
    const text =
      kind === 'web'
        ? `HTML:\n${drafts.webHtml}\n\nCSS:\n${drafts.webCss}\n\nJS:\n${drafts.webJs}`
        : drafts[kind as keyof LabDrafts] ?? '';
    if (!text.trim()) {
      toast('Nothing to save yet.', 'amber');
      return;
    }
    const names: Record<string, string> = {
      web: 'Web playground',
      js: 'JavaScript playground',
      ts: 'TypeScript playground',
      react: 'React playground',
      scss: 'SCSS playground',
      tailwind: 'Tailwind playground',
      json: 'JSON snippet',
    };
    update((s) => {
      s.snippets.unshift({
        id: 's' + Date.now(),
        title: names[kind] ?? 'Snippet',
        code: text,
        lang: kind.toUpperCase(),
        courseId: null,
        created: Date.now(),
      });
      bumpToday(s, 'snippets');
    });
    toast('Snippet saved ✓ — see My Notes → Snippets.', 'green');
    checkAchievementsNow();
  };

  const resetKind = (kind: string): void => {
    if (kind === 'web') {
      setDrafts((prev) => ({ ...prev, webHtml: LAB_DEFAULTS.webHtml, webCss: LAB_DEFAULTS.webCss, webJs: LAB_DEFAULTS.webJs }));
    } else {
      setDraft(kind as keyof LabDrafts, LAB_DEFAULTS[kind as keyof LabDrafts]);
    }
    toast('Reset to starter code.');
  };

  const actionRow = (kind: string, runLabel: string, onRun: () => void): ReactNode => (
    <Row style={{ margin: '14px 0' }}>
      <Button type="button" $variant="green" disabled={busy} onClick={onRun}>
        ▶ {runLabel}
      </Button>
      <Button
        type="button"
        $variant="ghost"
        onClick={() => {
          const text =
            kind === 'web'
              ? `<!-- HTML -->\n${drafts.webHtml}\n\n/* CSS */\n${drafts.webCss}\n\n// JS\n${drafts.webJs}`
              : drafts[kind as keyof LabDrafts] ?? '';
          void copyText(text);
        }}
      >
        ⧉ Copy{kind === 'react' ? ' JSX' : kind === 'web' ? ' all' : ''}
      </Button>
      <Button type="button" $variant="ghost" onClick={() => saveSnippet(kind)}>
        💾 Save snippet
      </Button>
      <Button type="button" $variant="ghost" onClick={() => resetKind(kind)}>
        ↺ Reset
      </Button>
    </Row>
  );

  const runCurrent = async (): Promise<void> => {
    bumpRun();
    setBusy(true);
    try {
      if (tab === 'web') {
        const doc =
          '<!doctype html><html><head><meta charset=utf-8><meta name=viewport content=\'width=device-width, initial-scale=1\'><style>' +
          drafts.webCss.replace(/<\/style>/gi, '<\\/style>') +
          '</style></head><body>' +
          drafts.webHtml +
          '<script>' +
          drafts.webJs.replace(/<\/script>/gi, '<\\/script>') +
          '</' +
          'script></body></html>';
        setPreviewDoc(doc);
      } else if (tab === 'js') {
        setOutput({ text: 'Running…' });
        const r = await runJS(drafts.js);
        setOutput({ text: `${r.logs ? r.logs + '\n' : ''}${r.error ? `Error: ${r.error}` : 'Done — no errors ✓'}`, tone: r.error ? 'err' : 'ok' });
      } else if (tab === 'ts') {
        setOutput({ text: 'Transpiling TypeScript…' });
        setTsOut(null);
        try {
          const js = await transpileTS(drafts.ts);
          setTsOut(js);
          const r = await runJS(js);
          setOutput({ text: `${r.logs ? r.logs + '\n' : ''}${r.error ? `Error: ${r.error}` : 'Done — no errors ✓'}`, tone: r.error ? 'err' : 'ok' });
        } catch (e) {
          setOutput({ text: `TypeScript unavailable (CDN blocked?): ${e instanceof Error ? e.message : String(e)}`, tone: 'err' });
        }
      } else if (tab === 'react') {
        setPreviewDoc(htmlDoc('<p>Loading Babel + React from CDN…</p>'));
        try {
          const Babel = await loadBabel();
          const outCode = Babel.transform(drafts.react, {
            presets: [['react', { runtime: 'classic' }]],
            sourceType: 'module',
            filename: 'playground.jsx',
          }).code;
          setPreviewDoc(reactPreviewDoc(outCode, drafts.reactCss, null));
        } catch (e) {
          setPreviewDoc(reactPreviewDoc('', '', e instanceof Error ? e.message : String(e)));
        }
      } else if (tab === 'scss') {
        setOutput({ text: 'Compiling SCSS…' });
        try {
          const css = await compileSCSS(drafts.scss);
          setOutput({ text: css });
          setPreviewDoc(
            htmlDoc(
              `<style>${css.replace(/<\/style>/gi, '<\\/style>')}</style><div class="hero"><h2>SCSS Preview</h2><p>Your compiled styles applied to this demo box. Try styling .hero or add elements below.</p></div><button style="background:#8B5CF6;color:#fff;border:0;padding:10px 16px;border-radius:10px">Sample button</button>`,
            ),
          );
        } catch (e) {
          setOutput({
            text: `SCSS compiler unavailable right now (${e instanceof Error ? e.message : String(e)}). This is a labelled limitation — your code is still saved and copyable.`,
            tone: 'err',
          });
        }
      } else if (tab === 'tailwind') {
        setPreviewDoc(
          '<!doctype html><html><head><meta charset=utf-8><meta name=viewport content=\'width=device-width, initial-scale=1\'><script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></' +
            'script></head><body>' +
            drafts.tailwind +
            '</body></html>',
        );
      }
    } finally {
      setBusy(false);
    }
  };

  const formatJson = (): void => {
    bumpRun();
    try {
      const pretty = JSON.stringify(JSON.parse(drafts.json), null, 2);
      setDraft('json', pretty);
      setOutput({ text: `Valid JSON ✓\n${pretty}`, tone: 'ok' });
    } catch (e) {
      setOutput({ text: `Invalid JSON: ${e instanceof Error ? e.message : String(e)}\nTip: double quotes only, no trailing commas, no comments.`, tone: 'err' });
    }
  };

  const minifyJson = (): void => {
    try {
      const min = JSON.stringify(JSON.parse(drafts.json));
      setDraft('json', min);
      setOutput({ text: min });
    } catch (e) {
      setOutput({ text: e instanceof Error ? e.message : String(e), tone: 'err' });
    }
  };

  const loadSampleJson = (): void => {
    setDraft(
      'json',
      JSON.stringify(
        { id: 1, name: 'Leanne Graham', username: 'Bret', email: 'Sincere@april.biz', address: { city: 'Gwenborough', zipcode: '92998-3874' }, company: { name: 'Romaguera-Crona' } },
        null,
        2,
      ),
    );
    toast('Sample loaded — hit Format & validate.');
  };

  const sendApi = async (): Promise<void> => {
    bumpRun();
    const url = apiUrl.trim();
    if (!url) {
      setOutput({ text: 'Enter a URL first.' });
      return;
    }
    setOutput({ text: `Sending ${apiMethod} ${url} …` });
    const opts: RequestInit = { method: apiMethod, headers: {} };
    if (apiBody.trim() && apiMethod !== 'GET') {
      try {
        JSON.parse(apiBody);
      } catch (e) {
        setOutput({ text: `Body is not valid JSON: ${e instanceof Error ? e.message : String(e)}`, tone: 'err' });
        return;
      }
      (opts.headers as Record<string, string>)['Content-Type'] = 'application/json';
      opts.body = apiBody;
    }
    const t0 = Date.now();
    try {
      const res = await fetch(url, opts);
      const text = await res.text();
      let pretty = text;
      try {
        pretty = JSON.stringify(JSON.parse(text), null, 2);
      } catch {
        /* plain-text response */
      }
      setOutput({
        text: `${apiMethod} ${url}\nStatus: ${res.status} ${res.statusText} · ${Date.now() - t0}ms\n\n${pretty.slice(0, 8000)}`,
        tone: res.ok ? 'ok' : 'err',
      });
    } catch (e) {
      setOutput({
        text: `Request failed: ${e instanceof Error ? e.message : String(e)}\n\nCommon cause: CORS — this API does not allow browser cross-origin calls. Try a CORS-enabled demo API (e.g. jsonplaceholder.typicode.com), or call it from a server.`,
        tone: 'err',
      });
    }
  };

  const outBox = (
    <ConsoleBox aria-live="polite">
      {output.tone ? <span className={output.tone}>{output.text}</span> : output.text}
    </ConsoleBox>
  );

  let body: ReactNode;
  if (tab === 'web') {
    body = (
      <>
        <Grid $min="300px">
          <div>
            <FieldLabel>HTML</FieldLabel>
            <CodeEditor value={drafts.webHtml} onChange={(v) => setDraft('webHtml', v)} rows={10} ariaLabel="Web HTML" />
          </div>
          <div>
            <FieldLabel>CSS</FieldLabel>
            <CodeEditor value={drafts.webCss} onChange={(v) => setDraft('webCss', v)} rows={10} ariaLabel="Web CSS" />
          </div>
          <div>
            <FieldLabel>JavaScript</FieldLabel>
            <CodeEditor value={drafts.webJs} onChange={(v) => setDraft('webJs', v)} rows={10} ariaLabel="Web JavaScript" />
          </div>
        </Grid>
        {actionRow('web', 'Run preview', () => void runCurrent())}
        {previewDoc && <PreviewFrame title="Web preview" sandbox="allow-scripts allow-modals" srcDoc={previewDoc} />}
      </>
    );
  } else if (tab === 'js' || tab === 'ts') {
    const isTs = tab === 'ts';
    body = (
      <>
        <FieldLabel>{isTs ? 'TypeScript' : 'JavaScript'}</FieldLabel>
        <CodeEditor
          value={isTs ? drafts.ts : drafts.js}
          onChange={(v) => setDraft(isTs ? 'ts' : 'js', v)}
          rows={14}
          ariaLabel={isTs ? 'TypeScript code' : 'JavaScript code'}
        />
        {actionRow(tab, 'Run', () => void runCurrent())}
        {outBox}
        {isTs && tsOut && (
          <div style={{ marginTop: 12 }}>
            <div style={{ fontSize: 11.5, opacity: 0.75, fontWeight: 700, marginBottom: 6 }}>TRANSPILED JAVASCRIPT</div>
            <CodeBlock code={tsOut} lang="JavaScript" />
          </div>
        )}
      </>
    );
  } else if (tab === 'react') {
    body = (
      <>
        <p style={{ fontSize: 13.5, opacity: 0.85 }}>
          Write a component named <b>App</b>. <code>React</code> and hooks (useState, useEffect…) are in scope. JSX is
          transpiled with Babel in your browser (needs internet for the CDN), then rendered with React 18 in a
          sandboxed iframe.
        </p>
        <FieldLabel>JSX (App component)</FieldLabel>
        <CodeEditor value={drafts.react} onChange={(v) => setDraft('react', v)} rows={12} ariaLabel="React JSX code" />
        <FieldLabel style={{ marginTop: 12 }}>CSS (optional)</FieldLabel>
        <CodeEditor value={drafts.reactCss} onChange={(v) => setDraft('reactCss', v)} rows={5} ariaLabel="React CSS" />
        {actionRow('react', 'Run React', () => void runCurrent())}
        {previewDoc && <PreviewFrame title="React preview" sandbox="allow-scripts allow-modals" srcDoc={previewDoc} />}
      </>
    );
  } else if (tab === 'scss') {
    body = (
      <>
        <p style={{ fontSize: 13.5, opacity: 0.85 }}>
          SCSS compiles in your browser with dart-sass (loaded from CDN). Variables, nesting, mixins, @use and loops
          are supported. If the CDN is unreachable, compilation is unavailable — code stays saved.
        </p>
        <FieldLabel>SCSS</FieldLabel>
        <CodeEditor value={drafts.scss} onChange={(v) => setDraft('scss', v)} rows={14} ariaLabel="SCSS code" />
        {actionRow('scss', 'Compile & preview', () => void runCurrent())}
        {previewDoc && <PreviewFrame title="SCSS preview" sandbox="allow-scripts" srcDoc={previewDoc} />}
        <div style={{ marginTop: 12 }}>{outBox}</div>
      </>
    );
  } else if (tab === 'tailwind') {
    body = (
      <>
        <p style={{ fontSize: 13.5, opacity: 0.85 }}>
          Tailwind utility classes compile in the preview iframe via the Tailwind browser build (needs internet). The
          preview is a full page — write complete utility markup.
        </p>
        <FieldLabel>HTML with Tailwind classes</FieldLabel>
        <CodeEditor value={drafts.tailwind} onChange={(v) => setDraft('tailwind', v)} rows={12} ariaLabel="Tailwind HTML" />
        {actionRow('tailwind', 'Run preview', () => void runCurrent())}
        {previewDoc && <PreviewFrame title="Tailwind preview" sandbox="allow-scripts" srcDoc={previewDoc} />}
      </>
    );
  } else if (tab === 'json') {
    body = (
      <>
        <FieldLabel>JSON input</FieldLabel>
        <CodeEditor value={drafts.json} onChange={(v) => setDraft('json', v)} rows={12} ariaLabel="JSON input" />
        <Row style={{ margin: '14px 0' }}>
          <Button type="button" $variant="green" onClick={formatJson}>
            ✨ Format &amp; validate
          </Button>
          <Button type="button" $variant="ghost" onClick={minifyJson}>
            Minify
          </Button>
          <Button type="button" $variant="ghost" onClick={loadSampleJson}>
            Load sample API response
          </Button>
          <Button type="button" $variant="ghost" onClick={() => saveSnippet('json')}>
            💾 Save snippet
          </Button>
        </Row>
        {outBox}
      </>
    );
  } else {
    body = (
      <>
        <Callout $tone="blue">
          <b>Privacy:</b> your request is sent from your browser directly to the URL you enter. TechCollege does not store
          it. Many public APIs block browser (CORS) requests — if you see a CORS error, that API can't be called from a
          browser page (use its docs/server-side instead).
        </Callout>
        <ApiGrid>
          <Select aria-label="Method" value={apiMethod} onChange={(e) => setApiMethod(e.target.value)}>
            <option>GET</option>
            <option>POST</option>
            <option>PUT</option>
            <option>PATCH</option>
            <option>DELETE</option>
          </Select>
          <Input
            type="url"
            value={apiUrl}
            onChange={(e) => setApiUrl(e.target.value)}
            aria-label="API URL"
          />
        </ApiGrid>
        <FieldLabel style={{ marginTop: 12 }}>Request body (JSON, for POST/PUT/PATCH)</FieldLabel>
        <Textarea
          rows={4}
          value={apiBody}
          onChange={(e) => setApiBody(e.target.value)}
          placeholder={'{"title":"Hello"}'}
          aria-label="Request body"
        />
        <Row style={{ margin: '14px 0' }}>
          <Button type="button" $variant="green" onClick={() => void sendApi()}>
            ▶ Send request
          </Button>
        </Row>
        {outBox}
      </>
    );
  }

  return (
    <div>
      <PageTitle>🧪 Code Lab</PageTitle>
      <PageSub>
        Experiment freely — every playground runs in an isolated sandbox (iframe), never in the TechCollege app itself.
        Drafts auto-save on this device. Runs: <b>{state.codelabRuns}</b>
      </PageSub>
      <Tabs role="tablist">
        {LAB_TABS.map((t) => (
          <TabButton key={t.id} type="button" role="tab" $active={tab === t.id} onClick={() => switchTab(t.id)}>
            {t.label}
          </TabButton>
        ))}
      </Tabs>
      {body}
    </div>
  );
}
