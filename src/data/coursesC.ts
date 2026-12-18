import type { Course } from '../types';

/** Courses ported from the original data3.js — [definition, code, mistake] per lesson. */
export const coursesC: Course[] = [
  {
    "id": "hooks",
    "title": "React Hooks Academy",
    "cat": "React Hooks",
    "icon": "🪝",
    "color": "#2563EB",
    "lvl": "Intermediate",
    "hours": 10,
    "desc": "useState, useEffect, useContext, useRef, useReducer, useMemo, useCallback and custom hooks — when to use each, and when not to.",
    "topics": [
      "Understanding React Hooks",
      "useState",
      "Updating State Correctly",
      "Event Handling with State",
      "useEffect",
      "Dependency Arrays",
      "Cleanup Functions",
      "useContext",
      "Creating Custom Hooks",
      "useRef",
      "useReducer",
      "useMemo",
      "useCallback",
      "Combining Multiple Hooks",
      "Building a Custom Hooks-Based Application"
    ],
    "lessons": [
      [
        "Hooks are functions (must start with use) that let function components use state and lifecycle features. Rules: ONLY at the top level of components/custom hooks, ONLY in React functions, ALWAYS in the same order — that is why conditional hooks are forbidden and ESLint flags them.",
        "function useCounter() {\n  const [count, setCount] = useState(0);\n  return { count, inc: () => setCount(c => c + 1) };\n}",
        "Calling hooks inside conditions/loops — hook order changes between renders and React cannot reconcile. Top level only, always."
      ],
      [
        "useState(initial) returns [value, setter]. Initial can be a lazy initializer () => expensive(). State updates are async/batched — reading state right after setValue gives the OLD value. State lives per component instance.",
        "const [open, setOpen] = useState(false);\nconst [items, setItems] = useState<string[]>(() => loadCached());",
        "Assuming setState applies instantly — value reads in the same handler still see the pre-update state."
      ],
      [
        "Correct updates: use the updater form setCount(prev => prev + 1) when the new value depends on the current one (multiple rapid updates, inside intervals/async). Create new arrays/objects ([...items, x], { ...obj, k: v }). Never mutate state.",
        "setItems(prev => [...prev, newItem]);\nsetUser(prev => prev ? { ...prev, name: \"Anna\" } : prev);",
        "setCount(count + 1) twice in one handler — both read the same stale count, so only +1 lands. Updater form fixes it."
      ],
      [
        "State-driven events: controlled inputs (value + onChange), handle input → setState immediately. Event objects are pooled/synthetic in older React; modern React passes a normal object. Debounce expensive work (search) with useEffect timeouts or transition.",
        "<input value={query} onChange={(e) => setQuery(e.target.value)} />\n{query && <p>Searching for: {query}</p>}",
        "Uncontrolled inputs (defaultValue) mixed with controlled logic — pick controlled for forms you validate/submit from React state."
      ],
      [
        "useEffect runs after render for side effects: fetch, subscriptions, timers, DOM. It receives setup (and optional cleanup). Empty deps [] runs once on mount; no deps array runs after EVERY render. Effects describe synchronization with external systems — not data transformation (derive during render instead).",
        "useEffect(() => {\n  document.title = `Inbox (${count})`;\n}, [count]);",
        "Using useEffect to copy props into state (setName(user.name) in an effect) — just derive during render or key the component. Effects are for the outside world."
      ],
      [
        "The dependency array declares what the effect reads; React re-runs the effect when any dep changes (Object.is comparison). Missing deps = stale closures (effect sees old values). Exhaustive-deps lint prevents this class of bug. Objects/arrays from props change identity every render — stabilize or depend on primitives.",
        "useEffect(() => { fetchUser(id); }, [id]); // id change → refetch\nuseEffect(() => { tick(); }, []); // mount only",
        "Empty deps with a prop used inside — the effect captured the FIRST value forever. Include every reactive value you read."
      ],
      [
        "Cleanup functions run before re-run/unmount: clear intervals, remove listeners, abort fetches, unsubscribe. If your effect creates something external, cleanup destroys it. Missing cleanup leaks listeners and double-fires in StrictMode dev (double-invoke reveals bugs — good).",
        "useEffect(() => {\n  const id = setInterval(tick, 1000);\n  return () => clearInterval(id);\n}, []);",
        "Adding window listeners/effects without cleanup — every mount leaks another listener and handlers multiply. Always return cleanup."
      ],
      [
        "useContext reads values provided by a Provider above: theme, auth, locale, cart. It replaces prop drilling for genuinely global concerns — NOT for everything (over-shared context re-renders whole subtrees). Split contexts by update frequency (auth vs theme) to limit re-renders.",
        "const { user, login } = useAuth();\n<ThemeContext.Provider value={theme}>…</ThemeContext.Provider>",
        "One mega AppContext holding theme+auth+cart+ui — any change re-renders all consumers. Separate contexts by domain."
      ],
      [
        "Custom hooks extract reusable stateful logic: useFetch, useLocalStorage, useMediaQuery, useDebounce. They must start with use, return what callers need, and compose other hooks. Name them by what they DO (useOnlineStatus), share via a hooks/ folder.",
        "function useDebouncedValue(value: string, ms = 300) {\n  const [v, setV] = useState(value);\n  useEffect(() => {\n    const t = setTimeout(() => setV(value), ms);\n    return () => clearTimeout(t);\n  }, [value, ms]);\n  return v;\n}",
        "A 'hook' that does not call hooks or is named without use — rules-of-hooks linting and readability both need the prefix."
      ],
      [
        "useRef creates a mutable box that does NOT trigger re-renders: DOM refs (input.focus()), and previous-value storage. ref.current mutation is the use case state cannot do (timers IDs, last-value comparisons). Changing ref during render for values is an anti-pattern — use state/effects.",
        "const inputRef = useRef<HTMLInputElement>(null);\nuseEffect(() => { inputRef.current?.focus(); }, []);\nconst timer = useRef<number | undefined>(undefined);",
        "Using ref to trigger UI updates — refs don't re-render. Need the UI to change? That's state."
      ],
      [
        "useReducer manages complex state transitions with a pure reducer (state, action) => newState. Use it when updates have multiple fields/branching logic (forms, wizards, carts) or when state lives in context shared widely. Actions are typed in TS for safety.",
        "type Action = { type: \"add\"; item: Item } | { type: \"remove\"; id: number };\nfunction cartReducer(state: Item[], action: Action): Item[] {\n  switch (action.type) {\n    case \"add\": return [...state, action.item];\n    case \"remove\": return state.filter(i => i.id !== action.id);\n  }\n}\nconst [cart, dispatch] = useReducer(cartReducer, []);",
        "Three interdependent useStates updated in fragile sequences — a reducer makes transitions atomic and testable."
      ],
      [
        "useMemo caches derived values: const visible = useMemo(() => filter(expensive), [items, q]). It prevents recomputation when deps unchanged. Do NOT memoize cheap calculations (premature). Memoization is a performance tool — measure with React DevTools Profiler before adding.",
        "const total = useMemo(\n  () => items.reduce((s, i) => s + i.price, 0),\n  [items]\n);",
        "Memoizing everything 'just in case' — useMemo itself costs memory/time. Optimize hot, measured paths only."
      ],
      [
        "useCallback memoizes function identity so memoized children (React.memo) do not re-render when parent re-renders: const save = useCallback(() => persist(id), [id]). Without it, a fresh function prop defeats memo. Pairs with useMemo-heavy trees; unnecessary for leaf components.",
        "const MemoRow = memo(function Row({ item, onSelect }) { … });\nconst onSelect = useCallback((id: number) => setSel(id), []);",
        "Passing inline arrows to memoized children and wondering why memo changed nothing — stable callbacks (useCallback) are the other half."
      ],
      [
        "Combining hooks: a data hook composes useState+useEffect+useRef (abort), a form hook composes useState+useReducer, context hooks wrap useContext with guards. Design custom hooks as small composable units (useDebounce + useFetch + useQueryParam). Providers supply context; components consume via tiny wrapper hooks.",
        "function useCourses(q: string) {\n  const debounced = useDebouncedValue(q);\n  return useFetch(\"/api/courses?q=\" + encodeURIComponent(debounced));\n}",
        "One 200-line hook doing fetch+scroll+form+theme — split by concern; compose in the component."
      ],
      [
        "A hooks-based app: useAuth (context + reducer), useCourses (fetch hook), useDebounce for search, useLocalStorage for theme, useOnClickOutside for menus, useMemo/useCallback where profiler shows cost. Each hook tested in isolation; components stay presentational.",
        "src/hooks/useFetch.ts\nsrc/hooks/useDebounce.ts\nsrc/hooks/useLocalStorage.ts\nsrc/context/AuthContext.tsx",
        "Logic smeared across components with copy-pasted effects — the 3rd copy-paste is the refactor signal: extract a hook."
      ]
    ]
  },
  {
    "id": "api",
    "title": "API Development for Frontend Developers",
    "cat": "API and Data",
    "icon": "🔌",
    "color": "#065F46",
    "lvl": "Intermediate",
    "hours": 10,
    "desc": "HTTP, REST, fetch, async/await, loading and error states, custom API hooks and a complete API-driven app.",
    "topics": [
      "Understanding APIs",
      "HTTP and HTTPS",
      "REST API Fundamentals",
      "HTTP Methods",
      "Fetch API",
      "GET Requests",
      "POST Requests",
      "PUT and PATCH Requests",
      "DELETE Requests",
      "JSON Data",
      "Async/Await",
      "Error Handling",
      "Loading States",
      "Custom API Hooks",
      "Building a Complete API-Driven Application"
    ],
    "lessons": [
      [
        "An API (Application Programming Interface) is a contract: your app requests data/operations, the server responds in a predictable format. Frontend developers consume APIs via HTTP requests and render responses. The contract (endpoints, payloads, errors) is everything — read the docs like a spec.",
        "// GET /api/courses → JSON array\nconst res = await fetch(\"https://api.example.com/courses\");\nconst courses = await res.json();",
        "Assuming an API returns exactly what the docs show forever — version your integration, handle missing fields defensively (optional chaining)."
      ],
      [
        "HTTP is request/response over TCP; HTTPS adds TLS encryption — always use HTTPS for anything beyond localhost (tokens, personal data). Requests have method, URL, headers, optional body. Responses have status, headers, body. The status code is part of the contract: 200, 201, 400, 401, 403, 404, 500.",
        "fetch(\"https://api.example.com/courses\", {\n  headers: { Accept: \"application/json\" },\n});",
        "Sending tokens over plain HTTP — they travel in cleartext. HTTPS everywhere; redirect http→https at the server."
      ],
      [
        "REST models resources as nouns with URLs: /courses, /courses/12, /courses/12/lessons. Collections vs items, sub-resources for nesting. Stateless: each request carries everything needed (auth token). Design follows resource thinking, not-page thinking.",
        "GET    /api/courses\nGET    /api/courses/12\nGET    /api/courses/12/lessons\nPOST   /api/courses\nPATCH  /api/courses/12\nDELETE /api/courses/12",
        "RPC-style URLs (/getCourses, /deleteCourse?id=) — fight the API design; resource URLs compose and cache better."
      ],
      [
        "Methods: GET (read, safe/idempotent, cacheable), POST (create, 201), PUT (full replace, idempotent), PATCH (partial update), DELETE (remove, idempotent). Idempotency matters for retries: retrying GET/PUT/DELETE is safe; retrying POST can duplicate.",
        "fetch(url, { method: \"PATCH\", headers, body: JSON.stringify({ title: \"New\" }) });",
        "Retrying POSTs blindly on timeout — you may create duplicates. Use idempotency keys or dedupe server-side for creates."
      ],
      [
        "fetch(url, options) returns a Promise<Response>. It REJECTS only on network failure — HTTP errors (404, 500) still RESOLVE; you must check res.ok/status yourself. Body readers: .json(), .text(), .blob(). AbortController cancels in-flight requests.",
        "try {\n  const res = await fetch(\"/api/courses\");\n  if (!res.ok) throw new Error(\"HTTP \" + res.status);\n  const data = await res.json();\n} catch (err) {\n  if (err.name !== \"AbortError\") showError(err);\n}",
        "Forgetting res.ok — a 404 JSON error body parses happily as 'data' and renders as a broken page. Always check status."
      ],
      [
        "GET requests fetch resources: query params (?page=2&q=react) filter/sort/paginate; headers set Accept; cache headers let browsers/CDNs reuse responses. Encode user input with URLSearchParams/encodeURIComponent — never string-concatenate raw user text into URLs.",
        "const params = new URLSearchParams({ q: \"react\", page: \"2\" });\nconst res = await fetch(\"/api/courses?\" + params);",
        "Building URLs with unencoded user input ('?q=' + input) — spaces, &, # break the query or inject params. Encode everything."
      ],
      [
        "POST sends data to create: JSON body + Content-Type: application/json. Response 201 with the created resource (including server id). Forms, signups, comments. Handle 400 validation errors by mapping field errors to your form UI.",
        "const res = await fetch(\"/api/courses\", {\n  method: \"POST\",\n  headers: { \"Content-Type\": \"application/json\" },\n  body: JSON.stringify({ title: \"CSS\", level: \"Beginner\" }),\n});\nif (res.status === 201) { const created = await res.json(); }",
        "Forgetting Content-Type: application/json — many servers then fail to parse your body (or parse it as form data)."
      ],
      [
        "PUT replaces the whole resource; PATCH updates fields. Both need the full auth headers; PATCH is the frontend default for edits (send only changed fields). Validate responses: servers may normalize/transform what you sent — trust the response body as new truth.",
        "await fetch(\"/api/courses/12\", {\n  method: \"PATCH\",\n  headers: { \"Content-Type\": \"application/json\", Authorization: \"Bearer \" + token },\n  body: JSON.stringify({ title: \"New title\" }),\n});",
        "Using PUT with only changed fields — PUT semantics replace everything; omitted fields may be nulled server-side. For partial edits use PATCH."
      ],
      [
        "DELETE removes a resource: DELETE /api/courses/12 → 204 No Content (common) or 200 with the deleted object. Optimistic UI: remove locally, roll back on error. Confirm destructive actions in UI; never DELETE as a side effect of rendering.",
        "const res = await fetch(\"/api/courses/12\", { method: \"DELETE\", headers });\nif (res.ok) removeFromState(12);",
        "Deletions with no confirm and no undo — destructive actions need friction + ideally soft-delete/undo UX."
      ],
      [
        "JSON (JavaScript Object Notation) is the lingua franca: objects/arrays/strings/numbers/booleans/null. JSON.stringify(value) for sending, JSON.parse / res.json() for receiving. JSON has no Date/undefined/functions — dates arrive as strings; convert with new Date(str) deliberately.",
        "const body = JSON.stringify({ title: \"HTML\", tags: [\"web\"] });\nconst obj = JSON.parse('{\"title\":\"HTML\"}');",
        "Storing dates/Maps/Sets in JSON and expecting them back — they serialize to strings/null. Rehydrate types after parsing."
      ],
      [
        "async/await makes promise code read top-to-bottom: await suspends until settle; throws become catchable; Promise.all parallelizes independent requests; sequential awaits serialize (slow!). Structure: independent → Promise.all, dependent → chained awaits.",
        "const [courses, user] = await Promise.all([\n  fetch(\"/api/courses\").then(r => r.json()),\n  fetch(\"/api/me\").then(r => r.json()),\n]);",
        "Awaiting independent fetches one-by-one in a loop — waterfall latency. Promise.all them (unless later calls need earlier results)."
      ],
      [
        "Error handling layers: network (catch fetch), HTTP status (check res.ok, read error body), validation (400 field errors), auth (401 → login redirect, 403 → forbidden UI). Centralize in one api client so every call site behaves identically; surface friendly messages, log details.",
        "class ApiError extends Error { constructor(status, message) { super(message); this.status = status; } }\n// in client: if (!res.ok) throw new ApiError(res.status, await res.text());",
        "Showing raw server error strings/stack traces to users — map errors to friendly copy; log technical detail separately."
      ],
      [
        "Loading states: skeleton screens (shapes, less jarring than spinners), disabled buttons during submit, progressive rendering. Show loading for >~300ms operations; instant cached data needs no indicator. Empty states ('No courses yet') are separate from loading — never conflate them.",
        "if (loading) return <CourseSkeleton />;\nif (error) return <ErrorBox retry={refetch} />;\nif (courses.length === 0) return <EmptyState />;",
        "Spinner for 40ms then content — flicker. Delay spinners ~300ms or use skeletons; and ALWAYS render distinct error/empty states."
      ],
      [
        "Custom API hooks encapsulate fetch lifecycle: useFetch(url) → { data, loading, error, refetch } with AbortController cleanup, or use a library (React Query/SWR) for caching, retries, dedupe and optimistic updates. Hand-rolled hooks are great learning; libraries win production data layers.",
        "function useFetch(url: string) {\n  const [state, setState] = useState({ data: null, loading: true, error: null });\n  useEffect(() => {\n    const ctrl = new AbortController();\n    fetch(url, { signal: ctrl.signal })\n      .then(r => r.json())\n      .then(data => setState({ data, loading: false, error: null }))\n      .catch(error => error.name !== \"AbortError\" && setState({ data: null, loading: false, error }));\n    return () => ctrl.abort();\n  }, [url]);\n  return state;\n}",
        "Every component hand-rolling fetch+useEffect with different error handling — one hook/client, consistent behavior everywhere."
      ],
      [
        "A complete API-driven app: typed api client (base URL, auth header injection, ApiError), hooks per resource, pages with loading/error/empty states, optimistic updates for mutations, search+pagination via query params, and env-based base URL (import.meta.env.VITE_API_URL).",
        "// lib/api.ts\nconst BASE = import.meta.env.VITE_API_URL ?? \"/api\";\nexport async function apiGet<T>(path: string): Promise<T> {\n  const res = await fetch(BASE + path, { headers: authHeaders() });\n  if (!res.ok) throw new ApiError(res.status, \"Request failed\");\n  return res.json() as Promise<T>;\n}",
        "Hard-coding API URLs in components — staging/production breaks and secrets leak. Centralize + env vars, always."
      ]
    ]
  },
  {
    "id": "programming",
    "title": "Programming Academy",
    "cat": "Programming Fundamentals",
    "icon": "🧠",
    "color": "#7C3AED",
    "lvl": "Beginner",
    "hours": 10,
    "desc": "Think like a programmer: variables, logic, functions, algorithms, debugging, OOP and MVC — language-agnostic foundations.",
    "topics": [
      "What Is Programming?",
      "Variables and Constants",
      "Data Types",
      "Operators",
      "Conditions",
      "Functions",
      "Loops",
      "Arrays",
      "Objects",
      "Algorithms",
      "Problem Solving",
      "Debugging",
      "Error Handling",
      "Object-Oriented Programming",
      "Model View Controller (MVC)"
    ],
    "lessons": [
      [
        "Programming is giving a computer precise instructions to solve a problem: input → process → output. Programs are written in languages (JavaScript, Python…) that compile/interpret to machine code. The skill is problem decomposition; syntax is the vocabulary, logic is the grammar.",
        "// pseudocode → real code\n// IF score >= 60 THEN print \"Pass\"\nif (score >= 60) console.log(\"Pass\");",
        "Memorizing syntax without practicing problem decomposition — syntax fades; the ability to break problems down compounds."
      ],
      [
        "Variables name storage for values that change; constants name values that must not. Naming is design: descriptives (totalPrice) beat cryptic (x) except in tiny math scopes. Scope (where a variable exists) prevents accidental collisions and leaks.",
        "let attempts = 0;\nconst MAX_ATTEMPTS = 3;\nattempts++;",
        "Reassigning a const (crash) or never-ending 'data'/'temp'/'thing' names — names are documentation your future self reads at 2am."
      ],
      [
        "Core types everywhere: numbers (int/float), strings, booleans, plus language-specific null/none/undefined. Type errors are logic errors: '5' + 1 concatenates in JS but adds in Python. Know each language's coercion rules — or convert explicitly.",
        "// JS examples\ntypeof 5;      // \"number\"\ntypeof \"5\";    // \"string\"\nNumber(\"5\") + 1; // 6",
        "'5' + 1 === '51' surprises — explicit conversion (Number(), int()) makes intent clear and bugs visible."
      ],
      [
        "Operators: arithmetic, comparison (== vs === in JS), logical (and/or/not), assignment (+=). Precedence decides evaluation order; parentheses remove doubt. Modulo (%) gives remainders — the key to even/odd and wrap-around logic.",
        "const even = n % 2 === 0;\nconst label = age >= 18 && hasId ? \"ok\" : \"check\";",
        "Chaining comparisons a < b < c in Python-style in JS (evaluates booleans as numbers!) — know your language's actual rules."
      ],
      [
        "Conditions branch execution: if/else-if/else, switch, ternaries, guard clauses (early returns). Write conditions as readable boolean English: if (user.isLoggedIn && user.isAdmin). Guard clauses flatten nesting — handle the exception first, happy path last.",
        "if (!user) return;            // guard\nif (user.banned) return deny();\nrenderDashboard(user);        // happy path",
        "Deep if-nesting pyramids — guard clauses and early returns keep the main flow at one indent level."
      ],
      [
        "Functions encapsulate logic with inputs (parameters), outputs (return), and a name saying what it does. Pure functions (same input → same output, no side effects) are easiest to test/reason about. DRY: when logic repeats 3×, extract a function.",
        "function discount(price, pct = 0) {\n  return price * (1 - pct);\n}\nconst total = discount(200, 0.1); // 180",
        "Functions that both compute AND print AND mutate globals — split responsibilities: compute purely, let callers handle I/O."
      ],
      [
        "Loops iterate: counted for, collection for...of/forEach, while for unknown counts. Choose by intent: known repetitions → for; collections → for...of; until-condition → while. Every loop needs a guaranteed exit — test the boundary (0, 1, many items).",
        "for (const item of cart) total += item.price;\nlet n = 0;\nwhile (n < 3) { console.log(n); n++; }",
        "Infinite loops from a forgotten increment — mentally trace iteration 1, 2, last before running."
      ],
      [
        "Arrays are ordered, indexable collections. Operations: access [i], append (push), remove (splice/filter), search (indexOf/find), transform (map), aggregate (reduce), order (sort — copy first!). Array thinking replaces manual loop bookkeeping in most cases.",
        "const scores = [98, 87, 75];\nscores.filter(s => s >= 90);      // [98]\nscores.reduce((a, b) => a + b, 0); // 260",
        "Manually indexing loops for everything — higher-level array ops (map/filter/reduce) express intent with less room for off-by-one errors."
      ],
      [
        "Objects model entities as field collections: { name, price, inStock }. Access fields, destructure for brevity, spread to copy/update immutably, compare by reference. JSON is objects serialized as text — the universal data exchange format.",
        "const product = { name: \"Keyboard\", price: 499 };\nconst { name, price } = product;\nconst sale = { ...product, price: 399 };",
        "Expecting {a:1} === {a:1} — objects compare by identity, not content. Compare fields or serialize for deep equality."
      ],
      [
        "Algorithms are step-by-step procedures: sort, search (linear vs binary), filter, aggregate, transform. Complexity intuition: nested loops over n items ≈ n² — fine at 100, painful at 1,000,000. Choose the simplest algorithm that meets the size; optimize when measured.",
        "// binary search idea: halve the range each step\nlet lo = 0, hi = arr.length - 1;\nwhile (lo <= hi) {\n  const mid = (lo + hi) >> 1;\n  if (arr[mid] === target) return mid;\n  if (arr[mid] < target) lo = mid + 1; else hi = mid - 1;\n}",
        "Premature optimization with fancy algorithms for 12 items — correctness first, measure, then optimize the hot path."
      ],
      [
        "Problem solving: restate the problem, list inputs/outputs/examples, decompose into steps (pseudocode/flowchart), implement smallest slice, test against examples, edge-case (empty, max, invalid), refactor. Rubber-ducking (explaining aloud) exposes gaps before code does.",
        "// 1. What are inputs/outputs? scores[] → average\n// 2. Empty array? → undefined by design\n// 3. implement: sum/length, guard length 0",
        "Jumping to code without examples — two minutes writing test cases saves twenty debugging them later."
      ],
      [
        "Debugging is systematic: reproduce reliably, read the error fully, bisect (comment halves), inspect variables (console.log/debugger/DevTools), form ONE hypothesis, change ONE thing. print-debugging works; breakpoints work faster. The bug is never 'the computer being weird'.",
        "function add(a, b) {\n  debugger; // pause here in DevTools\n  return a + b;\n}",
        "Randomly changing code until it 'works' — you learn nothing and likely planted two bugs. Reproduce → hypothesize → test."
      ],
      [
        "Errors come in kinds: syntax (won't run), runtime (crashes mid-run), logic (wrong answer silently). Handle expected failures with try/catch (or Result types); validate inputs at boundaries; fail fast with clear messages during development, degrade gracefully for users.",
        "try {\n  const user = JSON.parse(raw);\n} catch {\n  return null; // treat corrupt storage as \"no data\"\n}",
        "Catching ALL errors and swallowing them (catch {}) — you hide real bugs. Catch specifically, log, then decide."
      ],
      [
        "OOP organizes code as objects with data + behavior: classes encapsulate state and expose methods; inheritance shares behavior (use sparingly — composition usually safer); polymorphism lets subtypes substitute. In JS: class User { constructor(name) { this.name = name } greet() {…} }.",
        "class Course {\n  constructor(title) { this.title = title; this.lessons = []; }\n  addLesson(t) { this.lessons.push(t); }\n  get length() { return this.lessons.length; }\n}",
        "Deep inheritance hierarchies — prefer composition (has-a) over inheritance (is-a) unless substitution truly fits."
      ],
      [
        "MVC separates concerns: Model (data + rules), View (presentation), Controller (input handling/gluing). React reframes it (components = view+controller-ish, state/hooks = model-ish) but the separation principle survives: pure logic ≠ rendering ≠ wiring. Even in React apps, keep API/state logic out of presentational components.",
        "// Model: pure cart logic   // View: CartList render\n// Controller: onAdd handler → dispatch → re-render\nfunction addToCart(state, item) {\n  return { ...state, items: [...state.items, item] };\n}",
        "Business rules buried inside JSX render functions — untestable. Extract to pure functions/hooks; components render results."
      ]
    ]
  },
  {
    "id": "forms",
    "title": "Modern React Forms",
    "cat": "Forms and Validation",
    "icon": "📝",
    "color": "#B45309",
    "lvl": "Intermediate",
    "hours": 9,
    "desc": "Controlled forms, React Hook Form, Zod schemas, accessible errors and a complete registration system.",
    "topics": [
      "HTML Form Fundamentals",
      "Controlled Components",
      "Uncontrolled Components",
      "Form State",
      "Input Validation",
      "React Hook Form",
      "Registering Inputs",
      "Form Submission",
      "Error Messages",
      "Zod Introduction",
      "Zod Schemas",
      "React Hook Form with Zod",
      "Custom Validation",
      "Advanced Form Handling",
      "Building a Complete Registration System"
    ],
    "lessons": [
      [
        "Forms need: <form> with onSubmit (preventDefault!), labelled inputs (name attributes for native submission), appropriate input types (email/password/date), autocomplete hints, and a submit button. Native validation (required, type, pattern, minLength) is your first line — free and accessible.",
        "// native baseline (works without JS)\n<form action=\"/signup\" method=\"post\">\n  <label>Email <input type=\"email\" name=\"email\" required autocomplete=\"email\"></label>\n  <button>Sign up</button>\n</form>",
        "Inputs without <label> (placeholder-only) — invisible to screen readers and gone while typing. Label first, always."
      ],
      [
        "Controlled components: React state is the source of truth — value={x} onChange={e => setX(e.target.value)}. Every keystroke re-renders; great for live validation/previews. Cost: state boilerplate per field — fine for small forms, heavy for big ones (→ React Hook Form).",
        "const [email, setEmail] = useState(\"\");\n<input value={email} onChange={(e) => setEmail(e.target.value)} type=\"email\" />",
        "Forgetting onChange on a value-controlled input — React makes it read-only and warns; controlled means BOTH value and handler."
      ],
      [
        "Uncontrolled components: the DOM owns the value; read it via ref/defaultValue at submit. Fewer re-renders (better for huge forms), less React integration. React Hook Form is uncontrolled under the hood — the professional default for large forms.",
        "const ref = useRef<HTMLInputElement>(null);\n<input ref={ref} defaultValue=\"\" />\n<button onClick={() => save(ref.current?.value)}>Save</button>",
        "Mixing controlled state with refs for the same field — pick one ownership model per field."
      ],
      [
        "Form state includes: values, errors, touched (blurred), dirty (changed), submitting. Track what UX needs: validate onBlur for early feedback, onSubmit for final gating, live for passwords/search. Derived validity (all errors empty) beats storing a separate valid flag that can drift.",
        "const [values, setValues] = useState({ email: \"\", password: \"\" });\nconst [touched, setTouched] = useState<Record<string, boolean>>({});",
        "Validating on every keystroke and screaming red errors immediately — show errors after touch/submit attempts; annoyance kills completions."
      ],
      [
        "Validation layers: native (types/required), manual JS rules, schema libraries (Zod/Yup), server (ALWAYS — client checks are UX only). Rules: required, format (email/regex), length, ranges, cross-field (password === confirm), async uniqueness. Messages: specific, human, next-to-field, aria-describedby-linked.",
        "if (!email.includes(\"@\")) errors.email = \"Enter a valid email address\";",
        "Trusting client validation as security — users bypass it trivially. Server re-validates everything, period."
      ],
      [
        "React Hook Form (RHF): useForm() → { register, handleSubmit, formState, watch, setValue }. Uncontrolled = fast (no per-keystroke re-renders), minimal boilerplate, integrates with Zod via @hookform/resolvers. The modern default for React forms.",
        "const { register, handleSubmit, formState: { errors } } = useForm<FormData>();\n<form onSubmit={handleSubmit(onSubmit)}>\n  <input {...register(\"email\", { required: \"Email is required\" })} />\n</form>",
        "Hand-wiring value/onChange for 15 fields in RHF — register() exists precisely to avoid that state explosion."
      ],
      [
        "register(name, rules) binds an input to RHF: rules include required, minLength, pattern, validate functions. It returns ref/name/onChange/onBlur — spread onto the input. getValues/watch read values; setValue writes programmatically.",
        "<input {...register(\"age\", { valueAsNumber: true, min: { value: 1, message: \"Too small\" } })} />",
        "Forgetting valueAsNumber for numeric fields — the form thinks ages are strings and comparisons go sideways."
      ],
      [
        "Submission flow: handleSubmit(validate-then-callback) — invalid forms never reach your onSubmit. In onSubmit: setSubmitting, await API, handle success (navigate/reset) or server errors (setError per field). Disable the button while submitting to prevent double submits.",
        "const onSubmit = async (data) => {\n  try { await api.signup(data); navigate(\"/welcome\"); }\n  catch (e) { setError(\"email\", { message: \"Email already registered\" }); }\n};",
        "Allowing double-click submits — duplicate accounts/orders. Submitting state + disabled button is mandatory."
      ],
      [
        "Error messages: render under the field, tie with aria-describedby + aria-invalid, announce via role=\"alert\" summary on submit failure. Keep messages instructive ('Password needs 8+ characters') not scolding ('Invalid input'). Color alone never carries meaning.",
        "<input aria-invalid={!!errors.email} aria-describedby=\"email-err\" {...register(\"email\")} />\n{errors.email && <p id=\"email-err\" role=\"alert\">{errors.email.message}</p>}",
        "Red borders with no text explanation — screen-reader and color-blind users get nothing. Text + ARIA wiring, always."
      ],
      [
        "Zod is a TypeScript-first schema validator: z.object({ email: z.string().email() }) parses unknown data into typed, validated values — at runtime AND compile time (z.infer<typeof Schema>). Not just forms: API responses, env vars, storage. Schema = single source of truth.",
        "import { z } from \"zod\";\nconst UserSchema = z.object({\n  email: z.string().email(),\n  age: z.number().int().min(13),\n});\ntype User = z.infer<typeof UserSchema>;",
        "Validating with Zod but then casting data to a hand-written interface anyway — z.infer IS your type; use it."
      ],
      [
        "Schemas compose: z.object for shapes, .extend/.pick/.omit/.merge, unions, arrays, nested objects, .optional/.nullable/.default, refinements (.refine for cross-field rules), transforms (.transform for coercion). safeParse returns discriminated { success, data | error } — no exceptions.",
        "const schema = z.object({\n  password: z.string().min(8),\n  confirm: z.string(),\n}).refine(d => d.password === d.confirm, {\n  path: [\"confirm\"], message: \"Passwords do not match\",\n});",
        "Using .parse() in event handlers and letting ZodError crash-submit — prefer safeParse or resolver integration that maps errors to fields."
      ],
      [
        "RHF + Zod: useForm({ resolver: zodResolver(schema) }) — validation errors land in formState.errors automatically, typed via z.infer. Schema lives beside the form; server reuses the same schema (shared package) for defense in depth.",
        "const { register, handleSubmit, formState: { errors } } =\n  useForm<FormData>({ resolver: zodResolver(UserSchema) });",
        "Duplicating rules in UI code and Zod schema — they drift. Schema defines rules; resolver applies them."
      ],
      [
        "Custom validation: .refine/.superRefine for cross-field and async rules (debounced uniqueness checks against API), custom messages, conditional requirements (VAT number required when country = DK business). Async validation must handle races (only the latest result counts) and pending states.",
        "email: z.string().email().refine(async (v) => !(await api.emailTaken(v)), \"Email already in use\")",
        "Running async uniqueness checks on EVERY keystroke — debounce, and ignore stale responses (request sequencing)."
      ],
      [
        "Advanced handling: multi-step wizards (validate per step, persist draft), dynamic field arrays (useFieldArray for line items), file inputs with size/type checks, dependent fields (country → region options), autosave drafts to localStorage, focus-first-error on failed submit.",
        "const { fields, append, remove } = useFieldArray({ control, name: \"items\" });",
        "Losing a nearly-complete form to an accidental refresh — autosave drafts for long forms."
      ],
      [
        "A complete registration system: RHF + Zod schema (email unique, password strength, confirm match, terms checkbox), accessible errors, submit → API with server field errors mapped back, success → verify-email/welcome flow, loading/disabled states, autocomplete attributes. This is the production pattern for React forms.",
        "<form onSubmit={handleSubmit(onSubmit)} noValidate>\n  <label htmlFor=\"email\">Email</label>\n  <input id=\"email\" type=\"email\" autoComplete=\"email\" {...register(\"email\")} />\n  {errors.email && <p role=\"alert\">{errors.email.message}</p>}\n</form>",
        "Shipping registration without server-side re-validation and rate limiting — client checks are decoration; the server is the gate."
      ]
    ]
  },
  {
    "id": "storage",
    "title": "Browser Storage and Authentication",
    "cat": "Storage and Auth",
    "icon": "🔐",
    "color": "#065F46",
    "lvl": "Intermediate",
    "hours": 8,
    "desc": "localStorage, sessionStorage, cookies and JSON — plus how authentication really works and how to demo it safely.",
    "topics": [
      "Introduction to Browser Storage",
      "LocalStorage",
      "SessionStorage",
      "Cookies",
      "JSON.stringify and JSON.parse",
      "Saving Application State",
      "Reading Stored Data",
      "Removing Stored Data",
      "Authentication Fundamentals",
      "Login and Registration Flows",
      "Context-Based Authentication",
      "Protected Routes",
      "Token-Based Authentication",
      "Authentication Security",
      "Building an Authentication System"
    ],
    "lessons": [
      [
        "Browser storage persists data client-side between loads: localStorage (persistent, ~5MB, per-origin), sessionStorage (per-tab, cleared on close), cookies (sent with requests, size/expiry options). Storage is per-domain and per-browser — never a server database, never a secret vault.",
        "localStorage.setItem(\"theme\", \"dark\");\nconst theme = localStorage.getItem(\"theme\");",
        "Storing passwords/tokens in localStorage as 'auth' — any XSS on the page exfiltrates them. See the security lessons."
      ],
      [
        "localStorage: synchronous string key/value store (window.localStorage), persists until cleared. API: getItem/setItem/removeItem/clear/key(i)/length. Synchronous = blocks main thread on big writes; keep values small. Available on http(s) origins; throws in some privacy modes — wrap in try/catch.",
        "localStorage.setItem(\"techcollege:onboarded\", \"1\");\nif (localStorage.getItem(\"techcollege:onboarded\")) showApp();",
        "Assuming localStorage throws never — Safari private mode and quota errors exist. Defensive try/catch in a storage wrapper."
      ],
      [
        "sessionStorage behaves like localStorage but scoped to the tab session: survives reloads, dies with the tab. Perfect for ephemeral flow state (multi-step form drafts per tab). Same string-only API and ~5MB limits.",
        "sessionStorage.setItem(\"checkout-step\", \"2\");\nconst step = sessionStorage.getItem(\"checkout-step\");",
        "Using sessionStorage for 'user is logged in forever' — closing the tab logs them out; that may or may not be what you want."
      ],
      [
        "Cookies: small (≤4KB each), name=value with attributes (Path, Domain, Max-Age/Expires, Secure, HttpOnly, SameSite). Sent automatically with matching requests — unlike localStorage. HttpOnly cookies are the secure home for session tokens (JS cannot read them).",
        "document.cookie = \"theme=dark; max-age=31536000; path=/; SameSite=Lax\";\n// server sets auth cookie HttpOnly + Secure + SameSite=Lax",
        "Session cookies without HttpOnly/Secure — readable by injected scripts and sent over plain HTTP. Set the flags."
      ],
      [
        "Storage holds STRINGS only. Serialize objects with JSON.stringify, restore with JSON.parse. Handle parse failures (corrupt/old data) with try/catch and schema-ish guards. Version your keys (app:v1:settings) so format changes don't crash old clients.",
        "localStorage.setItem(\"prefs\", JSON.stringify({ theme: \"dark\", lang: \"da\" }));\nconst prefs = JSON.parse(localStorage.getItem(\"prefs\") ?? \"{}\");",
        "JSON.parse on raw getItem without null/corruption guard — one bad write bricks the feature. Fallback defaults everywhere."
      ],
      [
        "Save application state selectively: preferences, drafts, onboarding flags, cached non-sensitive data. NOT: passwords, private tokens, PII you don't need offline. Debounce writes for rapidly-changing state (autosave every 500ms, not every keystroke).",
        "useEffect(() => {\n  const t = setTimeout(() => saveDraft(form), 500);\n  return () => clearTimeout(t);\n}, [form]);",
        "Persisting entire Redux/context state blobs by reflex — pick fields deliberately; storage sync bugs multiply with surface area."
      ],
      [
        "Reading stored data robustly: getItem (null if absent) → parse → validate shape → fall back to defaults → optionally migrate old versions. Read once at startup into state; subscribe to 'storage' events for cross-tab sync when needed.",
        "function loadPrefs() {\n  try {\n    const raw = localStorage.getItem(KEY);\n    return raw ? { ...defaults, ...JSON.parse(raw) } : defaults;\n  } catch { return defaults; }\n}",
        "Trusting stored JSON shape blindly — a hand-edited or outdated blob crashes render. Merge over defaults + validate."
      ],
      [
        "Removing data: removeItem(key) for one entry, clear() for everything on the origin (careful: nukes other features' keys too). On logout, remove auth-adjacent keys. Provide users a 'reset' that clears your namespace (prefix-scoped removal) — iterate keys with your prefix.",
        "for (const k of Object.keys(localStorage)) {\n  if (k.startsWith(\"techcollege:\")) localStorage.removeItem(k);\n}",
        "Using clear() casually — wipes unrelated keys (other libs/users of the origin). Namespace + scoped removal."
      ],
      [
        "Authentication = proving identity (login). Authorization = what you're allowed to do. Flows: credentials → server verifies (hashed password, e.g. bcrypt/argon2) → issues session/token → client presents it per request. Passwords are NEVER stored/compared in plaintext server-side; transit is HTTPS-only.",
        "// conceptual flow:\nlogin(email, password) → POST /auth/login → { token } → Authorization header",
        "Storing/comparing plaintext passwords, or 'auth' that only exists in frontend state — both are demo-grade at best, dangerous at worst."
      ],
      [
        "Login/registration flows: register (validate → hash → store user → auto-login or verify email), login (verify → session), logout (invalidate server session + clear client), password reset (token via email, expiry). Handle errors without leaking which field failed ('Invalid email or password' for both).",
        "const res = await api.post(\"/auth/login\", { email, password });\nif (res.ok) { auth.setSession(res.session); navigate(\"/dashboard\"); }",
        "Error text distinguishing 'no such user' vs 'wrong password' — account-enumeration gift to attackers. One generic message."
      ],
      [
        "Context-based auth in React: AuthProvider holds { user, status, login, logout }, exposes useAuth(). Status models loading/authed/guest explicitly (avoid flicker-of-logged-out). Persist session via server cookie (preferred) — provider revalidates on mount (/auth/me).",
        "const AuthCtx = createContext<AuthState>(null!);\nexport const useAuth = () => {\n  const ctx = useContext(AuthCtx);\n  if (!ctx) throw new Error(\"useAuth outside AuthProvider\");\n  return ctx;\n};",
        "Auth context without a loading state — protected UI flashes for logged-out users on refresh. Model 'unknown' first."
      ],
      [
        "Protected routes render children only when authenticated; guests redirect to /login (preserving intended destination). Role guards add authorization UI (admin link visible only to admins) — again: UI gating only, server enforces. Skeleton while auth resolves.",
        "<Route element={<RequireAuth />}>\n  <Route path=\"/dashboard\" element={<Dashboard />} />\n</Route>",
        "ProtectedRoute that trusts a localStorage 'loggedIn=true' flag — anyone can set it in DevTools. Authorization lives on the server."
      ],
      [
        "Token-based auth: server issues signed tokens (JWT for APIs or opaque session ids). Access tokens short-lived (minutes) + refresh rotation; or HttpOnly cookie sessions (simplest secure default for browser apps). Clients send Authorization: Bearer <token> or rely on cookie. Tokens expire — handle 401 → refresh-once → retry, else login.",
        "fetch(\"/api/courses\", {\n  headers: { Authorization: \"Bearer \" + token },\n});",
        "Long-lived tokens in localStorage — XSS-stealable and hard to revoke. Prefer HttpOnly cookies or short-lived + refresh."
      ],
      [
        "Security essentials: HTTPS only; passwords hashed (argon2/bcrypt, per-user salt, cost factor); rate-limit login (brute force); SameSite cookies (CSRF); CORS allowlist (never * with credentials); validate/authorize EVERY endpoint server-side; secrets in env vars; audit logs. Demo auth? Label it DEMO, keep fake data, no real credentials.",
        "// server-side cookie flags:\nSet-Cookie: session=…; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=604800",
        "Recommending localStorage tokens as secure production practice — for demo frontends, mark clearly it's a simulation with no real security."
      ],
      [
        "Build a classroom auth system: register/login forms (RHF+Zod), AuthContext with loading state, /auth/me revalidation, protected dashboard route, logout clearing state + scoped storage, 'demo mode' banner when using fake local accounts, and a notes panel explaining production differences (hashed passwords, HttpOnly sessions, rate limits).",
        "// AuthProvider skeleton\nconst [user, setUser] = useState<User|null>(null);\nconst [loading, setLoading] = useState(true);\nuseEffect(() => { api.me().then(setUser).finally(() => setLoading(false)); }, []);",
        "Presenting a localStorage fake-login as 'real auth' — teach the model honestly: demo for learning UX, server sessions for production."
      ]
    ]
  },
  {
    "id": "uiux",
    "title": "UI/UX and Web Design",
    "cat": "Design and UX",
    "icon": "🎯",
    "color": "#BE185D",
    "lvl": "Beginner",
    "hours": 9,
    "desc": "Wireframes, Figma, design systems, typography, color, atomic design, accessibility and user testing.",
    "topics": [
      "Introduction to UI/UX",
      "Understanding User Needs",
      "Wireframes",
      "Flowcharts",
      "Prototyping",
      "Figma Fundamentals",
      "Design Systems",
      "Typography",
      "Color Theory",
      "Spacing and Layout",
      "Responsive Design",
      "Atomic Design",
      "Accessibility",
      "User Testing",
      "Building a Complete Website Prototype"
    ],
    "lessons": [
      [
        "UI is what users see/click; UX is how the whole experience feels (effort, clarity, trust). Designers iterate: research → wireframe → prototype → test → build. Good interfaces are invisible: users accomplish goals without noticing the interface.",
        "// A great button label states the OUTCOME:\nSave changes  ✓     (better than \"OK\" / \"Submit\")",
        "Designing for decoration first — every element must earn its place by serving a user task."
      ],
      [
        "Understand users before drawing: who, what job-to-be-done, pain points, context (mobile on a train vs desk). Personas, journey maps and 5 why's turn guesses into evidence. TECHCOLLEGE students ≠ first-time buyers ≠ grandparents — design for YOUR user.",
        "// job story:\n\"When I commute, I want my lessons queued offline\n so I can study without Wi-Fi.\"",
        "Designing for yourself and calling it 'user-centered' — interview/observe real users; assumptions are not research."
      ],
      [
        "Wireframes are low-fidelity layout sketches (boxes, lines, grey blocks) that settle structure and hierarchy before visuals. Paper first is fine. A wireframe answers 'what goes where and in what order' — not colors or fonts.",
        "[Header: logo + nav]\n[Hero: headline + CTA]\n[3 columns: features]\n[Footer]",
        "Polishing pixels before structure is agreed — pretty wrong layouts are expensive to fix. Wireframe cheap, decide early."
      ],
      [
        "Flowcharts map user journeys and app logic: start → decision diamonds → end states, including error paths. They expose missing states (empty, error, success) before coding. Mermaid/flowchart tools or whiteboard suffice.",
        "Start → Logged in? ──yes→ Dashboard\n              └──no→ Login → Dashboard\nDashboard drag fails → error toast + retry",
        "Happy-path-only maps — the empty/error states are where users actually get stuck. Draw them all."
      ],
      [
        "Prototypes are clickable simulations (Figma, Axure, or throwaway HTML): enough fidelity to test flows, cheap enough to throw away. Test tasks, not opinions: 'Find your total XP' beats 'Do you like this color?'",
        "// test script: \"You're a new student. Sign up and\n// find the HTML course. Think aloud as you go.\"",
        "Testing with leading questions ('Don't you love it?') — you'll only harvest politeness. Task-based tests reveal truth."
      ],
      [
        "Figma: frames (screens), auto-layout (flexbox-like), components, styles/variables, prototypes with smart-animate. Learn: frames+auto-layout first, components second, variables third. Dev mode hands developers specs. Free tier covers most student work.",
        "// auto-layout ≈ flexbox: direction, gap, padding,\n// hug/fill controls — think in flex while designing",
        "Absolute-positioning every element in Figma — developers will rebuild it as fragile pixels. Auto-layout is the handoff contract."
      ],
      [
        "A design system = tokens (colors, spacing, type) + components + guidelines, versioned and shared. It makes 10 screens consistent and 10 developers fast. Tokens: --color-brand, --space-4, --text-lg. Document usage ('when to use the danger button'), not just looks.",
        ":root {\n  --color-brand: #8B5CF6;\n  --space-4: 1rem;\n  --radius-card: 14px;\n}",
        "One-off hex values per screen — inconsistency compounds until the product looks drunk. Tokens or it didn't happen."
      ],
      [
        "Typography: one family (system-ui or a single webfont), a scale (1.25× ratio), weights 400/600/800, line-height 1.5–1.7 for body, measure ~45–75 characters. Hierarchy via size+weight+space beats size alone. rem units respect user font settings.",
        "h1 { font-size: 2.5rem; font-weight: 800; line-height: 1.15; }\np  { font-size: 1rem; line-height: 1.65; max-width: 65ch; }",
        "Six font families and 40px body text at 12px — restraint reads as professional; chaos reads as hobby."
      ],
      [
        "Color theory for UI: brand + neutral scale + semantic (success/warning/danger/info). Contrast ≥4.5:1 body text (WCAG AA). 60-30-10 rule: dominant neutral, secondary surface, accent sparingly. Dark mode = rebalanced neutrals, not inverted light mode.",
        "--bg: #0B0F14; --surface: #151E29;\n--text: #F8FAFC; --accent: #8B5CF6;\n--success: #22C55E; --danger: #F87171;",
        "Accent color on every element — when everything pops, nothing pops. Spend attention like money."
      ],
      [
        "Spacing system: 4/8px grid (4, 8, 12, 16, 24, 32, 48…). Whitespace groups related things (proximity = relationship). Layout: alignment creates order; consistent container widths (max-w-7xl) anchor pages. Touch targets ≥44px on mobile.",
        ".stack > * + * { margin-top: 16px; } /* rhythm */\n.card { padding: 24px; }        /* breathable */\n.btn { min-height: 44px; }      /* tappable */",
        "Random 13px/17px/29px gaps — the eye feels the jitter even if users can't name it. One spacing scale, used everywhere."
      ],
      [
        "Responsive design mobile-first: single column → multi at breakpoints; images srcset/sizes; touch targets grow; tables become cards on small screens. Design content priority for small screens first — desktop gets MORE, not different.",
        "<img src=\"hero-480.jpg\"\n     srcset=\"hero-480.jpg 480w, hero-960.jpg 960w\"\n     sizes=\"(max-width: 600px) 100vw, 960px\" alt=\"…\">",
        "Pinch-zoom leftovers from desktop-only design — if mobile needs horizontal scroll or 9px text, the design failed."
      ],
      [
        "Atomic Design organizes UI: Atoms (button, input) → Molecules (search bar) → Organisms (header) → Templates (page skeleton) → Pages (real content). It's a mental model for composition/reuse — map it to React components and design-system folders.",
        "Button(atom) → SearchBar(molecule)\n→ Header(organism) → PageTemplate → HomePage",
        "Skipping levels (page built from raw divs) then wondering why nothing is reusable. Build atoms once, compose up."
      ],
      [
        "Accessibility is design input, not retrofit: contrast, visible focus, ≥44px targets, labels, error text (not color-only), reduced motion, logical reading order,/plausible alt text. Test with keyboard only for 2 minutes — if you're lost, screen-reader users are too.",
        ":focus-visible { outline: 3px solid var(--blue); outline-offset: 2px; }\n@media (prefers-reduced-motion: reduce) { * { animation: none; } }",
        "Beautiful inaccessible design — exclusion by default. Bake a11y into tokens/components so it is free downstream."
      ],
      [
        "User testing: 5 users find ~85% of usability problems (Nielsen). Recruit real users, give tasks, observe silently, note where they hesitate/error. Morae-style recording optional; a notebook + screen share works. Fix the top issues, retest.",
        "// metric: task success + time + errors\n\"3/5 failed to find Settings — icon-only button\n needed a label. Fix, retest.\"",
        "Asking friends 'does it look nice?' — vanity metrics. Test tasks with real users, watch behavior, not opinions."
      ],
      [
        "A complete prototype: brief → sitemap → wireframes → Figma hi-fi (tokens + components) → clickable prototype (signup → dashboard → lesson) → 3-user test → iterate → handoff notes (states, breakpoints, a11y). Ship the PROTOTYPE as specification, then build.",
        "Deliverables:\nbrief.md · wireframes/ · figma link\n· prototype flows · test notes · handoff",
        "Ignoring empty/error/loading screens in the prototype — developers guess them later. Prototype every state."
      ]
    ]
  },
  {
    "id": "tools",
    "title": "Professional Developer Toolkit",
    "cat": "Developer Tools",
    "icon": "🛠️",
    "color": "#334155",
    "lvl": "Beginner",
    "hours": 9,
    "desc": "VS Code, terminal, Git/GitHub, npm, Vite, env vars, ESLint, Prettier, DevTools, debugging and deployment.",
    "topics": [
      "Visual Studio Code",
      "Terminal and Command Line",
      "Git Fundamentals",
      "GitHub",
      "Git Branches",
      "Git Merge and Pull Requests",
      "npm",
      "Package Management",
      "Vite",
      "Environment Variables",
      "ESLint",
      "Prettier",
      "Browser Developer Tools",
      "Debugging Techniques",
      "Building and Deploying Applications"
    ],
    "lessons": [
      [
        "VS Code is the standard editor: extensions (Prettier, ESLint, Error Lens), integrated terminal, Git UI, debugger. Configure: format-on-save, editor font ligatures optional, settings.json in repo (.vscode/settings.json) so the TEAM shares config — not just your machine.",
        "// .vscode/settings.json\n{ \"editor.formatOnSave\": true,\n  \"editor.defaultFormatter\": \"esbenp.prettier-vscode\" }",
        "Editor config living only on your laptop — teammates get different formatting and noisy diffs. Commit shared settings."
      ],
      [
        "Terminal fluency: pwd/ls/cd, mkdir/cp/mv/rm, cat/less, grep, and Ctrl+C/Z/R shortcuts. Learn: navigation, file ops, search (ripgrep), and your shell completions. GUI file managers can't script; terminals can do everything twice as fast once learned.",
        "cd projects/flow-app\nls -la\ngrep -rn \"useState\" src/\ngit status",
        "Fearing the terminal — 10 commands cover 90% of daily work. Learn them deliberately, one week at a time."
      ],
      [
        "Git tracks versions: init/add/commit/branch/log/status/diff. Commit early, commit small, write messages like 'fix login redirect loop' (why, not what). .gitignore node_modules etc. from day one. Git is local history — GitHub is the shared remote.",
        "git add -p\ngit commit -m \"Add lesson quiz scoring\"\ngit log --oneline -10",
        "One giant commit 'stuff' after 3 days — bisecting that history is archaeology. Small commits, clear messages."
      ],
      [
        "GitHub hosts repos + collaboration: issues, PRs, Actions CI, Pages/releases. README sells the project (what/why/run). Protect main with PR reviews + required CI. Public repos build employability; keep secrets OUT (env vars, never committed).",
        "# README.md\n## TechCollege Web\nInteractive lessons…  Run: npm i && npm run dev",
        "Committing .env with API keys — GitHub secret scanners AND attackers thank you. .env.example documents keys; .env stays local."
      ],
      [
        "Branches isolate work: feature/login-form off main, merge back via PR. Naming: feat/course-quiz, fix/sticky-header. Keep branches short-lived (days). Rebase vs merge: rebase linearizes your branch before merge; never rebase shared/main history others built on.",
        "git checkout -b feat/lesson-quiz\ngit push -u origin feat/lesson-quiz",
        "Working directly on main with half-finished features — one bad push breaks everyone's build. Branch always."
      ],
      [
        "Pull Requests propose merges with review: small diffs, description (what/why/how tested), screenshots for UI, green CI, then merge. Review kindly and thoroughly ('nit:' for trivia). Squash-merge keeps history clean; merge-commit preserves context — pick one team-wide.",
        "PR title: feat: lesson quiz scoring (+tests)\nChecks: build ✓ tests ✓ lint ✓",
        "400-line PRs rubber-stamped at midnight — defects slip through. Small PRs, real reviews, required checks."
      ],
      [
        "npm manages packages: install/save (-S runtime, -D dev), scripts in package.json (dev/build/test/lint), package-lock.json committed for reproducibility. npx runs binaries without global installs. Audit regularly (npm audit) and update deliberately.",
        "npm i -D vite\nnpm run dev\nnpm audit fix",
        "Committing node_modules (102MB of regret) — it's gitignored; lockfile is what you commit."
      ],
      [
        "Package management hygiene: pin versions appropriately (^ allows updates, exact pins for apps), read changelogs for majors, avoid duplicate utilities (one date lib), check downloads/maintenance/license before adopting. node_modules is disposable; package.json + lockfile are the source of truth.",
        "npm outdated\nnpm update        # within semver ranges\nnpm prune",
        "Version chaos from deleted lockfiles — two devs, two dependency trees, 'works on my machine'. Lockfile committed, always."
      ],
      [
        "Vite: dev server with instant HMR (ESM-native), Rollup production builds, env-aware modes, plugins (React, Tailwind, SVGR). Config in vite.config.ts: plugins, resolve aliases (@ → /src), server port/proxy. Faster than CRA/webpack for modern SPA work.",
        "// vite.config.ts\nimport { defineConfig } from \"vite\";\nimport react from \"@vitejs/plugin-react\";\nexport default defineConfig({ plugins: [react()] });",
        "Fighting Vite defaults with webpack-era config — ESM + HMR is the model; plugins replace loader lore."
      ],
      [
        "Environment variables inject config per environment: VITE_API_URL=https://api… in .env.local (gitignored), imported via import.meta.env. NEVER put secrets in VITE_ vars — they ship to the browser. Server secrets live server-side only.",
        "// .env.local (not committed)\nVITE_API_URL=http://localhost:3001/api\nconst url = import.meta.env.VITE_API_URL;",
        "API keys in frontend env vars — anyone views source and owns your key. Browser-visible = public; design accordingly."
      ],
      [
        "ESLint statically catches bugs/style: no unused vars, exhaustive-deps, a11y rules. Flat config (eslint.config.js) is modern. Run in editor (on save) + CI (fail builds). Rules: error for correctness, warn for style — customize thoughtfully, don't disable wholesale.",
        "// eslint.config.js (flat)\nimport reactHooks from \"eslint-plugin-react-hooks\";\nexport default [{ plugins: { \"react-hooks\": reactHooks } }];",
        "eslint-disable comments sprinkled as decoration — each is a suppressed bug. Fix or justify in the PR."
      ],
      [
        "Prettier formats code automatically (quotes, semicolons, width) ending style debates. Config: .prettierrc { semi, singleQuote, printWidth }. Format on save + pre-commit (lint-staged). Prettier + ESLint: let each own its domain (format vs correctness) to avoid fighting.",
        "npx prettier --write \"src/**/*.{ts,tsx}\"",
        "Manual formatting crusades in reviews — automate it. Humans review logic; formatters own whitespace."
      ],
      [
        "DevTools (F12): Elements (DOM/styles live-edit), Console (logs/expressions), Network (requests/status/timing — your API inspector), Sources (breakpoints), Application (storage/cookies), Performance (Lighthouse-ish profiling). Learn Network + Console deeply; they solve 80% of frontend mysteries.",
        "// console helpers:\nconsole.table(users);\nconsole.dir(element);\ncopy($0); // copy selected DOM node",
        "Guessing at API responses without opening Network — the truth is in the Response tab. Look first."
      ],
      [
        "Debugging techniques: reproduce minimal case → read error stack → set breakpoints → inspect watch expressions → binary-search the code path → rubber-duck the logic → fix root cause, add regression test. Tools: debugger;, DevTools Sources, React DevTools (props/state tree), --inspect for Node.",
        "function total(items) {\n  debugger; // Inspect items here\n  return items.reduce((s, i) => s + i.price, 0);\n}",
        "Shotgun debugging (change 5 things, pray) — isolate variables scientifically; one change per hypothesis."
      ],
      [
        "Build & deploy: npm run build → static dist/ → host anywhere (Netlify/Vercel/GitHub Pages/own server with SPA fallback). CI builds on merge. Env vars set in host dashboard. Preview deployments per PR. Post-deploy: smoke-test, monitor errors (Sentry), rollback plan ready.",
        "npm run build   # outputs dist/\n# host serves dist/ + rewrites /* → index.html",
        "Deploying by uploading source folders over FTP — builds belong in CI from a clean checkout; artifacts are immutable."
      ]
    ]
  },
  {
    "id": "architecture",
    "title": "Professional Frontend Architecture",
    "cat": "Frontend Architecture",
    "icon": "🏗️",
    "color": "#713F12",
    "lvl": "Advanced",
    "hours": 12,
    "desc": "Folder structures, component architecture, state, service layers, performance, PWA and scaling a frontend application.",
    "topics": [
      "Understanding Frontend Architecture",
      "Folder Structures",
      "Component-Based Architecture",
      "Separation of Concerns",
      "Pages and Layouts",
      "Hooks and Services",
      "Context and Providers",
      "Reusable Components",
      "Design Systems",
      "State Management",
      "API Service Layers",
      "TypeScript Architecture",
      "Performance Optimization",
      "Progressive Web Applications",
      "Building a Scalable Frontend Application"
    ],
    "lessons": [
      [
        "Architecture = the decisions that are expensive to reverse: routing, state strategy, data layer, styling system, component boundaries. Good architecture makes local changes cheap and global changes rare.optimize for the team's next 10 features, not hypothetical 10,000.",
        "// ask of every decision:\n// \"If this guesses wrong, what does changing it cost?\"",
        "Architecture astronautics (patterns without problems) — every abstraction must pay rent in reduced change cost."
      ],
      [
        "Scale folders by FEATURE (features/courses/*) not type (components/* everything). Colocate tests/styles/types with their feature. Shared/ui for primitives, lib/ for framework-agnostic utils, app/ for shell. Rule of thumb: things that change together live together.",
        "src/\n  app/ (shell, router, providers)\n  features/courses/ hooks/ lib/ types/\n  components/ui/ (primitives)\n  lib/ (api client, utils)",
        "components/ dumping ground with 140 unrelated files — feature folders scale; type folders become junk drawers."
      ],
      [
        "Component-based architecture: small single-purpose components composed into pages; props down, events up; presentational vs container split (today: hooks extract logic, components render). Composition (children/slots) beats inheritance/config-prop explosion for flexibility.",
        "// container logic → hook; component renders view\nfunction CourseListPage() {\n  const { courses } = useCourses();\n  return <CourseList courses={courses} />;\n}",
        "God components (800 lines: fetch+forms+modals+styles) — split by responsibility until each file has one reason to change."
      ],
      [
        "Separation of concerns: data fetching ≠ state ≠ rendering ≠ styling. Layers: transport (api.ts) → hooks (useCourses) → components (render) → pages (compose). Violations show as components importing fetch directly with URL strings everywhere.",
        "Component renders ← hook (state/logic) ← service (api) ← fetch",
        "URL strings and fetch() scattered in 30 components — when the base URL changes, 30 files change (or silently don't)."
      ],
      [
        "Pages compose layouts + features; layouts own chrome (header/footer/sidebar) via nested routes + Outlet. Page components stay thin orchestrators: load data via hooks, pass props down. Route-level code splitting (lazy) keeps initial bundles small.",
        "const CoursePage = lazy(() => import(\"./pages/CoursePage\"));",
        "Pages that are also data layers, form handlers and modals — orchestration only; delegate to features/hooks."
      ],
      [
        "Hooks encapsulate reusable logic (data, forms, media, storage); services are plain TS modules (api client, formatters, validators) usable outside React. Business rules in services/hooks = testable without rendering. Naming: useX for hooks, camelCase verbs for services.",
        "// services/pricing.ts (pure, testable)\nexport const applyDiscount = (p: number, d: number) => p*(1-d);\n// hooks/useCart.ts wraps it with state",
        "Logic only reachable through components — extract to services so tests/SSR/other UIs reuse it."
      ],
      [
        "Context/providers wire cross-cutting concerns at the root: theme, auth, query client, router. Split by change frequency; memoize provider values; expose typed useX hooks with guards. Context is for global plumbing — feature state stays local to features.",
        "<ThemeProvider><AuthProvider><QueryClientProvider>\n  <RouterProvider router={router}/>\n</QueryClientProvider></AuthProvider></ThemeProvider>",
        "Provider value objects recreated every render ({user, theme} inline) — memoize; consumers re-render on identity change."
      ],
      [
        "Reusable components: primitives (Button/Input/Card) with variant APIs, documented props, states (loading/disabled/error), a11y built-in. Test them in Storybook/isolation. Rule of three: extract on third use — early abstraction is speculation.",
        "// Button: variant/size/loading props\n<Button variant=\"primary\" loading={saving}>Save</Button>",
        "Copy-pasting component #2 and #3 variants — by the third, variations belong in props of ONE component."
      ],
      [
        "Design systems connect tokens → primitives → patterns: Figma tokens synced to CSS variables/TS theme; component APIs mirror Figma variants. Version the system, changelog it, migrate consumers deliberately. A design system is a product with users (your developers).",
        "tokens: brand/500, space/4, text/body\n→ theme.ts → primitives → features",
        "Design system built in a vacuum divorced from Figma — drift guaranteed. Single source (tokens) driving both."
      ],
      [
        "State management taxonomy: server state (cache: React Query/SWR — NOT useState copies), client UI state (local/context), URL state (search params), form state (RHF). The classic bug: mirroring server data into useState and watching it go stale. Choose per state-kind, not per habit.",
        "const { data } = useQuery([\"courses\"], fetchCourses); // server cache\nconst [open, setOpen] = useState(false);               // UI local\nconst [q, setQ] = useSearchParams();                   // URL state",
        "Redux for a boolean dropdown and useState for server caches — match the tool to the state's nature."
      ],
      [
        "API service layer: one typed client (base URL, auth injection, error normalization, retries policy), resource modules (coursesApi.list/get/create), DTOs validated at the boundary (Zod), hooks above it. Components never see fetch, URLs, or raw payloads.",
        "// lib/api.ts + features/courses/api.ts\nexport const coursesApi = {\n  list: (q?: string) => api.get<Course[]>(\"/courses\" + qs({ q })),\n};",
        "Components parsing raw JSON shapes — DTO changes ripple everywhere. Translate at the boundary into domain types."
      ],
      [
        "TypeScript architecture: strict mode, domain types in features, shared kernel types, utility-derived view models, branded types for IDs (UserId string), exhaustive switches (never default), tsconfig paths (@/ alias). Type the boundaries; infer internals; let the compiler be your reviewer.",
        "type UserId = string & { readonly __brand: \"UserId\" };\nconst id = rawId as UserId; // after validation at edge",
        "any at API boundaries 'to move fast' — you just moved the bugs to runtime. Parse unknown → typed domain."
      ],
      [
        "Performance: measure first (Lighthouse, Web Vitals: LCP/INP/CLS). Budgets: code-split routes, lazy below-fold, optimize images (WebP/AVIF, srcset), memoize hot lists, virtualize long lists, prefetch likely routes. Every optimization needs a before/after number or it's folklore.",
        "const AdminPage = lazy(() => import(\"./AdminPage\")); // route split\n<img srcSet=\"a-480.webp 480w, a-960.webp 960w\" sizes=\"…\" />",
        "Optimizing the login page's hover effect while the 4MB hero image tanks LCP — profile, then fix the biggest number."
      ],
      [
        "PWA: manifest (name/icons/display) + service worker (offline cache strategies: cache-first assets, network-first API, stale-while-revalidate) + HTTPS. Installable, offline-tolerant. Version caches carefully (cache names include version); background sync for queued mutations. Test offline in DevTools Application tab.",
        "// sw.js: precache app shell, bump CACHE_VERSION per deploy\nconst CACHE = \"techcollege-v3\";",
        "Stale service worker serving last month's app forever — versioned caches + skipWaiting/update flows are mandatory homework."
      ],
      [
        "A scalable frontend application assembles all layers: feature folders, typed API layer, server-state cache, design-system primitives, strict TS, route splitting, tests (unit hooks/services, component tests, e2e smoke), CI (lint/type/test/build), observability. Document decisions (ADRs) so the next architect inherits reasoning, not just code.",
        "checklist: strict TS ✓ api layer ✓ query cache ✓\ndesign system ✓ lazy routes ✓ CI ✓ ADRs ✓",
        "Scaling by adding more patterns — scalability is boring consistency: same layers, same conventions, every feature."
      ]
    ]
  }
];
