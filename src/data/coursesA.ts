import type { Course } from '../types';

/** Courses ported from the original data1.js — [definition, code, mistake] per lesson. */
export const coursesA: Course[] = [
  {
    "id": "html",
    "title": "Complete HTML Academy",
    "cat": "HTML Development",
    "icon": "🌐",
    "color": "#7C2D12",
    "lvl": "Beginner",
    "hours": 6,
    "desc": "Build the skeleton of every website: document structure, semantic elements, forms, accessibility and SEO.",
    "topics": [
      "Introduction to HTML",
      "HTML Document Structure",
      "HTML Elements and Tags",
      "Headings and Paragraphs",
      "Text Formatting and Semantic Text",
      "Links and Navigation",
      "Images and Media",
      "Lists and Tables",
      "HTML Forms",
      "Input Types and Form Attributes",
      "Semantic HTML5",
      "HTML Accessibility",
      "Meta Tags and SEO",
      "HTML Best Practices",
      "Building a Complete HTML Website"
    ],
    "lessons": [
      [
        "HTML is the standard markup language that describes the structure and meaning of web pages. It uses <tags> written in angle brackets, and the browser turns those tags into the visible page. HTML does not make things pretty (that is CSS) or interactive (that is JavaScript) — it defines what each piece of content IS.",
        "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>My First Page</title>\n</head>\n<body>\n  <h1>Hello, web!</h1>\n</body>\n</html>",
        "Writing text without tags and expecting the browser to guess the structure — browsers need explicit elements to know what is a heading, a paragraph or a link."
      ],
      [
        "Every HTML page follows the same skeleton: a doctype declaration, an <html> root element, a <head> with page metadata, and a <body> with the visible content. The lang attribute tells screen readers and search engines which language the page is in.",
        "<!DOCTYPE html>\n<html lang=\"da\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <title>Min side</title>\n</head>\n<body>\n  <!-- visible content goes here -->\n</body>\n</html>",
        "Forgetting the viewport meta tag — without it, mobile browsers zoom out and your responsive design appears broken."
      ],
      [
        "An element is a tag plus its content and closing tag, e.g. <p>text</p>. Attributes add extra information inside the opening tag, like class, id or href. Most elements need a closing tag; void elements such as <img>, <input> and <br> have no content and no closing tag.",
        "<p class=\"intro\" id=\"first\">Text.</p>\n<img src=\"cat.jpg\" alt=\"A cat\">\n<input type=\"text\" placeholder=\"Your name\">",
        "Leaving elements unclosed (like <div><p>text</div>) — the browser will try to fix it, but the resulting structure is unpredictable."
      ],
      [
        "Headings <h1>–<h6> describe the hierarchy of your content, from the most important (<h1>) to the least (<h6>). Paragraphs <p> hold flowing text. Use headings for structure, not for making text big — that is CSS's job. Screen readers use heading order to navigate the page.",
        "<h1>Main title of the page</h1>\n<h2>A major section</h2>\n<p>This is a paragraph with the section text…</p>\n<h3>A subsection</h3>",
        "Skipping heading levels (h1 straight to h4) or using multiple <h1> elements styled big — it confuses assistive technology and SEO."
      ],
      [
        "Inline text elements add meaning to words: <strong> means important, <em> means emphasized, <a> is a link, and <span> is a neutral grouping. Choose elements for their MEANING, not their default look — <b> and <i> only make text bold/italic without semantic weight.",
        "<p>This is <strong>very important</strong> and\nthis is <em>emphasized</em>. Read the\n<a href=\"https://example.com\">guide</a>.</p>",
        "Using <b>/<i> for importance — screen readers ignore them. Use <strong>/<em> when the meaning matters."
      ],
      [
        "Links <a href=\"...\"> connect pages and sections. href can point to another page, an external site, an email (mailto:), or an in-page anchor (#id). Always write link text that makes sense out of context — 'click here' tells nobody anything.",
        "<a href=\"/about.html\">About us</a>\n<a href=\"https://example.com\" target=\"_blank\" rel=\"noopener\">External site</a>\n<a href=\"#contact\">Jump to contact</a>\n<a href=\"mailto:hello@example.com\">Send email</a>",
        "Opening external links in a new tab without rel=\"noopener\" — the new page can access window.opener in older browsers (a security risk)."
      ],
      [
        "Images <img> need src (the file) and alt (a text description). alt is read aloud by screen readers and shown if the image fails to load. Figures can caption images with <figure> and <figcaption>. Use width/height attributes to prevent layout shift, and srcset for responsive images.",
        "<img src=\"cat.jpg\" alt=\"Orange cat sleeping on a sofa\" width=\"600\" height=\"400\">\n<figure>\n  <img src=\"chart.png\" alt=\"Bar chart: sales rose 20%\">\n  <figcaption>Sales in Q3 rose by 20%.</figcaption>\n</figure>",
        "Empty or missing alt text on meaningful images — screen-reader users get 'image' instead of information. Decorative images should have alt=\"\"."
      ],
      [
        "Lists group related items: <ul> for unordered (bulleted), <ol> for ordered (numbered), <li> for each item, and <dl> for term definitions. Tables <table> present tabular data with <tr> rows, <th> header cells and <td> data cells — never use tables for page layout.",
        "<ul><li>HTML</li><li>CSS</li></ul>\n<table>\n  <tr><th>Name</th><th>Score</th></tr>\n  <tr><td>Anna</td><td>98</td></tr>\n</table>",
        "Using a table to lay out a whole page — it breaks on mobile and is meaningless to screen readers. Tables are for data only."
      ],
      [
        "Forms collect user input with <form>, labelled controls, and a submit button. Every input needs a <label for=\"id\"> so clicking the label focuses it and screen readers announce its purpose. The form's action/method decides where data goes; modern apps intercept submit with JavaScript.",
        "<form action=\"/signup\" method=\"post\">\n  <label for=\"name\">Name</label>\n  <input id=\"name\" name=\"name\" type=\"text\" required>\n  <button type=\"submit\">Sign up</button>\n</form>",
        "Placeholder-only labels — placeholders disappear while typing and are not accessible names. Always pair inputs with real <label> elements."
      ],
      [
        "Input types control the keyboard and validation: text, email, password, number, date, checkbox, radio, file, search and more. Attributes like required, minlength, min, max, pattern and disabled validate input natively before anything is submitted.",
        "<input type=\"email\" required>\n<input type=\"password\" minlength=\"8\">\n<input type=\"number\" min=\"1\" max=\"10\">\n<input type=\"checkbox\" checked>\n<input type=\"radio\" name=\"size\" value=\"m\">",
        "Relying only on type=\"email\" while also needing app-level validation — always validate on the server too; client validation is a UX aid, not security."
      ],
      [
        "Semantic HTML5 elements describe the role of content: <header>, <nav>, <main>, <section>, <article>, <aside> and <footer>. They replace generic <div> soup, making pages readable for screen readers, search engines and future developers. A page should normally have ONE <main>.",
        "<body>\n  <header><nav>…</nav></header>\n  <main>\n    <article><h2>Blog post</h2>…</article>\n    <aside>Related links</aside>\n  </main>\n  <footer>© 2026 Example</footer>\n</body>",
        "Wrapping everything in <div> elements — you lose landmarks that screen-reader users rely on to jump between page regions."
      ],
      [
        "Accessibility means everyone can use your page: keyboard navigation, visible focus, sufficient contrast, alt text, labels, and ARIA only when native HTML cannot express the needed role. The first rule of ARIA: do not use ARIA if a native element does the job.",
        "<a href=\"#main\">Skip to content</a>\n<button aria-label=\"Close dialog\">×</button>\n<nav aria-label=\"Primary\">…</nav>",
        "Adding role=\"button\" to a <div> — you recreated a button badly: it won't focus, submit, or respond to Enter/Space. Use a real <button>."
      ],
      [
        "The <head> meta tags control how search engines and social platforms read your page: description (the search snippet), keywords are ignored, Open Graph tags shape social shares, and canonical prevents duplicate-content confusion. Title is still the most important on-page SEO signal.",
        "<head>\n  <title>Learn HTML | TechCollege</title>\n  <meta name=\"description\" content=\"Interactive HTML lessons with quizzes and exercises.\">\n  <meta property=\"og:title\" content=\"TechCollege Web\">\n</head>",
        "Stuffing keywords into hidden text or copying the same description everywhere — thin, duplicated metadata hurts your rankings."
      ],
      [
        "Best practices: validate your HTML, keep indentation consistent, use lowercase tag/attribute names, double-quote attributes, close void elements consistently, and prefer semantic elements. Comments <!-- --> explain WHY code exists, not what it does.",
        "<section class=\"hero\" id=\"top\">\n  <h2>Hero heading</h2>\n  <!-- Layout uses flexbox; see styles.css -->\n</section>",
        "Inconsistent quoting and casing (CLASS=Hero vs class=\"hero\") — it works in browsers, but makes code reviews and tooling miserable."
      ],
      [
        "A complete page combines everything: doctype, head metadata, semantic landmarks, heading hierarchy, navigation, media with alt text, a labelled form, and a footer. Build pages like this — a small portfolio page with header/nav/main/section/footer and one working contact form.",
        "<header><nav><a href=\"/\">Home</a></nav></header>\n<main>\n  <section>\n    <h1>Jane Doe — Web Developer</h1>\n    <img src=\"me.jpg\" alt=\"Portrait of Jane Doe\">\n    <p>I build accessible websites.</p>\n  </section>\n</main>\n<footer>© 2026 Jane Doe</footer>",
        "Shipping a page you never tested in a browser without CSS — always open the file and check the structure renders as intended."
      ]
    ]
  },
  {
    "id": "css",
    "title": "Complete CSS Academy",
    "cat": "CSS Development",
    "icon": "🎨",
    "color": "#1D4ED8",
    "lvl": "Beginner",
    "hours": 9,
    "desc": "Style anything: selectors, specificity, the box model, Flexbox, Grid, responsive design and animation.",
    "topics": [
      "Introduction to CSS",
      "CSS Syntax and Selectors",
      "Classes, IDs and Specificity",
      "Colors, Units and Typography",
      "Box Model",
      "Margin, Padding and Borders",
      "Display Properties",
      "Positioning and Z-Index",
      "Flexbox",
      "CSS Grid",
      "Responsive Design",
      "Media Queries",
      "Transitions and Animations",
      "Pseudo-Classes and Pseudo-Elements",
      "Building a Complete Responsive Website"
    ],
    "lessons": [
      [
        "CSS (Cascading Style Sheets) controls presentation: colors, layout, typography and motion. You can add it inline (style attribute), in a <style> block, or — best for real projects — in an external .css file linked from <head>. The cascade decides which rule wins when several target the same element.",
        "<link rel=\"stylesheet\" href=\"styles.css\">\n<style>\n  h1 { color: navy; }\n</style>\n<p style=\"color: teal\">Inline wins over both.</p>",
        "Putting large styles in inline style attributes — they beat almost everything and cannot be reused or themed."
      ],
      [
        "A CSS rule is a selector plus declarations in braces: selector { property: value; }. Selectors include element (p), class (.card), id (#main), descendant (nav a), child (ul > li), attribute (input[type=\"text\"]) and universal (*).",
        "p { color: #333; }\n.card { background: white; }\n#main { padding: 20px; }\nnav a { text-decoration: none; }\ninput[type=\"email\"] { border: 1px solid gray; }",
        "Using extremely long selector chains like body div div ul li a — fragile and hard to override. Prefer short, meaningful classes."
      ],
      [
        "Specificity scores how strongly a selector applies: inline styles (1000) > IDs (100) > classes/attributes/pseudo-classes (10) > elements/pseudo-elements (1). When specificity ties, the LATER rule wins. !important beats everything normal — avoid it except for utility overrides.",
        "#title { color: red; }      /* 100 */\n.hero h1 { color: blue; }    /* 10 + 1 */\nh1 { color: green; }         /* 1 → red wins (id) */",
        "Escalating a specificity war with ever-longer selectors — instead, restructure classes so the right rule simply applies."
      ],
      [
        "Colors: hex (#8B5CF6), rgb(), hsl(), and modern color-mix(). Units: px (fixed), % (of parent), em (font-size relative), rem (root font-size — your best friend), vw/vh (viewport), fr (grid fractions). Typography: font-family stacks, size, weight, line-height (1.5–1.7 reads well).",
        ":root { font-size: 16px; }\nbody { font-family: system-ui, sans-serif; line-height: 1.6; }\nh1 { font-size: 2.5rem; color: hsl(262 83% 65%); }\n.box { width: 50vw; padding: 1em; }",
        "Using px for every font size — rem scales with user browser settings and respects accessibility preferences."
      ],
      [
        "The box model: every element is a content box surrounded by padding, then border, then margin. With box-sizing: border-box (set it globally with *), width/height INCLUDE padding and border — the sizing model almost every developer actually wants.",
        "* { box-sizing: border-box; }\n.card {\n  width: 300px;        /* includes padding + border */\n  padding: 20px;\n  border: 2px solid #333;\n  margin: 16px;        /* outside the box */\n}",
        "Wondering why a 300px-wide card renders 344px wide — you forgot border-box, so padding and border were added on top."
      ],
      [
        "Margin is space OUTSIDE an element (transparent, collapsible between siblings); padding is space INSIDE (has background). Shorthands accept 1–4 values clockwise: top right bottom left. Vertical margins between blocks collapse into one — a classic surprise.",
        ".card {\n  margin: 10px 20px;          /* vertical horizontal */\n  padding: 8px 16px 24px 4px; /* top right bottom left */\n  border: 1px solid #263445;\n  border-radius: 12px;\n}",
        "Expecting stacked margins to add up — adjacent vertical margins collapse to the larger one. Use padding or flex/grid gap instead."
      ],
      [
        "display controls how an element generates its box: block (full width, new line), inline (flows in text, width/height ignored), inline-block (flows but sized), flex/grid (layout containers), and none (removed entirely). inline elements ignore width/height — use inline-block or block when you need sizing.",
        ".a { display: block; }\nspan.b { display: inline-block; width: 120px; }\n.hidden { display: none; }\n.row { display: flex; }",
        "Setting width/height on a plain <span> and wondering why nothing happens — inline boxes do not accept width/height."
      ],
      [
        "Position values: static (normal flow), relative (offset from its normal spot, creates containing block), absolute (removed from flow, positioned against nearest positioned ancestor), fixed (against the viewport), sticky (sticks when scrolled past). z-index only works on positioned elements (or flex/grid children).",
        ".card { position: relative; }\n.badge { position: absolute; top: 8px; right: 8px; z-index: 2; }\n.header { position: sticky; top: 0; }",
        "Setting z-index on a static element and wondering why stacking ignores it — z-index needs position (or a flex/grid item)."
      ],
      [
        "Flexbox lays out items in a row or column: justify-content distributes along the main axis, align-items along the cross axis, gap sets spacing, flex-wrap allows wrapping, and flex: 1 lets items grow. It excels at one-dimensional layout — nav bars, button rows, centering.",
        ".row {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 16px;\n}\n.grow { flex: 1; }",
        "Centering with tables or magic margins from 2005 — display:flex; align-items:center; justify-content:center does it in three lines."
      ],
      [
        "Grid lays out items in rows AND columns: define tracks with grid-template-columns (fr units share space proportionally), place items with grid-column, and use areas for named layouts. Grid excels at two-dimensional page and card layouts; combine with auto-fit/minmax for responsive grids without media queries.",
        ".grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));\n  gap: 16px;\n}",
        "Hand-computing pixel widths for columns — fr units and minmax() exist precisely so the grid does the math for you."
      ],
      [
        "Responsive design makes one page adapt to any screen: fluid widths, flexible images, and layout changes at breakpoints. Mobile-first means you write the phone layout first, then enhance with min-width media queries for larger screens.",
        "img { max-width: 100%; height: auto; }\n.container { width: min(1100px, 92%); margin: 0 auto; }",
        "Designing desktop-first then bolting on fixes — mobile-first CSS is smaller, faster and usually matches how most traffic arrives."
      ],
      [
        "Media queries apply styles conditionally: @media (min-width: 768px) { … }, orientation, hover capability and prefers-reduced-motion are all queryable. Choose breakpoints where YOUR layout breaks (often ~640px, 900px, 1200px), not device names.",
        "@media (max-width: 700px) {\n  .nav { flex-direction: column; }\n}\n@media (prefers-reduced-motion: reduce) {\n  * { animation: none; transition: none; }\n}",
        "Targeting specific devices like (iPhone 14) — devices change yearly; breakpoints should follow your content, not a product catalog."
      ],
      [
        "Transitions animate property changes over time: transition: property duration timing-function. Keyframe animations define multi-step @keyframes played with animation. Animate transform and opacity for smooth, GPU-friendly motion; respect prefers-reduced-motion.",
        ".btn { transition: transform .2s ease, background .2s; }\n.btn:hover { transform: translateY(-2px); }\n@keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }\n.card { animation: fadeIn .5s ease both; }",
        "Animating width/top/left — those trigger layout every frame. transform and opacity animations stay on the compositor and run at 60fps."
      ],
      [
        "Pseudo-classes match states and positions: :hover, :focus-visible, :nth-child(2n), :first-child, :not(). Pseudo-elements create virtual boxes: ::before/::after for decoration and icons (must set content), ::first-line, ::selection. :focus-visible shows focus only for keyboard users — exactly right.",
        "a:hover { color: purple; }\nli:nth-child(odd) { background: #f8fafc; }\n.card::before { content: \"★ \"; color: gold; }\nbutton:focus-visible { outline: 3px solid skyblue; }",
        "Removing outlines with outline:none and no replacement — keyboard users are then completely lost. Always style :focus-visible instead."
      ],
      [
        "A complete responsive site combines everything: fluid container, sticky header with flexbox nav, hero typography in rem, a Grid card gallery with auto-fit, media queries for mobile stacking, hover/focus states, and reduced-motion support. Test at 360px, 768px and 1440px.",
        ".wrap { width: min(1140px, 92%); margin-inline: auto; }\n.cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 20px; }\n@media (max-width: 640px) { .cards { grid-template-columns: 1fr; } }",
        "Declaring victory after viewing it on your own monitor only — resize the browser and test real phone/tablet widths before shipping."
      ]
    ]
  },
  {
    "id": "js",
    "title": "Complete JavaScript Academy",
    "cat": "JavaScript",
    "icon": "⚡",
    "color": "#854D0E",
    "lvl": "Beginner",
    "hours": 14,
    "desc": "The language of the web: variables, functions, arrays, the DOM, events, async code and modern ES6+.",
    "topics": [
      "Introduction to JavaScript",
      "Variables: let, const and var",
      "Data Types",
      "Operators",
      "Conditions and Boolean Logic",
      "Loops and Iteration",
      "Functions",
      "Arrays",
      "Objects",
      "Array Methods",
      "String Methods",
      "Destructuring and Spread Operator",
      "DOM Manipulation",
      "Events and Event Handling",
      "Asynchronous JavaScript"
    ],
    "lessons": [
      [
        "JavaScript is the programming language of the web browser: it makes pages interactive, validates forms, fetches data and updates the DOM without reloads. It runs in every browser, on servers (Node.js) and more. Modern JavaScript (ES6+) uses let/const, arrow functions, template literals and modules.",
        "// JavaScript runs in the browser console and in <script> tags\nconsole.log(\"Hello from JavaScript!\");\nlet name = \"Anna\";\nconsole.log(name);",
        "Confusing JavaScript with Java — they share only a marketing-era name. Syntax, typing and purpose are entirely different."
      ],
      [
        "Declare variables with let (reassignable) or const (not reassignable). var is the legacy declaration: function-scoped and hoisted in confusing ways — avoid it in new code. Block scope ({ }) is the modern default; const objects are still mutable, just not rebindable.",
        "let age = 21;\nage = 22;            // OK: let can be reassigned\nconst country = \"DK\"; // country = \"SE\" would throw\nconst user = { name: \"Bo\" };\nuser.name = \"Bob\";   // OK: mutating a const object",
        "Using var everywhere out of old habit — its hoisting and function scope cause subtle bugs that let/const prevent."
      ],
      [
        "JavaScript has 7 primitive types: string, number, boolean, null, undefined, symbol and bigint — plus objects (including arrays and functions). typeof tells you the type, with the famous quirk that typeof null === 'object'. Values outside the primitive set are passed by reference.",
        "typeof \"hi\";        // \"string\"\ntypeof 42;          // \"number\"\ntypeof true;        // \"boolean\"\ntypeof undefined;   // \"undefined\"\ntypeof null;        // \"object\" (historical bug)",
        "Assuming 0.1 + 0.2 === 0.3 — binary floating point gives 0.30000000000000004. Compare with rounding or use integers of cents for money."
      ],
      [
        "Operators transform values: arithmetic (+ - * / % **), assignment (+=, =, ++), comparison (===, !==, >, <), logical (&&, ||, !), and the ternary ?: for quick if/else. Always prefer strict equality === (no type coercion) over ==.",
        "let total = 10 + 5 * 2;   // 20 (multiplication first)\ntotal += 5;                // 25\nconst adult = age >= 18;\nconst label = adult ? \"Adult\" : \"Minor\";",
        "Using == instead of === — == coerces types ('5' == 5 is true) and surprises everyone. Strict equality is the professional default."
      ],
      [
        "if/else, else if and switch branch on conditions. Boolean logic: && (both true), || (either true), ! (not). Falsy values are false, 0, '', null, undefined and NaN — everything else is truthy. The ternary operator picks a value with a compact condition.",
        "if (score >= 90) {\n  grade = \"A\";\n} else if (score >= 60) {\n  grade = \"Pass\";\n} else {\n  grade = \"Fail\";\n}\nconst canVote = age >= 18 && isCitizen;",
        "Forgetting that '' and 0 are falsy — if (input) silently skips empty strings. Decide deliberately whether empty means 'missing'."
      ],
      [
        "Loops repeat code: for (init; condition; step), while, for...of (values of iterables), for...in (keys of objects) and array methods like forEach. Choose for...of for arrays when you need the value and early exit; forEach when you just want to visit each item.",
        "for (let i = 0; i < 3; i++) {\n  console.log(\"count\", i);\n}\nfor (const fruit of [\"apple\", \"pear\"]) {\n  console.log(fruit);\n}\n[\"a\", \"b\"].forEach((x) => console.log(x));",
        "Using for...in on arrays — it iterates string keys (and inherited props). Arrays want for...of or forEach."
      ],
      [
        "Functions bundle reusable logic: function declarations, arrow functions () => {}, parameters, return values and default parameters. Arrow functions do not bind their own this — perfect for callbacks. A function without an explicit return returns undefined.",
        "function greet(name = \"friend\") {\n  return \"Hello, \" + name;\n}\nconst double = (n) => n * 2;\nconsole.log(greet(\"Anna\"), double(21));",
        "Forgetting the return keyword — the function runs, computes, and silently gives undefined. Always check what your functions return."
      ],
      [
        "Arrays are ordered lists accessed by 0-based index. .length gives the size; push/pop add/remove at the end, shift/unshift at the start. Arrays can hold mixed types, but well-structured code keeps one type per array. Spread [...] copies arrays without mutating the original.",
        "const scores = [98, 87, 75];\nscores.push(100);        // [98, 87, 75, 100]\nconsole.log(scores[0]);  // 98\nconsole.log(scores.length);\nconst copy = [...scores];",
        "Mutating an array you meant to keep (push/sort in place) then wondering why 'the original' changed — copy with [...arr] first."
      ],
      [
        "Objects group related data as key/value pairs: const user = { name: 'Anna', age: 21 }. Access with dot notation (user.name) or brackets (user['name']). Objects are passed by reference, compared by identity, and destructured to extract properties cleanly.",
        "const user = { name: \"Anna\", age: 21, city: \"Aarhus\" };\nconsole.log(user.name);\nuser.age = 22;\nconst { name, city } = user;\nconsole.log(name, city);",
        "Expecting two identical-looking objects to be === — objects compare by reference; {a:1} === {a:1} is false."
      ],
      [
        "Array methods transform data immutably: map (new array), filter (subset), find (first match), reduce (one value), sort (careful: mutates!), some/every (boolean tests), includes. Chaining them builds readable data pipelines: filter → map → reduce.",
        "const prices = [120, 45, 300, 89];\nconst sale = prices.filter(p => p < 100).map(p => p * 0.8);\nconst total = sale.reduce((sum, p) => sum + p, 0);\nconsole.log(sale, total);",
        "Calling .sort() on an array you still need — sort mutates in place. Copy first: [...arr].sort(...)"
      ],
      [
        "String methods inspect and transform text: length, toUpperCase/toLowerCase, trim (whitespace), includes, slice/substring, replace/replaceAll, split/join, startsWith/endsWith, padStart. Template literals `Hello ${name}` interpolate values cleanly; strings are immutable — methods return new strings.",
        "const s = \"  Hello, TechCollege  \";\nconsole.log(s.trim().toLowerCase());\nconsole.log(\"a,b,c\".split(\",\"));\nconst name = \"Anna\";\nconsole.log(`Welcome, ${name}!`);",
        "Expecting s.toUpperCase() to change s — strings never change in place. Always assign the result: s = s.toUpperCase()."
      ],
      [
        "Destructuring extracts values: const [a, b] = arr; const { name } = obj. Spread expands iterables: [...arr], { ...obj, extra: 1 }, and merges objects/arrays without mutating sources. Rest ... collects leftovers. Together they are the backbone of modern immutable-style JavaScript.",
        "const [first, second] = [10, 20, 30];\nconst user = { name: \"Anna\", age: 21 };\nconst updated = { ...user, age: 22 };\nfunction sum(...nums) { return nums.reduce((a, b) => a + b, 0); }\nconsole.log(first, updated.age, sum(1, 2, 3));",
        "Swapping variables without a temp if you use destructuring order wrongly — [a, b] = [b, a] needs parentheses context; know your syntax."
      ],
      [
        "The DOM (Document Object Model) is the browser's live tree of your page. querySelector/querySelectorAll find elements, textContent reads/writes text safely, classList toggles classes, and createElement builds nodes. Never inject untrusted HTML with innerHTML — textContent is the safe default.",
        "const title = document.querySelector(\"h1\");\ntitle.textContent = \"Updated!\";\nconst btn = document.createElement(\"button\");\nbtn.textContent = \"Click me\";\ndocument.body.appendChild(btn);",
        "Building HTML strings with user input and assigning innerHTML — that is an XSS hole. Use textContent or escape properly."
      ],
      [
        "Events react to user actions: addEventListener('click', handler). The event object carries target, type and methods like preventDefault(). Event delegation (one listener on a parent) handles dynamic lists efficiently. Inline onclick attributes are legacy — keep behavior in your JS files.",
        "const btn = document.querySelector(\"#saveBtn\");\nbtn.addEventListener(\"click\", (event) => {\n  console.log(\"Clicked!\", event.target.id);\n});\nform.addEventListener(\"submit\", (e) => e.preventDefault());",
        "Forgetting preventDefault() on form submit — the page reloads and your state vanishes before you can read it."
      ],
      [
        "Async code avoids blocking: callbacks, Promises (.then/.catch) and async/await. fetch() returns a Promise for a Response; always check response.ok. try/catch handles failures; finally runs cleanup. Await suspends only the async function — the UI stays responsive.",
        "async function loadUser() {\n  try {\n    const res = await fetch(\"https://jsonplaceholder.typicode.com/users/1\");\n    if (!res.ok) throw new Error(\"HTTP \" + res.status);\n    const user = await res.json();\n    console.log(user.name);\n  } catch (err) {\n    console.error(\"Failed:\", err.message);\n  }\n}\nloadUser();",
        "Calling an async function without await/catch and assuming failures surface — unhandled rejections fail silently in the console."
      ]
    ],
    "hq": {
      "1": [
        [
          "What does JavaScript primarily add to a web page?",
          [
            "Styling for elements",
            "Interactivity and dynamic behavior",
            "Server-side databases",
            "Image compression"
          ],
          1,
          "JavaScript makes pages interactive and dynamic; CSS styles, and databases live server-side."
        ],
        [
          "Which statement about <script> tags is correct?",
          [
            "They must always be at the end of body",
            "They can be placed in head or body; defer loads them asynchronously",
            "Script tags cannot load external files",
            "They only run in Firefox"
          ],
          1,
          "Scripts can go in head (type=module or defer) or body; external files load via src."
        ]
      ],
      "2": [
        [
          "Which declaration creates a variable that cannot be reassigned?",
          [
            "var",
            "let",
            "const",
            "static"
          ],
          2,
          "const bindings cannot be reassigned (objects inside them can still be mutated)."
        ],
        [
          "Why avoid var in modern code?",
          [
            "It is slower to type",
            "It is function-scoped and hoisted confusingly",
            "Browsers dropped support",
            "It cannot hold strings"
          ],
          1,
          "var's function scope and hoisting cause subtle bugs; let/const have predictable block scope."
        ]
      ],
      "3": [
        [
          "What is typeof null?",
          [
            "\"null\"",
            "\"undefined\"",
            "\"object\"",
            "\"number\""
          ],
          2,
          "typeof null === 'object' is a historical bug kept for web compatibility."
        ],
        [
          "Which value is NOT a primitive type?",
          [
            "string",
            "symbol",
            "array",
            "bigint"
          ],
          2,
          "Arrays are objects, not primitives."
        ]
      ],
      "4": [
        [
          "What does 2 + 3 * 4 evaluate to?",
          [
            "20",
            "14",
            "24",
            "9"
          ],
          1,
          "Multiplication binds tighter: 2 + 12 = 14."
        ],
        [
          "Which comparison avoids type coercion?",
          [
            "==",
            "===",
            "!=",
            "="
          ],
          1,
          "=== checks value and type with no coercion."
        ]
      ],
      "5": [
        [
          "Which result does Boolean('') produce?",
          [
            "true",
            "false",
            "undefined",
            "error"
          ],
          1,
          "Empty string is falsy, so Boolean('') is false."
        ],
        [
          "How do you write 'pass if score >= 60, else fail' in one expression?",
          [
            "score >= 60 ? \"Pass\" : \"Fail\"",
            "if score => \"Pass\"",
            "score ?: \"Pass\"",
            "pass(score >= 60)"
          ],
          0,
          "The ternary condition ? value : otherValue is the one-line if/else expression."
        ]
      ],
      "6": [
        [
          "Which loop iterates VALUES of an array and can break early?",
          [
            "for...in",
            "for...of",
            "forEach",
            "map"
          ],
          1,
          "for...of yields values and supports break/continue; forEach cannot break."
        ],
        [
          "What does this print? for (let i=0;i<3;i++) console.log(i)",
          [
            "0 1 2",
            "1 2 3",
            "0 1",
            "infinite loop"
          ],
          0,
          "i starts at 0, increments after each pass, stops when i reaches 3."
        ]
      ],
      "7": [
        [
          "What does a function return if there is no return statement?",
          [
            "null",
            "0",
            "undefined",
            "an error"
          ],
          2,
          "Missing return means the function returns undefined."
        ],
        [
          "const f = (x) => x * 2 renders arrow functions useful mainly for…",
          [
            "constructors",
            "short callbacks and expressions",
            "hoisting",
            "DOM parsing"
          ],
          1,
          "Arrow functions shine as concise callbacks; they also do not bind their own this."
        ]
      ],
      "8": [
        [
          "Which method adds an item to the END of an array?",
          [
            "shift()",
            "unshift()",
            "push()",
            "pop()"
          ],
          2,
          "push appends at the end; pop removes from the end."
        ],
        [
          "What is [10,20,30].length?",
          [
            "2",
            "3",
            "30",
            "undefined"
          ],
          1,
          "Arrays are 0-indexed but length counts elements: 3."
        ]
      ],
      "9": [
        [
          "How do you read the city property correctly?",
          [
            "user.city",
            "user->city",
            "user(city)",
            "city.user"
          ],
          0,
          "Dot notation user.city is standard property access."
        ],
        [
          "const a={x:1}; const b=a; b.x=2; what is a.x?",
          [
            "1",
            "2",
            "undefined",
            "error"
          ],
          1,
          "Objects are passed by reference — a and b point to the same object."
        ]
      ],
      "10": [
        [
          "Which method returns a NEW array with transformed values?",
          [
            "forEach",
            "map",
            "push",
            "sort"
          ],
          1,
          "map returns a new array; forEach returns undefined."
        ],
        [
          "prices.filter(p => p < 100) keeps prices that are…",
          [
            "greater than 100",
            "less than 100",
            "equal to 100",
            "all prices"
          ],
          1,
          "filter keeps elements where the callback returns true."
        ]
      ],
      "11": [
        [
          "Which method removes whitespace from both ends?",
          [
            "strip()",
            "trim()",
            "cut()",
            "clean()"
          ],
          1,
          "String.prototype.trim removes leading/trailing whitespace."
        ],
        [
          "\"a,b\".split(',') produces…",
          [
            "\"a,b\" unchanged",
            "[\"a\", \"b\"]",
            "error",
            "\"ab\""
          ],
          1,
          "split breaks the string at the separator into an array."
        ]
      ],
      "12": [
        [
          "const [x, y] = [1, 2]; What is y?",
          [
            "1",
            "2",
            "undefined",
            "[1,2]"
          ],
          1,
          "Destructuring assigns by position: x=1, y=2."
        ],
        [
          "{ ...user, age: 22 } does what?",
          [
            "Deletes user",
            "Creates a copy with age replaced",
            "Mutates user.age",
            "Throws an error"
          ],
          1,
          "Spread copies properties; later keys override earlier ones in the new object."
        ]
      ],
      "13": [
        [
          "Which is the SAFEST way to insert user text into an element?",
          [
            "innerHTML = userText",
            "textContent = userText",
            "document.write(userText)",
            "eval(userText)"
          ],
          1,
          "textContent inserts text without parsing HTML, preventing XSS."
        ],
        [
          "querySelectorAll returns…",
          [
            "one element",
            "a live HTMLCollection",
            "a static NodeList of matches",
            "an array of strings"
          ],
          2,
          "querySelectorAll returns a static NodeList of all matching elements."
        ]
      ],
      "14": [
        [
          "addEventListener benefits over onclick attribute include…",
          [
            "works only in IE",
            "separation of markup and behavior, multiple handlers",
            "requires a page reload",
            "cannot be removed"
          ],
          1,
          "addEventListener keeps JS in files and supports multiple/removable handlers."
        ],
        [
          "What does event.preventDefault() do in a submit handler?",
          [
            "Stops propagation",
            "Prevents the default reload/navigation",
            "Cancels the listener",
            "Throws an error"
          ],
          1,
          "It stops the form's default submission behavior."
        ]
      ],
      "15": [
        [
          "fetch() immediately returns…",
          [
            "the JSON data",
            "a Promise",
            "an HTML string",
            "undefined"
          ],
          1,
          "fetch returns a Promise that resolves to a Response object."
        ],
        [
          "In an async function, await pauses…",
          [
            "the whole browser",
            "only that function until the promise settles",
            "all other functions forever",
            "the event loop permanently"
          ],
          1,
          "await suspends the async function only; the rest of the app keeps running."
        ]
      ]
    }
  },
  {
    "id": "ts",
    "title": "Complete TypeScript Academy",
    "cat": "TypeScript",
    "icon": "🔷",
    "color": "#1E40AF",
    "lvl": "Intermediate",
    "hours": 11,
    "desc": "Type-safe JavaScript: primitives, interfaces, generics, utility types, narrowing and React typing.",
    "topics": [
      "Introduction to TypeScript",
      "Installing and Configuring TypeScript",
      "Primitive Types",
      "Arrays and Tuples",
      "Objects and Object Types",
      "Interfaces",
      "Type Aliases",
      "Functions and Return Types",
      "Union and Intersection Types",
      "Literal Types and Enums",
      "Generics",
      "Utility Types",
      "Type Narrowing and Guards",
      "TypeScript with React",
      "Building a Complete TypeScript Application"
    ],
    "lessons": [
      [
        "TypeScript is JavaScript plus a static type system: it catches errors at compile time, powers smart autocomplete, and documents intent in code. Types are erased at compile time — the browser runs plain JavaScript. TypeScript is a superset: all valid JS is valid TS.",
        "// TypeScript code (checked at compile time)\nconst greeting: string = \"Hello\";\nconst count: number = 42;\nconsole.log(greeting, count);",
        "Believing types exist at runtime — interfaces and type annotations vanish after compilation. Never use them for runtime validation."
      ],
      [
        "Set up with npm: npm i -D typescript, then npx tsc --init creates tsconfig.json controlling strictness, target and module system. Enable \"strict\": true from day one — it turns on null checks and noImplicitAny, catching most beginner bugs.",
        "{\n  \"compilerOptions\": {\n    \"target\": \"ES2022\",\n    \"strict\": true,\n    \"module\": \"ESNext\",\n    \"moduleResolution\": \"bundler\"\n  }\n}",
        "Leaving strict mode off — you lose null-safety, the single most valuable TypeScript feature."
      ],
      [
        "Primitive types: string, number, boolean, null, undefined, symbol, bigint — plus any, unknown, never and void. Prefer unknown over any for untrusted input: unknown forces narrowing before use, any disables checking entirely.",
        "let name: string = \"Anna\";\nlet age: number = 21;\nlet active: boolean = true;\nlet data: unknown = fetchData(); // must narrow before use",
        "Typing everything as any — that is just JavaScript with extra steps. Use unknown and narrow."
      ],
      [
        "Arrays: string[] or Array<string>. Tuples are fixed-length, typed positions: [string, number] for a [name, score] pair. readonly arrays (readonly string[]) prevent mutation — great for props and state snapshots.",
        "const names: string[] = [\"Anna\", \"Bo\"];\nconst pair: [string, number] = [\"Anna\", 98];\nconst fixed: readonly number[] = [1, 2, 3];",
        "Typing a tuple variable as a plain array and losing position information — [string, number] vs (string|number)[] are very different."
      ],
      [
        "Object types describe shape: { name: string; age: number } with optional properties (age?: number) and readonly modifiers. Index signatures { [key: string]: string } model open-ended dictionaries. Excess property checks catch typos in object literals.",
        "interface User {\n  readonly id: number;\n  name: string;\n  age?: number; // optional\n}\nconst u: User = { id: 1, name: \"Anna\" };",
        "Marking every property optional 'to be safe' — you throw away the compiler's ability to catch missing data."
      ],
      [
        "Interfaces describe object shapes and can be EXTENDED (interface Admin extends User {...}) and MERGED (declaration merging). Modern practice: interfaces for public object APIs and classes; type aliases for unions and computed types.",
        "interface User { name: string; age: number }\ninterface Admin extends User { role: \"admin\" }\nconst a: Admin = { name: \"Bo\", age: 30, role: \"admin\" };",
        "Re-declaring an interface with the same name expecting an error — interfaces merge silently, which can hide conflicts; know the rule."
      ],
      [
        "Type aliases (type X = ...) name any type — unions, tuples, primitives, object shapes. type Status = 'loading' | 'ok' | 'error'. Aliases cannot be reopened like interfaces, but they are more flexible for computed types.",
        "type Status = \"loading\" | \"success\" | \"error\";\ntype Point = { x: number; y: number };\nlet s: Status = \"success\";",
        "Using a type alias where interface extension by library consumers matters — interfaces stay open, aliases are closed."
      ],
      [
        "Function types annotate parameters and return values; return type inference is usually enough internally, but explicit returns document public APIs. void means 'no meaningful return'; never means 'never returns' (throws or infinite loop).",
        "function add(a: number, b: number): number {\n  return a + b;\n}\nfunction log(msg: string): void {\n  console.log(msg);\n}",
        "Annotating every local variable (let x: number = 5) — inference already knows; annotate boundaries, let inference work inside."
      ],
      [
        "Unions (A | B) mean 'one of' — string | number accepts either and forces narrowing. Intersections (A & B) mean 'both' — merges properties. Model real-world state as discriminated unions: { status: 'ok', data } | { status: 'error', error }.",
        "type Id = string | number;\ntype WithName = { name: string };\ntype Aged = { age: number };\ntype Person = WithName & Aged; // has both\nfunction printId(id: Id) { /* must narrow */ }",
        "Accessing .length on string | number without narrowing — the compiler rightly refuses; union members only share SOME operations."
      ],
      [
        "Literal types pin exact values ('admin', 200). Enums list related constants (enum Direction { Up, Down }) — modern code often prefers union literals or const objects for tree-shaking and simplicity. as const makes values readonly literals.",
        "type Role = \"admin\" | \"user\";\nconst CONFIG = { api: \"/api\", retries: 3 } as const;\nenum Direction { Up, Down, Left, Right }",
        "Expecting enums to vanish like interfaces — enums emit real runtime objects; 'const enum' is the erasable one (with isolatedModules caveats)."
      ],
      [
        "Generics make types reusable with caller-chosen types: function first<T>(arr: T[]): T. Constraints (T extends { id: number }) bound what T may be. Inference usually fills T from arguments — explicit <string> is rarely needed.",
        "function identity<T>(value: T): T { return value; }\nidentity<number>(42);\nidentity(\"hi\"); // T inferred as string\nfunction byId<T extends { id: number }>(items: T[], id: number) {\n  return items.find(i => i.id === id);\n}",
        "Writing <any> generics everywhere — a generic constrained by nothing new behaves like any. Constrain meaningfully."
      ],
      [
        "Utility types transform existing types: Partial<T> (all optional), Required<T>, Pick<T,K>, Omit<T,K>, Record<K,V>, Readonly<T>, Exclude/Extract, NonNullable, ReturnType<F>, Parameters<F>, Awaited<T>. They are the standard library of type composition.",
        "type User = { id: number; name: string; email: string };\ntype Draft = Partial<User>;\ntype Pub = Pick<User, \"id\" | \"name\">;\ntype Scores = Record<string, number>;",
        "Hand-writing a second interface that mirrors another with slight changes — it drifts out of sync. Derive with utility types instead."
      ],
      [
        "Narrowing refines union types: typeof checks, instanceof, in operator, truthiness, equality, and discriminated unions via literal tags. Type guards (x is T) teach the compiler custom rules. After narrowing, each branch sees the precise type.",
        "function format(input: string | number): string {\n  if (typeof input === \"string\") return input.toUpperCase();\n  return input.toFixed(2);\n}\ntype Result = { ok: true; data: string } | { ok: false; error: string };",
        "Using 'as' assertions to skip narrowing — assertions lie to the compiler; a wrong assertion is a runtime crash waiting to happen."
      ],
      [
        "In React, type props with interfaces, state with generics useState<string>(''), refs with useRef<HTMLDivElement>(null), and events with React.MouseEvent<HTMLButtonElement>. Component return type is ReactNode/JSX.Element. children: ReactNode is the standard prop type.",
        "interface ButtonProps { label: string; onClick?: () => void }\nfunction Button({ label, onClick }: ButtonProps) {\n  return <button onClick={onClick}>{label}</button>;\n}\nconst [count, setCount] = useState<number>(0);",
        "Typing event handlers as any or () => {} — you lose e.currentTarget, preventDefault and autocomplete. Use the React event generics."
      ],
      [
        "A complete TS app layers types: API DTOs (unknown → validated), domain models, utility-derived view models, typed hooks (useState, useReducer), generics for reusable components, and strict tsconfig. Type the boundaries (API, props), infer the internals.",
        "type ApiUser = { id: number; name: string };\ntype ViewUser = Pick<ApiUser, \"id\" | \"name\">;\nasync function getUser(id: number): Promise<ViewUser> {\n  const res = await fetch(`/api/users/${id}`);\n  const data = (await res.json()) as ApiUser;\n  return { id: data.id, name: data.name };\n}",
        "Trusting res.json() as your DTO without runtime checks — JSON from the network is unknown; validate or narrow before casting."
      ]
    ]
  }
];
