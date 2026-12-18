# TechCollege Web — React + Vite + TypeScript

A complete web-development learning platform built with **React 18**, **Vite**, **TypeScript** and
**styled-components**: 33 courses, 495 lessons, quizzes, exams + certificates, coding challenges, a multi-language
Code Lab, a study room with Pomodoro timer, notes/snippets, a knowledge base + function library, projects, exam
preparation, XP/levels, streaks, daily missions, achievements, and a GitHub Studio (public repos, folder tree + editor, Git-Bash terminal, real npm install from the registry, and npm run dev preview).

## Quick start

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

## Build & preview

```bash
npm run build      # type-checks (tsc -b) and builds to dist/
npm run preview    # serves the production build locally
npm run typecheck  # type-check only
```

Requires Node.js 18+ (Node 20+ recommended).

## Open in Visual Studio Code

Extract the ZIP, then **File → Open Folder…** and select this folder. The included `.vscode` settings recommend the
ESLint/Prettier extensions if you want them.

## Project structure

```text
techcollege-web/
├── index.html                  ← Vite entry HTML
├── package.json
├── vite.config.ts
├── tsconfig.json / tsconfig.app.json / tsconfig.node.json
├── public/
│   └── favicon.svg
└── src/
    ├── main.tsx                ← React root (createRoot + StrictMode)
    ├── App.tsx                 ← theme provider, hash router, toasts, page switch
    ├── types.ts                ← Course, Challenge, AppState, Quiz… types
    ├── styles/
    │   ├── theme.ts            ← dark/light FlowTheme tokens (styled-components)
    │   ├── styled.d.ts         ← DefaultTheme augmentation
    │   └── GlobalStyle.ts      ← createGlobalStyle (base styles + token colours)
    ├── data/
    │   ├── coursesA–D.ts       ← 33 courses × 15 lessons ([definition, code, mistake])
    │   ├── extras.ts           ← challenges, function library, KB, projects, achievements, paths, missions
    │   └── index.ts            ← assembled DATA object
    ├── lib/
    │   ├── utils.ts            ← dates, seeded shuffle, levels, highlighting, line-by-line explainer
    │   ├── quiz.ts             ← quiz generator, course exams, exam-prep mocks
    │   ├── gamification.ts     ← XP/levels/streaks/missions/achievements (pure draft functions)
    │   ├── store.tsx           ← React context store + persistence + toasts
    │   ├── router.ts           ← tiny hash router (keeps the original #/… URLs working)
    │   ├── runner.ts           ← sandboxed JS runner, TS transpile, Babel/React + SCSS previews
│   │   └── githubStudioEngine.ts ← GitHub Studio engine (public API, terminal, npm, esbuild-wasm preview)
    ├── components/
    │   ├── ui.tsx              ← styled primitives: Button, Card, Chip, CodeBlock, CodeEditor…
    │   ├── Topbar.tsx          ← navigation, XP/level/streak pills, notifications, Ctrl+K search
    │   ├── CourseCard.tsx
    │   └── Quiz.tsx            ← multiple-choice quiz engine component
    └── pages/
        ├── Dashboard.tsx
        ├── Academy.tsx         ← Academy + Course overview
        ├── Lesson.tsx          ← Lesson + Final Exam + Certificate
        ├── Practice.tsx        ← Practice Room + Challenge page
        ├── CodeLab.tsx         ← Web/JS/TS/React/SCSS/Tailwind/JSON/API playgrounds
        ├── Study.tsx           ← Pomodoro + checklists + bookmarks
        ├── Notes.tsx           ← notes editor modal + snippets
        ├── Knowledge.tsx       ← Function Library + Concepts
        ├── Projects.tsx        ← Projects + Achievements
        ├── ExamPrep.tsx        ← topic mock exams + weak-topic tracker
        ├── GithubStudio.tsx    ← GitHub Studio page (public repos, editor, terminal, guide)
        └── Profile.tsx         ← stats, export/reset
```

## Notes

- **Routing** uses the URL hash (`#/lesson/html/2`, `#/codelab?tab=react`, …), so the built site works from any
  static host without rewrite rules — and old Perchance links keep working.
- **State** lives in a React context store (`src/lib/store.tsx`) and persists to `localStorage` under the same keys
  as the original app (`techcollege-web-v1`, Code Lab drafts in `techcollege-web-codelab-v1`; older `flownest-*` keys still read as a fallback), so progress can be imported
  by exporting JSON from the old version’s Profile page and importing it here (same schema).
- **User code** (lesson exercises, challenges, Code Lab) only ever runs inside sandboxed iframes
  (`sandbox="allow-scripts"`), never in the app document.
- **CDN-dependent playgrounds:** the TypeScript, React (Babel), SCSS and Tailwind playgrounds load their compilers
  from CDNs at runtime, so those specific tabs need internet access. Everything else works offline after
  `npm install`.
- **GitHub Studio needs no login:** it reads public repositories through the GitHub API and the npm registry (internet required for repo/npm data). Repo previews run through esbuild-wasm in a sandboxed iframe (`allow-scripts` only, no same-origin), and edits/commits stay local to the page.
- **API Playground privacy:** requests are sent by your browser directly to the URL you enter — TechCollege does not
  store them (and CORS may block some APIs).
- Adding a course: append a `Course` object (15 topics + 15 `[definition, code, mistake]` lessons) to one of the
  `src/data/courses*.ts` files — quizzes, exams, progress, search and paths pick it up automatically. Optional
  `hq` adds hand-written quiz questions per lesson.

## Gamification rules

Lesson complete +50 XP · quiz pass (≥60%) +25 XP once · exercise +10 XP once · course finish +250 XP · exam pass
(≥80%) +150 XP once · challenge = its XP once · project +300 XP · daily missions +75 XP (3/day, progress from real
activity) · focus session +10 XP. Levels: cumulative quadratic thresholds to Lv30.
