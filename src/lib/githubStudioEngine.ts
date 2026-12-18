// @ts-nocheck
/* ------------------------------------------------------------------ */
/* GitHub Studio engine (imperative core ported from the tested       */
/* vanilla build in src/github.js of the Perchance app).              */
/*                                                                    */
/* The React page (pages/GithubStudio.tsx) renders the static         */
/* skeleton + guide; this engine drives the dynamic regions (repo    */
/* list, folder tree, editor, terminal, npm, dev preview) through    */
/* element ids inside the studio. No GitHub login/account is used:   */
/* only public repositories and the built-in demo.                    */
/* ------------------------------------------------------------------ */
import { runJS } from './runner';
import wasmURL from 'esbuild-wasm/esbuild.wasm?url';

export const demoFiles = {
  "package.json": '{\n  "name": "techcollege-demo",\n  "version": "1.0.0",\n  "private": true,\n  "type": "module",\n  "scripts": {\n    "dev": "vite",\n    "start": "vite preview"\n  },\n  "dependencies": {\n    "react": "^18.3.1"\n  },\n  "devDependencies": {\n    "vite": "^5.4.10"\n  }\n}\n',
  "index.html": '<!doctype html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8" />\n  <meta name="viewport" content="width=device-width, initial-scale=1.0" />\n  <title>TechCollege Demo</title>\n  <link rel="stylesheet" href="./src/style.css" />\n</head>\n<body>\n  <main class="shell">\n    <p class="eyebrow">Demo repository</p>\n    <h1 id="greeting">Hello!</h1>\n    <p id="message">This site is rendered by the GitHub Studio preview from repo files.</p>\n    <button id="counter">Clicked 0 times</button>\n  </main>\n  <script type="module" src="./src/main.js"></script>\n</body>\n</html>\n',
  "src/main.js": "import { greeting } from './lib/greet.js';\n\ndocument.getElementById('greeting').textContent = greeting();\n\nlet clicks = 0;\nconst button = document.getElementById('counter');\nbutton.addEventListener('click', () => {\n  clicks += 1;\n  button.textContent = clicks === 1 ? 'Clicked once — nice! 🎉' : 'Clicked ' + clicks + ' times';\n  document.getElementById('message').textContent = 'You edited a real repo file in the browser. Try changing lib/greet.js!';\n});\n",
  "src/lib/greet.js": "export function greeting() {\n  return 'Welcome to TechCollege Web 👋';\n}\n",
  "src/style.css": "* { box-sizing: border-box; }\nbody { margin: 0; font-family: system-ui, sans-serif; color: #0F172A; background: linear-gradient(180deg,#EEF2FF,#fff); }\n.shell { max-width: 720px; margin: 0 auto; padding: 64px 22px; text-align: center; }\n.eyebrow { color: #7C3AED; font-weight: 800; letter-spacing: .14em; text-transform: uppercase; font-size: 12px; }\nh1 { font-size: 42px; margin: 10px 0; }\nbutton { background: #7C3AED; color: #fff; border: 0; padding: 12px 20px; border-radius: 999px; cursor: pointer; font-weight: 800; box-shadow: 0 10px 24px rgba(124,58,237,.35); }\nbutton:hover { background: #6D28D9; transform: translateY(-1px); }\n",
  "README.md": "# TechCollege Demo\n\nA tiny demo repository that lives entirely inside TechCollege Web.\n\n## Try it\n\n1. In the terminal below, run `npm install` — it reads this `package.json` and fetches real package metadata from the npm registry.\n2. Run `npm run dev` — the site preview opens right on this page.\n3. Click `src/lib/greet.js`, change the greeting, Save, then run `npm run dev` again.\n"
};

/* ---------------- group-workflow guide ---------------- */
export const GUIDE = [
  { icon: "🚀", title: "Setup & cloning", rows: [
    ["git config --global user.name \"Your Name\"", "Set the name on your commits (once per machine)."],
    ["git config --global user.email \"you@example.com\"", "Set the email on your commits (once per machine)."],
    ["git clone https://github.com/owner/repo.git", "Download a repo and its full history."],
    ["git remote -v", "Show where this folder is connected (origin)."],
    ["cd repo-name", "Move into the cloned folder."]
  ]},
  { icon: "🔁", title: "The daily group loop", rows: [
    ["git status", "See changed / staged / untracked files. Run this constantly."],
    ["git pull origin main", "Get the newest work from the shared branch BEFORE you start."],
    ["git add .", "Stage all changes for the next commit (or: git add file.js)."],
    ["git commit -m \"Add login form validation\"", "Save a snapshot with a clear message."],
    ["git push origin main", "Upload your commits so the group can see them."]
  ]},
  { icon: "🌿", title: "Branches & pull requests", rows: [
    ["git checkout -b feature/login-page", "Create your own branch for one feature."],
    ["git switch main", "Jump back to the main branch."],
    ["git branch -a", "List local and remote branches."],
    ["git push -u origin feature/login-page", "Publish your branch (first push only needs -u)."],
    ["(on GitHub) Open pull request", "Propose merging your branch → group reviews → merge. Never push straight to main in a team."]
  ]},
  { icon: "🧩", title: "Syncing & merge conflicts", rows: [
    ["git fetch origin", "Download new work without changing your files."],
    ["git pull", "Fetch + merge the latest into your current branch."],
    ["git status", "Shows files with conflicts: both changes are marked <<<<<<< ======= >>>>>>>."],
    ["(edit the file, remove markers)", "Keep the correct code, delete the <<<<<<< ======= >>>>>>> lines."],
    ["git add <resolved-file>", "Mark the conflict resolved, then git commit to finish the merge."]
  ]},
  { icon: "🔍", title: "Inspecting history", rows: [
    ["git log --oneline -10", "Last 10 commits, one line each."],
    ["git diff", "Show unstaged changes line-by-line."],
    ["git diff --staged", "Show exactly what will be committed."],
    ["git show <commit-sha>", "Inspect one specific commit."]
  ]},
  { icon: "↩️", title: "Undoing things safely", rows: [
    ["git restore file.js", "Throw away unstaged edits in one file (no undo!)."],
    ["git restore --staged file.js", "Unstage a file but keep your edits."],
    ["git revert <commit-sha>", "Safely undo a pushed commit by creating a new one. Preferred for teams."],
    ["git reset --soft HEAD~1", "LOCAL ONLY: undo last commit, keep changes staged. Never force-push this on shared branches."]
  ]},
  { icon: "👥", title: "Team rules that prevent disasters", rows: [
    ["Small, focused commits", "One logical change per commit — easy to review and undo."],
    ["Pull before you push", "Most push rejections are just 'someone pushed first'. Pull, fix, push again."],
    ["Never commit secrets", "No .env, API keys or tokens in code. Add them to .gitignore."],
    ["Protect main", "Work on branches + pull requests so broken code never reaches main."],
    ["Write why, not what", "Commit messages explain WHY: \"Fix crash when cart is empty\" beats \"stuff\"."]
  ]}
];


const API = 'https://api.github.com';

