import type { Course } from '../types';

/** Courses ported from the original data4.js — [definition, code, mistake] per lesson. */
export const coursesD: Course[] = [
  {
    "id": "a11y",
    "title": "Accessibility and WCAG Academy",
    "cat": "Accessibility",
    "icon": "♿",
    "color": "#065F46",
    "lvl": "Intermediate",
    "hours": 7,
    "desc": "WCAG principles, keyboard design, screen readers, ARIA done right, contrast and accessible components.",
    "topics": [
      "Introduction to Accessibility",
      "The Four WCAG Principles",
      "Keyboard Navigation",
      "Focus Management",
      "Screen Readers and Semantics",
      "ARIA Fundamentals",
      "Color Contrast",
      "Forms and Labels",
      "Images and Alt Text",
      "Motion and Media",
      "Accessible Components",
      "Testing with Assistive Technologies",
      "Common Accessibility Failures",
      "Accessibility in React",
      "Building an Accessible Application"
    ],
    "lessons": [
      [
        "Accessibility means people with disabilities can perceive, operate and understand your product. ~1 in 6 people live with significant disability. Accessibility is quality: it improves SEO, mobile usability and aging-user experience for everyone.",
        "<button aria-label=\"Close dialog\">×</button>\n<img src=\"chart.png\" alt=\"Sales up 20% in Q3\">",
        "Treating accessibility as a final-audit checkbox — retrofitting costs 10× building it in."
      ],
      [
        "WCAG's POUR: Perceivable (content available to senses), Operable (keyboard/UI), Understandable (clear language/feedback), Robust (works with assistive tech). Conformance levels: A (minimum), AA (legal standard in most jurisdictions), AAA (enhanced).",
        "<!-- AA targets: contrast 4.5:1, focus visible,\n     keyboard operable, labels on inputs -->",
        "Aiming for A when the law/contract requires AA — know your conformance target before designing."
      ],
      [
        "Everything must work by keyboard alone: Tab to reach, Enter/Space to activate, visible focus, logical order, skip links, no keyboard traps (except modals manage focus deliberately). div-buttons fail here — use real buttons/links.",
        "<a href=\"#main\">Skip to content</a>\n<button>Save</button> <!-- native = focusable + Enter/Space free -->",
        "outline:none with no replacement — keyboard users fly blind. Style :focus-visible instead."
      ],
      [
        "Focus management: focus moves predictably on route change (to main heading), modal open (into dialog) and close (back to trigger), and after errors (to error summary). Never steal focus without cause; never leave focus on removed elements (body fallback is jarring).",
        "function openModal(trigger) {\n  dialog.showModal();\n  dialog.querySelector(\"button\")?.focus();\n}",
        "Focus vanishing to <body> after closing a modal — users restart from the top of the page. Return focus to the trigger."
      ],
      [
        "Screen readers (JAWS, NVDA, VoiceOver) linearize your DOM. Semantics = meaning: headings outline the doc, landmarks (nav/main) enable jumping, lists announce counts, tables need header cells. If the outline makes sense aloud, it works.",
        "<nav aria-label=\"Primary\">…</nav>\n<main id=\"main\">…</main>\n<h1>Page title</h1><h2>Section</h2>",
        "Div-soup with visual headings — screen-reader users hear an unstructured wall of text."
      ],
      [
        "ARIA adds role/name/state when HTML can't: aria-label, aria-expanded, aria-describedby, role=alert/status, aria-live. Rule 1: no ARIA is better than bad ARIA. Never aria-label a div without a role; prefer native elements (button beats role=button).",
        "<button aria-expanded={open} aria-controls=\"menu\">Menu</button>\n<div id=\"menu\" hidden={!open}>…</div>",
        "role=\"button\" on a div with click handler — no focus, no keys, no semantics. Use <button>."
      ],
      [
        "Contrast ratios: normal text ≥4.5:1 (AA), large text (≥24px/18.66 bold) ≥3:1, UI components/graphics ≥3:1. #777 on white = 4.48:1 (just fails). Check with tools; don't encode meaning by color alone (pair with icons/text).",
        "/* pass AA: #595959 on white ≈ 7:1 */\n/* fail AA: #999999 on white ≈ 2.8:1 */",
        "Light-grey placeholder text as the only hint — fails contrast AND loses content value while typing."
      ],
      [
        "Accessible forms: visible <label for>, autocomplete tokens (email, current-password, street-address), grouped radios/fieldset+legend, described errors (aria-describedby), instructions before fields, errors announced and summarized. Placeholders never replace labels.",
        "<label for=\"email\">Email</label>\n<input id=\"email\" type=\"email\" autocomplete=\"email\"\n  aria-describedby=\"email-hint\" aria-invalid={!!error}>\n<p id=\"email-hint\">We never share your email.</p>",
        "Errors signaled by red border only — invisible to many users. Pair color with text + ARIA."
      ],
      [
        "Alt text: describe the information/purpose (meaningful images), empty alt=\"\" for decorative. Captions/transcripts for video/audio. SVG icons get aria-hidden (+ visible text or aria-label on the button). Charts need text equivalents (summary table/data description).",
        "<img src=\"chart.png\" alt=\"Bar chart: Q3 sales 20% higher than Q2\">\n<img src=\"divider.svg\" alt=\"\" aria-hidden=\"true\">",
        "alt=\"image123.jpg\" or alt repeated everywhere — noise teaches users to skip alt text entirely."
      ],
      [
        "Respect prefers-reduced-motion (no auto-playing/parallax), captions for media, media controls (pause/stop/hide), no flashing content (seizure risk ≤3 flashes/sec). Autoplay video: muted, playsinline, with controls — or don't autoplay at all.",
        "@media (prefers-reduced-motion: reduce) {\n  .marquee { animation: none; }\n}\n<video controls muted playsinline>",
        "Infinite carousels with no pause button — a WCAG failure and a rage trigger. Controls or static."
      ],
      [
        "Accessible component patterns: buttons (native), menus (aria-haspopup/expanded + arrow keys), dialogs (<dialog> or focus-trapped custom), tabs (roving tabindex), tooltips (focusable trigger, Esc closes). Reach for established headless libraries (Radix, Ariakit) over hand-rolled ARIA.",
        "<dialog id=\"d\"> native focus trap + Esc </dialog>",
        "Hand-rolling a modal div without trap/Esc/initial focus — three bugs minimum. Use <dialog> or a vetted primitive."
      ],
      [
        "Test assistively: keyboard-only pass, screen reader pass (NVDA/VoiceOver), zoom 200%/400%, forced-colors mode (Windows High Contrast), axe/Lighthouse automated scans (catch ~30-40% of issues — automate + manual). Involve disabled users early — automated tools can't judge meaning.",
        "// axe / Lighthouse a11y audit + manual SR pass\n// → fix order: blockers (keyboard/labels) first",
        "Lighthouse 100 and shipping — automated green ≠ accessible. Manual AT testing is non-negotiable."
      ],
      [
        "Frequent failures: missing labels, empty links/buttons (icon-only w/o name), heading disorder, low contrast, div-buttons, focus removed, images w/o alt, autoplaying motion, tables w/o headers, lang missing.",
        "<a href=\"/cart\" aria-label=\"Cart, 3 items\">🛒</a>\n<html lang=\"da\">",
        "Icon-only controls without accessible names — screen readers announce 'button' and users bounce. Name everything interactive."
      ],
      [
        "React a11y: semantic JSX (button/a/label), htmlFor, aria props camelCase (aria-expanded), focus management after state-driven route/view changes (focus heading ref), libraries with built-in a11y (Radix primitives), eslint-plugin-jsx-a11y in CI.",
        "const { ref } = useFocusHeadingOnMount();\n<h1 ref={ref} tabIndex={-1}>New page</h1>",
        "SPA route change with no focus management — screen-reader users stay on the old page context. Move focus to content."
      ],
      [
        "Build accessibly end-to-end: semantic landmarks, skip link, labelled forms with described errors, focus-visible rings, 4.5:1 tokens, dialog patterns, reduced-motion support, keyboard-first components, SR + zoom testing pass. Accessibility as acceptance criteria per feature — not a phase.",
        "checklist: landmarks · labels · focus · contrast\nkeyboard paths · SR pass · 200% zoom · motion-safe",
        "Declaring done at pixel-review — 'done' includes a keyboard walkthrough and a screen-reader skim."
      ]
    ]
  },
  {
    "id": "performance",
    "title": "Web Performance Academy",
    "cat": "Performance",
    "icon": "🚀",
    "color": "#9A3412",
    "lvl": "Advanced",
    "hours": 8,
    "desc": "Core Web Vitals, budgets, image and font optimization, code splitting, caching and measuring what matters.",
    "topics": [
      "Why Performance Matters",
      "Core Web Vitals",
      "Performance Budgets",
      "Measuring Performance",
      "Image Optimization",
      "Font Loading",
      "Code Splitting",
      "Caching Strategies",
      "Reducing JavaScript",
      "Rendering Performance",
      "Network Optimization",
      "Lazy Loading",
      "Performance Testing in CI",
      "Performance Anti-Patterns",
      "Building a Fast Application"
    ],
    "lessons": [
      [
        "Performance is a feature: 100ms delay costs conversions (Amazon: +100ms ≈ −1% sales), bounce rates, SEO rank and battery. Users on mid-range Androids on 4G are the design constraint, not your M-series laptop on fiber.",
        "// budget mindset: every KB ships over real networks\n// to real devices — spend deliberately",
        "Benchmarking only on flagship hardware — if it flies there, it tells you nothing about the median user."
      ],
      [
        "Core Web Vitals: LCP (largest paint ≤2.5s — main content speed), INP (interaction ≤200ms — responsiveness), CLS (layout shift ≤0.1 — stability). Field data (real users, CrUX) decides SEO ranking; lab data (Lighthouse) guides fixes.",
        "img { aspect-ratio: 16/9; } /* reserve space → CLS */\nh1 { font-display: swap; }  /* (on @font-face) */",
        "Chasing a green Lighthouse on localhost while real-device field data is red — optimize for CrUX reality."
      ],
      [
        "Budgets cap cost: e.g. JS <200KB gzipped initial, images <500KB/page, fonts <100KB, requests <50. Enforce in CI (size-limit, bundlesize) so regressions fail builds, not users. Budgets are product decisions — set them with the team.",
        "// package.json: \"size-limit\": [{path: \"dist/assets/*.js\", limit: \"200 KB\"}]",
        "Budgets nobody checks — a dashboard nobody opens. Wire budgets into CI gates."
      ],
      [
        "Measure: Lighthouse (lab), WebPageTest (throttling profiles), Chrome UX Report (field), PerformanceObserver in-app (measure LCP/INP live + report to analytics). Always profile before AND after — deltas are the deliverable.",
        "new PerformanceObserver((l) => {\n  for (const e of l.getEntries()) report(e.name, e.startTime);\n}).observe({ type: \"largest-contentful-paint\", buffered: true });",
        "Opinions about performance — numbers or it didn't happen. Baseline first, change, re-measure."
      ],
      [
        "Images: right format (AVIF/WebP photos, SVG icons), resized to display size, srcset+sizes for DPRs, compression (quality 75-85 photos), CDN transforms, fetchpriority=high for LCP image, lazy below-fold. Images are typically the #1 page weight.",
        "<img src=\"hero-800.webp\" srcset=\"hero-400.webp 400w, hero-800.webp 800w\"\n     sizes=\"(max-width:600px) 100vw, 800px\" fetchpriority=\"high\" alt=\"…\">",
        "4MB PNG hero displayed at 380px — resizes and compression can cut 90% of that weight."
      ],
      [
        "Fonts: subset (latin only), variable fonts (one file, many weights), WOFF2, font-display: swap/optional, preload critical font, limit families/weights. `size-adjust` fallback metrics prevent CLS when swapping. Self-host for control (no third-party DNS/TLS chain).",
        "@font-face {\n  font-family: \"Inter var\";\n  src: url(\"/fonts/inter-var.woff2\") format(\"woff2\");\n  font-display: swap;\n}",
        "Four families × five weights unsubset — fonts quietly become your heaviest payload. Audit with the Network tab."
      ],
      [
        "Code splitting: route-level lazy(), component lazy for modals/heavy widgets, dynamic import() for features. Vite/Rollup auto-chunks. Prefetch on hover/intent for likely routes. Measure initial JS — aim: first paint before interaction JS downloads.",
        "const Chart = lazy(() => import(\"./Chart\"));\n{safe && <Chart />}",
        "One 900KB bundle for a marketing page — split by route; users shouldn't download the admin panel to read the footer."
      ],
      [
        "Caching: immutable hashed assets (Cache-Control: public, max-age=31536000, immutable) + revalidation for HTML (no-cache/swr). Service worker strategies for app shell. CDN edge caching for static; Vary headers respected. Cache-bust by filename hash, never ?v= hacks.",
        "// hashed Vite asset:\n<script type=\"module\" crossorigin src=\"/assets/index-a1b2c3.js\">",
        "Cache-Control: no-store on everything — you re-download the internet per visit. Static→immutable, HTML→revalidate."
      ],
      [
        "Reduce JS: tree-shaking (ESM + sideEffects config), lodash-per-method imports (or native), remove dead deps (deps cost audit time too), replace heavy libs (moment→date-fns/native Intl), avoid jQuery-era patterns. Audit: npx bundle-analyzer / vite --mode analysis.",
        "import debounce from \"lodash-es/debounce\"; // tree-shaken\n// vs giant: import _ from \"lodash\" (whole lib)",
        "Importing entire libraries for one function — modern bundlers tree-shake ESM builds; ensure you import from the ESM entry."
      ],
      [
        "Rendering: avoid layout thrash (read layout → write layout batches), transform/opacity animations, content-visibility: auto for long lists, virtualize 1000s of rows, passive listeners for scroll/touch, will-change sparingly. React: memo/useCallback where Profiler proves cost.",
        ".long-list { content-visibility: auto; contain-intrinsic-size: 0 500px; }\ncard { transition: transform .2s; } /* compositor-friendly */",
        "Animating width/top every frame — layout+paint per frame. transform keeps you on the compositor at 60fps."
      ],
      [
        "Network: HTTP/2 multiplexing (one connection, many streams), preconnect to critical origins, preload LCP assets, defer non-critical CSS/JS, compress (gzip/brotli), reduce redirects, DNS-prefetch for later origins. Fewer, bigger requests often beat many small ones on HTTP/2.",
        "<link rel=\"preconnect\" href=\"https://api.example.com\">\n<link rel=\"preload\" as=\"image\" href=\"/hero.webp\">",
        "208 tiny requests each with TLS overhead — consolidate/bundle per HTTP/2 realities, and preconnect only what you'll actually fetch imminently."
      ],
      [
        "Lazy everything non-critical: images loading=lazy (below fold), iframes, route chunks, hydration islands, heavy below-fold components via IntersectionObserver. Reserve dimensions to prevent CLS. Never lazy the LCP element.",
        "<img src=\"photo.webp\" loading=\"lazy\" width=\"800\" height=\"600\" alt=\"…\">\n<iframe loading=\"lazy\" …></iframe>",
        "loading=lazy on the hero image — you just delayed your LCP by seconds. Lazy is for below-the-fold only."
      ],
      [
        "Perf in CI: Lighthouse CI budgets/assertions, bundle size checks, WebPageTest scripts on PRs, preview URLs with before/after graphs. Fail PRs that blow budgets without justification — performance debt compounds like interest.",
        "// lhci: assert budgets LCP<2.5s, total JS<250KB\nnpm run build && lhci autorun",
        "Quarterly perf audits — by then the regressions are archaeologically layered. Gate every PR."
      ],
      [
        "Anti-patterns: render-blocking everything in <head>, sync third-party scripts (tag managers), autoplay video heroes, unvirtualized mega-lists, giant icon fonts, framework hydration of static content, console.log in prod hot paths, forced sync layouts in scroll handlers.",
        "// fix: async/defer, self-host critical bits,\n// static pages ship HTML, JS enhances (islands)",
        "Third-party tag soup (chat/analytics/ads) eating your LCP — audit every script: defer, async, or drop."
      ],
      [
        "Build fast end-to-end: budgets in CI, split+lazy routes, optimized media/fonts, immutable caching, preconnect/preload critical path, measured Core Web Vitals in field analytics with alerts. Fast is a maintained property, not a launch-day accident.",
        "ship checklist: LCP/INP/CLS green in field data\nJS budget ✓ images ✓ fonts ✓ cache headers ✓",
        "Declaring 'fast' after one Lighthouse run on your machine — field data over weeks is the verdict."
      ]
    ]
  },
  {
    "id": "seo",
    "title": "SEO Academy",
    "cat": "SEO",
    "icon": "🔎",
    "color": "#166534",
    "lvl": "Beginner",
    "hours": 7,
    "desc": "Search fundamentals for developers: metadata, semantic HTML, structured data, performance and crawlability.",
    "topics": [
      "How Search Engines Work",
      "Technical SEO Foundations",
      "Titles and Meta Descriptions",
      "Heading Structure",
      "Semantic HTML for SEO",
      "Internal Linking",
      "Image SEO",
      "Structured Data",
      "Sitemaps and Robots",
      "URL Structure",
      "Internationalization Basics",
      "Analytics and Search Console",
      "Content Strategy for Developers",
      "Common SEO Mistakes",
      "Building a Search-Friendly Website"
    ],
    "lessons": [
      [
        "Search engines crawl pages, render JS, index content, then rank by relevance + quality signals. Developers control crawlability (robots, sitemaps, status codes), rendering (SSR/prerender or crawlable JS), and machine-readable structure. SEO is engineering + content, not tricks.",
        "<!-- 200 + indexable + canonical = rankable -->\n<link rel=\"canonical\" href=\"https://example.com/courses\">",
        "Relying on JS-rendered content with no SSR/prerender — second-wave indexing delays/omissions. Ship HTML that works without JS."
      ],
      [
        "Technical foundations: HTTPS, fast Core Web Vitals, mobile-first indexing (Google sees the mobile page), valid HTML, clean status codes (200s for real pages, 404 gone, 410 removed forever), no crawl traps (infinite params, session IDs in URLs).",
        "// mobile-first: responsive single URL beats m.example.com\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">",
        "Separate mobile sites drifting from desktop content — mobile-first indexing ranks what phones see. One responsive site."
      ],
      [
        "Title (≤~60 chars, primary keyword first, unique per page) is the strongest on-page signal; meta description (≤155 chars) drives click-through in results. One h1 per view, brand suffix consistent. Write for humans who scan results — clarity wins clicks.",
        "<title>Learn React Hooks | TechCollege Web</title>\n<meta name=\"description\" content=\"Interactive lessons on every React hook, with quizzes and exercises.\">",
        "Duplicated titles/descriptions across 200 pages — search engines rewrite them; uniqueness is free ranking signal."
      ],
      [
        "Headings form the document outline search engines parse: one h1 (topic), h2 sections, h3 subsections — no skipping, no stuffing keywords. Heading text should summarize the following content. Screen readers use the same outline — a11y and SEO align.",
        "<h1>CSS Flexbox complete guide</h1>\n<h2>Main axis and cross axis</h2>\n<h3>justify-content in depth</h3>",
        "h1 used for a big logo font on every page — outline chaos. Structure first, style with CSS."
      ],
      [
        "Semantic HTML is SEO: <article>, <nav>, <main>, descriptive anchors, alt text, real lists/tables for data. Descriptive link text ('HTML course syllabus') beats 'click here' for ranking the TARGET page. Landmarks help crawlers segment content.",
        "<a href=\"/courses/html\">Complete HTML syllabus</a>\n<article><h2>Lesson title</h2>…</article>",
        "Keyword-stuffed anchor text ('learn html course tutorial free') — unnatural patterns get discounted/filtered. Write natural, descriptive links."
      ],
      [
        "Internal linking distributes authority and guides crawlers: relevant anchors, breadcrumb trails, related-lessons modules, pagination links (no infinite scroll without crawlable links). Orphan pages (no inbound links) may never be discovered — every page needs a path in.",
        "<nav aria-label=\"Breadcrumb\"><ol>\n  <li><a href=\"/\">Home</a></li>\n  <li><a href=\"/courses\">Courses</a></li>\n  <li aria-current=\"page\">HTML</li>\n</ol></nav>",
        "Important pages reachable only via JS menus with no crawlable hrefs — crawlers miss them. Real <a href> everywhere."
      ],
      [
        "Image SEO: descriptive filenames (flexbox-diagram.webp), meaningful alt, captions, dimensions (CLS), nearby relevant text. Responsive srcset serves right sizes. Image sitemaps help discovery. Alt describes content for users AND indexes — write for both.",
        "<img src=\"/images/flexbox-main-axis.webp\"\n     alt=\"Flexbox diagram showing main axis horizontal arrows\"\n     width=\"800\" height=\"450\" loading=\"lazy\">",
        "IMG_4021.png with alt=\"image\" — zero topical signal. Name files and alt like a human describing content."
      ],
      [
        "Structured data (schema.org JSON-LD): Course, Article, FAQPage, BreadcrumbList, Product/Offer, VideoObject. Rich results (stars, breadcrumbs, FAQ) boost CTR. Data must match visible content (no hidden mismatch — guidelines violation). Validate in Rich Results Test.",
        "<script type=\"application/ld+json\">\n{\"@context\":\"https://schema.org\",\"@type\":\"Course\",\n \"name\":\"Complete HTML Academy\"}\n</script>",
        "JSON-LD describing content that isn't on the page — policy violation + manual action risk. Markup the visible truth."
      ],
      [
        "robots.txt directs crawlers (Allow/Disallow, sitemap pointer); XML sitemap lists canonical URLs with lastmod. Disallow only true junk (search results, admin). Test both in Search Console. Sitemaps help discovery — they don't guarantee indexing.",
        "# robots.txt\nUser-agent: *\nAllow: /\nSitemap: https://example.com/sitemap.xml",
        "Accidentally Disallowing / in prod robots.txt — you just deindexed the site. Debug with Search Console URL inspection."
      ],
      [
        "URLs: readable, stable, lowercase, hyphens, keyword-bearing (/courses/html-forms), short. Redirect renames (301 old→new) to preserve equity. Avoid session IDs, deep unencoded params, duplicate trailing-slash variants (canonicalize). URL changes are surgery — plan them.",
        "301: /html-course → /courses/html-academy\ncanonical: /courses/html/ (one true URL)",
        "Site redesign with all-new URLs and no redirects — evaporates years of equity overnight. Map every old URL."
      ],
      [
        "International SEO: hreflang annotations for language/region variants, translated content (not auto-translate junk), localized URLs, lang attributes, self-referencing canonicals per locale. Danish+English sites need correct pairs or Google guesses wrong.",
        "<link rel=\"alternate\" hreflang=\"da\" href=\"https://example.com/da/kurser\">\n<link rel=\"alternate\" hreflang=\"en\" href=\"https://example.com/en/courses\">",
        "hreflang reciprocal errors (da points to en, en doesn't point back) — all pairs get ignored. Validate bidirectionally."
      ],
      [
        "Measure: Search Console (queries, CTR, impressions, coverage, Core Web Vitals), analytics (organic sessions/conversions). Submit sitemaps, inspect URLs, watch manual actions. SEO reporting = queries won/lost, CTR deltas, index coverage — vanity rank snapshots mislead.",
        "// GSC: Pages → Indexed; Queries → top movers weekly\n// alert on coverage drops (mass deindexing)",
        "Chasing daily rank-watcher noise — use trend windows (28-day comparisons) and business outcomes (signups)."
      ],
      [
        "Content strategy: topical clusters (pillar /courses/html + lesson satellites), search intent matching (tutorial vs comparison vs login), E-E-A-T signals (author, updated dates, sources), freshness on evolving topics. Developers ship the technical layer; editorial owns depth.",
        "pillar: /guides/react-hooks\nclusters: /guides/react-hooks/useeffect, /useMemo…",
        "Thin doorway pages per keyword — modern systems demote filler. Fewer, genuinely helpful pages win."
      ],
      [
        "Mistakes: keyword stuffing, cloaking (different content to bots), private-link networks, duplicate content, JS-only rendering without fallbacks, blocking CSS/JS from crawlers (broken rendering), noindex on pages meant to rank, ignoring Core Web Vitals, purchased link schemes.",
        "<!-- cloaking = instant manual action when caught -->\n<!-- serve the same honest page to everyone -->",
        "Black-hat shortcuts — penalties erase years of equity in a day. White-hat compounding wins every long game."
      ],
      [
        "Build search-friendly: crawlable SSR/static HTML, unique titles/descriptions, semantic outline, internal linking + breadcrumbs, image SEO, JSON-LD matching content, sitemap+robots, fast vitals, canonical URLs, hreflang if multilingual, GSC monitoring. Technical SEO is a deploy checklist item.",
        "launch gate: status 200s · canonicals · sitemap\nstructured data valid · vitals green · GSC clean",
        "Launching first, SEO-ing later — retrofits cost 10×. Bake the checklist into every release."
      ]
    ]
  },
  {
    "id": "pwa",
    "title": "Progressive Web Apps Academy",
    "cat": "PWA",
    "icon": "📱",
    "color": "#0369A1",
    "lvl": "Advanced",
    "hours": 8,
    "desc": "Manifests, service workers, offline strategies, installability, push and app-like experiences on the web.",
    "topics": [
      "Introduction to PWAs",
      "Web App Manifest",
      "Service Workers",
      "Caching Strategies",
      "Offline-First Design",
      "Installability",
      "Push Notifications",
      "Background Sync",
      "App Shell Architecture",
      "Performance with PWAs",
      "Testing PWAs",
      "Common PWA Failures",
      "PWA Security",
      "PWAs vs Native Apps",
      "Building an Installable PWA"
    ],
    "lessons": [
      [
        "A PWA is a web app enhanced with manifest + service worker so it is installable, offline-capable and app-like — built with web tech, updated instantly (no store review), linkable. Trade-off: platform API gaps vs native (varies iOS/Android); choose per product constraints.",
        "<!-- installable + offline + fast = PWA baseline -->\n<link rel=\"manifest\" href=\"/manifest.webmanifest\">",
        "Assuming PWA = 'just a website' — without SW + manifest + icons it isn't installable at all. All three or none."
      ],
      [
        "The manifest (manifest.webmanifest) declares name/short_name, start_url, display (standalone), theme/background colors, and icons (192/512 + maskable). Browsers prompt install when criteria met. Icons need purpose=any and a maskable variant for adaptive shapes.",
        "{\n  \"name\": \"TechCollege Web\",\n  \"short_name\": \"TechCollege\",\n  \"start_url\": \"/\",\n  \"display\": \"standalone\",\n  \"theme_color\": \"#0B0F14\",\n  \"icons\": [\n    { \"src\": \"/icon-192.png\", \"sizes\": \"192x192\", \"type\": \"image/png\" },\n    { \"src\": \"/icon-512.png\", \"sizes\": \"512x512\", \"type\": \"image/png\", \"purpose\": \"maskable\" }\n  ]\n}",
        "Only a 512 icon with purpose default — Android masks cut it ugly. Ship 192+512+maskable."
      ],
      [
        "Service workers are fetch-intercepting proxies in a separate thread: lifecycle install → waiting → activate, controlled pages, cache APIs. They require HTTPS (localhost exempt). Capabilities: offline, push, background sync. Registered in main thread; scope = script directory.",
        "if (\"serviceWorker\" in navigator) {\n  navigator.serviceWorker.register(\"/sw.js\");\n}",
        "Registering the SW but never versioning caches — users stuck on ancient builds. Version + update flow or pain."
      ],
      [
        "Strategies: Cache-First (static assets), Network-First (HTML/API with fallback), Stale-While-Revalidate (images/fonts), Cache-Only (precached shell). Runtime caching rules per route pattern. Stale-while-revalidate serves instant + refreshes behind the scenes.",
        "// SWR for images:\nif (req.destination === \"image\") {\n  event.respondWith((async () => {\n    const cache = await caches.open(\"imgs-v1\");\n    const hit = await cache.match(req);\n    const net = fetch(req).then(r => { cache.put(req, r.clone()); return r; });\n    return hit || net;\n  })());\n}",
        "Cache-First for HTML — users never see updates. HTML gets network-first/swr with short TTLs."
      ],
      [
        "Offline-first UX: precache the app shell, cache visited pages/data, queue mutations (background sync / outbox pattern), show honest offline states with retry. Test by throttling to Offline in DevTools. Design the offline screen like a real state, not an afterthought.",
        "// outbox: failed POSTs stored in IndexedDB,\n// replayed when back online (background sync)",
        "White screen of death offline — if the shell isn't precached, the SW can't help. Precache = survival."
      ],
      [
        "Installability (Chrome): manifest with name/icons/start_url/display, HTTPS, service worker with fetch handler, engagement. beforeinstallprompt lets you defer/customize the prompt (best practice: after value moments). iOS: manual 'Add to Home Screen' (no prompt API) — teach the gesture.",
        "let deferred;\naddEventListener(\"beforeinstallprompt\", (e) => {\n  deferred = e; // show custom Install button later\n});",
        "Begging for install on first load — prompt after the user experienced value (saved a lesson streak, etc.)."
      ],
      [
        "Push notifications: Notification API permission (must be user-initiated), service-worker push events, VAPID keys, subscription management. Respect: opt-in context, easy off, relevance > volume. iOS supports web push for installed PWAs (16.4+).",
        "// subscribe (after explicit user tap):\nconst reg = await navigator.serviceWorker.ready;\nconst sub = await reg.pushManager.subscribe({\n  userVisibleOnly: true, applicationServerKey: urlBase64ToUint8Array(VAPID_PUBLIC),\n});",
        "Auto-prompting notification permission on page load — instant deny + browser penalty box. Earn the permission in context."
      ],
      [
        "Background Sync: register a sync tag; when connectivity returns the SW replays queued writes (form submissions, progress saves). Periodic Background Sync (Android) refreshes data. Fallback: replay on next foreground load. Pair with an outbox persisted in IndexedDB.",
        "await reg.sync.register(\"sync-progress\");\n// sw.js:\naddEventListener(\"sync\", (e) => {\n  if (e.tag === \"sync-progress\") e.waitUntil(flushOutbox());\n});",
        "Sync that only lives in memory — tab kills lose the queue. Persist the outbox (IndexedDB), replay idempotently."
      ],
      [
        "App Shell: precache minimal HTML/CSS/JS shell instantly; content streams in via API. Shell loads offline/instantly on repeat visits; data cached per-strategy. Router serves shell for all routes (SPA fallback). Skeleton screens while data loads.",
        "precache: [\"/\", \"/index.html\", \"/styles.css\", \"/app.js\", \"/offline.html\"]",
        "Shell that's 2MB of JS — 'instant' shell must be TINY. Slim critical path, lazy the rest."
      ],
      [
        "PWA performance: SW caching kills repeat-visit load times; code-split routes; optimized images (responsive + AVIF); font display swap; measured vitals in field. Offline doesn't forgive a 6MB first load — budgets still rule (see Performance Academy).",
        "// repeat visit: document from SW cache ≈ instant\n// first visit: still must earn its weight in budgets",
        "Blaming 'the network' for slow PWAs — it's your bundle/caches. Profile like any web app."
      ],
      [
        "Testing PWAs: DevTools Application tab (manifest validity, SW states, caches storage), Lighthouse PWA/installable audit, Offline toggle, Update-on-reload simulation, clear storage test, device testing (real Android + iOS Safari quirks).",
        "// DevTools → Application → Service Workers:\n// ☑ Bypass for network, Update on reload tests",
        "Testing only desktop Chrome — iOS Safari SW quirks differ (cache limits, no prompt). Test both platforms."
      ],
      [
        "Common failures: SW not controlling page (scope/HTTPS), stale cache forever (no versioning), push permission spam, manifest icon errors, no offline fallback page, cache quota eviction surprises, update flow trapping users (waiting SW never activates).",
        "const CACHE = \"shell-v7\"; // bump EVERY deploy\n// + clients.claim() + skipWaiting after user consent",
        "Waiting SW stuck behind open tabs showing users v1 forever — prompt 'New version available' with reload button."
      ],
      [
        "Security: HTTPS mandatory (except localhost), SW scope limits script reach, never cache authenticated API GETs in shared caches (per-user keys or network-only), sanitize cached content, VAPID private key server-only, permissions least-privilege.",
        "if (url.pathname.startsWith(\"/api/\") && req.headers.has(\"Authorization\")) {\n  return fetch(req); // never SW-cache private responses\n}",
        "Caching /api/me responses in SW — next user on shared device sees your data. Private = network-only."
      ],
      [
        "PWA vs native: PWAs win on reach, instant updates, single codebase, cost; native wins on deep OS APIs (some sensors, background limits, store presence/trust on iOS historically). Many products ship PWA-first and wrap later (Capacitor). Decide by feature needs, not fashion.",
        "needs: camera files ✓ (web) · BLE ✗ · widgets ✗\n→ native or hybrid for those; PWA otherwise",
        "Choosing by ideology — inventory required APIs first; the platform with the APIs you need wins."
      ],
      [
        "Build an installable PWA: manifest+icons, precached shell, runtime strategies (assets cache-first, HTML network-first w/ offline page), outbox+sync for progress writes, install prompt after first completed lesson, versioned caches with update prompt, privacy-safe caching. Test offline end-to-end.",
        "ship gate: Lighthouse installable ✓ offline reload ✓\nupdate prompt ✓ no private caching ✓",
        "Shipping without an offline test pass — offline IS the product promise; verify it like one."
      ]
    ]
  },
  {
    "id": "testing",
    "title": "Frontend Testing Academy",
    "cat": "Testing",
    "icon": "🧪",
    "color": "#7C2D12",
    "lvl": "Intermediate",
    "hours": 10,
    "desc": "Vitest, React Testing Library and Playwright: unit, component and end-to-end testing that catches real bugs.",
    "topics": [
      "Why Test Frontend Code",
      "The Testing Pyramid",
      "Vitest Fundamentals",
      "Testing Pure Functions",
      "React Testing Library Philosophy",
      "Rendering and Queries",
      "User Events",
      "Testing Hooks",
      "Mocking APIs",
      "Testing Forms",
      "End-to-End Testing with Playwright",
      "Test Architecture",
      "CI and Test Pipelines",
      "Debugging Failing Tests",
      "Building a Tested Application"
    ],
    "lessons": [
      [
        "Tests are executable specifications + regression nets: they prove behavior, enable refactors, and document intent. Frontend tests catch logic bugs, broken flows and regressions CI would otherwise ship. Untested code isn't cheap — it's deferred cost with interest.",
        "// failing test, failing build, fixed BEFORE users:\n// → tests move bugs from production to pull requests",
        "Testing implementation details (state values) — tests break on refactors that preserve behavior. Test behavior users see."
      ],
      [
        "Pyramid discipline: many fast unit tests (pure functions/hooks), fewer component/integration tests, few E2E journeys. Ice-cream-cone (all E2E) is slow/flaky/costly. 70/20/10 unit/component/E2E is a sane starting ratio — tune by risk.",
        "unit: pricing math       (ms, hundreds)\ncomponent: QuizCard flow (100ms, dozens)\ne2e: signup→lesson journey (seconds, few)",
        "All-E2E suites timing out in CI and getting disabled 'temporarily' — permanently. Push tests down the pyramid."
      ],
      [
        "Vitest: Vite-native runner, Jest-compatible API (describe/it/expect/vi), ESM/TS out of the box, happy-dom/jsdom environments, watch UI. Config in vite/vitest.config; globals optional. Fast because it reuses Vite's transforms.",
        "import { describe, it, expect } from \"vitest\";\ndescribe(\"applyDiscount\", () => {\n  it(\"takes 10% off 200 → 180\", () => {\n    expect(applyDiscount(200, 0.1)).toBe(180);\n  });\n});",
        "Writing tests that import the whole app graph — slow setups. Vitest shines with colocated, focused test files."
      ],
      [
        "Test pure functions exhaustively: happy paths, boundaries (0, empty, max), invalid inputs, error cases. Property-based thinking: invariants (discount never negative; sorted stays sorted). Pure logic tested here = zero DOM needed, milliseconds each.",
        "it.each([[0,0],[100,0],[100,1],[200,0.1]])(\n  \"discount(%i,%i) → %i\", (p,d,exp) => {\n    expect(applyDiscount(p,d)).toBe(exp);\n  });",
        "One happy-path test per function — boundaries are where bugs live (empty array, zero price, negative)."
      ],
      [
        "RTL philosophy: test like a user — render, find by role/label/text, interact, assert visible outcomes. Query priority: getByRole > getByLabelText > getByText > getByTestId (last resort). No implementation poking (no state assertions, no class checks).",
        "const { getByRole } = render(<QuizCard q={q} />);\nfireEvent.click(getByRole(\"button\", { name: /save/i }));",
        "Querying by CSS class/testid everywhere — brittle + teaches nothing about accessibility. Roles/labels first (and they double as a11y tests)."
      ],
      [
        "Queries: getBy (throw if missing — for assertions), queryBy (null — for absence checks), findBy (async wait — for fetched UI). Multiple matches throw — use getAllBy or tighten queries. screen export for readability.",
        "expect(screen.queryByText(\"Loading…\")).not.toBeInTheDocument();\nawait screen.findByText(\"Course saved\");",
        "getBy on async content — test races/flakes. Async UI demands findBy/waitFor."
      ],
      [
        "User-event (@testing-library/user-event) simulates real typing/clicking (focus, keys, delays) more faithfully than fireEvent. user.click/type/upload/selectOptions. Await every call (v14 async API). It catches missing focus/label bugs fireEvent misses.",
        "const user = userEvent.setup();\nawait user.type(screen.getByLabelText(/email/i), \"a@b.dk\");\nawait user.click(screen.getByRole(\"button\", { name: /sign up/i }));",
        "fireEvent.change on controlled inputs with textContent hacks — user-event types like a human and surfaces real issues."
      ],
      [
        "Test hooks with renderHook (RTL): act() wraps state updates, result.current exposes returns, rerender with new props, unmount for cleanup assertions. Test return values + side effects (timers via fake timers vi.useFakeTimers). Hooks tested here = components stay thin.",
        "const { result, unmount } = renderHook(() => useCounter());\nact(() => result.current.inc());\nexpect(result.current.count).toBe(1);\nunmount();",
        "Testing hooks through contrived wrapper components — renderHook exists exactly for this; use it."
      ],
      [
        "Mock APIs at the boundary: MSW (Mock Service Worker) intercepts fetch/XHR with real handlers — components test against realistic network shapes incl. errors/latency without a backend. vi.mock for modules/functions; never mock the unit under test itself.",
        "// MSW handler:\nhttp.get(\"/api/courses\", () =>\n  HttpResponse.json([{ id: 1, title: \"HTML\" }]));",
        "Mocking fetch to return whatever the component expects — circular fake tests. MSW handlers model the REAL contract."
      ],
      [
        "Testing forms: fill via labels, submit, assert error text/ARIA (role=alert), success navigation/toast, disabled-while-submitting, server-error mapping to fields. Cover: valid submit, each validation rule, server 400 field errors, network failure. Forms are where untested UX goes to die.",
        "await user.type(email, \"bad\");\nawait user.click(submit);\nexpect(await screen.findByRole(\"alert\"))\n  .toHaveTextContent(/valid email/i);",
        "Testing only the happy path submission — validation/reset/error branches are half the feature."
      ],
      [
        "Playwright (Microsoft): real browsers (Chromium/Firefox/WebKit), auto-waiting locators (getByRole/getByLabel), traces/screenshots/video on failure, parallel shards, headed debugging. E2E = critical journeys only: signup, checkout, lesson completion, search.",
        "import { test, expect } from \"@playwright/test\";\ntest(\"student completes a lesson\", async ({ page }) => {\n  await page.goto(\"/courses/html/1\");\n  await page.getByRole(\"button\", { name: /answer/i }).first().click();\n  await expect(page.getByText(/lesson complete/i)).toBeVisible();\n});",
        "E2E suites asserting internal state/classes — flaky + meaningless. Assert user-visible outcomes only."
      ],
      [
        "Test architecture: colocate *.test.ts(x), shared render helpers (providers wrapper), test setup (matchers, MSW server lifecycle), factories/fixtures for data, page objects sparingly (prefer direct locators). Keep tests readable — they're documentation with opinions.",
        "src/features/Quiz/QuizCard.tsx\nsrc/features/Quiz/QuizCard.test.tsx\nsrc/test/render.tsx  // custom render + providers",
        "700-line test files recreating app state by hand — factories + custom render helpers pay for themselves immediately."
      ],
      [
        "CI pipelines: unit+component tests on every PR (fast, sharded), E2E nightly + pre-merge critical set, coverage reporting (trend, not vanity %), flaky-test quarantine process (ticket + owner, never silent retries forever). Fail merges on red — no exceptions culture.",
        "jobs: lint → typecheck → unit → build → e2e-smoke\nartifacts: traces + coverage on failure",
        "Red CI merged 'just this once' — becomes the team norm within a month. Red means stop."
      ],
      [
        "Debugging failing tests: read the failure diff first (expected vs received), reproduce locally with same seed/env, check async timing (findBy vs getBy), isolate (test.only locally, never committed), inspect DOM (debug()), check for leaked state between tests (cleanup/reset mocks).",
        "screen.debug(); // print DOM at failure point\n// or: await page.pause() in Playwright headed mode",
        "Re-running until green ('flaky, whatever') — flakes are bugs in tests or code; quitting the race only delays the incident."
      ],
      [
        "A tested application: services unit-tested (pricing/format), hooks via renderHook, components via RTL+MSW (quiz flow, forms), E2E for 3 critical journeys, CI gates, coverage on domain logic. Regressions become red builds instead of support tickets.",
        "pyramid: 120 unit · 25 component · 4 e2e\nCI: PR gates · nightly full e2e · traces kept 7d",
        "'We'll add tests later' — later never arrives; the code ossifies untestable. Test-first on new features, characterization tests on legacy."
      ]
    ]
  },
  {
    "id": "node",
    "title": "Node.js and Express Academy",
    "cat": "Backend Basics",
    "icon": "🟢",
    "color": "#14532D",
    "lvl": "Intermediate",
    "hours": 10,
    "desc": "Server-side JavaScript with Node and Express: HTTP servers, routing, middleware, REST APIs, auth and deployment basics.",
    "topics": [
      "Introduction to Node.js",
      "The Node.js Runtime",
      "npm and Node Projects",
      "HTTP Servers in Node",
      "Express Fundamentals",
      "Routing in Express",
      "Middleware",
      "Request and Response",
      "REST API Design",
      "JSON APIs",
      "Error Handling",
      "Authentication Basics",
      "Environment and Config",
      "Databases Overview",
      "Building a Complete API Server"
    ],
    "lessons": [
      [
        "Node.js runs JavaScript outside the browser (V8 engine + libuv): servers, CLIs, build tools. Same language as the frontend — full-stack JS. Event-driven, non-blocking I/O suits many-connections servers; CPU-heavy work needs workers/clustering awareness.",
        "console.log(\"Hello from Node\", process.version);",
        "Expecting Node to behave like a browser (window/document) — server JS has NO DOM. Different globals, same language."
      ],
      [
        "The runtime: single-threaded event loop + thread pool for I/O; async non-blocking by default (fs.promises, fetch). Blocking sync calls stall ALL requests. Modules: ESM (import) modern default; CommonJS legacy. package.json \"type\": \"module\" opts in.",
        "import { readFile } from \"node:fs/promises\";\nconst text = await readFile(\"data.json\", \"utf8\");",
        "readFileSync in request handlers — one slow disk read freezes every user. Async I/O in servers, always."
      ],
      [
        "Node projects: package.json (scripts, deps, engines), node_modules (gitignored), lockfile (committed). Scripts: dev (watch), start (prod), test. npx nodemon/tsx for TS dev. Pin Node version via .nvmrc/engines for team/CI parity.",
        "{\n  \"name\": \"techcollege-api\",\n  \"type\": \"module\",\n  \"engines\": { \"node\": \">=20\" },\n  \"scripts\": { \"dev\": \"node --watch src/server.js\", \"start\": \"node src/server.js\" }\n}",
        "Works-on-my-machine from unpinned Node — engines + .nvmrc make environments reproducible."
      ],
      [
        "Raw HTTP: http.createServer((req,res)=>…) — parse URL, route manually, writeHead/status, res.end. It works but re-invents routing/parsing; Express exists precisely so you don't. Learn raw once, then use a framework.",
        "import { createServer } from \"node:http\";\ncreateServer((req, res) => {\n  res.writeHead(200, { \"Content-Type\": \"application/json\" });\n  res.end(JSON.stringify({ ok: true }));\n}).listen(3001);",
        "Hand-rolling a production framework from raw http — routing edge cases will eat your sprint. Frameworks are leverage."
      ],
      [
        "Express: app = router + middleware pipeline. app.get/post/put/patch/delete, app.listen(port). Middleware order matters — parsers before routes, error handlers last. v5 is current; patterns here are stable across v4/v5.",
        "import express from \"express\";\nconst app = express();\napp.get(\"/\", (req, res) => res.json({ ok: true }));\napp.listen(3001);",
        "Middleware registered AFTER routes expecting it to run — pipeline order is execution order. Parsers first."
      ],
      [
        "Routing: paths with params (/courses/:id), routers per resource (express.Router() mounted at /api/courses), 404 handler last. Nested routers compose APIs. Method-specific handlers keep REST semantics explicit. Query via req.query.",
        "const courses = express.Router();\ncourses.get(\"/:id\", (req, res) => res.json(find(req.params.id)));\napp.use(\"/api/courses\", courses);",
        "One 800-line routes file — one router per resource keeps APIs navigable as they grow."
      ],
      [
        "Middleware (req,res,next): logging, JSON parsing (express.json()), CORS, auth guards, compression. Chain order = onion model. Custom middleware factory pattern (options in, handler out). Error middleware has FOUR args (err,req,res,next) — signature is the signal.",
        "app.use(express.json());\napp.use((req, res, next) => { console.log(req.method, req.path); next(); });",
        "Error handler written with 3 args — Express treats it as normal middleware and errors vanish into HTML 500s. Four args, always last."
      ],
      [
        "req/res essentials: req.params/query/body/headers; res.status().json(), res.sendStatus(), res.redirect(), res.cookie(). Always END responses (hanging requests leak sockets). Headers before body. Large payloads: stream, set timeouts.",
        "res.status(201).json(course);\nres.status(404).json({ error: \"Course not found\" });",
        "Forgotten res.* on a branch — request hangs until timeout, users rage. Every path responds or delegates."
      ],
      [
        "REST design recap (server side): noun resources, proper verbs/status (201 create, 204 delete-empty, 400 validation, 401 unauth, 403 forbidden, 404 missing, 409 conflict), idempotent PUT/DELETE, pagination (?page&limit + total), filtering/sorting conventions, versioning (/v1 or media types).",
        "GET    /api/v1/courses?page=1&limit=20\nPOST   /api/v1/courses        → 201 + Location\nPATCH  /api/v1/courses/:id    → 200 updated\nDELETE /api/v1/courses/:id    → 204",
        "{status:'error'} with HTTP 200 — clients can't distinguish failure. Status codes ARE the API contract; use them honestly."
      ],
      [
        "JSON APIs: parse bodies safely (express.json({limit})), validate every input (Zod/Joi — body is untrusted), shape responses (DTOs — never leak password hashes/internal fields), consistent error envelope {error:{code,message,details}}. Content-Type negotiation basic respect.",
        "const created = CourseSchema.parse(req.body); // throws → 400 handler\nres.status(201).json(toCourseDto(created));",
        "res.json(user) including passwordHash — the classic leak. DTOs at the boundary, every time."
      ],
      [
        "Error handling: central error middleware maps AppError types → status/body; async handlers wrapped (express-async-errors or try/catch→next) so rejections don't crash/hang; unknown errors → 500 generic + server log with correlation id. Never leak stacks in prod.",
        "app.use((err, req, res, next) => {\n  if (err instanceof AppError) return res.status(err.status).json(err.body);\n  console.error(err); res.status(500).json({ error: \"Internal error\" });\n});",
        "Unhandled promise rejections crashing the process (or silently hanging requests) — wrap async handlers centrally."
      ],
      [
        "Auth basics (server): hash passwords (argon2/bcrypt via lib, salt+cost), issue sessions (HttpOnly cookie) or signed tokens, middleware verifies per-request, rate-limit login endpoints, generic credential errors. Tokens/passwords NEVER logged or returned. RBAC: roles checked in middleware per route.",
        "app.post(\"/auth/login\", rateLimit, async (req, res, next) => {\n  const user = await verifyCredentials(req.body);\n  if (!user) return res.status(401).json({ error: \"Invalid email or password\" });\n  return setSessionCookie(res, user);\n});",
        "JWTs signed with 'secret' committed to git — env-var secrets, rotated, least-privilege. (See Storage Academy for the full model.)"
      ],
      [
        "Config: 12-factor envs — PORT, DATABASE_URL, NODE_ENV, JWT_SECRET via process.env, validated at boot (fail fast on missing). .env locally (dotenv), host dashboards in prod. Different configs per deploy, same code. Graceful shutdown on SIGTERM.",
        "const port = Number(process.env.PORT ?? 3001);\nif (!process.env.DATABASE_URL) throw new Error(\"DATABASE_URL required\");",
        "Hard-coded localhost DB URLs in code — dev works, prod connects to your laptop. Env config or tears."
      ],
      [
        "Databases overview: SQL (Postgres/MySQL — relational, ACID, joins), NoSQL (Mongo/Dynamo — document/key-value). ORMs/Query builders (Prisma, Drizzle, Knex) type the data layer. Migrations version schema. Connection pooling. Transactions for multi-write atomicity. (Deeper SQL in the SQL Academy.)",
        "// Prisma sketch:\nconst courses = await prisma.course.findMany({\n  where: { level: \"Beginner\" }, orderBy: { title: \"asc\" }, take: 20,\n});",
        "String-concatenated SQL with user input — SQL injection textbook case. Parameterized queries/ORM always."
      ],
      [
        "A complete API server: ESM + Express, one router per resource, middleware stack (json/cors/log/rate-limit), Zod-validated DTOs, central errors, hashed-auth + HttpOnly sessions, env-validated config, tests (node:test/Vitest + supertest), graceful shutdown, README with curl examples. Deploy behind HTTPS with process manager/containers.",
        "src/server.js (boot) · src/app.js (middleware+routes)\nsrc/routes/courses.js · src/lib/errors.js · src/lib/db.js",
        "API 'done' with no tests/env hygiene — the second deploy breaks staging. Boot, config, errors, tests: day-one structure."
      ]
    ]
  },
  {
    "id": "python",
    "title": "Python Academy",
    "cat": "Languages",
    "icon": "🐍",
    "color": "#854D0E",
    "lvl": "Beginner",
    "hours": 10,
    "desc": "Python from zero: variables, functions, collections, classes, files and popular libraries — syntax kept purely Python.",
    "topics": [
      "Introduction to Python",
      "Variables and Data Types",
      "Strings",
      "Lists and Tuples",
      "Dictionaries",
      "Conditionals",
      "Loops",
      "Functions",
      "Classes and Objects",
      "List and Dict Comprehensions",
      "Error Handling",
      "Files and JSON",
      "Modules and pip",
      "Virtual Environments",
      "Building a Python CLI Tool"
    ],
    "lessons": [
      [
        "Python is a readable, batteries-included language used everywhere from web backends (Django/Flask) to data science. You run scripts with python file.py; indentation defines blocks (no braces/semicolons). Zen of Python style: readability counts.",
        "print(\"Hello from Python\")\nname = \"Anna\"\nprint(f\"Hello, {name}!\")",
        "Expecting { } blocks and semicolons — Python uses indentation. Inconsistent indentation = IndentationError instantly."
      ],
      [
        "Variables need no declaration: x = 5 binds a name. Core types: int, float, str, bool, None. Type checking via type() or modern annotations (x: int = 5). Naming: snake_case.",
        "age: int = 21\nprice = 99.50\nactive = True\nprint(type(age))  # <class 'int'>",
        "Using camelCase habitually — Python convention (PEP8) is snake_case; linters will nag, and rightly."
      ],
      [
        "Strings: single/double quotes, f-strings for interpolation f\"{name} is {age}\", methods (upper, strip, split, join, replace), slicing s[2:5]. Strings immutable — methods return new strings. Triple-quoted strings for multiline.",
        "const s = \"  TechCollege  \"\nprint(s.strip().lower())\nprint(\",\".join([\"HTML\", \"CSS\"]))",
        "Forgetting that methods return new strings — call s.upper() and print(s) unchanged. Assign results."
      ],
      [
        "Lists are mutable sequences [1,2,3] with append/pop/indexing/slicing; tuples are immutable (1,2). Unpacking: a, b = pair. List methods: append, extend, remove, sort (in-place), index, count. Copy with list(x) or x[:].",
        "scores = [98, 87, 75]\nscores.append(100)\nfirst, *rest = scores\nprint(sorted(scores, reverse=True))",
        "-sharing list pitfalls (b = a shares!) — copy deliberately: b = a.copy()."
      ],
      [
        "Dicts map keys→values {\"name\": \"Anna\"}; access d[\"name\"] or .get(key, default); methods keys/values/items/update/pop. Dict comprehensions build transformed dicts. Insertion order preserved (3.7+).",
        "user = {\"name\": \"Anna\", \"age\": 21}\nuser[\"city\"] = \"Aarhus\"\nprint(user.get(\"email\", \"n/a\"))",
        "KeyError crashes from d[missing] — prefer .get with defaults for untrusted/optional keys."
      ],
      [
        "Conditionals: if/elif/else (no parentheses needed), comparison + and/or/not, truthiness (empty = falsy). Ternary expression: \"Adult\" if age >= 18 else \"Minor\". Match statement (3.10+) for value dispatch.",
        "if score >= 90:\n    grade = \"A\"\nelif score >= 60:\n    grade = \"Pass\"\nelse:\n    grade = \"Fail\"",
        "Using == for assignment or = for comparison — Python catches most, but = in conditions is always a bug (walrus := is the exception)."
      ],
      [
        "Loops: for item in xs (iteration protocol), for i in range(n) (or range(start, stop, step)), while with break/continue. enumerate gives index+value; zip walks pairs. Avoid range(len(xs)) when direct iteration works.",
        "for i, name in enumerate([\"Anna\", \"Bo\"]):\n    print(i, name)\ntotal = sum(range(1, 101))  # 5050",
        "Mutating a list while iterating it — skipped elements. Iterate a copy or build a new list."
      ],
      [
        "Functions: def name(params=default): with return; docstrings; *args/**kwargs; lambda for tiny expressions. Type hints (def add(a: int, b: int) -> int:) document and enable checkers (mypy). Pure functions first.",
        "def discount(price, pct=0.0):\n    \"\"\"Return price after pct discount.\"\"\"\n    return price * (1 - pct)",
        "Forgetting return (implicit None) — compute-and-print-None bugs. Functions return values; printing is the caller's job."
      ],
      [
        "Classes: class Course: with __init__(self, …) constructor, self for instance, methods, @property for computed attrs, inheritance for is-a. Dunder methods (__str__, __repr__, __eq__) customize behavior. Dataclasses (@dataclass) remove boilerplate.",
        "class Course:\n    def __init__(self, title):\n        self.title = title\n        self.lessons = []\n    def add(self, t): self.lessons.append(t)",
        "Forgetting self in method signatures — first arg IS the instance; missing self = confusing errors."
      ],
      [
        "Comprehensions transform collections in one line: [x*2 for x in xs if x > 0], {k: v for …}, generator expressions for lazy streams. Read left-to-right: output-for-each-if. Prefer comprehensions over manual loop+append for pure transforms.",
        "squares = [x*x for x in range(10) if x % 2 == 0]\nnames = {u[\"id\"]: u[\"name\"] for u in users}",
        "Unreadable mega-comprehensions with nested loops/conditions — break into steps when the one-liner hurts."
      ],
      [
        "Errors: try/except/else/finally; raise custom exceptions; with statements auto-close resources. Catch specific exceptions (ValueError, FileNotFoundError) — bare except: hides bugs. EAFP style: try it, handle it.",
        "try:\n    n = int(input(\"Number: \"))\nexcept ValueError:\n    n = 0",
        "Bare except: pass — every bug vanishes into silence. Catch narrowly, log or re-raise with context."
      ],
      [
        "Files: open(path) as f (context manager closes reliably), read/write, encodings (utf-8), JSON via json.load/dump. Pathlib for paths (Path(__file__).parent / \"data.json\"). Binary mode \"rb\" for bytes.",
        "import json\nwith open(\"courses.json\", encoding=\"utf-8\") as f:\n    data = json.load(f)",
        "open() without with / without encoding — leaked handles and locale-dependent mojibake. Always with + encoding."
      ],
      [
        "Modules: import math, from x import y, your own modules = .py files on sys.path. pip installs packages (PyPI): pip install requests. requirements.txt pins environments. Standard library is huge (pathlib, json, sqlite3, http) — check before installing.",
        "import json\nfrom datetime import date\nimport requests  # third-party via pip",
        "Installing conflicting global packages — use venvs (next lesson) and pin versions in requirements."
      ],
      [
        "Virtual environments isolate deps per project: python -m venv .venv, activate (.venv/Scripts/activate on Windows), pip freeze > requirements.txt. Never develop in global Python. pyproject.toml is the modern project standard (build/deps/tools).",
        "python -m venv .venv\n.venv\\Scripts\\activate   # Windows\npip install flask\npip freeze > requirements.txt",
        "Global pip installs polluting system Python — venv per project, requirements committed. Non-negotiable."
      ],
      [
        "A Python CLI: argparse for flags, pathlib/json for data, functions for logic, __main__ guard, type hints. Example coursework tracker: add/list/complete commands persisting JSON. Package with pyproject + entry points when ready.",
        "if __name__ == \"__main__\":\n    main()",
        "CLI logic all in module top-level — untestable imports. Guard with __main__, keep functions pure."
      ]
    ]
  },
  {
    "id": "csharp",
    "title": "C# Academy",
    "cat": "Languages",
    "icon": "♯",
    "color": "#5B21B6",
    "lvl": "Intermediate",
    "hours": 12,
    "desc": "C# and .NET fundamentals: types, classes, LINQ, async and modern C# 12 features.",
    "topics": [
      "Introduction to C# and .NET",
      "Setting Up the .NET SDK",
      "Types and Variables",
      "Classes and Objects",
      "Properties and Methods",
      "Collections and Generics",
      "LINQ",
      "Conditionals and Loops",
      "Methods and Parameters",
      "Exception Handling",
      "Async and Await",
      "Interfaces",
      "Records and Tuples",
      "Nullable Reference Types",
      "Building a Console Application"
    ],
    "lessons": [
      [
        "C# is a modern, type-safe language on .NET (cross-platform runtime). Programs compile to IL run by the CLR (JIT). Top-level statements (C# 9+) make small programs effortless; namespaces/classes organize large ones. NuGet is the package manager.",
        "Console.WriteLine(\"Hello from C#\");",
        "Expecting script-style runs without a project — dotnet new console creates the .csproj the build needs."
      ],
      [
        "Install the .NET SDK (dotnet.microsoft.com), verify dotnet --version, create with dotnet new console -o App. VS Code + C# Dev Kit or Visual Studio for IDEs. SDK includes compiler, SDK-style projects, hot reload.",
        "dotnet new console -o FlowApp\ncd FlowApp\ndotnet run",
        "Multiple SDKs confusing versions — pin via global.json in repos so teams/CI match."
      ],
      [
        "Strong static types: int, double, bool, string, char, decimal (money!), DateTime. var infers from initializer. Implicit/explicit conversion; Convert.ToInt32 for parsing. Nullables: int? for maybe-value.",
        "int age = 21;\ndecimal price = 99.50m;\nvar name = \"Anna\"; // string inferred\nint? score = null;",
        "double for money — binary float surprises (0.1+0.2). decimal (m suffix) for currency, always."
      ],
      [
        "Classes model entities: fields, constructors (primary constructors C#12), methods. Instantiation: new Course(\"HTML\"). Access modifiers (public/private/internal). Static members belong to the type, not instances.",
        "class Course {\n    public string Title;\n    public Course(string title) => Title = title;\n}\nvar c = new Course(\"HTML\");",
        "public fields exposed everywhere — encapsulate with properties (next lesson) and private fields."
      ],
      [
        "Properties wrap backing fields with get/set (auto-props { get; set; }, init-only for immutability), computed read-only props, expression-bodied members. Methods: parameters (in/out/ref/params), return values, overloads.",
        "class Course {\n    public string Title { get; init; }\n    public int Progress => Lessons.Count;\n}",
        "Logic-heavy property getters with side effects — keep getters cheap/predictable; do real work in methods."
      ],
      [
        "Collections: List<T> (dynamic array), Dictionary<K,V>, HashSet<T>, Queue/Stack. Generics (List<string>) are type-safe and fast. LINQ-ready IEnumerable<T> sequences. Arrays fixed-size T[]. foreach iteration standard.",
        "var scores = new List<int> { 98, 87, 75 };\nscores.Add(100);\nforeach (var s in scores) Console.WriteLine(s);",
        "ArrayList (non-generic) from old tutorials — always List<T> for type safety and speed."
      ],
      [
        "LINQ queries collections declaratively: Where/Select/OrderBy/GroupBy/Aggregate (method syntax) or query syntax. Deferred execution until enumerated. Learning curve pays off everywhere (.NET data code is LINQ-shaped).",
        "var top = scores.Where(s => s >= 90)\n                .Select(s => s * 2)\n                .OrderByDescending(s => s)\n                .ToList();",
        "Materializing with ToList() inside loops unnecessarily — deferred until needed; enumerate once, cache deliberately."
      ],
      [
        "Control flow: if/else, switch (patterns + ranges C# 8+), for/foreach/while/do-while, break/continue, ternary ?:. Pattern matching (is, switch expressions) is idiomatic modern C#.",
        "var label = score switch {\n    >= 90 => \"A\",\n    >= 60 => \"Pass\",\n    _ => \"Fail\"\n};",
        "Cascades of if/else on type/value checks — switch expressions pattern-match more readably and exhaustively."
      ],
      [
        "Methods: signatures (name, params, return), optional params, named arguments, overloads. Local functions, expression-bodied (=>) for one-liners. Async methods return Task/Task<T>. Extension methods add behavior to existing types.",
        "static int Discount(int price, double pct = 0)\n    => (int)(price * (1 - pct));",
        "Static-everything God classes — methods need homes (instances/services); static only for true utilities."
      ],
      [
        "Exceptions: try/catch/finally, throw, custom exception types, using declarations for IDisposable. Catch specific types; don't swallow. Guard clauses with ArgumentNullException.ThrowIfNull (.NET 6+).",
        "try { var n = int.Parse(\"abc\"); }\ncatch (FormatException) { Console.WriteLine(\"Not a number\"); }",
        "Bare catch-all with empty block — silent data loss. Catch specifically or log + rethrow."
      ],
      [
        "Async/await: async methods return Task; await suspends without blocking threads. ConfigureAwait(false) in libraries. IO-bound → async; CPU-bound → Task.Run. Deadlock avoidance: never .Result/.Wait() on async in UI contexts.",
        "async Task<List<Course>> LoadAsync() {\n    using var http = new HttpClient();\n    var json = await http.GetStringAsync(\"https://…\");\n    return JsonSerializer.Deserialize<List<Course>>(json)!;\n}",
        ".Result blocking = deadlocks/starvation classics. await end-to-end."
      ],
      [
        "Interfaces define contracts: IARepository, IDisposable, IEnumerable<T>. Implementations separate from usage (depend on abstractions). Dependency injection registers implementations (Microsoft.Extensions.DependencyInjection). Records/interfaces = testable design.",
        "interface ICourseRepository { Task<Course?> GetAsync(int id); }",
        "new-ing concrete classes everywhere inside business logic — untestable and rigid. Inject abstractions."
      ],
      [
        "Records: immutable value-semantics types (record Course(string Title, int Hours);) — auto equality/ToString/with-expressions. Positional records + tuples (string, int) lightweight pairs. Great for DTOs/messages.",
        "record Course(string Title, int Hours);\nvar c1 = new Course(\"HTML\", 6);\nvar c2 = c1 with { Hours = 8 }; // copy-modify",
        "Mutable classes for DTOs where equality-by-value matters — records model data honestly."
      ],
      [
        "Nullable reference types (enabled in modern templates): string? may be null; flow analysis warns on dereference. null-forgiving ! after checks. Nullable<T> value wrappers. The compiler tracks nullability — respect warnings, don't suppress reflexively.",
        "string? name = Console.ReadLine();\nif (name is null) name = \"friend\";\nConsole.WriteLine(name.ToUpper()); // safe after check",
        "! (null-forgiving) sprinkled to silence warnings — each one is a future NullReferenceException. Narrow properly."
      ],
      [
        "A console app end-to-end: dotnet new console, top-level program delegating to classes (CourseService with interfaces + LINQ), async JSON load, argument parsing, tests (xUnit). Structure: Program.cs (wiring) + Domain/ + Services/.",
        "// Program.cs (top-level)\nvar svc = new CourseService(repo);\nawait svc.PrintSummaryAsync();",
        "All logic in Program.cs top-level — fine for hello-world, untestable at scale. Separate domain/services."
      ]
    ]
  },
  {
    "id": "cpp",
    "title": "C++ Academy",
    "cat": "Languages",
    "icon": "➕",
    "color": "#1E3A8A",
    "lvl": "Advanced",
    "hours": 14,
    "desc": "Modern C++: values, pointers, RAII, STL containers, classes and templates.",
    "topics": [
      "Introduction to Modern C++",
      "Toolchain and Compilation",
      "Variables and Types",
      "Control Flow",
      "Functions",
      "Arrays and std::vector",
      "std::string",
      "Classes and Structs",
      "Pointers and References",
      "Memory and RAII",
      "STL Containers",
      "Iterators and Algorithms",
      "Templates",
      "Exceptions",
      "Building a C++ Program"
    ],
    "lessons": [
      [
        "C++ is a high-performance compiled language (systems, games, engines) with zero-cost abstractions: you pay only for what you use. Modern C++ (C++17/20) emphasizes RAII, value semantics, and the STL. Compiled to native machine code — no runtime.",
        "#include <iostream>\nint main() {\n    std::cout << \"Hello from C++\\n\";\n}",
        "Writing 1998-style C with classes (raw new/delete everywhere) — modern C++ has smart pointers/containers; use them."
      ],
      [
        "Toolchain: compiler (g++/clang/MSVC) + build system (CMake standard). g++ main.cpp -o app -std=c++20. IDEs (CLion/VS) wrap it. Link errors = missing definitions/libs; compile errors = types/includes. Headers (.h/.hpp) + .cpp split.",
        "g++ -std=c++20 -Wall -Wextra main.cpp -o app\n./app",
        "Compiling without warnings flags — -Wall -Wextra catches real bugs daily. Treat warnings as errors in CI."
      ],
      [
        "Types: int, double, float, bool, char, auto (deduction), const correctness. Literals (42, 3.14, 'a', \"text\", 42L). Size varies by platform — use fixed-width <cstdint> (int32_t) at boundaries. References/pointers next lessons.",
        "auto count = 42;\nconst double pi = 3.14159;\nint32_t score = 98;",
        "Magic raw numbers/sizes (int for file sizes) — use size_t for sizes/indexes, fixed-width at interfaces."
      ],
      [
        "Control flow: if/else (init-if C++17), switch, for/range-for, while/do-while, break/continue. Ternary ?: . Short-circuit &&/||. Brace init {} prevents narrowing surprises.",
        "if (score >= 60) {\n    std::cout << \"Pass\\n\";\n} else {\n    std::cout << \"Fail\\n\";\n}",
        "Missing braces on if bodies → dangling-else bugs. Always brace."
      ],
      [
        "Functions: declarations in headers, definitions in .cpp; parameters by value (cheap) / const& (expensive types) / & (mutate) / && (move). Return by value (move-optimized). Default args, overloads, inline (mostly compiler's call). Separate pure logic in headers/libs.",
        "int discount(int price, double pct = 0.0) {\n    return static_cast<int>(price * (1 - pct));\n}",
        "Passing std::string/std::vector by value everywhere — const& for reads, move semantics for transfers."
      ],
      [
        "Arrays: std::array<T,N> (fixed, value semantics) and std::vector<T> (dynamic — the default container). Bounds: [] unchecked, .at() checked (throws). Range-for iteration. vector growth/amortized O(1) push_back.",
        "std::vector<int> scores{98, 87, 75};\nscores.push_back(100);\nfor (int s : scores) std::cout << s << ' ';",
        "Raw C arrays (int a[3]) decaying to pointers — prefer std::array/std::vector with known size/algorithm support."
      ],
      [
        "std::string: owning text buffer with .size(), .substr(), find, append/+=, comparisons. string_view (C++17) non-owning read-only views — pass string_view for inputs, string for ownership. C-strings (.c_str()) only at C boundaries.",
        "std::string name = \"Anna\";\nstd::string msg = \"Hello, \" + name + \"!\";\nstd::cout << msg.substr(0, 5); // Hello",
        "Mixing owners/views confusingly (string_view of a dead temporary!) — views must outlive their use; own when storing."
      ],
      [
        "Classes/structs: members, constructors (member initializer lists), destructors, const methods, access specifiers. struct = public-by-default data; class = private-by-default design. Rule of 0/3/5 for special members — prefer compiler-generated with RAII members.",
        "struct Course {\n    std::string title;\n    int lessons = 0;\n    void addLesson() { ++lessons; }\n};",
        "Uninitialized members (garbage values) — in-class initializers (= 0) everywhere; constructors set invariants."
      ],
      [
        "Pointers hold addresses (int* p = &x; *p deref); references are aliases (int& r = x) — cannot rebind/null. Prefer references for required params, pointers for optional/nullable, smart pointers for ownership. nullptr over NULL/0.",
        "int score = 98;\nint& ref = score;  // alias\nint* ptr = &score; // maybe-null pointer\n*ptr = 100;        // score == 100",
        "Raw pointer null derefs — initialize, check, and prefer references/smart pointers; raw new/delete is a smell in modern code."
      ],
      [
        "Memory & RAII: resources (memory, files, locks) owned by objects whose destructors release them. std::unique_ptr (exclusive), std::shared_ptr (shared, use sparingly), std::make_unique. Scope exit = cleanup, even on exceptions/early returns. No manual delete.",
        "auto course = std::make_unique<Course>(\"HTML\");\n// ~Course runs automatically at scope exit",
        "delete/delete[] mismatches and double-frees — smart pointers make ownership unrepresentable-wrong."
      ],
      [
        "STL containers: vector/deque (sequence), map/unordered_map (dict), set/unordered_set, stack/queue/priority_queue. Choose by operations: random access → vector; lookup → unordered_map; ordered → map/set. Emplace, reserve, shrink pitfalls known.",
        "std::unordered_map<std::string, int> grades;\ngrades[\"Anna\"] = 98;\nauto it = grades.find(\"Anna\");",
        "Reaching for std::list (linked list) reflexively — cache-hostile; vector wins almost every real case."
      ],
      [
        "Iterators traverse containers (begin/end, const variants); algorithms (<algorithm>) operate generically: sort, find_if, accumulate, transform, remove_if. Ranges (C++20) pipeline readably. Pair iterators [first,last) everywhere — algorithms never mutate container size (erase-remove idiom).",
        "std::sort(scores.begin(), scores.end(), std::greater<>());\nauto top = std::find_if(scores.begin(), scores.end(),\n                        [](int s){ return s >= 90; });",
        "Manually indexing loops for transforms — algorithms express intent, parallelize (execution policies), and avoid off-by-ones."
      ],
      [
        "Templates: function/class templates parameterized by types (template<typename T> T max(T,T)) — compiled per instantiation. Concepts (C++20) constrain templates with readable errors. Variadics/fold expressions for advanced generics. Auto/decltype deduction interplay.",
        "template <typename T>\nT clamp(T v, T lo, T hi) {\n    return v < lo ? lo : (hi < v ? hi : v);\n}",
        "Template error avalanches without concepts — constrain with requires/concepts for human-readable diagnostics."
      ],
      [
        "Exceptions: throw/catch/try, RAII ensures cleanup during unwind, noexcept contracts, custom types deriving std::exception. Destructors must never throw. Performance-sensitive/domain code may prefer std::expected (C++23)/optional — know your codebase's policy.",
        "try {\n    int n = std::stoi(\"abc\");\n} catch (const std::invalid_argument&) {\n    std::cout << \"Not a number\\n\";\n}",
        "catch(...) everywhere swallowing — catch specifically, add context, decide: handle, translate, or propagate."
      ],
      [
        "A C++ program end-to-end: CMake project (cmake_minimum_required, add_executable, target_compile_features c++20), src/domain layers, tests (Catch2/GTest), warnings-as-errors, sanitizers (ASan/UBSan) in CI. Ship: ./build/app after cmake -B build && cmake --build build.",
        "cmake_minimum_required(VERSION 3.20)\nproject(FlowApp CXX)\nset(CMAKE_CXX_STANDARD 20)\nadd_executable(app src/main.cpp)",
        "One 3,000-line main.cpp — split headers/impl, libraries, tests from day one; refactor cost only grows."
      ]
    ]
  },
  {
    "id": "java",
    "title": "Java Academy",
    "cat": "Languages",
    "icon": "☕",
    "color": "#7C2D12",
    "lvl": "Intermediate",
    "hours": 12,
    "desc": "Java and the JVM: classes, collections, streams, exceptions, generics and modern Java features.",
    "topics": [
      "Introduction to Java and the JVM",
      "Setting Up the JDK",
      "Variables and Primitive Types",
      "Classes and Objects",
      "Methods and Constructors",
      "Arrays and Collections",
      "Control Flow",
      "String Handling",
      "Exception Handling",
      "Generics",
      "Streams and Lambdas",
      "Records and Sealed Types",
      "Files and IO",
      "Maven and Gradle",
      "Building a Java Application"
    ],
    "lessons": [
      [
        "Java compiles to bytecode run on the JVM (write once, run anywhere), with garbage collection and a vast ecosystem (Spring, Android). Modern Java (17/21 LTS) adds records, sealed types, pattern matching and virtual threads. Static typing + null pitfalls (Optional answers).",
        "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Hello from Java\");\n    }\n}",
        "NullPointerException as a lifestyle — Optional<T> for maybe-values; Objects.requireNonNull for params."
      ],
      [
        "Toolchain: JDK (17/21 LTS recommended), javac compile → java run, or Maven/Gradle builds. IDEs: IntelliJ IDEA (standard). Single-file source launch (java Main.java, JEP 330) handy for learning snippets.",
        "javac Main.java\njava Main\njava --version",
        "Mixing JDK versions across machines silently — pin toolchains in build files (Maven toolchain/Gradle)."
      ],
      [
        "Primitives: byte/short/int/long/float/double/char/boolean (8) vs wrapper classes (Integer…). Literals: 42, 3.14, 'a', 1_000_000 underscores. var (Java 10+) local inference. Casting rules explicit (long→int narrows, may overflow).",
        "int score = 98;\ndouble avg = 87.5;\nvar name = \"Anna\";\nlong big = 3_000_000_000L;",
        "int for big counts overflowing silently — long where counts/sizes can grow; underscores for readable literals."
      ],
      [
        "Classes: fields (encapsulated private + accessors), constructors, this, static members. Objects via new. Access: private/package/protected/public. Encapsulation: state private, behavior public — the Java way.",
        "class Course {\n    private String title;\n    private int lessons;\n    public Course(String title) { this.title = title; }\n    public void addLesson() { lessons++; }\n}",
        "Public mutable fields (class Course { public int x; }) — invariants unenforceable. Private + methods/accessors."
      ],
      [
        "Methods: signatures, parameters, returns, overloads (by param types), default/package access, static factories. Constructors chain via this(). Final params/fields immutability. Varargs (String... args).",
        "public static int discount(int price, double pct) {\n    return (int) (price * (1 - pct));\n}",
        "Constructors doing heavy IO/work — factories/services construct; constructors set invariants cheaply."
      ],
      [
        "Collections framework: List (ArrayList), Set (HashSet — uniqueness), Map (HashMap). Interfaces + implementations; generics List<String>. Arrays vs Lists (List preferred). equals/hashCode contract for Hash collections.",
        "List<Integer> scores = new ArrayList<>(List.of(98, 87, 75));\nscores.add(100);\nMap<String,Integer> grades = new HashMap<>();",
        "equals without hashCode (or vice versa) — HashMap/HashSet break mysteriously. Override both or use records."
      ],
      [
        "Control flow: if/else, switch (expressions + pattern matching modern), for/foreach enhanced, while/do, break/continue, ternary ?:. instanceof pattern matching (16+). Guard clauses return early.",
        "String label = switch (score) {\n    case 90 -> \"A\";\n    case 60 -> \"Pass\";\n    default -> \"Fail\";\n};",
        "Fallthrough switch bugs (missing break) — arrow switch (colonless) eliminates the class entirely. Prefer it."
      ],
      [
        "Strings immutable: String pool, concatenation (+ compiles to better code modern JDKs), text blocks \"\"\"…\"\"\" (15+), methods substring/equals/trim/toUpperCase. StringBuilder for loops. equals() not == for content (== is identity for objects).",
        "String s = \"  TechCollege \".trim().toLowerCase();\nboolean ok = s.equals(\"techcollege\");",
        "s += x in loops — quadratic copying. StringBuilder in hot loops; immutable returns assigned, always."
      ],
      [
        "Exceptions: checked (must handle/declare) vs unchecked (RuntimeException). try/catch/finally, try-with-resources (AutoCloseable), custom exceptions, Optional or Result patterns. Don't catch generic Exception to 'fix' compile errors.",
        "try (var reader = Files.newBufferedReader(path)) {\n    return reader.readLine();\n} catch (IOException e) {\n    throw new UncheckedIOException(e);\n}",
        "Empty catch blocks swallowing SQLExceptions — log/handle/rethrow with cause. Silent catches are production incidents queued."
      ],
      [
        "Generics: List<T>, bounds <T extends Number>, wildcards <? extends T> (producer) / <? super T> (consumer) — PECS rule. Erasure at runtime. Generic methods <T> T first(List<T>).",
        "static <T> T firstOrNull(List<T> xs) {\n    return xs.isEmpty() ? null : xs.get(0);\n}",
        "Raw types (List without <>) — unchecked warnings = type holes. Parameterize everything."
      ],
      [
        "Streams + lambdas: functional pipelines over collections (filter/map/reduce/collect), method references (Person::getName), Optional<T> chains. Parallel streams cautiously (common pool). Streams are single-use — rebuild per operation.",
        "var top = scores.stream()\n    .filter(s -> s >= 90)\n    .map(s -> s * 2)\n    .sorted(Comparator.reverseOrder())\n    .toList();",
        "Side-effecting lambdas mutating external state — streams want pure per-element functions; collectors handle aggregation."
      ],
      [
        "Records (16+): immutable data carriers record Point(int x, int y) {} — auto components/accessors/equals/hashCode/toString. Sealed interfaces/classes (17+) restrict subtypes for exhaustive switch. Pattern matching instanceof + switch completes the modern toolkit.",
        "record Course(String title, int hours) {}\nsealed interface Result permits Ok, Err {}\nrecord Ok(String data) implements Result {}\nrecord Err(String message) implements Result {}",
        "Boilerplate DTO classes with hand-written equals/hashCode/toString — records were invented to delete them."
      ],
      [
        "IO: java.io legacy + java.nio.file.Path/Files (modern): readString/writeString, walkFileTree, BufferedReader streams. try-with-resources closes. Charset explicit (UTF_8) — never platform-default encoding in 2026.",
        "String json = Files.readString(path, StandardCharsets.UTF_8);\nList<String> lines = Files.readAllLines(path);",
        "Unclosed streams leaking FDs — try-with-resources or Files conveniences, every time."
      ],
      [
        "Maven (pom.xml) vs Gradle (build.gradle): dependencies, plugins, lifecycle (compile/test/package), wrapper (mvnw/gradlew committed for reproducibility). Central repositories. Profiles for envs. Standard directory layout src/main/java.",
        "./mvnw -q compile exec:java -Dexec.mainClass=\"com.flow.Main\"",
        "IDE-only builds with no wrapper — teammates/CI can't reproduce. Wrapper + documented commands, always."
      ],
      [
        "A Java application: Maven project, packages by feature (com.flow.courses…), records for DTOs, streams for queries, Files/JSON IO, Optional for lookups, JUnit 5 tests, packaged jar (java -jar). Layer: main (wiring) → services → domain records.",
        "record Course(String title, int lessons) {}\nclass Main {\n    public static void main(String[] a) throws Exception {\n        var cs = List.of(new Course(\"HTML\", 15));\n        cs.forEach(c -> System.out.println(c.title()));\n    }\n}",
        "Default-package spaghetti (no packages) — structure by feature from the first commit; refactors don't scale in flat piles."
      ]
    ]
  },
  {
    "id": "php",
    "title": "PHP Academy",
    "cat": "Languages",
    "icon": "🐘",
    "color": "#312E81",
    "lvl": "Beginner",
    "hours": 10,
    "desc": "PHP for the web: syntax, arrays, forms, functions, classes, databases and modern PHP 8 features.",
    "topics": [
      "Introduction to PHP",
      "PHP Syntax and Tags",
      "Variables and Types",
      "Arrays",
      "Strings and Functions",
      "Conditionals and Loops",
      "Forms and superglobals",
      "Functions",
      "Classes and Objects",
      "Dates and Files",
      "Error Handling",
      "MySQL with PDO",
      "Sessions and Cookies",
      "Composer and Packages",
      "Building a PHP Website"
    ],
    "lessons": [
      [
        "PHP is a server-side scripting language powering much of the web (WordPress, Laravel, Symfony). Code runs on the server; the browser receives HTML. PHP 8.x is modern: typed properties, match, enums, named args. Files end .php, code inside <?php ?>.",
        "<?php\necho \"Hello from PHP\\n\";\n$name = \"Anna\";\necho \"Hello, $name!\";",
        "Expecting PHP to run in the browser like JS — it executes server-side only; view-source shows output, not code."
      ],
      [
        "Serve locally: php -S localhost:8000 (built-in server) or XAMPP/Laragon. <?php tags, statements end ;, comments // /* */ #. Output via echo/print. .php files processed per-request fresh (no persistent state except sessions/DB).",
        "php -S localhost:8000 index.php\n// browser: http://localhost:8000",
        "Editing files while server runs from wrong directory — php -S serves CWD; start it in the project root."
      ],
      [
        "Variables start with $ ($name), types are loose/dynamic (string/int/float/bool/null/array). Strict mode: declare(strict_types=1) for scalar type enforcement. Concatenation with . (dot), interpolation \"Hello $name\". Constants define().",
        "<?php declare(strict_types=1);\n$age = 21;\n$msg = \"Age: \" . $age; // dot concat\nconst MAX = 100;",
        "Loose comparisons (0 == 'foo' era traps, mostly fixed in PHP8) — use === where type matters; strict_types helps."
      ],
      [
        "Arrays are ordered maps: indexed [10,20], associative ['name'=>'Anna'], nested. count(), in_array, array_map/filter, foreach. Short syntax [ ]. Lists via destructuring [, $a] = …. JSON-ish structures native.",
        "$scores = [98, 87, 75];\n$scores[] = 100;\nforeach ($scores as $s) { echo \"$s \"; }",
        "isset vs empty confusion — isset checks exists-and-not-null; empty also falsy. Choose deliberately (null coalescing ?? helps)."
      ],
      [
        "Strings: single quotes literal, double quotes interpolate ($var, {$expr}), heredoc <<<END for multiline. Functions: strlen (bytes! use mb_strlen for UTF), strpos, str_replace, explode/implode, trim, sprintf, number_format. UTF-8: mb_* family.",
        "$s = \"  TechCollege  \";\necho trim(strtolower($s));\necho implode(\", \", [\"HTML\", \"CSS\"]);",
        "strlen() on Danish æøå counting bytes not chars — mb_strlen($s, 'UTF-8') for user-visible lengths."
      ],
      [
        "Control flow: if/elseif/else (note elseif spelling in PHP!), switch, ternary ?: (and ?? null-coalesce), foreach (with => for maps), for/while/do, break/continue, match (PHP8 expression). Alternative syntax : … endif; in templates.",
        "$grade = match (true) {\n    $score >= 90 => \"A\",\n    $score >= 60 => \"Pass\",\n    default => \"Fail\",\n};",
        "else if (two words) is valid but different — elseif is the idiom; also: if without braces in templates invites bugs. Always brace in logic files."
      ],
      [
        "Forms: <form method=\"post\"> → $_POST/$_GET superglobals (arrays). Validate/sanitize EVERYTHING (filter_input, htmlspecialchars on output — XSS!), CSRF tokens for state-changing forms. $_SERVER for request info. Files via $_FILES + move_uploaded_file with type/size checks.",
        "<?php\n$name = htmlspecialchars($_POST[\"name\"] ?? \"friend\");\necho \"Hello, $name\";",
        "Echoing raw $_POST into HTML — textbook XSS. Escape on output (htmlspecialchars), validate on input, token on posts."
      ],
      [
        "Functions: function name($a, $b = default): type { return …; } — typed params/returns (PHP8), named arguments f(pct: 0.1), arrow functions fn($x) => $x*2, variadics ...$args. Strict types make signatures contracts.",
        "function discount(int $price, float $pct = 0.0): int {\n    return (int) round($price * (1 - $pct));\n}\necho discount(200, pct: 0.1); // named arg",
        "Functions echoing + returning mixed responsibilities — return data; templates/caller output. Pure > grabby."
      ],
      [
        "Classes: class Course { public string $title; private int $lessons = 0; __construct, methods, visibility, static, inheritance extends, interfaces, traits. Constructor property promotion (PHP8): __construct(public string $title) {}. Enums (8.1).",
        "class Course {\n    private int $lessons = 0;\n    public function __construct(public string $title) {}\n    public function addLesson(): void { $this->lessons++; }\n}",
        "Public properties everywhere (no encapsulation) — private state + accessors/methods; promotion doesn't change that rule."
      ],
      [
        "Dates: DateTime/DateTimeImmutable, format('Y-m-d H:i'), strtotime/DateTimeImmutable::createFromFormat, DateInterval arithmetic, timezones (Europe/Copenhagen!). Files: file_get_contents/file_put_contents, fopen/fwrite with locks, JSON encode/decode (assoc true).",
        "$d = new DateTimeImmutable(\"now\", new DateTimeZone(\"Europe/Copenhagen\"));\necho $d->format(\"Y-m-d\");",
        "strtotime spaghetti + server-timezone bugs — DateTimeImmutable + explicit TZ + ISO storage in DB. Time is a domain, treat it like one."
      ],
      [
        "Errors: display_errors (dev) vs log_errors (prod), error_reporting, try/catch (Throwable), custom exceptions, error handlers (set_error_handler), null coalesce ?? and nullsafe ?-> (PHP8) prevent null chains disasters.",
        "try {\n    $data = json_decode(file_get_contents($f), true, 512, JSON_THROW_ON_ERROR);\n} catch (Throwable $e) { error_log($e->getMessage()); }",
        "die('DB error: ' . mysqli_error) leaking internals to users — generic user message, detailed logs server-side."
      ],
      [
        "MySQL via PDO (recommended): prepared statements (SQL-injection safe), transactions, fetch modes (FETCH_ASSOC), emulated prepares OFF. mysqli procedural is legacy. Schema-normalized tables, indexes on lookup columns. Never interpolate user input into SQL strings.",
        "$pdo = new PDO($dsn, $user, $pass, [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]);\n$stmt = $pdo->prepare(\"SELECT * FROM courses WHERE level = ?\");\n$stmt->execute([$level]);\n$rows = $stmt->fetchAll(PDO::FETCH_ASSOC);",
        "\"SELECT … WHERE id = $id\" with $_GET — injection in one line. Prepared statements, always, no exceptions."
      ],
      [
        "Sessions: session_start() (before output!), $_SESSION server-side storage, cookie carries id. Cookies: setcookie with httponly/secure/samesite options array. Session fixation/hijack defenses: regenerate id on login, validate UA/IP loosely. CLI has no sessions — web SAPI only.",
        "session_start();\n$_SESSION[\"user\"] = \"anna\";\nsetcookie(\"theme\", \"dark\", [\"expires\" => time()+86400, \"httponly\" => true, \"samesite\" => \"Lax\"]);",
        "session_start() after echo — 'headers already sent' fatal. Sessions/cookies first, output second."
      ],
      [
        "Composer: composer.json (require/require-dev, autoload PSR-4), composer.lock committed, vendor/ gitignored, packagist packages. autoload via vendor/autoload.php. Scripts section for common commands. PHP frameworks (Laravel/Symfony) ride on Composer.",
        "composer require monolog/monolog\n// composer.json: require + autoload psr-4 \"App\\\\\": \"src/\"",
        "Hand-downloading library zips into lib/ — dependency hell. Composer + lockfile + PSR-4 autoloading from day one."
      ],
      [
        "A PHP website: plain-PHP front controller (public/index.php router), templates with escaped output, PDO repository layer, session auth (hashed password_hash/password_verify), CSRF tokens, Composer autoloading, .env config, PHPUnit tests. Fly from php -S or any Apache/Nginx+PHP-FPM host.",
        "<?php declare(strict_types=1);\nrequire __DIR__ . \"/../vendor/autoload.php\";\n// route → controller → view (escaped) ",
        "One 2,000-line index.php mixing SQL, HTML and logic — structure it (front controller + layers) before mode grows teeth."
      ]
    ]
  },
  {
    "id": "sql",
    "title": "SQL Academy",
    "cat": "Languages",
    "icon": "🗄️",
    "color": "#713F12",
    "lvl": "Beginner",
    "hours": 10,
    "desc": "Relational databases and SQL: tables, queries, joins, aggregation, indexes and data design.",
    "topics": [
      "Introduction to Relational Databases",
      "Creating Tables",
      "Inserting and Updating Data",
      "SELECT Basics",
      "WHERE and Filtering",
      "Sorting and Limiting",
      "JOINs",
      "Aggregation and GROUP BY",
      "Subqueries",
      "Indexes",
      "Constraints and Keys",
      "Views",
      "Transactions",
      "Avoiding SQL Injection",
      "Designing a Database Schema"
    ],
    "lessons": [
      [
        "Relational databases store data in tables (rows/columns), queried declaratively with SQL — you describe WHAT, the engine decides HOW. Systems: PostgreSQL/MySQL (server), SQLite (embedded file). ACID guarantees make multi-step writes safe. The schema is your data contract.",
        "-- SQLite/Postgres/MySQL share core SQL:\nSELECT title FROM courses WHERE level = 'Beginner';",
        "Spreadsheets-as-databases (one giant table, duplicate rows) — normalize into related tables with keys (last lesson)."
      ],
      [
        "CREATE TABLE defines columns with types (INTEGER, TEXT, REAL, NUMERIC), constraints (NOT NULL, UNIQUE, CHECK, DEFAULT), PRIMARY KEY. Types enforce sanity; choose deliberately (TEXT ids vs INTEGER surrogate keys trade-offs). Migration tools version schemas.",
        "CREATE TABLE courses (\n  id INTEGER PRIMARY KEY,\n  title TEXT NOT NULL UNIQUE,\n  level TEXT NOT NULL DEFAULT 'Beginner'\n);",
        "Nullable-everything schemas — NULLs infect every query (three-valued logic). NOT NULL unless 'unknown' is a real state."
      ],
      [
        "INSERT INTO … VALUES (…, …) adds rows; multi-row inserts efficient. UPDATE … SET … WHERE … (WHERE mandatory discipline — unfiltered UPDATE rewrites the table!). DELETE FROM … WHERE … similar. RETURNING (Postgres/SQLite) yields affected rows.",
        "INSERT INTO courses (title, level) VALUES ('HTML', 'Beginner');\nUPDATE courses SET level = 'Advanced' WHERE id = 1;",
        "UPDATE/DELETE without WHERE — the most expensive typo in SQL history. Always preview with SELECT … WHERE first."
      ],
      [
        "SELECT col1, col2 / * FROM table — projection and rows. DISTINCT deduplicates. Aliases (AS). Expressions in select (price * 0.8 AS sale_price). Qualified names (courses.title) avoid ambiguity in joins.",
        "SELECT DISTINCT level FROM courses;\nSELECT title, hours * 60 AS minutes FROM courses;",
        "SELECT * in production code — column order/type changes break consumers silently. Name columns explicitly."
      ],
      [
        "WHERE filters rows with comparisons (=, <>, >, <), AND/OR/NOT, IN lists, BETWEEN, LIKE patterns (% wildcard), IS NULL (never = NULL — always IS NULL!). Parameters (?) bind safely instead of string interpolation (see injection lesson).",
        "SELECT * FROM courses\nWHERE level = 'Beginner' AND hours >= 5\n  AND title LIKE '%HTML%';",
        "WHERE deleted_at = NULL never matches — NULL comparisons need IS NULL. Classic silent-empty-result bug."
      ],
      [
        "ORDER BY cols (ASC/DESC) sorts; LIMIT n OFFSET m paginate. Stable pagination needs an ORDER BY with unique tiebreaker (id). Window functions (ROW_NUMBER) for top-N-per-group. Index-supported sorts are cheap; sorting huge unindexed sets is not.",
        "SELECT title, hours FROM courses\nORDER BY hours DESC, id ASC\nLIMIT 10 OFFSET 20;",
        "OFFSET pagination on million-row tables → O(n²) scans. Keyset pagination (WHERE id > ?) scales linearly."
      ],
      [
        "JOINs combine tables by keys: INNER (matches both), LEFT (all left + matches), RIGHT/FULL variants, CROSS (cartesian — careful!). ON condition links keys. Aggregate after join carefully (fan-out duplicates!). Self-joins for hierarchies (employees/managers).",
        "SELECT c.title, l.title AS lesson\nFROM courses c\nLEFT JOIN lessons l ON l.course_id = c.id;",
        "Accidental cartesian join (missing ON/WHERE link) — row explosion. Always verify row counts after joins."
      ],
      [
        "Aggregation: COUNT/SUM/AVG/MIN/MAX with GROUP BY groups and HAVING filters post-aggregation (WHERE filters pre). COUNT(*) vs COUNT(col) (NULLs). Rollups via GROUPING SETS/CUBE (advanced). Aggregates skip NULLs except COUNT(*).",
        "SELECT level, COUNT(*) AS n, AVG(hours) AS avg_h\nFROM courses\nGROUP BY level\nHAVING COUNT(*) >= 2;",
        "Filtering aggregates in WHERE (WHERE COUNT(*) > 1) — parser error teaches HAVING's job. WHERE=rows, HAVING=groups."
      ],
      [
        "Subqueries nest queries: IN (SELECT …), EXISTS (anti-join pattern), scalar subqueries in SELECT, derived tables in FROM. CTEs (WITH …) name subqueries readably — prefer CTEs for multi-step logic. Correlated vs uncorrelated performance differs wildly.",
        "WITH big AS (\n  SELECT course_id, COUNT(*) AS n FROM lessons GROUP BY course_id\n)\nSELECT c.title, b.n FROM courses c JOIN big b ON b.id = c.id;",
        "Deeply nested subqueries nobody can debug — CTEs with meaningful names decompose logic visibly."
      ],
      [
        "Indexes (B-tree default) make lookups/sorts fast at storage + write cost. CREATE INDEX on WHERE/JOIN/ORDER BY columns; composite indexes for multi-column filters (leftmost prefix rule!). EXPLAIN QUERY PLAN shows usage. Over-indexing slows writes — index queries, not tables.",
        "CREATE INDEX idx_lessons_course ON lessons(course_id);\nCREATE INDEX idx_courses_level_hours ON courses(level, hours);",
        "Indexing every column 'just in case' — write amplification + storage bloat. Profile queries, index hot paths."
      ],
      [
        "Constraints guard integrity: PRIMARY KEY (unique, not null), FOREIGN KEY … REFERENCES (with ON DELETE CASCADE/SET NULL/RESTRICT actions!), UNIQUE, CHECK (domain rules), NOT NULL, DEFAULTs. FKs declared = referential integrity enforced by the engine, not hope.",
        "CREATE TABLE lessons (\n  id INTEGER PRIMARY KEY,\n  course_id INTEGER NOT NULL REFERENCES courses(id) ON DELETE CASCADE,\n  title TEXT NOT NULL\n);",
        "Foreign keys assumed but not declared — orphan rows galore. Declare FKs; pick ON DELETE action consciously per relation."
      ],
      [
        "Views are saved SELECTs (virtual tables): encapsulate joins/logic, grant column-level access, simplify app queries. Materialized views (Postgres) cache results with REFRESH. Views don't store data (regular) — queries re-run; index the base tables.",
        "CREATE VIEW beginner_courses AS\nSELECT * FROM courses WHERE level = 'Beginner';",
        " expecting view writes to just work — updatable views have strict rules; usually query through views, write to tables."
      ],
      [
        "Transactions group statements atomically: BEGIN; … COMMIT; / ROLLBACK on error. Isolation levels trade consistency vs concurrency (READ COMMITTED default sane). Savepoints for partial rollbacks. Long transactions lock — keep them short, do I/O outside.",
        "BEGIN;\nUPDATE accounts SET balance = balance - 100 WHERE id = 1;\nUPDATE accounts SET balance = balance + 100 WHERE id = 2;\nCOMMIT; -- both or neither",
        "Multi-statement writes without transactions — crash mid-way = money created/destroyed. BEGIN/COMMIT habit."
      ],
      [
        "SQL injection: user input concatenated into SQL lets attackers rewrite queries (' OR 1=1 --). Defense: parameterized queries/prepared statements EVERYWHERE (placeholders ?/$1), ORM query builders, least-privilege DB users, input validation as second layer (not the fix). Parameterization is non-negotiable.",
        "-- UNSAFE: \"SELECT * FROM users WHERE id = \" + req.query.id\n-- SAFE (parameterized):\nSELECT * FROM users WHERE id = ?;  -- bind id as parameter",
        "Escaping quotes manually and calling it safe — bypassable. Parameters make data structurally incapable of becoming code."
      ],
      [
        "Schema design: identify entities/relationships, normalize (1NF→3NF: atomic values, no transitive deps), assign surrogate PKs, declare FKs with delete actions, add UNIQUE/CHECK domain rules, index access paths, denormalize ONLY with measured reason (counters/caches with maintenance plan). ERD first, CREATE TABLE second.",
        "users(id PK, email UNIQUE, name)\ncourses(id PK, title, level)\nenrollments(user_id FK, course_id FK, PK(user_id, course_id))",
        "Designing tables from screens instead of entities — screens change, domains endure. Model the domain, screens follow."
      ]
    ]
  },
  {
    "id": "nodejs",
    "title": "Node.js Academy",
    "cat": "Languages",
    "icon": "🟩",
    "color": "#14532D",
    "lvl": "Intermediate",
    "hours": 10,
    "desc": "Backend JavaScript with Node: modules, HTTP APIs, files, events, streams and building servers (pairs with Express).",
    "topics": [
      "Introduction to Node.js",
      "Modules: CommonJS and ESM",
      "The Event Loop",
      "Working with Files",
      "HTTP Servers",
      "Routing by Hand",
      "JSON APIs",
      "Streams and Buffers",
      "Events and EventEmitter",
      "Environment and Config",
      "Testing Node Code",
      "Processes and CLI Tools",
      "Error Handling Patterns",
      "Performance Basics",
      "Building a Node API Server"
    ],
    "lessons": [
      [
        "Node.js is Chrome's V8 JavaScript engine + APIs for servers/CLIs (libuv async I/O). One language full-stack. Non-blocking async suits I/O-bound servers; CPU-bound work needs worker_threads/clusters. Globals differ: process/Buffer/__dirname — no window/document.",
        "console.log(process.version); // v20.x\nconsole.log(process.platform);",
        "Blocking the loop with crypto/sync reads in servers — every user's request waits. Async APIs + worker pools for CPU."
      ],
      [
        "Modules: ESM (import/export, \"type\":\"module\") is modern Node default; CommonJS (require/module.exports) legacy widespread. Interop: ESM can import CJS; CJS cannot import ESM (mostly). package.json controls per-package. Node ≥20 executes TS natively-ish (type stripping) — check version.",
        "// ESM (modern default)\nimport { readFile } from \"node:fs/promises\";\nexport const VERSION = \"1.0\";",
        "Mixing require/import randomly breaking at runtime — pick ESM for new projects; know the interop rules."
      ],
      [
        "Event loop phases (timers → I/O → prepare → poll → check → close) with microtask queue (Promises) draining between. setImmediate vs setTimeout(0) nuances. Rule: never block the loop; chunk CPU work; understand nextTick starvation.",
        "setTimeout(() => console.log(\"timer\"), 0);\nPromise.resolve().then(() => console.log(\"microtask\"));\nconsole.log(\"sync first\");\n// order: sync first → microtask → timer",
        "CPU-heavy loops freezing all requests — the loop IS the server. Offload to workers/coroutines."
      ],
      [
        "fs APIs: node:fs/promises (readFile/writeFile/mkdir/readdir/stat), path joins (path.join/resolve), streams for large files. Sync variants only for CLI/boot. Errors carry .code (ENOENT). Atomic writes: temp+rename. Watch out: ESM __dirname needs fileURLToPath.",
        "import { readFile, writeFile } from \"node:fs/promises\";\nconst txt = await readFile(\"data.json\", \"utf8\");\nawait writeFile(\"out.json\", JSON.stringify({ ok: true }));",
        "readFileSync in request handlers (freeze!) and string-concat paths (portability!) — promises + path.join always."
      ],
      [
        "http.createServer basics: req (method/url/headers stream), res.writeHead/end, listen(port)._url parsing (new URL(req.url, base)), body collection (async iteration chunks), status codes. Frameworks (Express/Fastify) add routing niceties — learn raw once (pair with Express Academy).",
        "import { createServer } from \"node:http\";\nconst server = createServer((req, res) => {\n  res.writeHead(200, { \"Content-Type\": \"application/json\" });\n  res.end(JSON.stringify({ method: req.method, url: req.url }));\n});\nserver.listen(3001);",
        "Forgetting res.end() — hanging sockets until timeouts. Every path ends (or streams-close) the response."
      ],
      [
        "Hand-routing: switch/if on method+pathname, regex/param extraction (URL pattern matching), 404 fallthrough, method table per path. Tedious but instructive: you feel WHY frameworks exist. Keep a route table to avoid spaghetti ifs.",
        "const routes = {\n  \"GET /api/courses\": listCourses,\n  \"POST /api/courses\": createCourse,\n};\nconst handler = routes[req.method + \" \" + pathname] ?? notFound;",
        "Nested if(method)if(path)if(query) pyramids — a lookup table reads top-down and audits cleanly."
      ],
      [
        "JSON APIs by hand: collect body (size-limit!), JSON.parse with try/catch (400 on malformed), validate shape (manual/Zod), in-memory store → DB later, consistent {error} envelope, proper statuses (201/204/404/400). CORS headers for browsers.",
        "let raw = \"\";\nfor await (const chunk of req) { raw += chunk; if (raw.length > 1e6) break; }\nconst body = JSON.parse(raw || \"{}\");",
        "Unbounded body buffers — one huge POST OOMs the process. Cap size, stream, timeout."
      ],
      [
        "Streams/buffers: Buffer is bytes (network/files); streams flow (pipe, pipeline()) with backpressure respect. createReadStream.pipe(createWriteStream) for big files (constant memory). Text decoding: StringDecoder or setEncoding for multibyte safety.",
        "import { pipeline } from \"node:stream/promises\";\nimport { createReadStream, createWriteStream } from \"node:fs\";\nawait pipeline(createReadStream(\"big.log\"), createWriteStream(\"copy.log\"));",
        "Concatenating chunks as strings splitting multibyte UTF-8 — use setEncoding('utf8')/Buffer.concat + .toString() at the end."
      ],
      [
        "Events: EventEmitter (on/once/emit/off) powers streams/process/http. Node>10 listener-warn threshold (leak detector!). Unhandled 'error' events THROW — always attach error handlers to streams/emitters. AsyncLocalStorage for request context (frameworks abstract it).",
        "import { EventEmitter } from \"node:events\";\nconst bus = new EventEmitter();\nbus.on(\"lesson:done\", ({ id }) => console.log(\"done\", id));\nbus.emit(\"lesson:done\", { id: 1 });",
        "Emitting 'error' with no listener — process crash by design. Error listeners are part of the API contract; add them."
      ],
      [
        "Config: process.env (PORT, NODE_ENV, secrets), --env-file (Node 20+ built-in dotenv), validated at boot, .env never committed, .env.example documents keys. process.argv parsing for CLIs (util.parseArgs built-in!). Exit codes matter for scripts/CI.",
        "import { parseArgs } from \"node:util\";\nconst { values } = parseArgs({ options: { port: { type: \"string\", default: \"3001\" } } });",
        "process.env used mid-code scattered — load+validate once at boot into a config object; fail fast on missing secrets."
      ],
      [
        "Testing Node: node:test + node:assert built-in (zero deps), Vitest/Jest for larger suites, supertest for HTTP layers, testcontainers for DB integration. Unit-test pure logic, contract-test routes. node --test discovers *.test.js.",
        "import { test } from \"node:test\";\nimport assert from \"node:assert/strict\";\ntest(\"discount math\", () => {\n  assert.equal(Math.round(200 * 0.9), 180);\n});",
        "Testing only via manual curl — regressions sneak in. Automated suites in CI from the first endpoint."
      ],
      [
        "Processes & CLIs: shebang #!/usr/bin/env node + chmod +x, child_process (spawn/execFile — never shell-inject user input!), cluster/worker_threads for multicore, PM2/systemd in prod or containers. Signals: handle SIGTERM gracefully (drain, close DB, exit).",
        "#!/usr/bin/env node\nimport { spawn } from \"node:child_process\";\nconst ls = spawn(\"ls\", [\"-la\"]); // args array, no shell string",
        "exec(`ls ${userInput}`) — command injection. spawn with argv arrays; validate inputs; least privilege."
      ],
      [
        "Error patterns: throw typed errors, async try/catch → next(err)/500-envelope, process.on('unhandledRejection') logging (fix the cause, don't mask), domain errors vs infra errors. Retry transient failures with backoff+jitter. Fail fast in dev, degrade in prod.",
        "try { await risky(); }\ncatch (err) {\n  console.error(err);\n  process.exitCode = 1;\n}",
        "Swallowing errors with empty catch and '(continue)' — silent corruption. Log, translate, or propagate — explicitly."
      ],
      [
        "Performance: profile (--cpu-prof, clinic/heavy lifting later), avoid sync I/O hot paths, keep responses streaming, connection pooling (DB/http agents), gzip at proxy/framework, cache static, measure event-loop lag (perf_hooks monitorEventLoopDelay). Bottlenecks first, micro-opts last.",
        "import { monitorEventLoopDelay } from \"node:perf_hooks\";\nconst h = monitorEventLoopDelay({ resolution: 20 });\nh.enable(); // sample h.mean/p95 regularly",
        "Premature micro-optimization while sync fs + no pooling dominate — profile end-to-end request paths first."
      ],
      [
        "A Node API server by hand: ESM project, route table + helpers (json body, errors), in-memory→JSON-file store (atomic writes), env config via --env-file, node:test suite with fetch against ephemeral port, graceful SIGTERM shutdown, README curl examples. Then graduate to Express (next academy).",
        "// server.js sketch:\nconst server = createServer(router);\nserver.listen(cfg.port, () => console.log(\"listening\", cfg.port));",
        "Hand-rolled server hardening skipped (no limits/timeouts) — production needs caps on body size, timeouts, and rate limits; frameworks bundle these."
      ]
    ]
  },
  {
    "id": "json",
    "title": "JSON Academy",
    "cat": "Languages",
    "icon": "{ }",
    "color": "#854D0E",
    "lvl": "Beginner",
    "hours": 5,
    "desc": "JSON deeply: syntax rules, parsing, stringifying, schemas, APIs, storage and common pitfalls.",
    "topics": [
      "Introduction to JSON",
      "JSON Syntax Rules",
      "Objects and Arrays",
      "Strings, Numbers, Booleans and Null",
      "Parsing with JSON.parse",
      "Stringifying with JSON.stringify",
      "JSON in APIs",
      "JSON Files and Storage",
      "Revivers and Replacers",
      "Dates and Special Values",
      "JSON Schema Basics",
      "Pretty Printing and Debugging",
      "Common JSON Mistakes",
      "JSON vs YAML and XML",
      "Working with JSON Data"
    ],
    "lessons": [
      [
        "JSON (JavaScript Object Notation) is a text format for structured data — language-agnostic, human-readable, the web's default. Born from JS object literals, now universal (APIs, config, storage). Data only: no functions, comments, or undefined.",
        "{\n  \"title\": \"HTML Academy\",\n  \"lessons\": 15,\n  \"free\": true\n}",
        "Writing JS (comments/trailing commas/single quotes) and calling it JSON — parsers reject it. JSON is stricter than JS literals."
      ],
      [
        "Syntax rules: double-quoted keys/strings ONLY, values: object/array/string/number/true/false/null, commas between items, colons after keys, proper nesting/braces. Numbers: decimal/exponent, no leading +, no NaN/Infinity, no octal. Whitespace free.",
        "{\"a\": 1, \"b\": [true, null, \"x\"]}",
        "Trailing commas ({‘a’:1,}) — valid JS, INVALID JSON. Lint JSON strictly; APIs will 400 you."
      ],
      [
        "Objects are key/value maps (unordered conceptually); arrays ordered lists. Nest freely. Duplicate keys: last wins (avoid!). Keys should be strings always (numbers become strings). Deep nesting is legal but readability/checks suffer — flatten APIs sensibly.",
        "{\n  \"course\": { \"id\": 1, \"title\": \"CSS\" },\n  \"tags\": [\"styling\", \"grid\"]\n}",
        "Expecting key order guarantees across systems — treat objects as unordered maps; arrays for order."
      ],
      [
        "Scalars: strings (escapes \\\", \\n, \\uXXXX), numbers (IEEE754 doubles — integers >2^53 lose precision! use strings for big IDs), booleans true/false lowercase, null = intentional absence (vs missing key — distinct!).",
        "{\"id\": \"9007199254740993\", \"score\": 98.5, \"passed\": true, \"note\": null}",
        "JSON numbers for 64-bit IDs — precision silently corrupts. String-encode big integers (APIs do this for a reason)."
      ],
      [
        "JSON.parse(text) converts text → JS values (objects appear as plain objects). Throws SyntaxError on invalid input — wrap in try/catch for untrusted text. Reviver function walks keys bottom-up transforming values (dates!). Parses numbers as doubles (precision lesson above).",
        "const data = JSON.parse(raw, (k, v) =>\n  k === \"createdAt\" ? new Date(v) : v);",
        "JSON.parse on empty/null-ish storage — guard + catch. One corrupt blob shouldn't white-screen the app."
      ],
      [
        "JSON.stringify(value[, replacer][, space]) → text. Omits undefined/functions/symbols (→ missing keys in objects, null in arrays!), converts Dates via toJSON(), throws on circular refs/BigInt. Space param pretty-prints (2 spaces standard). Key order = insertion order.",
        "JSON.stringify({ a: 1, b: undefined }, null, 2);\n// -> { \"a\": 1 }   (b dropped!)",
        "Losing data silently to undefined-dropping — audit payloads; stringify replacers can whitelist keys explicitly."
      ],
      [
        "APIs speak JSON: requests (Content-Type: application/json + stringified body), responses (res.json() parses), error envelopes by convention. Pretty vs minified is bandwidth choice. Version payloads; additive changes (new fields) are safe, removals/renames break consumers.",
        "const res = await fetch(\"/api/courses\", {\n  method: \"POST\",\n  headers: { \"Content-Type\": \"application/json\" },\n  body: JSON.stringify({ title: \"CSS\" }),\n});",
        "Assuming response JSON matches docs forever — validate contracts (schemas), tolerate additive drift with optional chaining."
      ],
      [
        "Storage: localStorage/IndexedDB/files hold JSON text. Files: .json extension, UTF-8 encoding, pretty-print for diffs (git), atomic writes. Config files (package.json/tsconfig) are JSON-with-comments exceptions (JSONC) — know which parser your tool uses.",
        "await fs.writeFile(\"data.json\", JSON.stringify(data, null, 2), \"utf8\");",
        "Minified one-line JSON in git — diffs become unreadable. Pretty-print committed JSON."
      ],
      [
        "Revivers (parse 2nd arg): (key, value) bottom-up — revive Dates, Maps, class instances, validate/coerce types at the boundary. Replacers (stringify 2nd arg): array whitelist or function filter/transform (Dates→ISO via toJSON anyway, strip secrets!). Circular-safe via replacer filtering.",
        "const safe = JSON.stringify(user, [\"id\", \"name\", \"email\"]); // whitelist",
        "Stringifying class instances expecting methods to persist — JSON stores data fields only. Rehydrate via constructors/revivers."
      ],
      [
        "Dates & specials: JSON has no Date — ISO 8601 strings (‘2026-03-01T12:00:00Z’) by convention; parse/revive to Date deliberately. undefined missing, NaN/Infinity → null on stringify (data corruption!), BigInt unsupported (string-encode), functions dropped.",
        "{\"createdAt\": \"2026-03-01T12:00:00.000Z\", \"score\": null}",
        "NaN silently becoming null in payloads — validate numbers before stringifying; failures should be loud in dev."
      ],
      [
        "JSON Schema validates structure: {type, required, properties, items, minimum, enum, format…}. Ajv (JS) / pydantic (Python) enforce at boundaries (API in/out, storage load). Schema first = contract tests for free. Draft 2020-12 current.",
        "{\n  \"$schema\": \"https://json-schema.org/draft/2020-12/schema\",\n  \"type\": \"object\",\n  \"required\": [\"title\"],\n  \"properties\": { \"title\": { \"type\": \"string\" } }\n}",
        "Hand-checking payloads with if-chains scattered — schemas centralize rules and generate errors/docs."
      ],
      [
        "Pretty printing: JSON.stringify(x, null, 2) for humans; JSONLint/devtools formatters for inspection; canonical key sorting for hashing/signatures (JCS). diff-friendly formatting (2-space, trailing newline) keeps reviews sane.",
        "JSON.stringify(data, null, 2) + \"\\n\"",
        "Hand-editing JSON without re-validating — run it through a parser/linter before commit; trailing commas breed."
      ],
      [
        "Common mistakes digest: single quotes, trailing commas, unquoted keys, comments, = NULL vs null, undefined values, circular refs crashing stringify, precision-truncated big IDs, NaN→null, BOM/encoding surprises, duplicate keys, assuming order, parsing untrusted text without try/catch.",
        "// invalid JSON (all too common):\n{ 'a': 1, }  // single quotes + trailing comma",
        "Every item above has broken a real production deploy — validate with a strict parser in CI for committed JSON."
      ],
      [
        "JSON vs YAML vs XML: JSON = APIs/data exchange (strict, tooling everywhere); YAML = config/human-edited (comments, anchors — whitespace-sensitive gotchas, security history with loaders); XML = legacy enterprise/documents (namespaces, verbosity). Choose by consumer: machines→JSON, humans-editing→YAML carefully, legacy→XML.",
        "# YAML config (beware anchors/types):\ndatabase:\n  host: localhost\n  port: 5432",
        "YAML 'Norway problem' (no→false in YAML 1.1!) — quote ambiguous scalars; parse with safe loaders only."
      ],
      [
        "Working with JSON data workflows: fetch→parse→validate(schema)→map to domain→render; domain→stringify→validate→send/store. Transform pipelines (map/filter) over parsed arrays. Round-trip tests (parse(stringify(x)) ≈ x) catch losses. Tools: jq for CLI JSON wrangling.",
        "jq '.[] | select(.level==\"Beginner\") | .title' courses.json",
        "String-surgery on JSON (regex-replace fields) — always parse → transform → stringify structurally."
      ]
    ]
  },
  {
    "id": "bash",
    "title": "Bash and Shell Academy",
    "cat": "Languages",
    "icon": "🐚",
    "color": "#065F46",
    "lvl": "Beginner",
    "hours": 8,
    "desc": "Terminal fluency: commands, scripting, pipes, Git workflows and automation on Linux/macOS/WSL.",
    "topics": [
      "Introduction to the Shell",
      "Navigating the Filesystem",
      "Essential Commands",
      "Pipes and Redirection",
      "Variables and Quoting",
      "Conditions and Loops",
      "Functions and Scripts",
      "Text Processing: grep, sed, awk",
      "Permissions and Ownership",
      "Processes and Jobs",
      "Git from the Command Line",
      "SSH Basics",
      "Automation and Cron",
      "Shell Best Practices",
      "Building a CLI Utility"
    ],
    "lessons": [
      [
        "The shell (bash/zsh) is a command interpreter and scripting language: you type commands, it runs programs, gluing them with pipes/files. Terminal = window to the shell. GUIs point-and-click; shells compose/script/automate — that's the superpower. Windows devs: Git Bash/WSL2.",
        "echo \"Hello from bash\"\npwd; ls -la",
        "Fearing the terminal — start with pwd/ls/cd and grow. Every GUI operation has a scriptable equivalent."
      ],
      [
        "Navigation: pwd (where am I), cd dir (../ home ~), ls -la, tree view, pushd/popd stacks. Absolute vs relative paths. Tab completion is your accelerator — learn it immediately. Create dirs mkdir -p (parents, no error if exists).",
        "cd ~/projects/flow-app\nmkdir -p src/features\nls -la",
        "cd-ing by memory typos — Tab-complete paths; cd - returns to previous dir; ~ is home, always."
      ],
      [
        "Essentials: cp/mv/rm (rm -rf caution!), touch, cat/less/head/tail, wc, find, xargs, du/df, which/command -v. man <cmd> / --help docs. Exit codes ($?) — 0 success; scripts branch on them. `history` + Ctrl+R reverse-search recall commands.",
        "grep -rn \"useState\" src/ | head -20\nfind . -name \"*.test.*\" -delete",
        "rm -rf / (and typos near it) — echo the command/variables before destructive rm; trash-cli exists for a reason."
      ],
      [
        "Pipes/redirection: cmd1 | cmd2 chains stdout→stdin; >, >>, 2>, 2>&1, /dev/null; here-docs <<EOF; process substitution <(…). Compose tools Unix-style: one job per command. tee splits output (log + view).",
        "cat access.log | grep \"POST\" | wc -l\ncommand > out.txt 2>&1",
        "Losing stderr (errors invisible) — 2>&1 merges streams for logs; forgetting it = silent failures in scripts."
      ],
      [
        "Variables: NAME=value (no spaces around = !), $NAME/${NAME}, positional $@ $* $1 $#, env vars export, quoting: \"double\" expands, 'single' literal, backticks/$() command substitution. Arrays (bash): arr=(a b), ${arr[@]}. Defaults ${x:-def}, length ${#x}.",
        "NAME=\"Anna\"\necho \"Hello, ${NAME:-friend}\"\nFILES=(*.md); echo \"count: ${#FILES[@]}\"",
        "NAME = value with spaces (runs 'NAME' command!) and unquoted $vars splitting/globbing — quote \"$VAR\" religiously."
      ],
      [
        "Control flow in scripts: if [ … ]/[[ … ]] (test brackets), case, for x in …, while, until. [[ ]] preferred (pattern ops, no splitting). (( )) arithmetic. set -euo pipefail hygiene. Conditionals on exit codes: cmd && echo ok || echo fail.",
        "if [[ -f \".env\" ]]; then\n  echo \"env present\"\nfi",
        "[ ] spacing: [ -f file ] needs spaces inside brackets — [ -f file] is a syntax error factory. [[ ]] forgives more."
      ],
      [
        "Functions and scripts: #!/usr/bin/env bash shebang, # comments, functions with local vars, args, exit codes, set -euo pipefail, trap for cleanup, main ‘$@’ pattern. chmod +x to execute. Make scripts idempotent + dry-run flags for destructive ops.",
        "#!/usr/bin/env bash\nset -euo pipefail\nbuild() { local dir=\"$1\"; (cd \"$dir\" && npm run build); }\nbuild \"$1\"",
        "Scripts that half-fail leaving messes — set -euo pipefail + trap cleanup + idempotent steps."
      ],
      [
        "Text processing: grep (pattern search, -r -i -n -E), sed (stream edit s/old/new/g), awk (column logic BEGIN/END, $1 $2), cut, sort/uniq, tr, jq for JSON (not regex!). Combine: grep|awk|sort|uniq -c for log analysis. Perl for heavy regex edits.",
        "awk '{print $NF}' access.log | sort | uniq -c | sort -nr | head\njq -r '.[] | select(.level==\"Beginner\") | .id' courses.json",
        "Parsing JSON with grep/awk — jq or python exists. Structured data gets structured tools."
      ],
      [
        "Permissions: chmod (ugo+rwx octal 755/644), chown, sudo caution, umask defaults, executables (+x), setuid dangers. Ownership user/group/other. ls -l decoding (drwxr-xr-x). SSH keys 600. Read-only mounts fail writes mysteriously — check perms first when 'permission denied'.",
        "chmod 600 ~/.ssh/id_ed25519\nchmod +x scripts/deploy.sh\nls -ld /var/www",
        "chmod 777 as a fix — world-writable is a security hole, not a fix. Least privilege: 600 keys, 644 files, 755 dirs."
      ],
      [
        "Processes/jobs: ps aux, top/htop, kill/kill -9 (TERM then KILL), jobs/fg/bg, nohup & disown, Ctrl+C/Z, timeout, pkill/pgrep. Background long tasks with & and logs. Zombie processes hint parent bugs.",
        "sleep 100 &\njobs\nfg %1\npkill -f \"node server\"",
        "kill -9 first (SIGKILL can't cleanup; corruption risk) — SIGTERM (kill) lets processes shut down cleanly; -9 is last resort."
      ],
      [
        "Git CLI essentials: status/add/commit/log --oneline -20/diff/branch/checkout -b/merge/rebase, stash (pop), reset --soft/--hard (danger), blame, bisect (find bad commit), remote operations. Aliases in ~/.bashrc (gco, gst). Commit early/often with why-messages.",
        "git status && git diff\ngit log --oneline -15\ngit stash push -m \"wip quiz\"",
        "git reset --hard / push --force on shared branches — rewrite amnesia for the team. Rebase own branches; force only with care."
      ],
      [
        "SSH: ssh user@host, keygen -t ed25519, ssh-copy-id, ~/.ssh/config hosts, scp/sftp transfers, agent forwarding (careful), port forwarding (-L/-R tunnels into dev servers/DBs), known_hosts verification (never auto-ignore MITM prompts).",
        "ssh -i ~/.ssh/id_ed25519 deploy@server.example.com\nssh -L 5433:localhost:5432 db-host",
        "Private keys in repos / 644 key perms (ssh refuses — by design). 600 perms, agent-loaded, hardware-backed where possible."
      ],
      [
        "Automation: cron (crontab -e, schedules, logs!), systemd timers, CI scripts, Makefiles, watch loops. Cron env is minimal (PATH!) — absolute paths in cron jobs. Idempotency + logging + locking (flock) for overlapping runs. Test scripts manually before scheduling.",
        "# every day 03:00 cleanup (cron):\n0 3 * * * /usr/bin/flock -n /tmp/clean.lock /home/me/scripts/clean.sh >> ~/logs/clean.log 2>&1",
        "Cron failing silently (wrong PATH, no logs) — absolute paths + redirect output to logs, always test with `crontab` env in mind."
      ],
      [
        "Best practices: quote variables, [[ ]] over [ ], set -euo pipefail, shellcheck linting, meaningful names, small composable commands, avoid ls|while parsing, functions over copy-paste, comments for WHY, test with bash -x traces (set -x) when stuck.",
        "# lint: shellcheck deploy.sh\nset -euo pipefail",
        "Unquoted expansions + ls-parsing + no error handling = fragile scripts that eat data at 3am. Lint + quote + fail fast."
      ],
      [
        "Build a CLI utility end-to-end: arg parsing (while/case + --help), config via env/flags, logging to stderr (stdout stays data-pure!), exit codes, --dry-run, tests (bats/shunit2), man/help text, version flag. Example: course-progress reporter reading JSON with jq.",
        "#!/usr/bin/env bash\nset -euo pipefail\nlog() { printf '%s\\n' \"$*\" >&2; }  # stderr logging\nmain \"$@\";",
        "Printing logs to stdout breaking pipes/consumers — diagnostics to stderr, data to stdout. Unix law."
      ]
    ]
  }
];
