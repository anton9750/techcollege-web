import type { Course } from '../types';

/** Courses ported from the original data2.js — [definition, code, mistake] per lesson. */
export const coursesB: Course[] = [
  {
    "id": "scss",
    "title": "Complete SCSS Academy",
    "cat": "SCSS and Sass",
    "icon": "💅",
    "color": "#9D174D",
    "lvl": "Intermediate",
    "hours": 8,
    "desc": "Variables, nesting, mixins, modules and design-token architecture for maintainable stylesheets.",
    "topics": [
      "Introduction to Sass and SCSS",
      "Installing Sass",
      "Variables",
      "Nesting",
      "Partials",
      "Imports and Modules",
      "@use and @forward",
      "Mixins",
      "Functions",
      "Extends and Placeholders",
      "Operators and Calculations",
      "Maps and Lists",
      "Conditional Logic and Loops",
      "Responsive SCSS Architecture",
      "Building a Complete SCSS Design System"
    ],
    "lessons": [
      [
        "Sass is a CSS preprocessor: it compiles SCSS (brace syntax, like CSS) or indented .sass syntax into plain CSS. It adds programming — variables, nesting, mixins, functions — so styles stay DRY and scalable. Browsers only ever see the compiled CSS output.",
        "// styles.scss (source)\n$brand: #8B5CF6;\n.button {\n  background: $brand;\n  padding: 10px 18px;\n}",
        "Editing the compiled .css by hand — your changes vanish on the next compile. Always edit the .scss source."
      ],
      [
        "Install Sass via npm (npm i -D sass) or use dart-sass directly: npx sass styles.scss styles.css. Most frameworks (Vite, Next) compile SCSS automatically once the sass package is installed. Watch mode recompiles on save.",
        "npm install -D sass\nnpx sass src/main.scss dist/main.css --watch",
        "Installing the deprecated ruby-sass or node-sass — modern projects use dart-sass (the `sass` package)."
      ],
      [
        "Variables store reusable values: $brand-color: #8B5CF6; then background: $brand-color;. Use them for colors, spacing, fonts and breakpoints. !default lets consumers override your defaults; variables are normally defined in a tokens/settings file loaded first.",
        "$primary: #8B5CF6;\n$radius: 12px;\n$font-stack: system-ui, sans-serif;\n.card { border-radius: $radius; font-family: $font-stack; }",
        "Inlining the same hex color 40 times while a variable sits unused — grep for raw values and tokenize them during refactoring."
      ],
      [
        "Nesting mirrors HTML structure: .nav { ul { li { … } } } compiles to .nav ul li. The parent selector & references the parent: &:hover, &.active, &-item. Nest for readability, but keep depth shallow (≤3 levels) or specificity explodes.",
        ".button {\n  padding: 10px 16px;\n  &:hover { background: purple; }\n  &.primary { background: violet; }\n  .icon { margin-right: 8px; }\n}",
        "Nesting six levels deep to mirror the DOM — your selectors become brittle super-specific chains. Flat classes are usually better."
      ],
      [
        "Partials are SCSS files prefixed with underscore (_reset.scss) that contain fragments — resets, variables, components — and are combined via @import/@use into one entry file. The underscore prevents standalone compilation. Organize partials by layer: base, layout, components.",
        "// _variables.scss\n$brand: #8B5CF6;\n// main.scss\n@use \"variables\";",
        "Creating one giant 2,000-line main.scss — split partials by concern so files stay navigable."
      ],
      [
        "@import inlines another file's CSS at that point (legacy behavior: global scope, repeated imports duplicate output). Modern Sass prefers @use (namespaced, loaded once). @import is deprecated for CSS tooling in favor of @use/@forward.",
        "// legacy style (avoid in new code)\n@import \"reset\";\n@import \"buttons\";",
        "Importing the same partial twice — with @import you get duplicated CSS; @use loads once by design."
      ],
      [
        "@use loads a module once and namespaces its members: @use 'variables' as v; then color: v.$brand. @forward re-exports a module's members (barrel files). @use is the modern, encapsulated default for Sass architecture.",
        "@use \"tokens\" as t;\n@use \"mixins\" as m;\n.box {\n  background: t.$brand;\n  @include m.flex-center;\n}",
        "Accessing every variable un-namespaced after @use 'tokens' — either alias it (as t) or use the namespace tokens.$brand."
      ],
      [
        "Mixins are reusable declaration blocks: @mixin flex-center { display:flex; align-items:center; justify-content:center; } then @include flex-center;. Mixins may take arguments and @content blocks. Use mixins for repeated patterns (media queries, flex centering, clearfix).",
        "@mixin respond-to($bp) {\n  @media (min-width: $bp) { @content; }\n}\n@include respond-to(768px) { .nav { display: flex; } }",
        "Turning entire components into mixins — mixins emit declarations only; a component class that @includes one tiny mixin is fine, whole-template mixins are not."
      ],
      [
        "Sass functions compute and RETURN values: @function rem($px) { @return $px / 16 * 1rem; } Use built-in modules: sass:math, sass:color (color.adjust, color.mix), sass:list, sass:map. Functions must return, not emit CSS rules.",
        "@use \"sass:math\";\n@function rem($px) { @return math.div($px, 16) * 1rem; }\nh1 { font-size: rem(40); }",
        "Confusing @mixin (emits styles) with @function (returns a value) — putting `return` in a mixin or styles in a function both fail."
      ],
      [
        "@extend merges selectors: .error { @extend .message; color: red; } makes .error share .message's styles. Placeholder selectors %clear-fix share styles WITHOUT emitting unless extended. Prefer mixins or plain classes; @extend can create oversized, surprising selector lists.",
        "%card-base { padding: 16px; border-radius: 12px; }\n.card { @extend %card-base; background: white; }\n.alert { @extend %card-base; background: #FEF3C7; }",
        "Extending across distant modules — the compiled selector list can balloon unexpectedly. Placeholders + component classes are the safer pattern."
      ],
      [
        "Sass operators work on numbers with units: +, -, *, %, and comparisons. Division needs sass:math math.div() in modern Sass (plain / is separator for lists/fonts). Interpolation #{ } injects values into selectors, strings and media queries.",
        "@use \"sass:math\";\n$base: 16px;\n.box { width: math.div(320px, $base) * $base; margin: $base * 2; }",
        "Using / for division — font shorthand (12px/1.5) collides with it. math.div() is explicit and future-proof."
      ],
      [
        "Maps store key/value pairs: $breakpoints: (sm: 640px, md: 768px); accessed with map.get($breakpoints, md). Lists are sequences (space/comma). Built-ins: list.nth, list.length, map.keys. Maps power token systems and breakpoint helpers.",
        "@use \"sass:map\";\n$bp: (\"sm\": 640px, \"md\": 768px, \"lg\": 1024px);\n@media (min-width: map.get($bp, \"md\")) { .nav { display: flex; } }",
        "Hard-coding 768px in twelve files instead of one breakpoint map — change the map once, update everywhere."
      ],
      [
        "@if/@else/@for/@each/@while give Sass real logic: theme variants, generated utility classes, spacing scales. Keep generation loops small and purposeful (e.g. a type scale); avoid clever-but-opaque code generation that hides the output CSS.",
        "@for $i from 1 through 6 {\n  .mt-#{$i} { margin-top: $i * 0.25rem; }\n}\n@each $name, $color in (\"brand\": #8B5CF6, \"ok\": #22C55E) {\n  .text-#{$name} { color: $color; }\n}",
        "Generating hundreds of utility classes you never use — compiled CSS bloat slows every page load."
      ],
      [
        "Responsive SCSS architecture: a breakpoints map + respond-to mixin, mobile-first rules, and component-level media queries near the component. Put breakpoints in tokens; each component file owns its responsive behavior rather than one giant media-query file.",
        "@use \"tokens\" as t;\n@use \"mixins\" as m;\n.card { padding: 16px; }\n@include m.up(t.$bp-md) { .card { padding: 28px; } }",
        "One 800-line @media block at the file end overriding everything — component-scoped queries are maintainable; global override piles are not."
      ],
      [
        "A design system structure: foundations (tokens, reset, typography), utilities, components (button, card), layouts. Tokens in maps generate CSS custom properties; components consume variables, never raw hex. The compiled output is predictable, themed and documented.",
        "// tokens/_colors.scss\n$colors: (\"brand\": #8B5CF6, \"ink\": #0F172A);\n:root { @each $n, $c in $colors { --#{$n}: #{$c}; } }",
        "Letting components hard-code colors 'just this once' — six months later theming is impossible. Tokens or chaos."
      ]
    ]
  },
  {
    "id": "cssmodules",
    "title": "CSS Modules in React",
    "cat": "CSS Modules",
    "icon": "🧩",
    "color": "#065F46",
    "lvl": "Intermediate",
    "hours": 5,
    "desc": "Scoped, collision-free component styles with .module.css/.module.scss in React and TypeScript.",
    "topics": [
      "Introduction to CSS Modules",
      "Creating CSS Module Files",
      "Importing CSS Modules",
      "Scoped Class Names",
      "Styling React Components",
      "Class Composition",
      "Conditional Classes",
      "Dynamic Styling",
      "CSS Module Naming Conventions",
      "Global Styles and CSS Modules",
      "Responsive CSS Modules",
      "Combining CSS Modules with TypeScript",
      "CSS Module Architecture",
      "Reusable Component Styling",
      "Building a Complete React Interface with CSS Modules"
    ],
    "lessons": [
      [
        "CSS Modules scope class names locally: a class .title in Button.module.css becomes a unique hashed name at build time, so two components can both use .title without collision. You import the mapping as an object and use styles.title in JSX.",
        "/* Button.module.css */\n.title { font-size: 20px; font-weight: 700; }",
        "Expecting CSS Modules to scope ID selectors or element selectors — only class names (and keyframe names) are reliably scoped."
      ],
      [
        "Create files named *.module.css (or .module.scss). The bundler (Vite, webpack css-loader) transforms them: every class is renamed to a unique scoped name and exported to JS. Plain .css files stay global.",
        "/* Card.module.css */\n.card { background: #151E29; padding: 16px; border-radius: 12px; }",
        "Naming the file Button.css and wondering why styles leak globally — it must be Button.module.css to be scoped."
      ],
      [
        "Import with: import styles from './Button.module.css'; — the default export is an object mapping your class names to scoped names: styles.title. With TypeScript, use a declaration or CSS-module types so styles.title is checked.",
        "import styles from \"./Button.module.css\";\nexport function Button() {\n  return <button className={styles.button}>Save</button>;\n}",
        "Using class instead of className in JSX — React 19 warns and the attribute breaks styling."
      ],
      [
        "Scoped names look like Button_title__a1b2c — unique per file. Dev builds keep readable names; production hashes them. Because scoping is automatic, generic names (container, title) are SAFE inside a module — that is the point.",
        "// two files can both define .title safely:\nimport h from \"./Header.module.css\";\nimport c from \"./Card.module.css\";\n<h1 className={h.title}>A</h1>\n<h2 className={c.title}>B</h2>",
        "Fearing name collisions and inventing app- prefixed classes everywhere — modules already guarantee uniqueness per file."
      ],
      [
        "Each component imports its own module and applies classes: className={styles.card}. Co-locate Button.tsx with Button.module.css — component and styles evolve together and tree-shake together when unused.",
        "import styles from \"./Card.module.css\";\nexport function Card({ children }) {\n  return <article className={styles.card}>{children}</article>;\n}",
        "One shared global styles.css for 80 components — a rename in one component breaks three others. Co-locate styles."
      ],
      [
        "Compose multiple module classes with template literals or an array join: className={styles.btn + ' ' + styles.primary} — note fontSize is camelCase in CSS Modules composes via `composes:` in CSS or simply multiple classNames in JSX. Conditional parts are added separately.",
        "<button className={styles.btn + \" \" + (primary ? styles.primary : \"\")}>\n  Go\n</button>",
        "Writing className={styles.btn, styles.primary} — the comma operator silently keeps only the last value."
      ],
      [
        "Conditional classes: className={isActive ? styles.active : styles.inactive} or build an array and join non-empty values. Libraries like clsx/classnames clean this up, but plain ternaries and joins work fine without dependencies.",
        "const cls = [styles.item, done && styles.done, active && styles.active]\n  .filter(Boolean)\n  .join(\" \");\n<li className={cls}>Task</li>",
        "className={styles.item + done && styles.done} — operator precedence makes this a string-or-false mess. Build the array explicitly."
      ],
      [
        "Dynamic styling: inline style for values known only at runtime (width: pct + '%'), classes for everything else. CSS custom properties bridge both worlds: style={{ '--w': pct }} with class using width: var(--w). Prefer classes; reach for inline style sparingly.",
        "<div className={styles.bar} style={{ width: pct + \"%\" }} />\n// module CSS: .bar { height: 8px; background: green; }",
        "Trying to generate class names dynamically like styles['size-' + size] — it works only if those exact classes exist in the CSS file; missing ones silently yield undefined."
      ],
      [
        "Conventions: one module per component, class names in camelCase (cardTitle) or kebab-case consistently — CSS Modules export kebab names as bracket-access only (styles['card-title']). Prefer camelCase for ergonomic dot access. Name classes by purpose (.dangerButton), not appearance (.red).",
        ".cardTitle { font-size: 18px; }\n.dangerButton { background: #DC2626; }",
        "Mixing naming styles across the project — pick camelCase (or configure the loader) and enforce it in review."
      ],
      [
        "Global styles still live in a plain CSS file imported once in main.tsx (fonts, resets, tokens). CSS Modules should reference global tokens via CSS variables defined globally: color: var(--brand). Never restyle elements globally from a module — element selectors inside modules apply everywhere.",
        "/* globals.css (imported once) */\n:root { --brand: #8B5CF6; }\n/* Button.module.css */\n.button { background: var(--brand); }",
        "Defining :root variables inside a .module.css — scoped copies won't apply globally. Tokens belong in the global file."
      ],
      [
        "Responsive CSS Modules: write mobile styles in the module, add @media (min-width: …) blocks in the SAME module file. The scoped class responds to breakpoints like any CSS — no special API needed. Put breakpoints in CSS variables cannot be used in media queries; use container queries or plain values.",
        ".grid { display: grid; grid-template-columns: 1fr; gap: 12px; }\n@media (min-width: 768px) {\n  .grid { grid-template-columns: repeat(3, 1fr); }\n}",
        "Using var(--bp) inside @media — CSS variables are not allowed in media query conditions. Use a real length or the Sass map."
      ],
      [
        "TypeScript: vite/client types, css-modules types, or a module.d.ts declaring '*.module.css'. With typed-css-modules the class keys are generated. The lightweight declaration prevents 'styles.foo' typos from compiling silently to undefined at runtime.",
        "// vite-env.d.ts\n/// <reference types=\"vite/client\" />\nimport styles from \"./Card.module.css\";\nconst el = <div className={styles.card} />; // typed",
        "Skipping the declaration file — styles.typo compiles fine and renders unstyled with no error anywhere."
      ],
      [
        "Architecture: features folder contains Component.tsx + Component.module.css (+ optional .module.scss). Shared design tokens in globals; shared utilities in a shared module imported by components. Keep modules focused — one component (or tight group) per file.",
        "src/features/Card/Card.tsx\nsrc/features/Card/Card.module.css\nsrc/styles/globals.css\nsrc/styles/tokens.css",
        "A single mega-module imported by everything — defeats scoping benefits and makes refactors risky."
      ],
      [
        "Reusable styling patterns: a base class + modifier classes (.btn, .btnPrimary, .btnDanger), CSS variables for theming, and :global() only as an escape hatch for third-party markup (e.g. styling a library's internal classes from your module wrapper).",
        ".btn { padding: 10px 16px; border-radius: 10px; }\n.btnPrimary { background: #8B5CF6; color: white; }\n.btnDanger { background: #DC2626; color: white; }",
        "Overusing :global() to fight the scoping — if everything is global you have abandoned CSS Modules; restructure instead."
      ],
      [
        "A complete interface: App layout in globals, each component with its module, responsive grids, hover/focus states, conditional classes, dynamic widths via variables. Delete a component and its styles die with it — zero orphan CSS.",
        "import styles from \"./Dashboard.module.css\";\nexport function Dashboard() {\n  return (\n    <section className={styles.grid}>\n      <div className={styles.card}>Stats</div>\n    </section>\n  );\n}",
        "Forgetting :focus-visible styles since 'the module handles it' — scoping handles NAMES, not good states. Style hover/focus/disabled explicitly."
      ]
    ]
  },
  {
    "id": "tailwind",
    "title": "Complete Tailwind CSS Academy",
    "cat": "Tailwind CSS",
    "icon": "🌊",
    "color": "#155E75",
    "lvl": "Beginner",
    "hours": 9,
    "desc": "Utility-first styling: spacing, color, typography, responsive prefixes, dark mode and component patterns.",
    "topics": [
      "Introduction to Tailwind CSS",
      "Installation and Configuration",
      "Utility Classes",
      "Colors and Backgrounds",
      "Spacing and Sizing",
      "Typography",
      "Flexbox with Tailwind",
      "Grid with Tailwind",
      "Responsive Design",
      "Hover, Focus and Active States",
      "Dark Mode",
      "Transitions and Animations",
      "Reusable Components",
      "Tailwind with React and TypeScript",
      "Building a Complete Tailwind Application"
    ],
    "lessons": [
      [
        "Tailwind is a utility-first CSS framework: you compose small single-purpose classes in markup (flex, p-4, text-white) instead of writing custom CSS per component. It scans your files and generates ONLY the classes you use — tiny production CSS with no naming stress.",
        "<div class=\"flex items-center gap-4 p-4 bg-slate-900 text-white rounded-xl\">\n  <span>TechCollege</span>\n</div>",
        "Writing custom CSS classes alongside Tailwind for one-off styles — if it is one-off, utilities already cover it; reserve custom CSS for true exceptions."
      ],
      [
        "Setup options: the Vite/CLI build (tailwindcss + @tailwindcss/vite plugin, v4 uses @import \"tailwindcss\") or the browser CDN for learning/prototypes. Content scanning means classes must appear in source files as full literal strings.",
        "// v4 with Vite\nimport tailwindcss from \"@tailwindcss/vite\";\n// vite.config.ts: plugins: [tailwindcss()]\n// main.css:\n@import \"tailwindcss\";",
        "Building class names dynamically (\"bg-\" + color + \"-500\") — the scanner cannot see partial strings, so those classes never generate. Use full literal class maps."
      ],
      [
        "Utilities are single-property classes generated from scales: p-4 (padding 1rem), mt-2, w-full, text-sm, bg-blue-500, rounded-lg, shadow. The core skill is knowing the naming system: property-scale-value. Arbitrary values (w-[327px]) cover one-offs; keep them rare.",
        "<button class=\"px-4 py-2 bg-violet-600 text-white rounded-lg text-sm font-semibold\">\n  Save\n</button>",
        "Fearing 'class soup' — long utility strings ARE the idiom; extract a component when a combination repeats, not reflexively."
      ],
      [
        "Colors come from palettes (slate, violet, sky…) in 50–950 shades, used as bg-*, text-*, border-*, ring-*. Opacity via suffix (bg-black/60). Theme colors extend in config/CSS variables. Contrast matters: check text/background pairs meet WCAG AA.",
        "<div class=\"bg-slate-900 text-slate-100 border border-slate-700\">\n  <span class=\"text-sky-400\">Info</span>\n</div>",
        "Picking colors purely by vibes — run pairs through a contrast checker; light violet text on white fails accessibility."
      ],
      [
        "Spacing scale: 1 unit = 0.25rem; p-4 = 1rem all sides, px-4/py-2, m-*, gap-*. Sizing: w-full, w-1/2, max-w-7xl, h-screen, min-h-dvh. Use the spacing scale religiously — consistent rhythm is what makes utility designs look professional.",
        "<div class=\"mx-auto w-full max-w-5xl px-4 py-8\">\n  <div class=\"grid gap-6\">…</div>\n</div>",
        "Random spacing values (mt-[13px] everywhere) — stick to the scale (mt-3, mt-4) unless a design token demands otherwise."
      ],
      [
        "Typography utilities: text-{size} (xs…7xl), font-{weight}, leading-*, tracking-*, text-center/left, italic, underline, truncate, line-clamp. Font families via font-sans/serif/mono or theme extensions. Set a readable base size and hierarchy with rem-based text-* classes.",
        "<h1 class=\"text-4xl md:text-5xl font-extrabold tracking-tight\">Title</h1>\n<p class=\"text-base leading-relaxed text-slate-600\">Body text…</p>",
        "Setting body text in tiny sizes for aesthetics — accessibility and readability beat fashion; 16px+ is the professional floor."
      ],
      [
        "Flexbox utilities map 1:1 to CSS: flex, flex-row/col, justify-between/center, items-center, gap-*, flex-wrap, flex-1, shrink-0. Centering is flex items-center justify-center; nav bars are flex justify-between items-center.",
        "<nav class=\"flex items-center justify-between gap-4\">\n  <span class=\"font-bold\">Logo</span>\n  <div class=\"flex gap-2\">Links</div>\n</nav>",
        "Using block + margins to force alignment — in Tailwind, flex utilities solve alignment declaratively in markup."
      ],
      [
        "Grid utilities: grid, grid-cols-3, col-span-2, gap-*, auto-rows. Responsive card grids are grid gap-6 sm:grid-cols-2 lg:grid-cols-3. For intrinsic grids arbitrary values work: grid-cols-[repeat(auto-fit,minmax(240px,1fr))].",
        "<div class=\"grid gap-6 sm:grid-cols-2 lg:grid-cols-3\">\n  <article class=\"rounded-xl bg-white p-5 shadow\">Card</article>\n</div>",
        "Hand-rolling percentage widths with floats — grid-cols utilities + gap replace the entire float-era toolkit."
      ],
      [
        "Responsive prefixes apply at breakpoints: sm: (640), md: (768), lg: (1024), xl: (1280), 2xl: (1536) — mobile-first min-width by default. Stack variants: hover:, md:hover:. Test the middle widths; that is where layouts break.",
        "<div class=\"flex flex-col md:flex-row gap-4\">\n  <aside class=\"w-full md:w-64\">Side</aside>\n  <main class=\"flex-1\">Content</main>\n</div>",
        "Desktop-first thinking (lg: then undoing) — Tailwind defaults are mobile-first: write base classes for phones, add md:/lg: enhancements."
      ],
      [
        "State variants: hover:, focus-visible:, active:, disabled:, focus-within:. Prefer focus-visible over focus for buttons/links so mouse users do not see rings but keyboard users do. Combine with transitions for smoothness.",
        "<button class=\"bg-violet-600 hover:bg-violet-500 active:scale-95\n  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400\n  disabled:opacity-50 transition\">Save</button>",
        "Using focus: for rings on clickable elements — mouse clicks then show rings. focus-visible targets keyboard navigation precisely."
      ],
      [
        "Dark mode: class strategy — add dark: variants and toggle a .dark class on <html>; or media strategy following the OS. In Tailwind v4 use @custom-variant dark (&:where(.dark, .dark *)); for class-based. Pair every dark: utility with its light counterpart.",
        "<div class=\"bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100\">…</div>\n// toggle: document.documentElement.classList.toggle(\"dark\")",
        "Adding dark: classes to a few elements and leaving the rest light — audit every surface, border and text color, not just backgrounds."
      ],
      [
        "Motion utilities: transition (all), transition-colors/transform, duration-200, ease-out, hover:scale-105, animate-pulse/spin/bounce/ping, motion-safe:/motion-reduce: variants. Custom keyframes go in theme config/CSS. Animate transform/opacity only.",
        "<div class=\"transition-transform duration-300 hover:-translate-y-1 motion-reduce:transition-none\">Card</div>",
        "Animating layout properties via arbitrary classes — sticks to transform/opacity utilities for 60fps motion."
      ],
      [
        "Extract components when a utility combination repeats 3+ times: a Button component with variant props mapping to class strings (full literals!). @apply exists but is discouraged in v4-era workflows; compose in components instead. Keep a variant map object for type safety.",
        "const variants = {\n  primary: \"bg-violet-600 text-white hover:bg-violet-500\",\n  ghost: \"border border-slate-300 hover:bg-slate-100\",\n};\nexport function Button({ variant = \"primary\", className = \"\", ...rest }) {\n  return <button className={variants[variant] + \" \" + className} {...rest} />;\n}",
        "Dynamic class construction (`bg-${color}-500`) — invisible to the scanner. Always store FULL class strings in variant maps."
      ],
      [
        "React + TS with Tailwind: type variant props with unions, className merges via template strings or clsx, and polymorphic/asChild patterns for flexibility. Tailwind integrates with any component system — utilities compose at the className level.",
        "type BtnVariant = \"primary\" | \"ghost\";\ninterface BtnProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {\n  variant?: BtnVariant;\n}",
        "any-typing the variant prop — a union type gives autocomplete and catches invalid variants at compile time."
      ],
      [
        "A complete Tailwind app: dark-mode-aware layout, sticky header (flex + backdrop-blur), hero, responsive grid of cards, forms with focus rings, footer. All styling in markup utilities; globals.css only imports Tailwind and sets base vars. Ship-check: scan includes every source folder.",
        "<div class=\"min-h-dvh bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100\">\n  <header class=\"sticky top-0 backdrop-blur bg-white/80 dark:bg-slate-900/80\">…</header>\n</div>",
        "Forgetting to add new source directories to the content scan — missing classes silently disappear in production builds."
      ]
    ]
  },
  {
    "id": "styled",
    "title": "Complete Styled Components Academy",
    "cat": "Styled Components",
    "icon": "💎",
    "color": "#DB2777",
    "lvl": "Intermediate",
    "hours": 8,
    "desc": "CSS-in-JS with styled components: props, theming, global styles, TypeScript and component architecture.",
    "topics": [
      "Introduction to Styled Components",
      "Installation",
      "Creating Styled Elements",
      "Styling React Components",
      "Component Props",
      "Dynamic Styling",
      "Conditional Styling",
      "Extending Styled Components",
      "Global Styles",
      "Theme Provider",
      "Light and Dark Themes",
      "TypeScript Theme Definitions",
      "Reusable Styled Components",
      "Component Architecture",
      "Building a Complete Styled Components Application"
    ],
    "lessons": [
      [
        "Styled Components is a CSS-in-JS library: you write CSS inside JavaScript template literals attached to components (const Button = styled.button`…`), and it generates uniquely-scoped class names at runtime. Styles live WITH the component, receive props, and compose naturally.",
        "import styled from \"styled-components\";\nconst Title = styled.h1`\n  font-size: 28px;\n  color: #8B5CF6;\n`;\nexport function Page() { return <Title>Hello</Title>; }",
        "Expecting zero runtime cost — styled-components injects styles at runtime; that trade-off buys props-driven styling. Know the trade."
      ],
      [
        "Install: npm i styled-components. With Vite/webpack it works out of the box; Babel plugin improves debugging (componentId in class names) and SSR. TypeScript users add @types/styled-components (bundled types in newer versions).",
        "npm install styled-components\n// main.tsx\nimport { ThemeProvider } from \"styled-components\";",
        "Forgetting the Babel plugin in large apps — class names become opaque hashes; debugging suffers. Optional but recommended."
      ],
      [
        "styled.div`, styled.button`, styled.h1` create styled elements from any DOM tag. The template literal holds standard CSS, including nesting (&:hover), media queries and CSS variables. You get a normal React component back.",
        "const Card = styled.article`\n  background: #151E29;\n  border: 1px solid #263445;\n  border-radius: 14px;\n  padding: 18px;\n`;",
        "Writing invalid CSS in the template (JS syntax) — the styles silently fail; keep the mental mode switch: inside backticks is CSS."
      ],
      [
        "styled(Component) styles your own React components (the wrapped component must forward className to its root DOM node). This is the key contract: styled-components passes className; your component must apply it, or styles vanish.",
        "const Link = styled.a`\n  color: #38BDF8;\n  &:hover { text-decoration: underline; }\n`;\n// custom component must accept + forward className:\nfunction NavLink({ className, children }) {\n  return <a className={className}>{children}</a>;\n}",
        "Styling a component that ignores className — the styles never reach the DOM and nothing errors. Always forward it."
      ],
      [
        "Transient props (prefixed $) pass styling values WITHOUT leaking to the DOM: <Button $primary>. Regular props (primary) would render as invalid HTML attributes. styled.button<{ $primary?: boolean }>`…` in TS.",
        "const Button = styled.button<{ $primary?: boolean }>`\n  background: (p) => (p.$primary ? \"#8B5CF6\" : \"transparent\");\n  color: (p) => (p.$primary ? \"#fff\" : \"#F8FAFC\");\n`;\n<Button $primary>Save</Button>",
        "Passing regular props like primary={true} — React warns about unknown DOM attributes. Transient $props exist for styling-only values."
      ],
      [
        "Dynamic styling interpolates props into CSS: interpolations are functions (props) => value. Theme values come from props.theme. Values are cached per unique rule — identical styles reuse classes; highly dynamic values (pixel widths from mouse) create many classes, so prefer CSS variables for fluid values.",
        "const Bar = styled.div<{ $pct: number }>`\n  width: (p) => p.$pct%;\n  height: 8px;\n  background: linear-gradient(90deg, #8B5CF6, #38BDF8);\n`;",
        "Interpolating rapidly-changing values (scrollTop) — each value spawns a class. Use style/CSS variables for per-frame values."
      ],
      [
        "Conditional styling via prop ternaries in interpolations, or attrs for static variants. Variants: primary/danger/ghost via $variant string prop mapped to CSS chunks. Keep conditional logic readable — extract helpers when ternaries multiply.",
        "const Btn = styled.button<{ $variant?: \"primary\" | \"danger\" }>`\n  padding: 10px 16px;\n  border-radius: 10px;\n  background: (p) => (p.$variant === \"danger\" ? \"#DC2626\" : \"#8B5CF6\");\n`;",
        "Passing style logic through many nested components — lift variant decisions to the component that owns the visual spec."
      ],
      [
        "Extend with styled(Existing)`…` — the new component inherits all styles plus overrides (same specificity, later order wins). Use for one-off tweaks (PrimaryButton extends Button). The polymorphic `as` prop swaps the rendered tag: <Title as=\"h2\">.",
        "const PrimaryButton = styled(Button)`\n  background: #8B5CF6;\n  color: white;\n`;\n<Title as=\"h2\">Smaller heading, same style</Title>",
        "Chaining extensions five components deep — style origins become untraceable. One level of extension, then refactor to shared bases."
      ],
      [
        "createGlobalStyle defines global CSS (resets, body, fonts) as a component you render once: <GlobalStyle />. Keep globals truly global (body bg, font, focus styles) — component styles belong in styled components. Globals can also consume the theme.",
        "import { createGlobalStyle } from \"styled-components\";\nconst GlobalStyle = createGlobalStyle`\n  * { box-sizing: border-box; }\n  body { margin: 0; background: #0B0F14; color: #F8FAFC; }\n`;",
        "Scattering global resets in every component — render ONE GlobalStyle at the app root."
      ],
      [
        "ThemeProvider passes a theme object through context: <ThemeProvider theme={theme}>. Components read props.theme.colors.primary etc. Themes are plain JS objects — build light/dark variants by swapping values, keeping keys identical so components never branch.",
        "const theme = { colors: { primary: \"#8B5CF6\", bg: \"#0B0F14\" } };\nconst Box = styled.div`background: ${(p) => p.theme.colors.bg};`;",
        "Hard-coding hex values inside components after adopting themes — grep them out; if it is themed, it belongs in the theme object."
      ],
      [
        "Light/dark themes: two objects, same shape, toggled in state and stored in localStorage; apply data-theme or just re-render ThemeProvider with the inactive theme. Persist the user's choice; also respect prefers-color-scheme on first visit.",
        "const [dark, setDark] = useState(true);\n<ThemeProvider theme={dark ? darkTheme : lightTheme}>\n  <App onToggleTheme={() => setDark(!dark)} />\n</ThemeProvider>",
        "Redefining the theme object inline on every render — memoize themes or define them at module scope so identity stays stable."
      ],
      [
        "TypeScript: declare the theme shape via module augmentation (styled.d.ts): declare module 'styled-components' { export interface DefaultTheme { colors: {...} } }. Then props.theme is fully typed everywhere. Skip this and theme access is any.",
        "// styled.d.ts\nimport \"styled-components\";\ndeclare module \"styled-components\" {\n  export interface DefaultTheme {\n    colors: { primary: string; bg: string };\n  }\n}",
        "Accessing theme keys that do not exist in DefaultTheme — without augmentation the compiler cannot check them (they are any)."
      ],
      [
        "Reusable primitives: define Button, Card, Input, Heading as styled components in a ui/ folder with variant props; compose pages from them. Shared styles via css helper: const buttonBase = css`…`; reuse across variants.",
        "import { css } from \"styled-components\";\nconst base = css`padding: 10px 16px; border-radius: 10px;`;\nconst Primary = styled.button`${base} background: #8B5CF6;`;",
        "Re-defining the same button styles in 12 files — extract primitives early; repetition is the signal."
      ],
      [
        "Architecture: theme/ (tokens), primitives/ (Button, Card…), components/ (feature widgets), pages/. Keep styled definitions co-located with their component files for small pieces; shared primitives centralized. Server-side rendering needs ServerStyleSheet — know it exists before going SSR.",
        "src/theme.ts\nsrc/components/ui/Button.tsx\nsrc/features/Pricing/PricingCard.tsx",
        "Mixing styled-components with heavy global CSS overrides fighting each other — pick an owner per style; conflicts mean unclear boundaries."
      ],
      [
        "A complete app: ThemeProvider + GlobalStyle at root, primitive buttons/cards, page components styled inline in their files, dark/light toggle via theme state, responsive tweaks via media queries in templates. Compare honestly with CSS Modules (build-time, no runtime) and Tailwind (utility-first) — choose per team/product, not fashion.",
        "// App.tsx\n<ThemeProvider theme={theme}>\n  <GlobalStyle />\n  <Header />\n  <Main>…</Main>\n</ThemeProvider>",
        "Blindly mixing three styling systems with no rules — document when each is used, or styles become unfindable."
      ]
    ]
  },
  {
    "id": "react",
    "title": "Complete React Academy",
    "cat": "React",
    "icon": "⚛️",
    "color": "#0EA5E9",
    "lvl": "Intermediate",
    "hours": 16,
    "desc": "Components, props, children, state, events, lists, effects and a complete application — plus hooks, context and routing guidance.",
    "topics": [
      "Introduction to React",
      "Setting Up React with Vite",
      "React Project Structure",
      "Components",
      "Props",
      "Children and ReactNode",
      "Assets and Media Files",
      "Styling React Applications",
      "CSS Modules and Styled Components",
      "State with useState",
      "Event Handling",
      "Conditional Rendering",
      "Rendering Lists",
      "useEffect and API Fetching",
      "Building a Complete React Application"
    ],
    "lessons": [
      [
        "React is a JavaScript library for building UIs from components. You describe UI as a function of state: render → compare (Virtual DOM diff) → update the real DOM efficiently. It runs in the browser, on servers, and mobile (React Native). You own the routing/data libraries around it.",
        "function Welcome() {\n  return <h1>Welcome to TechCollege</h1>;\n}",
        "Calling React a framework — it is a UI library; routers, data fetching and bundlers are separate, composable choices (that freedom is a feature)."
      ],
      [
        "Vite scaffolds React fast: npm create vite@latest my-app -- --template react-ts. Entry is index.html → src/main.tsx which renders <App /> via createRoot. Dev server is instant with HMR. TypeScript template is the professional default in 2026.",
        "npm create vite@latest flow-app -- --template react-ts\ncd flow-app && npm install && npm run dev",
        "Editing /public/index.html paths from memory — Vite serves from project root index.html; read the template's README before restructuring."
      ],
      [
        "A conventional structure: src/components (reusable UI), src/features (domain components), src/pages or routes, src/hooks, src/lib (api client), src/assets. Co-locate tests and styles with components. src/main.tsx wires providers; App.tsx composes the shell.",
        "src/\n  components/ui/Button.tsx\n  features/Courses/CourseCard.tsx\n  hooks/useFetch.ts\n  lib/api.ts\n  App.tsx\n  main.tsx",
        "One folder with 90 files flat — group by feature/domain, not by file type, as the app grows."
      ],
      [
        "Components are functions (or classes) returning JSX. Capitalize names — lowercase is treated as DOM tag. Components should be pure: same props → same output, no mutation of props, side effects in effects. Compose small components into pages.",
        "function Greeting({ name }) {\n  return <p>Hello, {name}!</p>;\n}\nexport default function Home() {\n  return <Greeting name=\"Anna\" />;\n}",
        "Defining components INSIDE other components — each render remounts them (state resets, focus lost). Define at module level."
      ],
      [
        "Props (Egenskaber) pass data parent → child: <CourseCard title=\"HTML\" hours={6} />. Props are read-only — never mutate them; derive new values or lift state up. Destructure in parameters: function Card({ title, hours }) . Types: interface CardProps {…}.",
        "interface CourseCardProps { title: string; hours: number }\nfunction CourseCard({ title, hours }: CourseCardProps) {\n  return <div>{title} — {hours}h</div>;\n}",
        "Mutating props (props.hours++) — React props are read-only by contract; use state in the child or callbacks to the parent."
      ],
      [
        "children is the implicit prop for nested JSX: <Card><p>Anything</p></Card> renders via {children}. Type it ReactNode. Layout components (Page, Card, Modal) use children to wrap arbitrary content without prop drilling. Render props are the advanced alternative.",
        "function Panel({ title, children }: { title: string; children: ReactNode }) {\n  return <section><h2>{title}</h2>{children}</section>;\n}",
        "Typing children as string or JSX.Element — children can be any ReactNode (text, arrays, null). Use ReactNode."
      ],
      [
        "Import assets from src/assets (processed by Vite, hashed in build): import logo from './assets/logo.png'. Files in public/ are served as-is (favicon, robots.txt) and referenced by URL. Images need alt text; use width/height to avoid layout shift.",
        "import hero from \"./assets/hero.jpg\";\n<img src={hero} alt=\"Students coding\" width=\"800\" height=\"500\" />",
        "Referencing src/assets images by string path (\"src/assets/hero.jpg\") — they will 404 in production. Import them so Vite bundles them."
      ],
      [
        "Styling options: plain CSS files, CSS Modules (scoped), SCSS, Tailwind utilities, styled-components (CSS-in-JS), or CSS variables + any of these. Choose ONE primary system per project and document it; mixing is allowed but needs rules (see the Styled Components lesson on choosing).",
        "import styles from \"./Card.module.css\";\nexport function Card() {\n  return <article className={styles.card}>…</article>;\n}",
        "Randomly mixing global CSS, modules and inline styles with no convention — future developers cannot predict where a style lives."
      ],
      [
        "CSS Modules: Button.module.css imported per component — scoped class names, no collisions, styles deleted with the component. Styled Components: styled.button`…` with props theming. Both beat global CSS spaghetti; pick by team preference and SSR needs.",
        "// Styled Components\nconst Btn = styled.button`\n  background: (p) => p.theme.colors.primary;\n`;",
        "Styling a component that does not forward className (styled-components) — styles silently disappear. Forward it always."
      ],
      [
        "useState (Tilstand) stores component state: const [count, setCount] = useState(0). Updating triggers re-render; the setter accepts a value or updater function (prev => prev + 1) — the updater form is safest when the new value depends on the old. State is per-component-instance and immutable by convention.",
        "const [likes, setLikes] = useState(0);\n<button onClick={() => setLikes(likes + 1)}>👍 {likes}</button>\n<button onClick={() => setLikes(p => p + 1)}>Safe +1</button>",
        "Mutating state directly (items.push(x); setItems(items)) — React sees the same reference and skips re-render. Always create new arrays/objects."
      ],
      [
        "Events (Hændelseshåndtering): onClick, onChange, onSubmit with camelCase props. Handlers receive a synthetic event; e.preventDefault() stops form submission; e.target.value reads inputs. Controlled inputs: value + onChange wired to state — React is the source of truth.",
        "<form onSubmit={(e) => { e.preventDefault(); save(); }}>\n  <input value={name} onChange={(e) => setName(e.target.value)} />\n  <button type=\"submit\">Save</button>\n</form>",
        "Forgetting preventDefault on forms — the browser reloads the page and your SPA state is gone."
      ],
      [
        "Conditional rendering: {cond && <El/>}, ternary cond ? <A/> : <B/>, early returns, and .map guards. Watch the 0 trap: {count && <p>…} renders ‘0’ when count is 0 — use count > 0 && or a ternary. Extract boolean variables for complex conditions.",
        "{isLoggedIn ? <p>Welcome back!</p> : <a href=\"/login\">Log in</a>}\n{items.length > 0 && <List items={items} />}",
        "{count && …} rendering a stray 0 — numbers are valid React children. Condition must be a real boolean."
      ],
      [
        "Lists: items.map(item => <li key={item.id}>…). key must be stable and unique (ids, not array indexes — indexes break on reorder/filter). Keys help React reconcile efficiently and preserve component state correctly across renders.",
        "{courses.map((c) => (\n  <CourseCard key={c.id} title={c.title} />\n))}",
        "Using index as key with deletable/reorderable lists — React reuses the wrong DOM/state. Use real ids."
      ],
      [
        "useEffect runs side effects after render: fetching, subscriptions, timers. Dependencies array controls re-runs; cleanup functions unsubscribe. Data fetching in effects needs cancellation (AbortController) and loading/error states — or use a query library (React Query) for serious apps.",
        "useEffect(() => {\n  const ctrl = new AbortController();\n  fetch(\"/api/courses\", { signal: ctrl.signal })\n    .then((r) => r.json())\n    .then(setCourses)\n    .catch((e) => e.name !== \"AbortError\" && setError(e));\n  return () => ctrl.abort();\n}, []);",
        "Fetching without cleanup/abort — fast navigation leaves setState on unmounted components and race conditions. Always clean up."
      ],
      [
        "A complete React app: Vite + TS + Router, feature folders, typed API layer (fetch wrapper), hooks for data (useCourses), context for auth/theme, forms with validation, loading/error/empty states, and tests. Compose: main.tsx providers → App shell (Header + Outlet) → pages.",
        "// structure in practice:\nexport function App() {\n  return (\n    <ThemeProvider>\n      <AuthProvider>\n        <Header />\n        <Outlet />\n      </AuthProvider>\n    </ThemeProvider>\n  );\n}",
        "Putting a fetch + useState + useEffect tangle in every page — centralize in a typed api.ts + custom hooks; pages stay declarative."
      ]
    ]
  },
  {
    "id": "router",
    "title": "React Router Academy",
    "cat": "React Router",
    "icon": "🧭",
    "color": "#7C3AED",
    "lvl": "Intermediate",
    "hours": 8,
    "desc": "Client-side routing with React Router: nested layouts, Outlet, dynamic params, navigation and protected routes — ready for React 19.",
    "topics": [
      "Introduction to Client-Side Routing",
      "Installing React Router",
      "BrowserRouter",
      "Routes and Route",
      "Link and NavLink",
      "Nested Routes",
      "Layout Components",
      "Outlet",
      "Dynamic Routes",
      "URL Parameters",
      "useNavigate",
      "useParams",
      "Protected Routes",
      "Not Found Pages",
      "Building a Multi-Page React Application"
    ],
    "lessons": [
      [
        "Client-side routing swaps components without page reloads: the URL stays the source of truth, the router renders the matched component tree, and back/forward buttons keep working via the History API. React Router is the standard for React apps; server must serve index.html for deep links (SPA fallback).",
        "<BrowserRouter>\n  <Routes>\n    <Route path=\"/\" element={<Home />} />\n    <Route path=\"/courses\" element={<Courses />} />\n  </Routes>\n</BrowserRouter>",
        "Deploying an SPA without a catch-all rewrite to index.html — refreshing /courses on the server returns 404. Configure the host fallback."
      ],
      [
        "Install: npm i react-router (v7 unified package; components API is stable across v6/v7 for the patterns in this course). For framework mode (loaders, SSR) there is a separate setup — start with the component/data-router basics here.",
        "npm install react-router\n# import from \"react-router\" (v7) — \"react-router-dom\" still works as re-export in v6",
        "Importing from the wrong package name for your version — check your installed major version's docs; v7 code imports from 'react-router'."
      ],
      [
        "BrowserRouter uses the History API (clean URLs /courses). HashRouter uses #/courses — ugly but works on static hosts without rewrites. MemoryRouter is for tests/native. Choose BrowserRouter + server fallback in production whenever possible.",
        "<BrowserRouter>\n  <App />\n</BrowserRouter>\n// HashRouter fallback: <HashRouter> produces #/courses URLs",
        "Using HashRouter reflexively — URLs get #-prefixed SEO-unfriendly paths. Prefer BrowserRouter with a proper SPA fallback."
      ],
      [
        "Routes is a switch: it picks the best-matching Route (ranking beats order). Route declares path + element. The data router (createBrowserRouter + RouterProvider) is the modern recommended API — it adds loaders/actions and better types.",
        "const router = createBrowserRouter([\n  { path: \"/\", element: <Home /> },\n  { path: \"/courses/:id\", element: <Course /> },\n]);\n<RouterProvider router={router} />",
        "Expecting the FIRST matching route to win (old Switch thinking) — v6+ ranks by specificity: static beats dynamic beats splat."
      ],
      [
        "Link navigates client-side without reload; NavLink adds active styling (className as function ({isActive}) => …) and aria-current. Never use <a href> for internal navigation — full reloads destroy SPA state and speed.",
        "<NavLink to=\"/courses\" className={({ isActive }) => isActive ? \"active\" : \"\"}>\n  Courses\n</NavLink>",
        "Using <a href=\"/courses\"> inside the SPA — the browser reloads everything. Internal nav is always <Link>."
      ],
      [
        "Nested routes render child routes inside a parent's Outlet: /courses → layout, /courses/:id → detail, /courses/:id/lessons/:n → lesson. Child paths are relative to the parent. This composes URLs from layout + page segments.",
        "<Route path=\"/courses\" element={<CoursesLayout />}>\n  <Route index element={<CourseList />} />\n  <Route path=\":id\" element={<CourseDetail />} />\n</Route>",
        "Repeating full paths (/courses/:id) in children — child paths are relative; leading-slash absolutes break when the parent path changes."
      ],
      [
        "Layout components render persistent chrome (header, sidebar) plus <Outlet /> for the page. One root layout for the whole app; section layouts for subtrees. Layouts should not remount on navigation — that is the point of nesting.",
        "function RootLayout() {\n  return (<><Header /><main><Outlet /></main><Footer /></>);\n}",
        "Wrapping Routes around Header/Footer in App so layouts remount — put chrome in a layout ROUTE element instead."
      ],
      [
        "Outlet is the placeholder where the matched child route renders. Think of it as a nested {children}. Multiple named outlets exist but single Outlet per layout covers most apps. Scroll restoration: <ScrollRestoration /> in data routers.",
        "<main>\n  <Outlet /> {/* child page renders here */}\n</main>",
        "Forgetting <Outlet/> in the layout — child routes match the URL but render nothing. The symptom looks like a routing bug; it is a missing placeholder."
      ],
      [
        "Dynamic segments (:id) capture any value: path=\"/courses/:courseId/lessons/:lessonId\". The router matches and exposes params via hooks. Optional segments use ? in v6.4+: /courses/:id? — know your version's syntax.",
        "<Route path=\"/courses/:courseId\" element={<Course />} />\n<Route path=\"/courses/:courseId/lessons/:lessonId\" element={<Lesson />} />",
        "Treating params as numbers — params are ALWAYS strings. Convert with Number(id) when math/comparison needs it."
      ],
      [
        "URL parameters (useParams) read the captured segments as a typed object: const { id } = useParams(). Search params (useSearchParams) handle ?q=react&page=2 with setters that update the URL — shareable, bookmarkable state. Route state should live in the URL when it is meaningful.",
        "const { courseId } = useParams();\nconst [params, setParams] = useSearchParams();\nconst q = params.get(\"q\") ?? \"\";",
        "Storing filter/search state only in useState — refresh or share loses it. Search params make filtered views linkable."
      ],
      [
        "useNavigate() gives imperative navigation: navigate('/courses'), navigate(-1) back, navigate('/login', { replace: true }) for redirects that should not pollute history. After form success, navigate to the created resource.",
        "const navigate = useNavigate();\nfunction onSave() { save(); navigate(\"/courses\", { replace: true }); }",
        "Using window.location.href for in-app redirects — full reload, lost state. useNavigate is the SPA-native tool."
      ],
      [
        "useParams returns string params; type them: useParams<{ id: string }>() in TS with generics (data routers infer better). For search: useSearchParams gives [params, setParams] mimicking useState. Validate/coerce params before API calls — URLs are user input.",
        "const { id } = useParams<{ id: string }>();\nconst numericId = Number(id);\nif (Number.isNaN(numericId)) return <NotFound />;",
        "Passing raw string params into APIs expecting numbers — coerce and validate; malformed URLs should 404 gracefully, not crash data fetching."
      ],
      [
        "Protected routes gate subtrees behind auth: a wrapper component checks auth state and renders <Outlet/> or <Navigate to=\"/login\" replace /> (preserving the attempted path in state for post-login redirect). Protection is UX — real security is server-side token checks on every API call.",
        "function RequireAuth() {\n  const { user } = useAuth();\n  const location = useLocation();\n  if (!user) return <Navigate to=\"/login\" state={{ from: location }} replace />;\n  return <Outlet />;\n}",
        "Relying on route guards for security — anyone can call your API directly. Guards hide UI; your backend must enforce authorization."
      ],
      [
        "A catch-all route path=\"*\" renders NotFound for unmatched URLs. Match it LAST (ranking handles it anyway). Style it helpfully (search, home link) — it is a real page users land on from typos and stale links.",
        "<Route path=\"*\" element={<NotFound />} />",
        "No catch-all — blank screen on typo URLs, the worst possible first impression. Always ship a designed 404."
      ],
      [
        "A multi-page app combines: root layout + Outlet, nested course routes with params, NavLink active states, protected /dashboard subtree, search params for filters, catch-all 404, ScrollRestoration, and loaders for data (v7 data APIs). This is the architecture of most production React apps.",
        "createBrowserRouter([\n  { element: <RootLayout />, children: [\n    { index: true, element: <Home /> },\n    { path: \"courses/:id\", element: <Course /> },\n    { element: <RequireAuth />, children: [\n      { path: \"dashboard\", element: <Dashboard /> },\n    ]},\n    { path: \"*\", element: <NotFound /> },\n  ]},\n])",
        "One flat route list with repeated layout JSX — nest layouts so chrome persists and URLs compose; flat lists remount everything."
      ]
    ]
  }
];