function ensureCss(theme: any): void {
  const existing = document.getElementById('techcollege-github-studio-css');
  if (existing) existing.remove();
  const t: any = theme || {};
  const card = t.card || '#151E29';
  const card2 = t.card2 || '#1A2534';
  const border = t.border || '#263445';
  const borderHover = t.borderHover || '#3A506B';
  const purple = t.purple || '#8B5CF6';
  const purple2 = t.purple2 || '#A78BFA';
  const text = t.text || '#F8FAFC';
  const muted = t.muted || '#94A3B8';
  const muted2 = t.muted2 || '#64748B';
  const amber = t.amber || '#F59E0B';
  const red = t.red || '#F87171';
  const editorBg = t.editorBg || '#0A111C';
  const st = document.createElement('style');
  st.id = 'techcollege-github-studio-css';
  st.textContent = `
.gh-studio{color:${text}}
.gh-studio .card{background:${card};border:1px solid ${border};border-radius:14px;padding:18px;transition:border-color .18s}
.gh-studio .card:hover{border-color:${borderHover}}
.gh-studio .card h3{margin:0 0 6px;font-size:16px}
.gh-studio .btn{background:${purple};color:#fff;border:none;border-radius:10px;padding:10px 18px;font-weight:700;font-size:14px;display:inline-flex;align-items:center;gap:8px;text-decoration:none;cursor:pointer;font-family:inherit;transition:filter .15s}
.gh-studio .btn:hover{filter:brightness(1.15)}
.gh-studio .btn:disabled{opacity:.45;cursor:not-allowed}
.gh-studio .btn.sm{padding:6px 12px;font-size:12.5px;border-radius:8px}
.gh-studio .btn.green{background:#16A34A}
.gh-studio .btn.blue{background:#0284C7}
.gh-studio .btn.ghost{background:transparent;border:1px solid ${border};color:${text}}
.gh-studio .btn.ghost:hover{border-color:${purple}}
.gh-studio .chip{display:inline-flex;align-items:center;gap:6px;background:${card2};border:1px solid ${border};color:${muted};border-radius:99px;padding:3px 11px;font-size:12px;font-weight:600}
.gh-studio .chip.blue{background:#082F49;border-color:#075985;color:#BAE6FD}
.gh-studio .chip.green{background:#052E16;border-color:#166534;color:#BBF7D0}
.gh-studio .chip.amber{background:#451A03;border-color:#92400E;color:#FDE68A}
.gh-studio .course-grid{display:grid;gap:16px;grid-template-columns:repeat(auto-fill,minmax(240px,1fr))}
.gh-studio .row{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.gh-studio .spread{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
.gh-studio .muted{color:${muted}}
.gh-studio .small{font-size:12.5px}
.gh-studio .tiny{font-size:11.5px}
.gh-studio .flabel{display:block;font-size:12.5px;font-weight:700;color:${muted};margin:0 0 6px;text-transform:uppercase;letter-spacing:.04em}
.gh-studio .err{color:${red}}
.gh-studio input[type=text]{background:${t.bg2 || '#111821'};border:1px solid ${border};color:${text};border-radius:10px;padding:10px 13px;font-size:14px;font-family:inherit}
.gh-studio input[type=text]:focus{border-color:${purple};outline:none}
.gh-studio .gh-layout{display:grid;grid-template-columns:320px minmax(0,1fr);gap:16px;margin-top:16px;align-items:start}
@media(max-width:900px){.gh-studio .gh-layout{grid-template-columns:1fr}}
.gh-studio .gh-tree{font-size:13.5px;max-height:560px;overflow:auto}
.gh-studio .gh-dir{font-weight:800;padding:5px 6px;cursor:pointer;border-radius:8px;user-select:none}
.gh-studio .gh-dir:hover,.gh-studio .gh-file:hover{background:${card2}}
.gh-studio .gh-file{padding:5px 6px 5px 10px;cursor:pointer;border-radius:8px;display:flex;gap:6px;align-items:center}
.gh-studio .gh-file.active{background:#2E2156;color:#EDE9FE}
.gh-studio .gh-file .dot{color:${amber};font-weight:900}
.gh-studio .gh-children{margin-left:14px;border-left:1px solid ${border};padding-left:6px}
.gh-studio .gh-repo-item{cursor:pointer}
.gh-studio .gh-repo-row{flex-wrap:wrap}
.gh-studio .gh-term{background:#0A111C;border:1px solid ${border};border-radius:14px;padding:14px;font-family:'JetBrains Mono',ui-monospace,SFMono-Regular,monospace;font-size:13px;color:#E2E8F0}
.gh-studio .gh-term-out{max-height:380px;overflow:auto;white-space:pre-wrap;word-break:break-word;margin-bottom:10px;line-height:1.55}
.gh-studio .gh-term-out .cmd{color:#7DD3FC}
.gh-studio .gh-term-out .ok{color:#86EFAC}
.gh-studio .gh-term-out .err{color:#FCA5A5}
.gh-studio .gh-term-out .warn{color:#FBBF24}
.gh-studio .gh-term-out .dim{color:#94A3B8}
.gh-studio .gh-term-line{display:flex;gap:8px;align-items:center}
.gh-studio .gh-term-line input{flex:1;min-width:0;background:transparent;border:none;color:#F8FAFC;font:inherit;outline:none;box-shadow:none!important;padding:2px 0}
.gh-studio .gh-term-line>span{white-space:nowrap}
.gh-studio .gh-guide table{width:100%;border-collapse:collapse}
.gh-studio .gh-guide td,.gh-studio .gh-guide th{padding:8px;border-bottom:1px solid ${border};text-align:left;vertical-align:top}
.gh-studio .gh-guide code{font-family:'JetBrains Mono',ui-monospace,monospace;color:${purple2};font-size:12.5px;word-break:break-word}
.gh-studio .gh-muted-dot{color:${amber}}
.gh-studio .editor-wrap{display:grid;grid-template-columns:44px 1fr;background:${editorBg};border:1px solid ${border};border-radius:12px;overflow:hidden}
.gh-studio .editor-lines{padding:12px 0;text-align:right;padding-right:10px;color:#475569;font-family:ui-monospace,Consolas,monospace;font-size:13px;line-height:1.6;user-select:none;overflow:hidden;background:${editorBg};border-right:1px solid #1E293B;white-space:pre}
.gh-studio .editor-wrap textarea{border:none;border-radius:0;background:${editorBg};color:#E2E8F0;font-family:ui-monospace,Consolas,monospace;font-size:13px;line-height:1.6;padding:12px 14px;resize:vertical;min-height:220px;min-width:0;white-space:pre;overflow:auto;width:100%}
.gh-studio .editor-wrap textarea:focus{outline:none}
.gh-studio iframe.preview{width:100%;min-height:360px;border:1px solid ${border};border-radius:12px;background:#fff}
.gh-studio .pulsing{animation:ghpulse 1.1s infinite}
@keyframes ghpulse{0%,100%{opacity:1}50%{opacity:.35}}
`;
  document.head.appendChild(st);
}

export interface StudioContext {
  toast: (msg: string, kind?: string) => void;
  theme?: any;
}

