import { useEffect, useRef, type ReactNode } from 'react';
import { useTheme } from 'styled-components';
import { PageSub, PageTitle } from '../components/ui';
import { GUIDE, initGithubStudio } from '../lib/githubStudioEngine';
import { useTechCollege } from '../lib/store';

/*
 * GitHub Studio page (React skeleton + guide).
 *
 * The dynamic studio (public repo browsing, folder tree, editor,
 * terminal, npm install/dev preview) is driven by the imperative
 * engine in lib/githubStudioEngine, which operates on the element
 * ids rendered below. No GitHub login/account is used anywhere.
 */
export function GithubStudioPage(): ReactNode {
  const { toast } = useTechCollege();
  const theme = useTheme();
  const startedRef = useRef(false);

  useEffect(() => {
    if (startedRef.current) return;
    startedRef.current = true;
    initGithubStudio({
      toast: (msg: string, kind?: string) =>
        toast(msg, kind === 'green' ? 'green' : kind === 'amber' ? 'amber' : ''),
      theme,
    });
  }, [toast, theme]);

  const copyCmd = (cmd: string): void => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(cmd).then(
        () => toast('Copied: ' + cmd, 'green'),
        () => toast('Copy failed — select the command text manually.', 'amber'),
      );
    }
  };

  return (
    <div className="gh-studio">
      <PageTitle>🐙 GitHub Studio</PageTitle>
      <PageSub>
        Learn real group GitHub workflow, load public repositories, browse the folder structure, and
        code directly in this page — with a Git-Bash terminal where <b>npm install</b> reads{' '}
        <code>package.json</code> and fetches packages from npm, and <b>npm run dev</b> renders the
        repo website right here. No account or login needed.
      </PageSub>

      <div className="card" style={{ marginTop: 16 }}>
        <h3 style={{ marginTop: 0 }}>📂 Load a repository</h3>
        <label className="flabel" htmlFor="ghRepoInput">
          Owner/repo (or just a username to list their repos)
        </label>
        <div className="row gh-repo-row">
          <input
            type="text"
            id="ghRepoInput"
            placeholder="octocat/Hello-World  —  or just:  octocat"
            style={{ flex: 1, minWidth: 220 }}
          />
          <button type="button" className="btn" id="ghLoadBtn">
            Open repo
          </button>
          <button type="button" className="btn blue" id="ghMyReposBtn">
            Load repos
          </button>
          <button type="button" className="btn ghost" id="ghDemoBtn">
            🧪 Try the demo project
          </button>
        </div>
        <h3 id="ghRepoListTitle" style={{ margin: '18px 0 8px' }}>
          Repositories
        </h3>
        <div id="ghRepoList">
          <p className="muted small">
            Load a repo above, click a project card here, or press “Try the demo project”.
          </p>
        </div>
      </div>

      <div className="card" style={{ marginTop: 16 }}>
        <div className="spread">
          <div>
            <h3 style={{ margin: 0 }} id="ghRepoTitle">
              No repository open
            </h3>
            <div className="tiny muted" id="ghRepoMeta" />
          </div>
          <div className="row">
            <button type="button" className="btn green" id="ghOpenBtn">
              ▶ Open website
            </button>
            <button type="button" className="btn ghost" id="ghPreviewNewTab" disabled>
              Open in new tab ↗
            </button>
          </div>
        </div>
        <div className="gh-layout">
          <div className="card" style={{ margin: 0 }}>
            <h3 style={{ marginTop: 0 }}>📁 Folder structure</h3>
            <div id="ghTree" className="gh-tree">
              <p className="muted small">Open a repo to see its folders.</p>
            </div>
          </div>
          <div className="card" style={{ margin: 0 }}>
            <div className="spread">
              <h3 style={{ margin: 0 }} id="ghFileTitle">
                No file open
              </h3>
              <div className="row">
                <button type="button" className="btn sm" id="ghSaveBtn">
                  💾 Save
                </button>
                <button type="button" className="btn ghost sm" id="ghDownloadBtn">
                  ⬇ Download
                </button>
                <a className="btn ghost sm" id="ghRawBtn" href="#" hidden>
                  Raw ↗
                </a>
              </div>
            </div>
            <div id="ghEditorWrap" style={{ marginTop: 12 }}>
              <p className="muted small">
                Click a file in the folder tree to edit it here. ● means edited but not saved yet.
              </p>
            </div>
          </div>
        </div>
        <div id="ghPreviewWrap" className="card" style={{ marginTop: 16 }} hidden>
          <div className="spread">
            <h3 style={{ margin: 0 }}>🌐 Website preview</h3>
            <span className="chip green" id="ghDevChip" hidden />
          </div>
          <iframe
            id="ghPreview"
            className="preview"
            title="Repository website preview"
            sandbox="allow-scripts allow-modals"
            style={{ marginTop: 12 }}
          />
        </div>
      </div>

      <div className="card" style={{ marginTop: 16 }}>
        <h3 style={{ marginTop: 0 }}>⌨️ Git Bash terminal</h3>
        <p className="muted small" style={{ marginTop: 0 }}>
          A working browser terminal for this repo: git workflow, <code>npm install</code> (live
          from the npm registry), <code>npm run dev</code> (renders the site above),{' '}
          <code>node file.js</code>, and everyday shell commands. Type <b>help</b> to begin.
        </p>
        <div className="gh-term">
          <div id="ghTermOut" className="gh-term-out" />
          <form id="ghTermForm" className="gh-term-line">
            <span id="ghTermPrompt" />
            <input
              id="ghTermInput"
              type="text"
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              aria-label="Git Bash terminal input"
              placeholder="help, git status, npm install, npm run dev …"
            />
          </form>
        </div>
      </div>

      <div className="gh-guide">
        <h2 style={{ margin: '26px 0 4px' }}>👥 Group GitHub command guide</h2>
        <PageSub style={{ marginBottom: 0 }}>
          Every command your team needs — with copy buttons. Tip: practice safely on the demo repo
          above first.
        </PageSub>
        {GUIDE.map((sec: any) => (
          <div className="card" style={{ marginTop: 16 }} key={sec.title}>
            <h3 style={{ marginTop: 0 }}>
              {sec.icon} {sec.title}
            </h3>
            <div style={{ overflowX: 'auto' }}>
              <table>
                <thead>
                  <tr>
                    <th>Command</th>
                    <th>What it does</th>
                    <th aria-label="Copy" />
                  </tr>
                </thead>
                <tbody>
                  {sec.rows.map((r: any) => (
                    <tr key={r[0]}>
                      <td>
                        <code>{r[0]}</code>
                      </td>
                      <td>{r[1]}</td>
                      <td>
                        <button
                          type="button"
                          className="btn ghost sm"
                          onClick={() => copyCmd(r[0])}
                        >
                          Copy
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