export function initGithubStudio(ctx: StudioContext): void {
  ensureCss(ctx.theme);
  const state: any = {
    repo: null,
    branches: [],
    files: [],
    cache: {},
    shas: {},
    edits: {},
    originals: {},
    currentFile: '',
    modified: {},
    staged: {},
    localCommits: [],
    installed: {},
    cwd: '',
    termHistory: [],
    termIndex: -1,
    termDraft: '',
    previewHtml: '',
    previewBlobUrl: '',
  };
  function esc(s: any): string {
    return String(s ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function $(id: string): any {
    return document.getElementById(id);
  }
  function on(el: any, ev: string, fn: any): void {
    if (el) el.addEventListener(ev, fn);
  }
  function toast(msg: any, kind?: string): void {
    ctx.toast(String(msg), kind || '');
  }
  function editorHTML(id: string, text: string, rows: number): string {
    const count = String(text).split('\n').length;
    let nums = '';
    for (let i = 1; i <= count; i++) nums += String(i) + (i < count ? '\n' : '');
    return (
      '<div class="editor-wrap"><div class="editor-lines">' +
      esc(nums) +
      '</div><textarea id="' +
      id +
      '" rows="' +
      rows +
      '" spellcheck="false" aria-label="Code editor">' +
      esc(text) +
      '</textarea></div>'
    );
  }
  function bindEditor(id: string): void {
    const ta: any = $(id);
    if (!ta) return;
    const wrap = ta.closest ? ta.closest('.editor-wrap') : null;
    const lines = wrap ? wrap.querySelector('.editor-lines') : null;
    const sync = (): void => {
      if (lines) {
        const n = ta.value.split('\n').length;
        lines.textContent = Array.from({ length: n }, (_v: unknown, i: number) => String(i + 1)).join('\n');
        lines.scrollTop = ta.scrollTop;
      }
    };
    ta.addEventListener('scroll', sync);
    ta.addEventListener('input', sync);
    sync();
  }
  let _esbuild: any = null;
  async function loadEsbuild(): Promise<any> {
    if (_esbuild) return _esbuild;
    const mod: any = await import('esbuild-wasm');
    const esbuild: any = mod.default || mod;
    await esbuild.initialize({ wasmURL });
    _esbuild = esbuild;
    return esbuild;
  }

  function seg(p){ return String(p).split("/").map(encodeURIComponent).join("/"); }
function dirname(p){ var i = String(p).lastIndexOf("/"); return i < 0 ? "" : p.slice(0, i); }
function basename(p){ var i = String(p).lastIndexOf("/"); return i < 0 ? p : p.slice(i + 1); }
function resolvePath(base, rel){
  var joined = rel.charAt(0) === "/" ? rel.slice(1) : (base ? base + "/" + rel : rel);
  var parts = [];
  joined.split("/").forEach(function(part){
    if (!part || part === ".") return;
    if (part === "..") parts.pop(); else parts.push(part);
  });
  return parts.join("/");
}
function encodeB64(str){
  var bytes = new TextEncoder().encode(str);
  var bin = "";
  for (var i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
  return btoa(bin);
}
function decodeB64(b64){
  var bin = atob(String(b64).replace(/\s/g, ""));
  var bytes = new Uint8Array(bin.length);
  for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}
function tokenize(line){
  var out = [], re = /"([^"]*)"|'([^']*)'|(\S+)/g, m;
  while ((m = re.exec(line))) out.push(m[1] !== undefined ? m[1] : (m[2] !== undefined ? m[2] : m[3]));
  return out;
}
function isDemo(){ return !!(state.repo && state.repo.demo); }
function repoLabel(){ return state.repo ? (state.repo.owner + "/" + state.repo.name) : "no repo"; }
async function replaceAsync(str, re, fn){
  var matches = Array.from(str.matchAll(re));
  var out = "", last = 0;
  for (var i = 0; i < matches.length; i++){
    var mm = matches[i];
    out += str.slice(last, mm.index);
    out += await fn.apply(null, [mm[0]].concat(mm.slice(1)));
    last = mm.index + mm[0].length;
  }
  out += str.slice(last);
  return out;
}


  async function gh(path, opts){
  opts = opts || {};
  var headers = { Accept: "application/vnd.github+json" };
  var res = await fetch(API + path, { method: opts.method || "GET", headers: headers, body: opts.body ? JSON.stringify(opts.body) : undefined });
  var text = await res.text();
  var data = null;
  try { data = text ? JSON.parse(text) : null; } catch(e){ data = text; }
  if (!res.ok){
    var msg = (data && data.message) || ("GitHub API error " + res.status);
    if (res.status === 404) msg = "Not found (404). Check the owner/repo name — only public repos can be opened here.";
    if (res.status === 401) msg = "Unauthorized (401) from GitHub. Try again in a moment.";
    if (res.status === 403) msg = "Forbidden / rate limited (403): " + msg;
    var err = new Error(msg);
    err.status = res.status;
    throw err;
  }
  return data;
}
function rawUrl(path){
  return "https://raw.githubusercontent.com/" + state.repo.owner + "/" + state.repo.name + "/" + state.repo.branch + "/" + seg(path);
}
async function fetchText(url){
  var res = await fetch(url);
  if (!res.ok) throw new Error("Could not fetch " + url + " (" + res.status + ")");
  return res.text();
}
async function getOriginal(path){
  if (isDemo()){
    if (!(path in demoFiles)) throw new Error("No such file in demo repo: " + path);
    return demoFiles[path];
  }
  if (path in state.cache) return state.cache[path];
  var text = null;
  try {
    var data = await gh("/repos/" + state.repo.owner + "/" + state.repo.name + "/contents/" + seg(path) + "?ref=" + encodeURIComponent(state.repo.branch));
    if (data && data.content){ text = decodeB64(data.content); if (data.sha) state.shas[path] = data.sha; }
  } catch(e){ /* fall back to raw below */ }
  if (text == null) text = await fetchText(rawUrl(path));
  state.cache[path] = text;
  if (!(path in state.originals)) state.originals[path] = text;
  return text;
}
async function fileText(path){
  if (path in state.edits) return state.edits[path];
  return getOriginal(path);
}


  function termPrint(text, cls){
  var out = $("ghTermOut");
  if (!out) return;
  String(text).split("\n").forEach(function(line){
    var div = document.createElement("div");
    if (cls) div.className = cls;
    div.textContent = line;
    out.appendChild(div);
  });
  while (out.children.length > 700) out.removeChild(out.firstChild);
  out.scrollTop = out.scrollHeight;
}
function termPromptText(){
  var user = "student";
  var where = state.repo ? "~/" + state.repo.name + (state.cwd ? "/" + state.cwd : "") : "~";
  return user + "@techcollege:" + where + "$";
}
function updatePrompt(){
  var p = $("ghTermPrompt");
  if (p) p.textContent = termPromptText();
}
async function runNodeFile(path){
  var code = await fileText(path);
  if (runJS){
    var r = await runJS(code);
    if (r.logs) termPrint(r.logs);
    if (r.error) termPrint("Error: " + r.error, "err");
    if (!r.logs && !r.error) termPrint("(ran with no output)", "dim");
  } else {
    termPrint("JS runner unavailable in this context.", "err");
  }
}


  var moduleCache = {};
async function moduleUrl(path, depth){
  if (moduleCache[path]) return moduleCache[path];
  var text = await fileText(path);
  if (/\.(ts|tsx)$/i.test(path)){
    try {
      var esbuild = await loadEsbuild();
      var loader = /\.tsx$/i.test(path) ? "tsx" : "ts";
      var transformed = await esbuild.transform(text, { loader: loader, jsx: "automatic", sourcemap: false });
      text = transformed.code;
    } catch(e){ /* keep original text; imports below may still fail in-browser */ }
  }
  text = await rewriteImports(text, path, depth + 1);
  var url = "data:text/javascript;base64," + encodeB64(text);
  moduleCache[path] = url;
  return url;
}
async function rewriteImports(text, importerPath, depth){
  if (depth > 8) return text;
  return replaceAsync(text, /\b(?:import\s*\(|import|from)\s*(['"])([^'"]+)\1/g, async function(match, quote, spec){
    var prefix = match.slice(0, match.length - spec.length - 2);
    if (/\.css($|\?)/i.test(spec)) return "";
    var resolved;
    if (spec.charAt(0) === "." || spec.charAt(0) === "/"){
      var target = resolvePath(dirname(importerPath), spec.split("?")[0]);
      if (!/\.(js|mjs|ts|tsx|jsx)$/i.test(target)) return match;
      resolved = await moduleUrl(target, depth);
    } else if (/^(https?:|data:)/i.test(spec)){
      resolved = spec;
    } else {
      resolved = "https://esm.sh/" + spec;
    }
    return prefix + quote + resolved + quote;
  });
}
async function inlineCssImports(cssText, baseDir, depth){
  if (depth > 3) return cssText;
  return replaceAsync(cssText, /@import\s+(?:url\(\s*)?(["'])([^"']+)\1\s*\)?\s*;/g, async function(match, quote, href){
    if (/^(https?:|data:)/i.test(href)) return match;
    try {
      var p = resolvePath(baseDir, href.split("?")[0]);
      var inner = await fileText(p);
      return await inlineCssImports(inner, dirname(p), depth + 1);
    } catch(e){ return match; }
  });
}
async function bundleModule(entryPath){
  var esbuild = await loadEsbuild();
  var entryText = await fileText(entryPath);
  var loaderOf = function(p){ return /\.tsx$/i.test(p) ? "tsx" : /\.ts$/i.test(p) ? "ts" : /\.jsx$/i.test(p) ? "jsx" : "js"; };
  var plugin = {
    name: "techcollege-repo",
    setup: function(build){
      build.onResolve({ filter: /.*/ }, function(args){
        var spec = args.path;
        if (/^(https?:|data:|node:)/.test(spec)) return { path: spec, external: true };
        if (spec.charAt(0) === "." || spec.charAt(0) === "/"){
          var base = (args.namespace === "repo" && args.importer) ? dirname(args.importer) : dirname(entryPath);
          var target = resolvePath(base, spec.split("?")[0]);
          if (/\.css$/i.test(target)) return { path: target, namespace: "repo-css" };
          return { path: target, namespace: "repo" };
        }
        return { path: spec, external: true };
      });
      build.onLoad({ filter: /.*/, namespace: "repo" }, async function(args){
        return { contents: await fileText(args.path), loader: loaderOf(args.path) };
      });
      build.onLoad({ filter: /.*/, namespace: "repo-css" }, function(){
        return { contents: "", loader: "js" };
      });
    }
  };
  var res = await esbuild.build({
    stdin: { contents: entryText, loader: loaderOf(entryPath), resolveDir: dirname(entryPath) || "." },
    bundle: true, write: false, format: "esm", platform: "browser",
    outfile: "out.js", plugins: [plugin], logLevel: "silent"
  });
  var code = res.outputFiles[0].text;
  code = await rewriteImports(code, entryPath, 0);
  return code;
}
async function buildPreview(){
  if (!state.repo) throw new Error("Open a repository first (or try the demo).");
  moduleCache = {};
  var indexPath = state.files.indexOf("index.html") >= 0 ? "index.html" : state.files.find(function(p){ return /(^|\/)index\.html$/.test(p); });
  if (!indexPath) throw new Error("No index.html found in this repo. Static/Vite sites preview here; Next.js/server apps need a server runtime and cannot run fully in-browser.");
  var baseDir = dirname(indexPath);
  var html = await fileText(indexPath);
  html = await replaceAsync(html, /<link\b[^>]*href\s*=\s*(["'])([^"']+)\1[^>]*>/gi, async function(match, quote, href){
    if (!/stylesheet/i.test(match) || /^(https?:|data:|\/\/)/i.test(href)) return match;
    try {
      var cssPath = resolvePath(baseDir, href.split("?")[0]);
      var cssText = await inlineCssImports(await fileText(cssPath), dirname(cssPath), 0);
      return "<style>\n" + cssText.replace(/<\/style>/gi, "<\\/style>") + "\n</style>";
    } catch(e){ return match; }
  });
  html = await replaceAsync(html, /<script\b([^>]*)src\s*=\s*(["'])([^"']+)\2([^>]*)>\s*<\/script>/gi, async function(match, before, quote, src, after){
    if (/^(https?:|data:|\/\/)/i.test(src)) return match;
    var attrs = before + " " + after;
    var scriptPath = resolvePath(baseDir, src.split("?")[0]);
    if (/type\s*=\s*(["'])module\1/i.test(attrs)){
      try {
        var bundled = await bundleModule(scriptPath);
        return '<script type="module">\n' + bundled.replace(/<\/script>/gi, "<\\/script>") + "\n</script>";
      } catch(e){
        var url = await moduleUrl(scriptPath, 0);
        return '<script type="module">import ' + JSON.stringify(url) + ';</script>';
      }
    }
    var jsText = await fileText(scriptPath);
    return "<script>\n" + jsText.replace(/<\/script>/gi, "<\\/script>") + "\n</script>";
  });
  if (!isDemo()){
    html = await replaceAsync(html, /<img\b([^>]*)src\s*=\s*(["'])([^"']+)\2([^>]*)>/gi, async function(match, before, quote, src, after){
      if (/^(https?:|data:|\/\/)/i.test(src)) return match;
      var imgPath = resolvePath(baseDir, src.split("?")[0]);
      return '<img' + before + 'src="' + "https://raw.githubusercontent.com/" + state.repo.owner + "/" + state.repo.name + "/" + state.repo.branch + "/" + seg(imgPath) + '"' + after + '>';
    });
  }
  state.previewHtml = html;
  return html;
}
async function showPreview(port){
  var wrap = $("ghPreviewWrap"), frame = $("ghPreview"), chip = $("ghDevChip"), newTab = $("ghPreviewNewTab");
  try {
    var html = await buildPreview();
    if (frame) frame.srcdoc = html;
    if (wrap) wrap.hidden = false;
    if (chip){ chip.hidden = !port; if (port) chip.textContent = "● dev server http://localhost:" + port + " (rendered in-page)"; }
    if (newTab){ newTab.disabled = false; }
    if (state.previewBlobUrl) { try { URL.revokeObjectURL(state.previewBlobUrl); } catch(e){} }
    state.previewBlobUrl = URL.createObjectURL(new Blob([html], { type: "text/html" }));
    return true;
  } catch(e){
    termPrint("Preview failed: " + e.message, "err");
    return false;
  }
}


  function fileIcon(path){
  if (/\.html?$/i.test(path)) return "🌐";
  if (/\.css$/i.test(path)) return "🎨";
  if (/\.tsx$/.test(path)) return "⚛️";
  if (/\.ts$/.test(path)) return "🔷";
  if (/\.js$/.test(path)) return "⚡";
  if (/\.json$/i.test(path)) return "{}";
  if (/\.md$/i.test(path)) return "📖";
  if (/\.(png|jpg|jpeg|gif|svg|webp)$/i.test(path)) return "🖼️";
  return "📄";
}
function buildTreeData(paths){
  var root = {};
  paths.slice().sort().forEach(function(p){
    var parts = p.split("/");
    var node = root;
    parts.forEach(function(part, i){
      if (i === parts.length - 1){ node[part] = { __file: p }; }
      else {
        if (!node[part] || node[part].__file) node[part] = {};
        node = node[part];
      }
    });
  });
  return root;
}
function renderTreeInto(container, node, prefix){
  container.innerHTML = "";
  Object.keys(node).sort().forEach(function(name){
    var child = node[name];
    var path = prefix ? prefix + "/" + name : name;
    if (child.__file !== undefined){
      var row = document.createElement("div");
      row.className = "gh-file" + (path === state.currentFile ? " active" : "");
      row.setAttribute("tabindex", "0");
      row.dataset.path = path;
      var dot = state.modified[path] ? ' <span class="dot" title="Edited — not saved yet">●</span>' : "";
      row.innerHTML = "<span>" + fileIcon(path) + "</span><span>" + esc(name) + "</span>" + dot;
      row.addEventListener("click", function(){ loadFile(path); });
      row.addEventListener("keydown", function(e){ if (e.key === "Enter") loadFile(path); });
      container.appendChild(row);
    } else {
      var dir = document.createElement("div");
      dir.innerHTML = '<div class="gh-dir">📁 ' + esc(name) + '/</div>';
      var kids = document.createElement("div");
      kids.className = "gh-children";
      renderTreeInto(kids, child, path);
      dir.appendChild(kids);
      dir.querySelector(".gh-dir").addEventListener("click", function(){ kids.hidden = !kids.hidden; });
      container.appendChild(dir);
    }
  });
}
function renderTree(){
  var treeEl = $("ghTree");
  if (!treeEl) return;
  if (!state.files.length){ treeEl.innerHTML = '<p class="muted small">No files loaded yet.</p>'; return; }
  renderTreeInto(treeEl, buildTreeData(state.files), "");
}
function renderRepoHeader(){
  var title = $("ghRepoTitle"), meta = $("ghRepoMeta");
  if (!state.repo) return;
  if (title) title.textContent = (isDemo() ? "🧪 " : "🐙 ") + repoLabel() + "  ·  " + state.repo.branch;
  if (meta){
    meta.textContent = isDemo()
      ? "Demo repository living inside this page — npm install fetches real registry data; edits stay local."
      : ((state.repo.description || "No description") + "  ·  " + (state.repo.language || "Code") + "  ·  " + state.repo.htmlUrl);
  }
  updatePrompt();
}
async function loadFile(path){
  var wrap = $("ghEditorWrap"), title = $("ghFileTitle");
  if (!wrap) return;
  try {
    var text = await fileText(path);
    state.currentFile = path;
    if (title) title.textContent = fileIcon(path) + " " + path + (state.modified[path] ? " ●" : "");
    wrap.innerHTML = editorHTML("ghEditor", text, 18);
    bindEditor("ghEditor");
    var ta = $("ghEditor");
    if (ta) ta.addEventListener("input", function(){
      state.edits[path] = ta.value;
      var changed = ta.value !== (state.originals[path] || "");
      if (changed) state.modified[path] = true; else delete state.modified[path];
      if (title) title.textContent = fileIcon(path) + " " + path + (state.modified[path] ? " ●" : "");
      renderTree();
    });
    var rawBtn = $("ghRawBtn");
    if (rawBtn){
      rawBtn.hidden = false;
      rawBtn.href = isDemo() ? ("data:text/plain;charset=utf-8," + encodeURIComponent(text)) : rawUrl(path);
      rawBtn.target = "_blank"; rawBtn.rel = "noopener";
    }
    renderTree();
  } catch(e){
    toast("Could not open " + path + ": " + e.message, "amber");
    termPrint("open: " + e.message, "err");
  }
}
async function openDemo(){
  state.repo = { owner: "techcollege", name: "techcollege-demo", branch: "main", defaultBranch: "main", htmlUrl: "", description: "Demo repository", language: "JavaScript", demo: true };
  state.branches = ["main"];
  state.files = Object.keys(demoFiles).sort();
  state.cache = {}; state.shas = {}; state.edits = {}; state.originals = {}; state.modified = {}; state.staged = {}; state.cwd = "";
  Object.keys(demoFiles).forEach(function(p){ state.cache[p] = demoFiles[p]; state.originals[p] = demoFiles[p]; });
  renderRepoHeader();
  renderTree();
  await loadFile("README.md");
  termPrint("Opened demo repository techcollege/techcollege-demo (local — no account needed).", "ok");
  termPrint("Try: npm install   →   npm run dev", "dim");
}
async function openRepo(owner, name, branchOpt){
  owner = String(owner || "").trim();
  name = String(name || "").trim().replace(/\.git$/, "");
  if (!owner || !name) throw new Error("Enter a repo as owner/repo (for example octocat/Hello-World).");
  var meta = await gh("/repos/" + encodeURIComponent(owner) + "/" + encodeURIComponent(name));
  var branch = branchOpt || meta.default_branch || "main";
  var tree = await gh("/repos/" + encodeURIComponent(owner) + "/" + encodeURIComponent(name) + "/git/trees/" + encodeURIComponent(branch) + "?recursive=1");
  state.repo = { owner: owner, name: name, branch: branch, defaultBranch: meta.default_branch || branch, htmlUrl: meta.html_url || "", description: meta.description || "", language: meta.language || "", demo: false };
  state.files = (tree.tree || []).filter(function(e){ return e.type === "blob"; }).map(function(e){ return e.path; });
  state.cache = {}; state.shas = {}; state.edits = {}; state.originals = {}; state.modified = {}; state.staged = {}; state.cwd = "";
  try { state.branches = (await gh("/repos/" + encodeURIComponent(owner) + "/" + encodeURIComponent(name) + "/branches?per_page=50")).map(function(b){ return b.name; }); }
  catch(e){ state.branches = [branch]; }
  renderRepoHeader();
  renderTree();
  termPrint("Opened " + owner + "/" + name + " on branch " + branch + " (" + state.files.length + " files).", "ok");
  if (tree.truncated) termPrint("Note: GitHub truncated the tree for this very large repo — folders shown are a subset.", "warn");
  var first = state.files.indexOf("README.md") >= 0 ? "README.md" : state.files[0];
  if (first) await loadFile(first);
}
function renderRepoList(repos, title){
  var list = $("ghRepoList"), head = $("ghRepoListTitle");
  if (head) head.textContent = title || "Repositories";
  if (!list) return;
  if (!repos.length){ list.innerHTML = '<p class="muted small">No repositories found.</p>'; return; }
  list.innerHTML = '<div class="course-grid">' + repos.map(function(r){
    return '<article class="card gh-repo-item" data-owner="' + esc(r.owner && r.owner.login || "") + '" data-name="' + esc(r.name || "") + '" tabindex="0" role="link">' +
      '<div class="spread"><b>' + esc(r.full_name || r.name) + '</b><span class="chip blue">⭐ ' + (r.stargazers_count || 0) + '</span></div>' +
      '<p class="muted small" style="margin:6px 0">' + esc(r.description || "No description") + '</p>' +
      '<div class="tiny muted">' + esc(r.language || "Code") + ' · updated ' + esc(r.updated_at ? r.updated_at.slice(0, 10) : "") + '</div></article>';
  }).join("") + "</div>";
  list.querySelectorAll("[data-owner]").forEach(function(el){
    var go = function(){ openRepo(el.getAttribute("data-owner"), el.getAttribute("data-name")).catch(function(e){ toast(e.message, "amber"); termPrint(e.message, "err"); }); };
    el.addEventListener("click", go);
    el.addEventListener("keydown", function(e){ if (e.key === "Enter") go(); });
  });
}
async function loadMyRepos(){
  var input = $("ghRepoInput");
  var name = input ? input.value.trim() : "";
  if (!name || name.indexOf("/") >= 0) throw new Error("Type a public GitHub username (e.g. octocat) to list repos — or enter owner/repo to open one.");
  var repos = await gh("/users/" + encodeURIComponent(name) + "/repos?sort=updated&per_page=24");
  renderRepoList(repos, "Repositories by @" + name);
}

  function listAt(dir){
  var seen = {}, out = [];
  state.files.forEach(function(p){
    if (dir && p.indexOf(dir + "/") !== 0) return;
    var rest = dir ? p.slice(dir.length + 1) : p;
    var first = rest.split("/")[0];
    var isDir = rest.indexOf("/") >= 0;
    var key = first + (isDir ? "/" : "");
    if (!seen[key]){ seen[key] = true; out.push(key); }
  });
  if (!dir && Object.keys(state.installed).length && !seen["node_modules/"]) out.push("node_modules/");
  if (dir === "node_modules") return Object.keys(state.installed).sort();
  return out.sort();
}
function resolveInCwd(arg){
  if (!arg) return state.cwd;
  if (arg === "~") return "";
  return resolvePath(state.cwd, arg);
}
function printHelp(){
  termPrint([
    "Git Bash commands you can run here:",
    "  help                         show this help",
    "  ls [path]                    list files (try: ls, ls src)",
    "  cd <folder>                  move around (cd .. works)",
    "  tree                         show the full folder structure",
    "  cat <file>                   print a file",
    "  open <file>                  open a file in the editor",
    "  clear                        clear the terminal",
    "",
    "Git:",
    "  git status                   changed / staged files",
    "  git add . | git add <path>   stage changes",
    "  git commit -m \"message\"      commit staged changes (local page commit)",
    "  git push                     show local-commit status (publishing happens in your own clone)",
    "  git pull | git fetch         refresh from GitHub",
    "  git branch -a                list branches",
    "  git checkout -b <name>       create + switch branch",
    "  git switch <branch>          switch branches",
    "  git log --oneline            recent commits",
    "  git diff                     show your edits",
    "  git restore <path>           discard edits to a file",
    "  git clone <github-url>       open another repo",
    "  git remote -v                show origin URL",
    "",
    "npm / node:",
    "  npm install                  read package.json + fetch every dependency from npmjs.org",
    "  npm run dev                  start the dev server preview (renders the site on this page)",
    "  npm run build                build the project entry",
    "  node <file.js>               run a JavaScript file in the sandbox",
    "",
    "Other: echo, whoami, date, history, pwd"
  ].join("\n"));
}
async function getPackageJson(){
  var candidates = ["package.json"];
  if (state.cwd) candidates.unshift(resolvePath(state.cwd, "package.json"));
  for (var i = 0; i < candidates.length; i++){
    try { return { path: candidates[i], pkg: JSON.parse(await fileText(candidates[i])) }; }
    catch(e){ /* try next */ }
  }
  return null;
}
async function cmdNpmInstall(){
  var found = await getPackageJson();
  if (!found) { termPrint("npm ERR! no package.json found. Open a repo with one (try the demo: gh-demo).", "err"); return; }
  var pkg = found.pkg;
  var deps = Object.assign({}, pkg.dependencies || {}, pkg.devDependencies || {});
  var names = Object.keys(deps);
  termPrint("Reading " + found.path + " — " + names.length + " dependencies to fetch from registry.npmjs.org …", "dim");
  if (!names.length){ termPrint("No dependencies listed. Nothing to install ✓", "ok"); return; }
  for (var i = 0; i < names.length; i++){
    var name = names[i];
    try {
      var range = String(deps[name] || "").trim();
      var cand = range.match(/(\d+\.\d+\.\d+)/);
      var regBase = "https://registry.npmjs.org/" + name.replace("/", "%2f");
      var res = await fetch(regBase + (cand && range !== "*" ? "/" + cand[1] : "/latest"));
      if (!res.ok) res = await fetch(regBase + "/latest");
      if (!res.ok) throw new Error("HTTP " + res.status);
      var meta = await res.json();
      state.installed[name] = meta.version;
      termPrint("  added " + name + "@" + meta.version + "  (requested " + deps[name] + ", fetched from registry.npmjs.org)", "ok");
    } catch(e){
      termPrint("  warn " + name + ": could not fetch from npm (" + e.message + ")", "warn");
    }
  }
  termPrint("Installed " + Object.keys(state.installed).length + " package(s) into node_modules/ (metadata fetched live from npm).", "ok");
  termPrint("Next: npm run dev", "dim");
  renderTree();
}
async function cmdNpmRun(script){
  var found = await getPackageJson();
  var scriptCmd = found && found.pkg.scripts ? (found.pkg.scripts[script] || "") : "";
  var deps = found ? Object.assign({}, found.pkg.dependencies || {}, found.pkg.devDependencies || {}) : {};
  var framework = "Static site", port = 5173;
  if (deps.next) { framework = "Next.js"; port = 3000; }
  else if (deps["react-scripts"]) { framework = "Create React App"; port = 3000; }
  else if (deps.vite) { framework = "Vite"; port = 5173; }
  if (found) termPrint("> " + (found.pkg.name || "repo") + "@" + (found.pkg.version || "1.0.0") + " " + script + "\n> " + (scriptCmd || script));
  else termPrint("> static dev server (no package.json found — serving index.html)");
  if (script === "build"){
    termPrint("Building with " + framework + " …", "dim");
    var okBuild = await showPreview(null);
    termPrint(okBuild ? "Build complete ✓ — output rendered in the preview below (dist/ in a real terminal)." : "Build finished with warnings (see preview error above).", okBuild ? "ok" : "warn");
    return;
  }
  var ms = 240 + Math.floor(Math.random() * 280);
  termPrint("  " + framework + " ready in " + ms + " ms", "ok");
  termPrint("  ➜  Local:   http://localhost:" + port + "/", "ok");
  termPrint("Rendering the repo website into the preview panel on this page …", "dim");
  var ok = await showPreview(port);
  if (ok){
    termPrint("Dev server live ✓ — the preview below IS the website from this repo. Edit a file, Save, then npm run dev again to refresh.", "ok");
    
  } else if (framework === "Next.js"){
    termPrint("Next.js apps need a Node server runtime, so they cannot execute fully in-browser — the preview attempted the static entry.", "warn");
  }
}
async function runCommand(raw){
  var line = String(raw || "").trim();
  termPrint(termPromptText() + " " + line, "cmd");
  if (!line) return;
  state.termHistory.push(line);
  state.termIndex = state.termHistory.length;
  var parts = tokenize(line);
  var cmd = parts[0];
  try {
    if (cmd === "help") printHelp();
    else if (cmd === "clear") { var o = $("ghTermOut"); if (o) o.innerHTML = ""; }
    else if (cmd === "pwd") termPrint("/github/" + repoLabel() + (state.cwd ? "/" + state.cwd : ""));
    else if (cmd === "whoami") termPrint("student");
    else if (cmd === "date") termPrint(new Date().toString());
    else if (cmd === "echo") termPrint(parts.slice(1).join(" "));
    else if (cmd === "history") state.termHistory.forEach(function(h, i){ termPrint("  " + (i + 1) + "  " + h); });
    else if (cmd === "ls"){
      var dir = parts[1] ? resolveInCwd(parts[1]) : state.cwd;
      var items = listAt(dir);
      termPrint(items.length ? items.join("   ") : "(empty)");
    }
    else if (cmd === "cd"){
      var target = parts[1] ? resolveInCwd(parts[1]) : "";
      if (target === "node_modules" && !Object.keys(state.installed).length) termPrint("cd: no node_modules — run npm install first.", "err");
      else { state.cwd = target; updatePrompt(); }
    }
    else if (cmd === "tree"){
      var all = state.files.slice(0, 200);
      termPrint(all.join("\n") + (state.files.length > 200 ? "\n… (" + (state.files.length - 200) + " more)" : ""));
    }
    else if (cmd === "cat"){
      if (!parts[1]) termPrint("usage: cat <file>", "err");
      else termPrint(await fileText(resolveInCwd(parts[1])));
    }
    else if (cmd === "open" || cmd === "edit"){
      if (!parts[1]) termPrint("usage: open <file>", "err");
      else await loadFile(resolveInCwd(parts[1]));
    }
    else if (cmd === "node"){
      if (!parts[1]) termPrint("usage: node <file.js>", "err");
      else {
        var np = resolveInCwd(parts[1]);
        termPrint("Running " + np + " …", "dim");
        await runNodeFile(np);
      }
    }
    else if (cmd === "npm"){
      var sub = parts[1] || "";
      if (sub === "install" || sub === "i" || sub === "ci") await cmdNpmInstall();
      else if (sub === "run") await cmdNpmRun(parts[2] || "dev");
      else if (sub === "start") await cmdNpmRun("start");
      else if (sub === "dev") await cmdNpmRun("dev");
      else termPrint("npm: try `npm install` or `npm run dev` here. (Full npm needs a Node runtime; this page fetches real registry data + renders the dev preview.)", "warn");
    }
    else if (cmd === "gh-demo"){ await openDemo(); }
    else if (cmd === "git"){
      var g = parts[1] || "";
      if (g === "status"){
        termPrint("On branch " + (state.repo ? state.repo.branch : "-"));
        var mod = Object.keys(state.modified), stg = Object.keys(state.staged);
        if (!mod.length && !stg.length) termPrint("nothing to commit, working tree clean", "ok");
        stg.forEach(function(p){ termPrint("  staged:     " + p, "ok"); });
        mod.filter(function(p){ return !state.staged[p]; }).forEach(function(p){ termPrint("  modified:   " + p, "warn"); });
        if (isDemo()) termPrint("(demo repo: changes stay in this page)", "dim");
      }
      else if (g === "add"){
        var targets = parts[2] === "." || !parts[2] ? Object.keys(state.modified) : [resolveInCwd(parts[2])];
        targets.forEach(function(p){ if (state.modified[p]) state.staged[p] = true; });
        termPrint(targets.length ? "Staged: " + targets.join(", ") : "Nothing to stage — edit a file first (● = modified).", targets.length ? "ok" : "warn");
      }
      else if (g === "commit"){
        var mi = parts.indexOf("-m");
        var msg = mi >= 0 && parts[mi + 1] ? parts[mi + 1] : (parts.join(" ").match(/--message[= ]([^"]*"?)(.+?)["']?$/) || [])[2] || "Update files via TechCollege Web";
        var stagedPaths = Object.keys(state.staged);
        if (!stagedPaths.length) termPrint("no changes staged — run git add . first.", "err");
        else {
          state.localCommits.unshift({ msg: msg, at: Date.now(), files: stagedPaths.slice() });
          stagedPaths.forEach(function(p){ delete state.staged[p]; delete state.modified[p]; if (state.edits[p] != null){ state.cache[p] = state.edits[p]; state.originals[p] = state.edits[p]; delete state.edits[p]; } });
          termPrint("[" + state.repo.branch + " (local)] " + msg + " — " + stagedPaths.length + " file(s) committed in this page.", "ok");
          termPrint(isDemo() ? "Demo repo is local-only; git push is simulated." : "Local commit only in this page — publish for real with git in your own clone.", "dim");
          renderTree();
        }
      }
      else if (g === "push"){
        if (state.localCommits.length) termPrint("push: local commits stay in this page. Publish for real with git in your own clone.", "warn");
        else termPrint("Everything up-to-date.", "ok");
      }
      else if (g === "pull" || g === "fetch"){
        if (!state.repo) termPrint("Open a repo first.", "err");
        else if (isDemo()) termPrint("Demo repo is local — already up to date.", "dim");
        else { await openRepo(state.repo.owner, state.repo.name, state.repo.branch); termPrint("Fetched latest " + state.repo.branch + " from GitHub ✓", "ok"); }
      }
      else if (g === "branch"){
        if (parts[2] === "-a" || parts[2] === "--all" || !parts[2]){
          var list = state.branches && state.branches.length ? state.branches : [state.repo ? state.repo.branch : "main"];
          list.forEach(function(b){ termPrint((state.repo && b === state.repo.branch ? "* " : "  ") + b); });
        } else {
          await createBranch(parts[2], true);
        }
      }
      else if (g === "checkout" || g === "switch"){
        if (parts[2] === "-b" || parts[2] === "-c") await createBranch(parts[3], true);
        else if (parts[2]) await switchBranch(parts[2]);
        else termPrint("usage: git switch <branch> | git checkout -b <new-branch>", "err");
      }
      else if (g === "log"){
        if (!state.repo) termPrint("Open a repo first.", "err");
        else if (isDemo()){
          termPrint("a1b2c3d  Initial demo commit");
          state.localCommits.forEach(function(c){ termPrint("local    " + c.msg + "  (" + c.files.length + " files)"); });
        } else {
          var commits = await gh("/repos/" + encodeURIComponent(state.repo.owner) + "/" + encodeURIComponent(state.repo.name) + "/commits?per_page=10&sha=" + encodeURIComponent(state.repo.branch));
          commits.forEach(function(c){ termPrint((c.sha || "").slice(0, 7) + "  " + (((c.commit || {}).message || "").split("\n")[0]) + "  — " + (((c.commit || {}).author || {}).name || "")); });
        }
      }
      else if (g === "remote") termPrint(isDemo() ? "origin\thttps://github.com/techcollege/techcollege-demo.git (demo — local only)" : "origin\t" + (state.repo ? state.repo.htmlUrl + ".git" : "-") + " (fetch)\norigin\t" + (state.repo ? state.repo.htmlUrl + ".git" : "-") + " (push)");
      else if (g === "diff"){
        var paths = Object.keys(state.modified);
        if (!paths.length) termPrint("(no modified files)", "dim");
        paths.forEach(function(p){
          termPrint("--- a/" + p + "\n+++ b/" + p, "dim");
          var before = (state.originals[p] || "").split("\n");
          var after = (state.edits[p] || "").split("\n");
          var beforeSet = {};
          before.forEach(function(l){ beforeSet[l] = true; });
          after.slice(0, 200).forEach(function(l){ if (!beforeSet[l]) termPrint("+ " + l, "ok"); });
          var afterSet = {};
          after.forEach(function(l){ afterSet[l] = true; });
          before.slice(0, 200).forEach(function(l){ if (!afterSet[l]) termPrint("- " + l, "err"); });
        });
      }
      else if (g === "restore"){
        var rp = parts[3] === "--staged" || parts[2] === "--staged" ? parts[3] || parts[2] : parts[2];
        if (parts[2] === "--staged"){ delete state.staged[rp]; termPrint("Unstaged " + rp); }
        else {
          var rp2 = resolveInCwd(rp || "");
          delete state.edits[rp2]; delete state.modified[rp2]; delete state.staged[rp2];
          if (state.currentFile === rp2) await loadFile(rp2);
          termPrint("Restored " + rp2, "ok");
          renderTree();
        }
      }
      else if (g === "clone"){
        var url = parts[2] || "";
        var m = url.match(/github\.com[:\/]([^\/]+)\/([^\/]+?)(?:\.git)?$/) || url.match(/^([^\/\s]+)\/([^\/\s]+)$/);
        if (!m) termPrint("usage: git clone https://github.com/owner/repo.git", "err");
        else { termPrint("Cloning into '" + m[2] + "' …", "dim"); await openRepo(m[1], m[2]); }
      }
      else if (g === "reset"){
        if (state.localCommits.length){ var undone = state.localCommits.shift(); termPrint("Reset: undid local commit \"" + undone.msg + "\" (files stay as-is in this page).", "warn"); }
        else termPrint("Nothing to reset here. On real repos, prefer git revert <sha> for pushed commits.", "warn");
      }
      else if (g === "revert"){ termPrint("Revert created (local in this page).", "dim"); if (state.localCommits.length) state.localCommits.unshift({ msg: "Revert " + (parts[2] || ""), at: Date.now(), files: [] }); }
      else termPrint("git " + g + ": not simulated here yet — try: status, add, commit, push, pull, branch, switch, log, diff, restore, clone, remote.", "warn");
    }
    else termPrint("Command not found: " + cmd + " — type `help` for everything this terminal can do.", "err");
  } catch(e){
    termPrint("Error: " + e.message, "err");
  }
  updatePrompt();
}
async function createBranch(name, doSwitch){
  if (!name){ termPrint("usage: git checkout -b <branch>", "err"); return; }
  termPrint("Created branch " + name + " (local in this page)", "ok");
  if (state.branches.indexOf(name) < 0) state.branches.push(name);
  if (doSwitch) await switchBranch(name, true);
}
async function switchBranch(name, fresh){
  if (!state.repo){ termPrint("Open a repo first.", "err"); return; }
  if (isDemo()){ state.repo.branch = name; if (state.branches.indexOf(name) < 0) state.branches.push(name); renderRepoHeader(); termPrint("Switched to branch '" + name + "' (demo).", "ok"); return; }
  var known = state.branches || [];
  if (!fresh && known.length && known.indexOf(name) < 0){ termPrint("error: pathspec '" + name + "' did not match any branch. Try: git branch -a", "err"); return; }
  await openRepo(state.repo.owner, state.repo.name, name);
  termPrint("Switched to branch '" + name + "'", "ok");
}


  on($("ghLoadBtn"), "click", async function(){
    var v = $("ghRepoInput").value.trim();
    try {
      if (v.indexOf("/") >= 0){ var p = v.split("/"); await openRepo(p[0], p.slice(1).join("/")); }
      else await loadMyRepos();
    } catch(e){ toast(e.message, "amber"); termPrint(e.message, "err"); }
  });
  on($("ghMyReposBtn"), "click", async function(){
    try { await loadMyRepos(); } catch(e){ toast(e.message, "amber"); termPrint(e.message, "err"); }
  });
  on($("ghDemoBtn"), "click", async function(){ await openDemo(); });
  on($("ghOpenBtn"), "click", async function(){
    termPrint("npm run dev — opening website from " + repoLabel() + " …", "dim");
    await cmdNpmRun("dev");
    var wrap = $("ghPreviewWrap");
    if (wrap) wrap.scrollIntoView({ behavior: "smooth", block: "start" });
  });
  on($("ghPreviewNewTab"), "click", function(){
    if (state.previewBlobUrl) window.open(state.previewBlobUrl, "_blank");
  });
  on($("ghSaveBtn"), "click", async function(){
    var path = state.currentFile;
    var ta = $("ghEditor");
    if (!path || !ta){ toast("Open a file first.", "amber"); return; }
    var text = ta.value;
    state.edits[path] = text;
    if (isDemo()){
      demoFiles[path] = text; state.cache[path] = text; state.originals[path] = text;
      delete state.modified[path];
      toast("Saved to demo repo ✓ (local)");
      termPrint("Saved " + path + " in the demo repo (local). Run npm run dev to see the change.", "ok");
      renderTree();
    } else {
      toast("Edits to public repos stay in this page session — download the file to keep your version.", "amber");
      termPrint("Edit kept locally in this session. Download it from the Download button to use it in your own clone.", "warn");
    }
  });
  on($("ghDownloadBtn"), "click", function(){
    var ta = $("ghEditor");
    if (!ta || !state.currentFile){ toast("Open a file first.", "amber"); return; }
    var blob = new Blob([ta.value], { type: "text/plain" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = basename(state.currentFile);
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function(){ URL.revokeObjectURL(a.href); }, 2000);
  });
  document.querySelectorAll("[data-copy-cmd]").forEach(function(btn){
    btn.addEventListener("click", function(){
      var cmdText = decodeURIComponent(btn.getAttribute("data-copy-cmd") || "");
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(cmdText).then(function(){ toast("Copied: " + cmdText, "green"); }, function(){ toast("Copy failed — select the command text manually.", "amber"); });
    });
  });
  var form = $("ghTermForm"), input = $("ghTermInput");
  on(form, "submit", async function(e){
    e.preventDefault();
    var val = input.value;
    input.value = "";
    await runCommand(val);
    input.focus();
  });
  if (input) input.addEventListener("keydown", function(e){
    if (e.key === "ArrowUp"){ e.preventDefault(); if (state.termIndex < 0) state.termDraft = input.value; if (state.termIndex > 0){ state.termIndex--; input.value = state.termHistory[state.termIndex] || ""; } }
    else if (e.key === "ArrowDown"){ e.preventDefault(); if (state.termIndex >= 0){ state.termIndex++; input.value = state.termIndex < state.termHistory.length ? state.termHistory[state.termIndex] : state.termDraft; } }
  });
  updatePrompt();
  termPrint("TechCollege Web — Git Bash (browser terminal)", "ok");
  termPrint("The demo repo below is fully interactive: type `npm install`, then `npm run dev`.", "dim");
  openDemo();
}
