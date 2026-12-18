import type { Achievement, Challenge, DailyMission, FunctionEntry, KbEntry, LearningPath, Project } from '../types';

export const challenges: Challenge[] = [
  {
    "id": "js-hello",
    "title": "Hello, Name!",
    "cat": "JavaScript",
    "lvl": "Beginner",
    "xp": 30,
    "kind": "js",
    "desc": "Print a greeting that includes a name stored in a variable.",
    "req": [
      "Declare a const name with your own name string",
      "Build the greeting with a template literal",
      "Print exactly: Hello, <your name>!"
    ],
    "starter": "const name = \"\";\n// TODO: print Hello, <name>!",
    "solution": "const name = \"Anna\";\nconsole.log(`Hello, ${name}!`);",
    "hints": [
      "Template literals use backticks: `Hello, ${name}!`",
      "console.log prints to the output panel"
    ],
    "check": {
      "outputIncludes": [
        "Hello,"
      ],
      "containsAll": [
        "console.log"
      ]
    }
  },
  {
    "id": "js-sum",
    "title": "Sum the Array",
    "cat": "JavaScript",
    "lvl": "Beginner",
    "xp": 30,
    "kind": "js",
    "desc": "Compute the sum of the numbers in the array and print it.",
    "req": [
      "Use reduce (or a loop) to sum [10, 20, 30, 40]",
      "Print the total (expected: 100)"
    ],
    "starter": "const numbers = [10, 20, 30, 40];\n// TODO: print the sum",
    "solution": "const numbers = [10, 20, 30, 40];\nconst total = numbers.reduce((sum, n) => sum + n, 0);\nconsole.log(total);",
    "hints": [
      "Hint: reduce((acc, n) => acc + n, 0)"
    ],
    "check": {
      "outputIncludes": [
        "100"
      ]
    }
  },
  {
    "id": "js-filter",
    "title": "Filter Passing Scores",
    "cat": "JavaScript",
    "lvl": "Beginner",
    "xp": 30,
    "kind": "js",
    "desc": "Filter the scores to keep only passing scores (>= 60) and print the resulting array.",
    "req": [
      "Use .filter()",
      "Print the filtered array — expect [98, 75, 60] as text [ 98, 75, 60 ]"
    ],
    "starter": "const scores = [98, 45, 75, 30, 60];\n// TODO: filter >= 60 and print",
    "solution": "const scores = [98, 45, 75, 30, 60];\nconsole.log(scores.filter(s => s >= 60));",
    "hints": [
      "filter keeps elements where the callback returns true"
    ],
    "check": {
      "outputIncludes": [
        "98",
        "75",
        "60"
      ],
      "outputExcludes": [
        "45"
      ]
    }
  },
  {
    "id": "js-fizz",
    "title": "FizzBuzz (1–15)",
    "cat": "JavaScript",
    "lvl": "Beginner",
    "xp": 40,
    "kind": "js",
    "desc": "Print numbers 1 to 15: multiples of 3 → Fizz, of 5 → Buzz, of both → FizzBuzz.",
    "req": [
      "Loop 1..15",
      "Check FizzBuzz (both) BEFORE single conditions"
    ],
    "starter": "// TODO: FizzBuzz from 1 to 15, one value per line",
    "solution": "for (let i = 1; i <= 15; i++) {\n  if (i % 3 === 0 && i % 5 === 0) console.log(\"FizzBuzz\");\n  else if (i % 3 === 0) console.log(\"Fizz\");\n  else if (i % 5 === 0) console.log(\"Buzz\");\n  else console.log(i);\n}",
    "hints": [
      "Check % 15 first",
      "% is the modulo (remainder) operator"
    ],
    "check": {
      "outputIncludes": [
        "FizzBuzz",
        "Fizz",
        "Buzz"
      ]
    }
  },
  {
    "id": "js-str",
    "title": "Clean the String",
    "cat": "JavaScript",
    "lvl": "Beginner",
    "xp": 30,
    "kind": "js",
    "desc": "Given a messy string, trim whitespace, lowercase it, and print the result.",
    "req": [
      "Start from: '  HeLLo TechCollege  '",
      "Result must be exactly: hello techcollege"
    ],
    "starter": "const s = \"  HeLLo TechCollege  \";\n// TODO: trim + lowercase + print",
    "solution": "const s = \"  HeLLo TechCollege  \";\nconsole.log(s.trim().toLowerCase());",
    "hints": [
      "Chain methods: s.trim().toLowerCase()"
    ],
    "check": {
      "outputIncludes": [
        "hello techcollege"
      ]
    }
  },
  {
    "id": "js-obj",
    "title": "Update the User",
    "cat": "JavaScript",
    "lvl": "Intermediate",
    "xp": 40,
    "kind": "js",
    "desc": "Create an updated copy of the user object with age 22 and city 'Aarhus', without mutating the original. Print both objects' changed fields.",
    "req": [
      "Use spread { ...user, age: 22, city: 'Aarhus' }",
      "Print updated.name, updated.age, updated.city",
      "Original must still show age 21"
    ],
    "starter": "const user = { name: \"Anna\", age: 21, city: \"Odense\" };\n// TODO: spread-copy and print updated fields + original age",
    "solution": "const user = { name: \"Anna\", age: 21, city: \"Odense\" };\nconst updated = { ...user, age: 22, city: \"Aarhus\" };\nconsole.log(updated.name, updated.age, updated.city);\nconsole.log(\"original age:\", user.age);",
    "hints": [
      "Spread first, override after: { ...user, age: 22 }"
    ],
    "check": {
      "outputIncludes": [
        "Anna",
        "22",
        "Aarhus"
      ],
      "containsAll": [
        "...user"
      ]
    }
  },
  {
    "id": "js-map",
    "title": "Double the Prices",
    "cat": "JavaScript",
    "lvl": "Beginner",
    "xp": 30,
    "kind": "js",
    "desc": "Map prices to doubled values and print the array.",
    "req": [
      "Input [5, 10, 15] → output [ 10, 20, 30 ]"
    ],
    "starter": "const prices = [5, 10, 15];\n// TODO: map to doubled and print",
    "solution": "const prices = [5, 10, 15];\nconsole.log(prices.map(p => p * 2));",
    "hints": [
      "map transforms each element into a new array"
    ],
    "check": {
      "outputIncludes": [
        "10",
        "20",
        "30"
      ]
    }
  },
  {
    "id": "js-closure",
    "title": "Make a Counter",
    "cat": "JavaScript",
    "lvl": "Intermediate",
    "xp": 50,
    "kind": "js",
    "desc": "Write a makeCounter function using a closure: each call increments and returns the count. Print 1, 2, 3 on separate lines/each call.",
    "req": [
      "makeCounter returns a function",
      "Three calls print 1, 2, 3"
    ],
    "starter": "function makeCounter() {\n  // TODO: closure counter\n}\nconst c = makeCounter();\n// TODO: call 3 times and print",
    "solution": "function makeCounter() {\n  let count = 0;\n  return () => ++count;\n}\nconst c = makeCounter();\nconsole.log(c());\nconsole.log(c());\nconsole.log(c());",
    "hints": [
      "The returned arrow function closes over 'count'"
    ],
    "check": {
      "outputIncludes": [
        "1",
        "2",
        "3"
      ]
    }
  },
  {
    "id": "js-async",
    "title": "Async Greeter",
    "cat": "JavaScript",
    "lvl": "Intermediate",
    "xp": 50,
    "kind": "js",
    "desc": "Write an async function greetLater(name) that waits 100ms (setTimeout wrapped in a Promise) then returns 'Hello, <name>!'. Await it and print.",
    "req": [
      "Use async/await + new Promise + setTimeout",
      "Print the awaited result"
    ],
    "starter": "async function greetLater(name) {\n  // TODO: wait 100ms, return greeting\n}\n// TODO: await and print greetLater('Anna')",
    "solution": "async function greetLater(name) {\n  await new Promise(r => setTimeout(r, 100));\n  return `Hello, ${name}!`;\n}\nconsole.log(await greetLater(\"Anna\"));",
    "hints": [
      "await new Promise(resolve => setTimeout(resolve, 100))"
    ],
    "check": {
      "outputIncludes": [
        "Hello, Anna!"
      ],
      "containsAll": [
        "async",
        "await"
      ]
    }
  },
  {
    "id": "js-reduce",
    "title": "Word Counter",
    "cat": "JavaScript",
    "lvl": "Intermediate",
    "xp": 50,
    "kind": "js",
    "desc": "Count word frequencies in ['html','css','html','js','css','html'] and print the object with counts (html: 3, css: 2, js: 1).",
    "req": [
      "Use reduce to build an object",
      "Print the counts object"
    ],
    "starter": "const words = [\"html\", \"css\", \"html\", \"js\", \"css\", \"html\"];\n// TODO: count with reduce and print",
    "solution": "const words = [\"html\", \"css\", \"html\", \"js\", \"css\", \"html\"];\nconst counts = words.reduce((acc, w) => { acc[w] = (acc[w] || 0) + 1; return acc; }, {});\nconsole.log(counts);",
    "hints": [
      "acc[w] = (acc[w] || 0) + 1 inside reduce"
    ],
    "check": {
      "outputIncludes": [
        "html",
        "css"
      ],
      "containsAll": [
        "reduce"
      ]
    }
  },
  {
    "id": "js-destructure",
    "title": "Swap and Extract",
    "cat": "JavaScript",
    "lvl": "Beginner",
    "xp": 30,
    "kind": "js",
    "desc": "Destructure [first, second] from [10, 20, 30], and {name, city} from a user object. Print all four values.",
    "req": [
      "Use array destructuring",
      "Use object destructuring"
    ],
    "starter": "const arr = [10, 20, 30];\nconst user = { name: \"Bo\", city: \"Vejle\" };\n// TODO: destructure and print first, second, name, city",
    "solution": "const arr = [10, 20, 30];\nconst user = { name: \"Bo\", city: \"Vejle\" };\nconst [first, second] = arr;\nconst { name, city } = user;\nconsole.log(first, second, name, city);",
    "hints": [
      "const [first, second] = arr;"
    ],
    "check": {
      "outputIncludes": [
        "Bo",
        "Vejle"
      ],
      "containsAll": [
        "const [",
        "const {"
      ]
    }
  },
  {
    "id": "html-profile",
    "title": "Semantic Profile Page",
    "cat": "HTML",
    "lvl": "Beginner",
    "xp": 40,
    "kind": "html",
    "desc": "Build a small semantic profile page with header/nav/main/section/footer, a heading hierarchy, an image with alt text, and a labelled form field.",
    "req": [
      "Use <header>, <nav>, <main>, <section>, <footer>",
      "Exactly one <h1>, then <h2>",
      "<img> with descriptive alt",
      "<label for> paired with an <input id>"
    ],
    "starter": "<!-- Build a semantic profile page here -->\n<h1>Your Name</h1>",
    "solution": "<header>\n  <nav><a href=\"/\">Home</a> <a href=\"/work\">Work</a></nav>\n</header>\n<main>\n  <section>\n    <h1>Anna Holm</h1>\n    <h2>Web Developer</h2>\n    <img src=\"portrait.jpg\" alt=\"Portrait of Anna Holm smiling\" width=\"200\" height=\"200\">\n    <p>I build accessible websites.</p>\n    <form>\n      <label for=\"email\">Email</label>\n      <input id=\"email\" type=\"email\" required>\n      <button type=\"submit\">Contact</button>\n    </form>\n  </section>\n</main>\n<footer>© 2026 Anna Holm</footer>",
    "hints": [
      "One <main> per page",
      "label for must match input id"
    ],
    "check": {
      "containsAll": [
        "<header",
        "<nav",
        "<main",
        "<section",
        "<footer",
        "<h1",
        "<h2",
        "alt=",
        "<label"
      ]
    }
  },
  {
    "id": "css-flex",
    "title": "Flexbox Nav Bar",
    "cat": "CSS",
    "lvl": "Beginner",
    "xp": 40,
    "kind": "html",
    "desc": "Style a navigation bar with Flexbox: logo left, links right, vertically centered, with gap. (HTML+CSS in the editor — put CSS in a <style> tag.)",
    "req": [
      "nav uses display:flex",
      "justify-content: space-between",
      "align-items: center",
      "gap on the links container"
    ],
    "starter": "<style>\n  /* TODO: style the nav with flexbox */\n</style>\n<nav>\n  <span>TechCollege</span>\n  <div><a href=\"/\">Home</a> <a href=\"/courses\">Courses</a></div>\n</nav>",
    "solution": "<style>\n  nav { display: flex; justify-content: space-between; align-items: center; padding: 12px 20px; background: #151E29; }\n  nav div { display: flex; gap: 16px; }\n  nav a { color: #38BDF8; text-decoration: none; }\n</style>\n<nav>\n  <span>TechCollege</span>\n  <div><a href=\"/\">Home</a> <a href=\"/courses\">Courses</a></div>\n</nav>",
    "hints": [
      "justify-content: space-between pushes extremes apart"
    ],
    "check": {
      "containsAll": [
        "display",
        "flex",
        "space-between",
        "align-items",
        "gap"
      ]
    }
  },
  {
    "id": "css-grid",
    "title": "Responsive Card Grid (no media queries!)",
    "cat": "CSS",
    "lvl": "Intermediate",
    "xp": 50,
    "kind": "html",
    "desc": "Create a grid of 3 cards that automatically wraps using repeat(auto-fit, minmax(...)). No @media allowed.",
    "req": [
      "display: grid",
      "grid-template-columns with auto-fit and minmax",
      "Cards have padding and a border or background"
    ],
    "starter": "<style>\n  /* TODO: responsive grid */\n</style>\n<div class=\"grid\">\n  <div class=\"card\">HTML</div>\n  <div class=\"card\">CSS</div>\n  <div class=\"card\">JavaScript</div>\n</div>",
    "solution": "<style>\n  .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 16px; }\n  .card { padding: 20px; border: 1px solid #263445; border-radius: 12px; background: #151E29; color: #F8FAFC; }\n</style>\n<div class=\"grid\">\n  <div class=\"card\">HTML</div>\n  <div class=\"card\">CSS</div>\n  <div class=\"card\">JavaScript</div>\n</div>",
    "hints": [
      "repeat(auto-fit, minmax(220px, 1fr)) does the responsiveness"
    ],
    "check": {
      "containsAll": [
        "display",
        "grid",
        "auto-fit",
        "minmax",
        "gap"
      ],
      "excludes": [
        "@media"
      ]
    }
  },
  {
    "id": "css-box",
    "title": "Fix the Box Model",
    "cat": "CSS",
    "lvl": "Beginner",
    "xp": 30,
    "kind": "html",
    "desc": "A card is 300px wide including padding and border, with rounded corners. Fix the starter CSS.",
    "req": [
      "box-sizing: border-box (global *)",
      "width: 300px",
      "border-radius in the value",
      "padding present"
    ],
    "starter": "<style>\n  /* TODO: make width include padding+border */\n  .card { width: 300px; padding: 24px; border: 2px solid #333; }\n</style>\n<div class=\"card\">Box model!</div>",
    "solution": "<style>\n  * { box-sizing: border-box; }\n  .card { width: 300px; padding: 24px; border: 2px solid #333; border-radius: 12px; }\n</style>\n<div class=\"card\">Box model!</div>",
    "hints": [
      "box-sizing: border-box on * is the standard reset"
    ],
    "check": {
      "containsAll": [
        "box-sizing",
        "border-box",
        "border-radius",
        "300px"
      ]
    }
  },
  {
    "id": "react-counter",
    "title": "React Counter Component",
    "cat": "React",
    "lvl": "Beginner",
    "xp": 50,
    "kind": "react",
    "desc": "Build a counter component with useState: buttons increment/decrement, count is displayed. (React playground format: define components, they render automatically.)",
    "req": [
      "useState for count",
      "Increment and decrement buttons",
      "Display the count"
    ],
    "starter": "function App() {\n  // TODO: useState counter with + and − buttons\n  return <p>Counter</p>;\n}",
    "solution": "function App() {\n  const [count, setCount] = React.useState(0);\n  return (<div>\n    <p>Count: {count}</p>\n    <button onClick={() => setCount(c => c + 1)}>+1</button>\n    <button onClick={() => setCount(c => c - 1)}>−1</button>\n  </div>);\n}",
    "hints": [
      "const [count, setCount] = React.useState(0)",
      "Use the updater form setCount(c => c + 1)"
    ],
    "check": {
      "containsAll": [
        "useState",
        "onClick"
      ]
    }
  },
  {
    "id": "ts-greet",
    "title": "Type a Greeting Function",
    "cat": "TypeScript",
    "lvl": "Beginner",
    "xp": 40,
    "kind": "ts",
    "desc": "Write a typed function greet(name: string, times?: number): string that calls/repeats the greeting. Print greet('Anna') → Hello, Anna!",
    "req": [
      "Parameter types annotated",
      "Return type string",
      "Handles optional times (repeat or append count)"
    ],
    "starter": "function greet(name, times) {\n  // TODO: add types + implementation\n}\nconsole.log(greet(\"Anna\"));",
    "solution": "function greet(name: string, times: number = 1): string {\n  const line = `Hello, ${name}!`;\n  return Array(times).fill(line).join(\" \");\n}\nconsole.log(greet(\"Anna\"));",
    "hints": [
      "Annotate params and : string return"
    ],
    "check": {
      "outputIncludes": [
        "Hello, Anna!"
      ],
      "containsAll": [
        ": string",
        ": number"
      ]
    }
  },
  {
    "id": "api-fetchsim",
    "title": "Parse the Response",
    "cat": "JavaScript",
    "lvl": "Intermediate",
    "xp": 40,
    "kind": "js",
    "desc": "Simulate an API response: given a JSON string, parse it, check res-like ok flag, and print the course title + lesson count.",
    "req": [
      "JSON.parse the string",
      "Check .ok === true",
      "Print title and lessons count"
    ],
    "starter": "const raw = '{\"ok\":true,\"data\":{\"title\":\"HTML\",\"lessons\":15}}';\n// TODO: parse, check ok, print title + lessons",
    "solution": "const raw = '{\"ok\":true,\"data\":{\"title\":\"HTML\",\"lessons\":15}}';\nconst res = JSON.parse(raw);\nif (!res.ok) throw new Error(\"Request failed\");\nconsole.log(res.data.title, res.data.lessons);",
    "hints": [
      "JSON.parse(raw) then res.data.title"
    ],
    "check": {
      "outputIncludes": [
        "HTML",
        "15"
      ],
      "containsAll": [
        "JSON.parse"
      ]
    }
  },
  {
    "id": "py-list",
    "title": "Python: Passing Scores",
    "cat": "Python",
    "lvl": "Beginner",
    "xp": 40,
    "kind": "py",
    "desc": "In Python: filter scores >= 60 from [98, 45, 75, 30, 60] with a list comprehension and print the result.",
    "req": [
      "Use a list comprehension",
      "Result contains 98, 75, 60 but not 45",
      "print(...) the list"
    ],
    "starter": "scores = [98, 45, 75, 30, 60]\n# TODO: comprehension + print",
    "solution": "scores = [98, 45, 75, 30, 60]\npassing = [s for s in scores if s >= 60]\nprint(passing)",
    "hints": [
      "[s for s in scores if s >= 60]"
    ],
    "check": {
      "type": "contains",
      "containsAll": [
        "print(",
        "for s in"
      ],
      "outputIncludes": [
        "98"
      ]
    }
  },
  {
    "id": "sql-select",
    "title": "SQL: Beginner Courses Query",
    "cat": "SQL",
    "lvl": "Beginner",
    "xp": 40,
    "kind": "sql",
    "desc": "Write a SQL query: from courses, select title and hours where level is 'Beginner', ordered by hours descending, limit 5.",
    "req": [
      "SELECT title, hours",
      "WHERE level = 'Beginner'",
      "ORDER BY hours DESC",
      "LIMIT 5"
    ],
    "starter": "-- Write your query here\nSELECT ",
    "solution": "SELECT title, hours\nFROM courses\nWHERE level = 'Beginner'\nORDER BY hours DESC\nLIMIT 5;",
    "hints": [
      "ORDER BY hours DESC sorts largest first"
    ],
    "check": {
      "type": "contains",
      "containsAll": [
        "SELECT",
        "WHERE",
        "ORDER BY",
        "DESC",
        "LIMIT"
      ]
    }
  },
  {
    "id": "scss-mixin",
    "title": "SCSS: Flex-Center Mixin",
    "cat": "SCSS",
    "lvl": "Intermediate",
    "xp": 40,
    "kind": "scss",
    "desc": "Define an SCSS mixin flex-center that centers with flexbox, and include it in a .hero rule.",
    "req": [
      "@mixin flex-center",
      "display: flex + align-items: center + justify-content: center",
      "@include flex-center in .hero"
    ],
    "starter": "// TODO: define mixin and use it\n.hero {\n  // @include here\n}",
    "solution": "@mixin flex-center {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.hero {\n  @include flex-center;\n  min-height: 300px;\n}",
    "hints": [
      "@mixin name { … } then @include name;"
    ],
    "check": {
      "type": "contains",
      "containsAll": [
        "@mixin",
        "@include",
        "display: flex",
        "align-items: center"
      ]
    }
  },
  {
    "id": "tw-button",
    "title": "Tailwind Button States",
    "cat": "Tailwind",
    "lvl": "Beginner",
    "xp": 40,
    "kind": "html",
    "desc": "Style a button with Tailwind utilities: violet background, white text, padding, rounded, hover state, focus-visible ring, disabled opacity. (HTML editor; include a style note is fine — classes matter.)",
    "req": [
      "bg-violet-600 (or bg-purple-600)",
      "hover: variant",
      "focus-visible: variant",
      "rounded + padding (p-/px-/py-)",
      "disabled:opacity-"
    ],
    "starter": "<button class=\"/* TODO utilities */\">Save</button>",
    "solution": "<button class=\"px-4 py-2 bg-violet-600 text-white font-semibold rounded-lg hover:bg-violet-500 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 disabled:opacity-50\">Save</button>",
    "hints": [
      "Variants prefix the utility: hover:bg-violet-500"
    ],
    "check": {
      "containsAll": [
        "bg-violet",
        "hover:",
        "focus-visible:",
        "rounded",
        "disabled:opacity"
      ]
    }
  },
  {
    "id": "js-sort",
    "title": "Sort Names Safely",
    "cat": "JavaScript",
    "lvl": "Intermediate",
    "xp": 40,
    "kind": "js",
    "desc": "Sort the names alphabetically WITHOUT mutating the original array. Print the sorted copy and the original.",
    "req": [
      "Use [...names].sort() spread copy",
      "Print sorted then original"
    ],
    "starter": "const names = [\"Bo\", \"Anna\", \"Carl\"];\n// TODO: copied sort + print both",
    "solution": "const names = [\"Bo\", \"Anna\", \"Carl\"];\nconst sorted = [...names].sort();\nconsole.log(sorted);\nconsole.log(names);",
    "hints": [
      "[...names].sort() sorts the copy"
    ],
    "check": {
      "outputIncludes": [
        "Anna"
      ],
      "containsAll": [
        "[...names]"
      ]
    }
  },
  {
    "id": "html-table",
    "title": "Accessible Data Table",
    "cat": "HTML",
    "lvl": "Beginner",
    "xp": 40,
    "kind": "html",
    "desc": "Build a table with caption, thead th scope, and tbody rows showing courses and hours.",
    "req": [
      "<table>, <caption>, <thead> with <th scope=\"col\">",
      "<tbody> rows with <td>",
      "At least 2 data rows"
    ],
    "starter": "<!-- TODO: accessible table of 2+ courses -->",
    "solution": "<table>\n  <caption>Course hours</caption>\n  <thead><tr><th scope=\"col\">Course</th><th scope=\"col\">Hours</th></tr></thead>\n  <tbody>\n    <tr><td>HTML</td><td>6</td></tr>\n    <tr><td>CSS</td><td>9</td></tr>\n  </tbody>\n</table>",
    "hints": [
      "scope=\"col\" on header cells helps screen readers"
    ],
    "check": {
      "containsAll": [
        "<table",
        "<caption",
        "scope=",
        "<tbody",
        "<td>"
      ]
    }
  },
  {
    "id": "js-closure2",
    "title": "Memoize with a Map",
    "cat": "JavaScript",
    "lvl": "Advanced",
    "xp": 60,
    "kind": "js",
    "desc": "Write memoize(fn) returning a cached version. Square 5 twice via the memoized fn and print both (25, 25).",
    "req": [
      "Cache keyed by argument (Map)",
      "Second call returns cached value",
      "Print 25 twice"
    ],
    "starter": "function memoize(fn) {\n  // TODO: Map cache\n}\nconst square = memoize(n => n * n);\n// TODO: call square(5) twice, print both",
    "solution": "function memoize(fn) {\n  const cache = new Map();\n  return (x) => {\n    if (!cache.has(x)) cache.set(x, fn(x));\n    return cache.get(x);\n  };\n}\nconst square = memoize(n => n * n);\nconsole.log(square(5));\nconsole.log(square(5));",
    "hints": [
      "new Map(); cache.get/set/has"
    ],
    "check": {
      "outputIncludes": [
        "25"
      ],
      "containsAll": [
        "Map",
        "memoize"
      ]
    }
  },
  {
    "id": "css-var",
    "title": "Theme with CSS Variables",
    "cat": "CSS",
    "lvl": "Beginner",
    "xp": 40,
    "kind": "html",
    "desc": "Define --brand and --bg on :root and use var() in a button/card. Change nothing else.",
    "req": [
      "--brand defined on :root",
      "var(--brand) used",
      "var( for background too"
    ],
    "starter": "<style>\n  /* TODO: :root variables + usage */\n  .btn { padding: 10px 16px; }\n</style>\n<button class=\"btn\">Save</button>",
    "solution": "<style>\n  :root { --brand: #8B5CF6; --bg: #151E29; }\n  .btn { padding: 10px 16px; background: var(--brand); color: #fff; border-radius: 10px; }\n  body { background: var(--bg); }\n</style>\n<button class=\"btn\">Save</button>",
    "hints": [
      ":root { --brand: #8B5CF6; } then background: var(--brand)"
    ],
    "check": {
      "containsAll": [
        ":root",
        "--brand",
        "var(--brand)"
      ]
    }
  },
  {
    "id": "react-list",
    "title": "React Course List",
    "cat": "React",
    "lvl": "Beginner",
    "xp": 50,
    "kind": "react",
    "desc": "Render a list of courses with .map and proper keys. Course rows show title and hours.",
    "req": [
      "courses.map(...)",
      "key prop with course.id",
      "title + hours displayed"
    ],
    "starter": "function App() {\n  const courses = [\n    { id: 1, title: \"HTML\", hours: 6 },\n    { id: 2, title: \"CSS\", hours: 9 },\n  ];\n  // TODO: map to rows with keys\n  return <p>Courses</p>;\n}",
    "solution": "function App() {\n  const courses = [\n    { id: 1, title: \"HTML\", hours: 6 },\n    { id: 2, title: \"CSS\", hours: 9 },\n  ];\n  return (<ul>{courses.map(c => (\n    <li key={c.id}>{c.title} — {c.hours}h</li>\n  ))}</ul>);\n}",
    "hints": [
      "key must be stable: key={c.id}"
    ],
    "check": {
      "containsAll": [
        ".map(",
        "key="
      ]
    }
  },
  {
    "id": "ts-interface",
    "title": "Typed API Response",
    "cat": "TypeScript",
    "lvl": "Intermediate",
    "xp": 50,
    "kind": "ts",
    "desc": "Define an interface Course { id: number; title: string } and a function getTitle(c: Course): string. Create a course and print getTitle(...) = CSS.",
    "req": [
      "interface Course with typed fields",
      "Function param typed Course, returns string",
      "Print CSS"
    ],
    "starter": "interface Course {\n  // TODO: id + title fields\n}\nfunction getTitle(c) {\n  // TODO: typed param/return\n}\nconst course = { id: 2, title: \"CSS\" };\nconsole.log(getTitle(course));",
    "solution": "interface Course {\n  id: number;\n  title: string;\n}\nfunction getTitle(c: Course): string {\n  return c.title;\n}\nconst course: Course = { id: 2, title: \"CSS\" };\nconsole.log(getTitle(course));",
    "hints": [
      "interface Course { id: number; title: string }"
    ],
    "check": {
      "outputIncludes": [
        "CSS"
      ],
      "containsAll": [
        "interface",
        "Course"
      ]
    }
  }
];

export const functions: FunctionEntry[] = [
  {
    "name": "map()",
    "cat": "Array Methods",
    "lang": "JavaScript",
    "desc": "Transforms each element and returns a NEW array (same length). The most-used array method.",
    "syntax": "arr.map((item, index, arr) => newValue)",
    "params": "callback(item, index, array); optional thisArg",
    "ret": "New array with transformed values",
    "example": "[1,2,3].map(n => n * 2)",
    "output": "[2, 4, 6]",
    "use": "Rendering lists in React, formatting prices, extracting fields.",
    "mistake": "Expecting the original to change — map never mutates. Use forEach if you truly don't need a result."
  },
  {
    "name": "filter()",
    "cat": "Array Methods",
    "lang": "JavaScript",
    "desc": "Returns a NEW array with only elements where the callback returns true.",
    "syntax": "arr.filter((item) => boolean)",
    "params": "callback(item, index, array)",
    "ret": "Subset array (possibly empty)",
    "example": "[98,45,75].filter(s => s >= 60)",
    "output": "[98, 75]",
    "use": "Search results, valid items only, passing scores.",
    "mistake": "Returning a truthy object instead of boolean still works — but return explicit booleans for clarity."
  },
  {
    "name": "find()",
    "cat": "Array Methods",
    "lang": "JavaScript",
    "desc": "Returns the FIRST element matching the callback, or undefined.",
    "syntax": "arr.find((item) => boolean)",
    "params": "callback(item, index, array)",
    "ret": "First match or undefined",
    "example": "[{id:1},{id:2}].find(u => u.id === 2)",
    "output": "{id: 2}",
    "use": "Look up by id, first matching user/product.",
    "mistake": "Using find when you need ALL matches (that's filter) or index (findIndex)."
  },
  {
    "name": "findIndex()",
    "cat": "Array Methods",
    "lang": "JavaScript",
    "desc": "Returns the index of the first match, or -1.",
    "syntax": "arr.findIndex((item) => boolean)",
    "params": "callback(item, index, array)",
    "ret": "Index (number) or -1",
    "example": "['a','b','c'].findIndex(x => x === 'b')",
    "output": "1",
    "use": "Splice removals, cursor positions.",
    "mistake": "Forgetting -1 means not found — check before using as an index."
  },
  {
    "name": "forEach()",
    "cat": "Array Methods",
    "lang": "JavaScript",
    "desc": "Runs a callback for each element. Returns undefined — for visiting, not transforming.",
    "syntax": "arr.forEach((item) => { /* do thing */ })",
    "params": "callback(item, index, array)",
    "ret": "undefined",
    "example": "['a','b'].forEach(x => console.log(x))",
    "output": "a\\nb (logged)",
    "use": "Side effects: logging, DOM updates, counters.",
    "mistake": "Using forEach where you need a return value (use map) or need to break (forEach can't break — use for...of)."
  },
  {
    "name": "reduce()",
    "cat": "Array Methods",
    "lang": "JavaScript",
    "desc": "Folds an array into one value (sum, object, string…) with an accumulator. Most powerful, least obvious.",
    "syntax": "arr.reduce((acc, item) => newAcc, initialValue)",
    "params": "callback(accumulator, item, index, array); initialValue (strongly recommended)",
    "ret": "Single accumulated value",
    "example": "[1,2,3].reduce((a,b) => a+b, 0)",
    "output": "6",
    "use": "Totals, grouping/counting, flattening.",
    "mistake": "Omitting the initial value — empty arrays then throw, and single-element arrays skip the callback. Always pass initialValue."
  },
  {
    "name": "sort()",
    "cat": "Array Methods",
    "lang": "JavaScript",
    "desc": "Sorts IN PLACE. Default sort is lexicographic (string) — numbers need a comparator!",
    "syntax": "arr.sort((a, b) => a - b) // ascending numbers",
    "params": "compareFn(a, b): negative → a first",
    "ret": "The same (mutated) array",
    "example": "[3,1,2].sort((a,b) => a-b)",
    "output": "[1, 2, 3]",
    "use": "Alphabetical/date/numeric ordering.",
    "mistake": "[10,1,2].sort() gives [1,10,2] (lexicographic). Always pass a comparator for numbers/dates. And copy first if the original matters."
  },
  {
    "name": "some()",
    "cat": "Array Methods",
    "lang": "JavaScript",
    "desc": "Returns true if ANY element passes the callback.",
    "syntax": "arr.some((item) => boolean)",
    "params": "callback(item, index, array)",
    "ret": "boolean",
    "example": "[1,2,3].some(n => n > 2)",
    "output": "true",
    "use": "Validation: any errors? any items left?",
    "mistake": "some on empty array returns false — usually what you want, just know it."
  },
  {
    "name": "every()",
    "cat": "Array Methods",
    "lang": "JavaScript",
    "desc": "Returns true only if ALL elements pass (vacuously true on empty arrays!).",
    "syntax": "arr.every((item) => boolean)",
    "params": "callback(item, index, array)",
    "ret": "boolean",
    "example": "[2,4,6].every(n => n % 2 === 0)",
    "output": "true",
    "use": "All fields valid, all items in stock.",
    "mistake": "Empty array → true. If 'no items' should fail validation, check length too."
  },
  {
    "name": "includes()",
    "cat": "Array Methods",
    "lang": "JavaScript",
    "desc": "Returns true if the array contains the value (SameValueZero: NaN matches NaN).",
    "syntax": "arr.includes(value[, fromIndex])",
    "params": "value to find; optional start index",
    "ret": "boolean",
    "example": "['html','css'].includes('css')",
    "output": "true",
    "use": "Membership tests, permission lists.",
    "mistake": "includes uses strict equality for objects — same reference only. For object fields use .some(u => u.id === x)."
  },
  {
    "name": "push() / pop()",
    "cat": "Array Methods",
    "lang": "JavaScript",
    "desc": "push adds to the end (returns new length); pop removes from the end (returns removed). Both mutate.",
    "syntax": "arr.push(item); arr.pop()",
    "params": "push: items…; pop: none",
    "ret": "push → length; pop → removed element",
    "example": "const a=[1]; a.push(2); a.pop();",
    "output": "a is [1] again",
    "use": "Building lists imperatively; stack behavior.",
    "mistake": "In React state, push/pop mutate — copy immutably ([...arr, x]) or React may skip re-render."
  },
  {
    "name": "slice()",
    "cat": "Array Methods",
    "lang": "JavaScript",
    "desc": "Returns a shallow copy of a portion [start, end) — negative indexes count from the end. Never mutates.",
    "syntax": "arr.slice([start[, end]])",
    "params": "start (default 0), end (default length)",
    "ret": "New array segment",
    "example": "[1,2,3,4].slice(1, 3)",
    "output": "[2, 3]",
    "use": "Pagination windows, copies, last-N.",
    "mistake": "Confusing slice (copy, end-exclusive) with splice (mutates!) — the classic pair mixup."
  },
  {
    "name": "splice()",
    "cat": "Array Methods",
    "lang": "JavaScript",
    "desc": "Mutates: removes/replaces/inserts at an index. Returns removed elements.",
    "syntax": "arr.splice(start, deleteCount, ...items)",
    "params": "start index, how many to delete, items to insert",
    "ret": "Array of removed elements",
    "example": "const a=[1,2,3]; a.splice(1,1,9);",
    "output": "a = [1, 9, 3]",
    "use": "Mid-array insert/remove (non-React mutable code).",
    "mistake": "splice returns REMOVED items — a common surprise. In React, prefer filter/concat immutably."
  },
  {
    "name": "reverse()",
    "cat": "Array Methods",
    "lang": "JavaScript",
    "desc": "Reverses IN PLACE and returns the same array.",
    "syntax": "arr.reverse()",
    "params": "none",
    "ret": "Same array (mutated)",
    "example": "[1,2,3].reverse()",
    "output": "[3, 2, 1]",
    "use": "Descending displays, stack flips.",
    "mistake": "Mutates — copy first when the original must survive: [...arr].reverse()."
  },
  {
    "name": "flat() / flatMap()",
    "cat": "Array Methods",
    "lang": "JavaScript",
    "desc": "flat(depth) flattens nested arrays; flatMap maps then flattens one level.",
    "syntax": "arr.flat([depth]); arr.flatMap(fn)",
    "params": "depth (default 1, Infinity allowed); mapper fn",
    "ret": "New flattened array",
    "example": "[[1,2],[3]].flat()",
    "output": "[1, 2, 3]",
    "use": "API payloads with nested lists, removing holes.",
    "mistake": "flat() default depth 1 — deeply nested data needs explicit Infinity or repeated flattening."
  },
  {
    "name": "split()",
    "cat": "String Methods",
    "lang": "JavaScript",
    "desc": "Splits a string into an array at a separator (string or regex).",
    "syntax": "str.split(separator[, limit])",
    "params": "separator; optional max pieces",
    "ret": "Array of substrings",
    "example": "'a,b,c'.split(',')",
    "output": "['a', 'b', 'c']",
    "use": "CSV-ish parsing, tags input, URL parts.",
    "mistake": "split('') splits into characters (UTF-16 units — emoji break). For grapheme-safe splitting use [...str]."
  },
  {
    "name": "String slice() / substring()",
    "cat": "String Methods",
    "lang": "JavaScript",
    "desc": "Extracts a substring. slice supports negative indexes; substring swaps args and clamps negatives to 0.",
    "syntax": "str.slice(start[, end])",
    "params": "start/end indexes; end exclusive",
    "ret": "New string (strings immutable)",
    "example": "'TechCollege'.slice(0, 4)",
    "output": "Tech",
    "use": "Truncation, prefixes, last chars (slice(-3)).",
    "mistake": "slice vs substring negative handling differs — default to slice unless you have a reason."
  },
  {
    "name": "replace() / replaceAll()",
    "cat": "String Methods",
    "lang": "JavaScript",
    "desc": "replace swaps the FIRST match (string pattern) or all regex matches; replaceAll swaps every occurrence.",
    "syntax": "str.replace(pattern, replacement)",
    "params": "string|RegExp; replacement string or function",
    "ret": "New string",
    "example": "'a-b-a'.replaceAll('-', '/')",
    "output": "a/b/a",
    "use": "Slugify, censor, templating.",
    "mistake": "String replace replaces only the first occurrence — use replaceAll or /pattern/g."
  },
  {
    "name": "String includes()",
    "cat": "String Methods",
    "lang": "JavaScript",
    "desc": "Tests substring presence (case-sensitive).",
    "syntax": "str.includes(search[, position])",
    "params": "substring; optional start position",
    "ret": "boolean",
    "example": "'TechCollege'.includes('College')",
    "output": "true",
    "use": "Search filters, flag checks (lowercase both sides for insensitive).",
    "mistake": "Case sensitivity surprises — 'HTML'.includes('html') is false. Normalize case first."
  },
  {
    "name": "startsWith() / endsWith()",
    "cat": "String Methods",
    "lang": "JavaScript",
    "desc": "Tests prefix/suffix (optional position/length constraints).",
    "syntax": "str.startsWith(prefix[, position])",
    "params": "prefix/suffix string; optional position",
    "ret": "boolean",
    "example": "'https://…'.startsWith('https://')",
    "output": "true",
    "use": "Protocol checks, extensions, namespaces.",
    "mistake": "Checking extensions with endsWith('.jpg') misses '.JPG' — lowercase first."
  },
  {
    "name": "trim()",
    "cat": "String Methods",
    "lang": "JavaScript",
    "desc": "Removes whitespace from both ends (trimStart/trimEnd for one side).",
    "syntax": "str.trim()",
    "params": "none",
    "ret": "New trimmed string",
    "example": "'  hi  '.trim()",
    "output": "'hi'",
    "use": "Form inputs (always trim user text at edges!), emptiness checks.",
    "mistake": "Trimmed result dropped — assign it: s = s.trim(). Strings never mutate in place."
  },
  {
    "name": "toLowerCase() / toUpperCase()",
    "cat": "String Methods",
    "lang": "JavaScript",
    "desc": "Case conversion per Unicode rules (locale variants exist).",
    "syntax": "str.toLowerCase()",
    "params": "none (locale-aware variants take lang)",
    "ret": "New string",
    "example": "'TechCollege'.toLowerCase()",
    "output": "'techcollege'",
    "use": "Case-insensitive compare/search/sort keys.",
    "mistake": "Turkish i/İ problems for locale-sensitive apps — toLocaleLowerCase('tr') where needed."
  },
  {
    "name": "charAt() / indexOf()",
    "cat": "String Methods",
    "lang": "JavaScript",
    "desc": "charAt gets a char by index ('' out of range); indexOf finds first index (-1 if absent).",
    "syntax": "str.charAt(index); str.indexOf(search)",
    "params": "index / substring",
    "ret": "character string / index number",
    "example": "'abc'.charAt(1); 'abcabc'.indexOf('b', 2)",
    "output": "'b'; 4",
    "use": "Probing formats, finding separators.",
    "mistake": "code units vs code points with emoji — prefer [...str] iteration for unicode-safe work."
  },
  {
    "name": "repeat() / padStart() / padEnd()",
    "cat": "String Methods",
    "lang": "JavaScript",
    "desc": "repeat(n) duplicates; padStart/padEnd pad to a target length (seeds: '0', '* ').",
    "syntax": "str.repeat(n); str.padStart(len, fill)",
    "params": "count / target length + fill string",
    "ret": "New string",
    "example": "'7'.padStart(3, '0')",
    "output": "'007'",
    "use": "Stars/dividers, zero-padded codes, tables.",
    "mistake": "Negative/fractional counts: repeat floors and throws on negative; pad with multi-char fill truncates mid-pattern — usually fine."
  },
  {
    "name": "Object.keys() / values() / entries()",
    "cat": "Object Methods",
    "lang": "JavaScript",
    "desc": "List an object's own enumerable keys/values/[key,value] pairs.",
    "syntax": "Object.keys(obj)",
    "params": "object",
    "ret": "Arrays (keys order: integer-like first, then insertion)",
    "example": "Object.keys({a:1,b:2})",
    "output": "['a', 'b']",
    "use": "Rendering stat lists, serializing, existence checks.",
    "mistake": "Integer-like keys sort numerically FIRST regardless of insertion — don't depend on mixed-key order."
  },
  {
    "name": "Object.assign()",
    "cat": "Object Methods",
    "lang": "JavaScript",
    "desc": "Shallow merge: copies sources onto target (later wins), returns target. Spread does the same immutably.",
    "syntax": "Object.assign(target, ...sources)",
    "params": "target object + sources",
    "ret": "Target (mutated)",
    "example": "Object.assign({}, defaults, opts)",
    "output": "Merged object",
    "use": "Legacy merging; prefer spread { ...a, ...b } in modern code.",
    "mistake": "Mutates the first argument — Object.assign(obj, …) changes obj. Pass {} first or use spread."
  },
  {
    "name": "Object.freeze() / hasOwn()",
    "cat": "Object Methods",
    "lang": "JavaScript",
    "desc": "freeze makes an object immutable (shallow!); hasOwn checks own property existence safely.",
    "syntax": "Object.freeze(obj); Object.hasOwn(obj, 'key')",
    "params": "object (+ key)",
    "ret": "Frozen object / boolean",
    "example": "Object.hasOwn({a:1}, 'a')",
    "output": "true",
    "use": "Constants/configs; safe own-checks vs prototype keys.",
    "mistake": "freeze is shallow — nested objects stay mutable. Deep-freeze needs recursion (or structured patterns)."
  },
  {
    "name": "JSON.parse() / JSON.stringify()",
    "cat": "Other Functions",
    "lang": "JavaScript",
    "desc": "Parse JSON text → values; serialize values → JSON text. The API/storage pair.",
    "syntax": "JSON.parse(text[, reviver]); JSON.stringify(value[, replacer, space])",
    "params": "text/value; optional reviver/replacer; indent space",
    "ret": "Parsed value / JSON string",
    "example": "JSON.parse('{\"a\":1}')",
    "output": "{a: 1}",
    "use": "APIs, localStorage, files, config.",
    "mistake": "parse throws on invalid/empty input — try/catch + fallbacks. stringify drops undefined/functions and throws on cycles/BigInt."
  },
  {
    "name": "parseInt() / parseFloat() / Number()",
    "cat": "Other Functions",
    "lang": "JavaScript",
    "desc": "Number parsing: parseInt radix-aware; parseFloat leading-decimal; Number: strict whole-string conversion.",
    "syntax": "parseInt(str, radix); Number(value)",
    "params": "string/value; radix 2–36 for parseInt",
    "ret": "number (NaN on failure)",
    "example": "Number('42'); parseInt('12px', 10)",
    "output": "42; 12",
    "use": "Form numbers, URL params, widths.",
    "mistake": "parseInt('08') surprises without radix (legacy octal) — ALWAYS pass radix 10. Number('') is 0, parseFloat('') is NaN — know your tool."
  },
  {
    "name": "String() / Boolean()",
    "cat": "Other Functions",
    "lang": "JavaScript",
    "desc": "Explicit conversions: String(x) stringifies; Boolean(x) truthiness test.",
    "syntax": "String(value); Boolean(value)",
    "params": "any value",
    "ret": "string / boolean",
    "example": "Boolean('') ; String(42)",
    "output": "false; '42'",
    "use": "Clear conversions over implicit coercion tricks.",
    "mistake": "Boolean('false') is TRUE (non-empty string) — parse strings to booleans deliberately."
  },
  {
    "name": "Math.round() / floor() / ceil()",
    "cat": "Other Functions",
    "lang": "JavaScript",
    "desc": "Rounding modes: round (half up, ties toward +∞), floor (−∞), ceil (+∞), trunc (toward 0).",
    "syntax": "Math.round(x)",
    "params": "number",
    "ret": "integer number",
    "example": "Math.round(2.5); Math.floor(-1.5)",
    "output": "3; -2",
    "use": "Display rounding, grid math, pagination.",
    "mistake": "Floating point: 1.005 rounds unexpectedly (binary representation). Use epsilon tricks for money-critical rounding."
  },
  {
    "name": "Math.random()",
    "cat": "Other Functions",
    "lang": "JavaScript",
    "desc": "Uniform [0,1) float. Scale/shift for ranges; int via floor.",
    "syntax": "Math.floor(Math.random() * max)",
    "params": "none",
    "ret": "float in [0, 1)",
    "example": "Math.floor(Math.random() * 6) + 1",
    "output": "1–6 (dice)",
    "use": "Dice, jitter, sampling, shuffle seed.",
    "mistake": "Not cryptographic — never for tokens/IDs. Use crypto.getRandomValues / randomUUID."
  },
  {
    "name": "setTimeout() / clearTimeout()",
    "cat": "Other Functions",
    "lang": "JavaScript",
    "desc": "Schedule once after ms (returns id); clear cancels. Minimum clamped ~0–4ms, nesting clamped deeper.",
    "syntax": "const id = setTimeout(fn, ms, ...args)",
    "params": "callback, delay ms, extra args",
    "ret": "Timeout id (number/browser, object/Node)",
    "example": "const t = setTimeout(save, 500); clearTimeout(t);",
    "output": "save() runs once after ~500ms, unless cleared first",
    "use": "Debounce, retries, deferred work.",
    "mistake": "Forgetting clear in debounce/cleanup → zombie callbacks after unmount. Store id, clear on cleanup."
  },
  {
    "name": "setInterval() / clearInterval()",
    "cat": "Other Functions",
    "lang": "JavaScript",
    "desc": "Schedule repeatedly every ms until cleared. Async callbacks can overlap if slower than the interval.",
    "syntax": "const id = setInterval(tick, 1000)",
    "params": "callback, interval ms, args",
    "ret": "Interval id",
    "example": "const t = setInterval(updateClock, 1000);",
    "output": "updateClock() runs every 1000ms until clearInterval(t)",
    "use": "Clocks, polling (prefer recursive setTimeout for async work).",
    "mistake": "Intervals drift and pile up overlaps — for async polling use setTimeout chains (next run scheduled after completion)."
  },
  {
    "name": "useState()",
    "cat": "React Functions",
    "lang": "React",
    "desc": "State hook: [value, setter]. Re-renders component on change. Setter takes value or updater (prev)=>next.",
    "syntax": "const [x, setX] = useState(initial)",
    "params": "initial value or lazy initializer fn",
    "ret": "[currentValue, stableSetter]",
    "example": "const [n, setN] = useState(0)",
    "output": "n is 0 on first render; setN(5) re-renders with n === 5",
    "use": "Any dynamic UI value: counts, toggles, inputs.",
    "mistake": "Mutating state (arr.push) — always create new collections. Stale reads: use updater form for dependent updates."
  },
  {
    "name": "useEffect()",
    "cat": "React Functions",
    "lang": "React",
    "desc": "Side-effect hook after render: subscriptions, fetching, timers. Deps array controls re-runs; cleanup on change/unmount.",
    "syntax": "useEffect(() => { /* setup */ return () => {}; }, [deps])",
    "params": "setup fn (optional cleanup), dependency array",
    "ret": "void",
    "example": "useEffect(() => { const t = setTimeout(save, 300); return () => clearTimeout(t); }, [text])",
    "output": "save() fires 300ms after the last change to text; pending timers are cleared on re-run/unmount",
    "use": "Syncing with external systems ONLY (DOM, network, timers).",
    "mistake": "Using effects to derive state from props (setX(prop) in effect) — derive during render or key by prop. Missing deps → stale closures."
  },
  {
    "name": "useContext()",
    "cat": "React Functions",
    "lang": "React",
    "desc": "Reads nearest Provider value for a context. Re-renders consumer when provider value changes.",
    "syntax": "const v = useContext(MyContext)",
    "params": "Context object",
    "ret": "Context value",
    "example": "const theme = useContext(ThemeContext)",
    "output": "theme holds the nearest <ThemeContext.Provider value={...}> value",
    "use": "Theme, auth, locale — genuinely global plumbing.",
    "mistake": "One mega-context re-rendering everything — split contexts by change frequency; memoize provider values."
  },
  {
    "name": "useRef()",
    "cat": "React Functions",
    "lang": "React",
    "desc": "Mutable box {current} that never triggers renders: DOM refs, timer ids, previous values.",
    "syntax": "const ref = useRef(initial)",
    "params": "initial current value",
    "ret": "Ref object (stable identity)",
    "example": "const inputRef = useRef(null); inputRef.current?.focus()",
    "output": "inputRef.current is the <input> DOM node after mount; focus() focuses it",
    "use": "DOM access, storing ids without re-renders.",
    "mistake": "Reading/writing ref.current during render for derived values — use state/effects for render-affecting data."
  },
  {
    "name": "useReducer()",
    "cat": "React Functions",
    "lang": "React",
    "desc": "Reducer pattern for complex state: dispatch(action) → pure reducer computes next state.",
    "syntax": "const [state, dispatch] = useReducer(reducer, initialArg)",
    "params": "reducer fn, initial state (or init fn)",
    "ret": "[state, dispatch]",
    "example": "dispatch({ type: 'add', item })",
    "output": "reducer(state, { type: 'add', item }) runs and state becomes its return value",
    "use": "Forms, carts, wizards — multi-field interdependent state.",
    "mistake": "Impure reducers (mutating state, side effects inside) — reducers must be pure; effects happen in handlers."
  },
  {
    "name": "useMemo()",
    "cat": "React Functions",
    "lang": "React",
    "desc": "Memoizes a computed value; recomputes only when deps change.",
    "syntax": "const v = useMemo(() => compute(), [deps])",
    "params": "factory fn, deps",
    "ret": "Cached value",
    "example": "const total = useMemo(() => sum(items), [items])",
    "output": "total recomputes only when items changes; same reference otherwise",
    "use": "Expensive derivations proven hot by Profiler.",
    "mistake": "Memoizing cheap math 'just in case' — the cache itself costs. Measure first."
  },
  {
    "name": "useCallback()",
    "cat": "React Functions",
    "lang": "React",
    "desc": "Memoizes a function identity so memoized children don't re-render spuriously.",
    "syntax": "const fn = useCallback(() => {}, [deps])",
    "params": "callback, deps",
    "ret": "Stable callback",
    "example": "const save = useCallback(() => persist(id), [id])",
    "output": "save keeps the same function identity across renders until id changes",
    "use": "Passing handlers to React.memo children.",
    "mistake": "Expecting useCallback alone to stop re-renders — children also need memo + stable props."
  },
  {
    "name": "useId()",
    "cat": "React Functions",
    "lang": "React",
    "desc": "Stable unique id for a11y wiring (label/htmlFor) — SSR-safe, not for list keys.",
    "syntax": "const id = useId()",
    "params": "none",
    "ret": "String like «:r0:»",
    "example": "const id = useId(); <label htmlFor={id}>",
    "output": "id is a stable string like \":r0:\", matching across server and client render",
    "use": "Form field ids, aria-describedby targets.",
    "mistake": "Using useId as list key — ids are for DOM/a11y linkage, keys must reflect item identity."
  },
  {
    "name": "useTransition() / useDeferredValue()",
    "cat": "React Functions",
    "lang": "React",
    "desc": "Mark state updates as non-urgent: transitions keep UI responsive during heavy renders; deferred value lags behind fast-typing.",
    "syntax": "const [isPending, start] = useTransition(); const dv = useDeferredValue(q)",
    "params": "update fn / value",
    "ret": "[pending, startTransition] / lagging value",
    "example": "start(() => setResults(filter(query))); const dv = useDeferredValue(query)",
    "output": "isPending is true while the heavy update renders in the background; dv briefly lags behind query",
    "use": "Search filters over big lists, tab switches with heavy content.",
    "mistake": "Wrapping urgent feedback (button press states) in transitions — defeats perceived responsiveness. Urgent stays urgent."
  },
  {
    "name": "Partial<T>",
    "cat": "TypeScript Types",
    "lang": "TypeScript",
    "desc": "All properties optional — drafts, patches, update payloads.",
    "syntax": "type Draft = Partial<User>",
    "params": "object type T",
    "ret": "{ [K in keyof T]?: T[K] }",
    "example": "function update(id: string, patch: Partial<User>) {}",
    "output": "patch may omit any User field: { name: 'Ann' } type-checks",
    "use": "PATCH bodies, edit forms, defaults merging.",
    "mistake": "Partial of nested objects is shallow — nested fields stay required. Use DeepPartial custom types when needed."
  },
  {
    "name": "Required<T> / Readonly<T>",
    "cat": "TypeScript Types",
    "lang": "TypeScript",
    "desc": "Required: strip optionality. Readonly: shallow readonly modifiers everywhere.",
    "syntax": "type Full = Required<Draft>; type Lock = Readonly<User>",
    "params": "object type T",
    "ret": "Transformed type",
    "example": "const full: Full = { ...draft, id: '1' } as Full; const lock: Lock = user",
    "output": "Full has every User field mandatory; lock's properties are read-only at compile time",
    "use": "Finalizing drafts; immutable props/config.",
    "mistake": "Readonly is compile-time only — runtime mutation still works in JS. Freeze at runtime if required."
  },
  {
    "name": "Pick<T, K> / Omit<T, K>",
    "cat": "TypeScript Types",
    "lang": "TypeScript",
    "desc": "Subset by keys (Pick) or complement (Omit).",
    "syntax": "type Pub = Pick<User, 'id' | 'name'>",
    "params": "type T, key union K",
    "ret": "Subset type",
    "example": "type Pub = Pick<User, 'id' | 'name'>; type Priv = Omit<User, 'password'>",
    "output": "Pub has only id and name; Priv has every User field except password",
    "use": "Public DTOs from internal models; form field subsets.",
    "mistake": "Omit with 'id | string' accidentally picks wrong — K must be keyof T literals; typos are compile errors (good)."
  },
  {
    "name": "Record<K, V>",
    "cat": "TypeScript Types",
    "lang": "TypeScript",
    "desc": "Dictionary type: all K keys map to V (string index maps in TS).",
    "syntax": "type Scores = Record<string, number>",
    "params": "key type K, value type V",
    "ret": "Object type",
    "example": "const scores: Record<string, number> = { ann: 10 }",
    "output": "scores.ann is 10; scores.bob is undefined but typed as number (unsound without noUncheckedIndexedAccess)",
    "use": "lookup tables, i18n bundles, count maps.",
    "mistake": "Record<string, number> allows ANY string key — no autocomplete/typo safety. Union keys for closed sets."
  },
  {
    "name": "Exclude<T, U> / Extract<T, U>",
    "cat": "TypeScript Types",
    "lang": "TypeScript",
    "desc": "Exclude removes U members from union T; Extract keeps only U members.",
    "syntax": "type Teal = Exclude<Color, 'red'>",
    "params": "union T, member(s) U",
    "ret": "Filtered union",
    "example": "type Teal = Exclude<'red' | 'teal', 'red'>; type Reds = Extract<'red' | 'teal', 'red'>",
    "output": "Teal is 'teal'; Reds is 'red'",
    "use": "Variant narrowing, handler subsets.",
    "mistake": "Exclude uses assignability — Exclude<'a'|'b', string> removes both (both assignable to string). Know distribution."
  },
  {
    "name": "NonNullable<T> / ReturnType<F> / Parameters<F> / Awaited<T>",
    "cat": "TypeScript Types",
    "lang": "TypeScript",
    "desc": "NonNullable strips null/undefined; ReturnType/Parameters introspect function signatures; Awaited unwraps Promises recursively.",
    "syntax": "ReturnType<typeof fn>; Awaited<Promise<User>>",
    "params": "type / function type",
    "ret": "Derived type",
    "example": "type R = ReturnType<typeof fetchUser>; type A = Awaited<R>",
    "output": "R is Promise<User>; A unwraps it to User",
    "use": "API typing, mocking props from functions, async unwrapping.",
    "mistake": "ReturnType of overloaded fns gives LAST overload — usually fine, know it. Awaited on non-promises returns T unchanged."
  }
];

export const kb: KbEntry[] = [
  {
    "title": "Virtual DOM & Reconciliation",
    "cat": "React",
    "def": "React keeps a lightweight Virtual DOM tree; on state change it diffs new vs previous tree and applies minimal real-DOM updates.",
    "whenUse": "Understanding why re-renders are cheap-ish but not free, and why keys matter.",
    "syntax": "<Item key={item.id} /> // key = identity for diffing",
    "example": "Reordering without keys reuses DOM by position; with keys it moves nodes correctly.",
    "explain": "Keys give elements stable identity so React patches/moves the right nodes and preserves state.",
    "mistake": "Index keys on dynamic lists — state sticks to positions, not items, after reorder/delete.",
    "related": "useMemo, React.memo, lists"
  },
  {
    "title": "Closure",
    "cat": "JavaScript",
    "def": "A function remembering variables from its lexical scope even after that scope finished executing.",
    "whenUse": "Counters, memoize, event handlers, module privacy.",
    "syntax": "function make(){ let n=0; return () => ++n; }",
    "example": "const c = make(); c(); // 1 — n persists inside the closure.",
    "explain": "The inner function captures the binding (not a copy), so mutations persist across calls.",
    "mistake": "Loop-created closures sharing one variable (classic var bug) — use let per-iteration binding.",
    "related": "Scope, useCallback, memoize"
  },
  {
    "title": "Hoisting",
    "cat": "JavaScript",
    "def": "Declarations are conceptually lifted to the top of their scope before execution: function declarations fully, var declarations (value undefined), let/const into TDZ.",
    "whenUse": "Predicting reference errors and ordering surprises.",
    "syntax": "f(); function f(){} // works\n// x before let x → ReferenceError (TDZ)",
    "example": "console.log(a); var a = 1; // undefined, not error.",
    "explain": "Engines hoist to implement function declarations anywhere; TDZ prevents accidental early use of let/const.",
    "mistake": "Reading let/const before declaration line — TDZ ReferenceError. Declare first, use after.",
    "related": "Scope, var vs let"
  },
  {
    "title": "Scope (Block, Function, Lexical)",
    "cat": "JavaScript",
    "def": "Scope defines where a name is visible: block ({}) for let/const, function for var/params, lexical (definition site) for closures.",
    "whenUse": "Avoiding collisions, leaks, and shadow bugs.",
    "syntax": "{ let x = 1; } // x invisible outside",
    "example": "Outer const shared; inner let shadows intentionally with renamed purpose.",
    "explain": "Lookup walks scope chain outward; shadowing hides outer names within inner scopes.",
    "mistake": "Accidental global leaks from undeclared assignment in sloppy mode — modules/strict prevent.",
    "related": "Closures, hoisting"
  },
  {
    "title": "Promises",
    "cat": "JavaScript",
    "def": "An object representing eventual success/failure of async work: pending → fulfilled/rejected; consumed via .then/.catch or await.",
    "whenUse": "Any async operation: fetch, timers, files.",
    "syntax": "fetch(url).then(r=>r.json()).catch(err=>{})",
    "example": "Promise.all([...]) waits for all; race settles first.",
    "explain": "Handlers queue as microtasks when settled; chaining transforms values; catch handles rejections.",
    "mistake": "Unhandled rejections (missing catch) fail silently in consoles — always terminal catch or try/catch with await.",
    "related": "Async/await, fetch"
  },
  {
    "title": "Event Loop",
    "cat": "JavaScript",
    "def": "Single-threaded runtime that empties call stack, drains microtask queue (Promises), then runs one macrotask (timer/IO callback), looping.",
    "whenUse": "Explaining ordering: sync → microtasks → timers; designing non-blocking code.",
    "syntax": "console.log(1); Promise.resolve().then(()=>console.log(2)); setTimeout(()=>console.log(3));",
    "example": "Output: 1, 2, 3 — microtasks beat timers.",
    "explain": "Browser/Node schedule next macrotask after microtask drain, enabling responsive UI with async I/O.",
    "mistake": "Blocking the loop with heavy sync loops — frames/requests freeze. Chunk or worker it.",
    "related": "Promises, async"
  },
  {
    "title": "Specificity & Cascade",
    "cat": "CSS",
    "def": "Cascade resolves competing declarations by origin, importance, specificity (IDs>classes>elements), then source order.",
    "whenUse": "Debugging 'why isn't my style applying?'",
    "syntax": "#id (100) > .class (10) > element (1); later wins ties. !important top.",
    "example": ".card { color: red } article.card { color: blue } // (0,1,1) wins",
    "explain": "Specificity sums selectors; inline styles beat sheets; !important flips origin priority.",
    "mistake": "Escalating selector chains to win wars — restructure classes instead.",
    "related": "Selectors, CSS Modules"
  },
  {
    "title": "Box Model & box-sizing",
    "cat": "CSS",
    "def": "Content + padding + border + margin. border-box makes width include padding+border (the sane default).",
    "whenUse": "Every layout sizing decision.",
    "syntax": "* { box-sizing: border-box; }",
    "example": "width:300px with padding 24 + border 2 → 300 total (border-box) vs 352 (content-box).",
    "explain": "box-sizing controls whether specified width measures content or border edge.",
    "mistake": "Width surprises (overflow by padding+border) — reset border-box globally.",
    "related": "Flexbox sizing, Grid fr"
  },
  {
    "title": "Flexbox Axes",
    "cat": "CSS",
    "def": "Single-direction layout: main axis (justify-content) + cross axis (align-items), gap, wrap, flex-grow/shrink/basis.",
    "whenUse": "Nav bars, button rows, centering, toolbars.",
    "syntax": ".row{ display:flex; justify-content:space-between; align-items:center; gap:16px; }",
    "example": "flex:1 items share leftover space proportionally to grow factor.",
    "explain": "Flex items size along main axis by basis/grow/shrink; cross axis stretches by default.",
    "mistake": "Centering with margins — three flex lines do it; also: flex-direction changes which axis is which!",
    "related": "Grid, alignment"
  },
  {
    "title": "CSS Grid Tracks",
    "cat": "CSS",
    "def": "Two-dimensional track layout: fr shares, minmax bounds, repeat/auto-fit for intrinsic responsiveness, named areas.",
    "whenUse": "Page layouts, card galleries, dashboards.",
    "syntax": "grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));",
    "example": "auto-fit collapses empty tracks — columns wrap without media queries.",
    "explain": "fr = fraction of free space; minmax floors prevent crush; auto-fit/fill differ on empty tracks.",
    "mistake": "Hand-computing px columns — fr/minmax exist so the grid does math.",
    "related": "Media queries, responsive"
  },
  {
    "title": "Media Queries (Mobile-First)",
    "cat": "CSS",
    "def": "Conditional styles by viewport/features: (min-width: 768px), orientation, hover, prefers-reduced-motion.",
    "whenUse": "Breakpoint adaptations; capability/accessibility variants.",
    "syntax": "@media (min-width: 768px) { .nav{ flex-direction: row; } }",
    "example": "Base = phone layout; min-width layers enhance upward.",
    "explain": "Mobile-first CSS ships smallest styles first; breakpoints where layout breaks, not device names.",
    "mistake": "Desktop-first + max-width fix-up piles; also using CSS vars in media conditions (invalid).",
    "related": "Responsive design"
  },
  {
    "title": "Semantic HTML Landmarks",
    "cat": "HTML",
    "def": "header/nav/main/article/section/aside/footer expose page regions to AT and search engines; one main per page.",
    "whenUse": "Every page skeleton.",
    "syntax": "<header><nav aria-label='Primary'>…</nav></header><main>…</main>",
    "example": "Skip link to #main for keyboard users.",
    "explain": "Landmarks let screen-reader users jump regions; headings outline content hierarchy.",
    "mistake": "div soup everywhere — no landmarks, no outline, poor AT/SEO.",
    "related": "Accessibility, headings"
  },
  {
    "title": "Forms Accessibility",
    "cat": "HTML",
    "def": "Labelled controls (label for+id), autocomplete tokens, described errors via aria-describedby/aria-invalid, fieldset/legend groups.",
    "whenUse": "Every form, without exception.",
    "syntax": "<label for='e'>Email</label><input id='e' type='email' aria-describedby='eh'>",
    "example": "Error summary role=alert on failed submit; focus first error.",
    "explain": "Programmatic labels give controls accessible names; descriptions attach hints/errors to fields.",
    "mistake": "Placeholder-as-label and color-only errors — invisible to many users.",
    "related": "React Hook Form, Zod"
  },
  {
    "title": "Generics",
    "cat": "TypeScript",
    "def": "Type parameters make functions/classes reusable over caller-chosen types with constraints and inference.",
    "whenUse": "Reusable utils, API clients, component props with unknown item types.",
    "syntax": "function first<T>(xs: T[]): T { return xs[0]; }",
    "example": "first<number>([1,2]) infers T=number from args typically.",
    "explain": "<T extends Constraint> bounds allowed types; inference fills T from usage.",
    "mistake": "<any> generics everywhere = no safety. Constrain meaningfully (extends {id:number}).",
    "related": "Utility types, narrowing"
  },
  {
    "title": "Discriminated Unions",
    "cat": "TypeScript",
    "def": "Unions tagged by a literal discriminant (status: 'ok' | 'error') so branches narrow to exact members.",
    "whenUse": "API results, state machines, form steps.",
    "syntax": "type R = {status:'ok';data:string} | {status:'error';error:string}",
    "example": "if (r.status==='ok') r.data // narrowed safely",
    "explain": "The literal field acts as a type switch the compiler exhaustively checks.",
    "mistake": "Optional-everything blob types (data? + error?) — discriminated unions make illegal states unrepresentable.",
    "related": "Narrowing, exhaustive switch (never)"
  },
  {
    "title": "Type Narrowing & Guards",
    "cat": "TypeScript",
    "def": "Refining union types via typeof/instanceof/in/truthiness/equality checks and custom predicates (x is T).",
    "whenUse": "Any union handling before member access.",
    "syntax": "if (typeof v === 'string') v.toUpperCase();",
    "example": "Custom guard: function isUser(x): x is User { return … }",
    "explain": "Control flow analysis tracks narrowed types per branch; guards teach custom rules.",
    "mistake": "'as' assertions skipping narrowing — lies to the compiler; wrong assertions crash at runtime.",
    "related": "unknown, unions"
  },
  {
    "title": "DOM APIs Essentials",
    "cat": "JavaScript",
    "def": "querySelector(All) selection, textContent (safe text), classList, createElement/append, dataset for data-* values.",
    "whenUse": "Vanilla DOM work and understanding React abstractions.",
    "syntax": "document.querySelector('#save').classList.add('done')",
    "example": "textContent = userInput is XSS-safe; innerHTML parses markup.",
    "explain": "The DOM is a live tree; selectors find nodes; APIs mutate structure/style/content.",
    "mistake": "innerHTML with user data (XSS) — default textContent; escape if HTML truly needed.",
    "related": "Events, delegation"
  },
  {
    "title": "Event Delegation",
    "cat": "JavaScript",
    "def": "One listener on a parent handles bubbled events from many children via event.target matching — ideal for dynamic lists.",
    "whenUse": "Long/dynamic lists, tables, menus.",
    "syntax": "list.addEventListener('click', e => { const b = e.target.closest('button'); … })",
    "example": "Items added later work without rebinding.",
    "explain": "Events bubble target→ancestors; delegation centralizes handling at a stable ancestor.",
    "mistake": "Binding per-item listeners to dynamic content — new items lack handlers; delegation fixes.",
    "related": "Events, closest()"
  },
  {
    "title": "HTTP Status Codes",
    "cat": "API",
    "def": "200 OK, 201 Created, 204 No Content, 400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found, 409 Conflict, 422 Unprocessable, 500 Server Error.",
    "whenUse": "Designing/consuming every API response.",
    "syntax": "if (!res.ok) throw new Error('HTTP ' + res.status)",
    "example": "fetch RESOLVES on 404/500 — res.ok check is mandatory.",
    "explain": "Statuses are the contract: success classes, client errors (fix request), server errors (their bug).",
    "mistake": "Treating any resolved fetch as success — always branch on status.",
    "related": "REST, fetch"
  },
  {
    "title": "REST Resources",
    "cat": "API",
    "def": "Noun URLs (/courses, /courses/12/lessons) + verbs (GET/POST/PATCH/DELETE) + status codes + stateless JSON representation.",
    "whenUse": "Designing API surfaces both sides.",
    "syntax": "GET /courses/:id/lessons/:n",
    "example": "Collections plural; sub-resources nest ownership.",
    "explain": "Resource modeling makes APIs cacheable, predictable, tool-friendly (OpenAPI).",
    "mistake": "RPC verbs in URLs (/getCourse?id=) — uncacheable, inconsistent.",
    "related": "HTTP methods, pagination"
  },
  {
    "title": "BEM Naming",
    "cat": "CSS",
    "def": "Block__Element--Modifier naming (card__title--large) for explicit, scoped-ish class architecture in plain CSS.",
    "whenUse": "Large vanilla CSS codebases without modules.",
    "syntax": ".course-card__title--highlight { … }",
    "example": "Modifiers toggle variants without specificity wars.",
    "explain": "Flat single-class selectors keep specificity low and ownership readable in markup.",
    "mistake": "Mixing BEM with deep nesting chains — pick one system per codebase.",
    "related": "CSS Modules, specificity"
  },
  {
    "title": "Design Tokens",
    "cat": "UI/UX",
    "def": "Named design values (color brand, space 4, radius card) stored as CSS vars/TS theme — single source for Figma↔code.",
    "whenUse": "Any design system; theming; dark mode.",
    "syntax": ":root{ --brand:#8B5CF6; --space-4:1rem; }",
    "example": "Components consume var(--brand) — retheme = one edit.",
    "explain": "Tokens separate decisions (values) from usage (components); variants derive systematically.",
    "mistake": "Hard-coded hex/spacing per component — tokenize or theming/dark mode becomes archaeology.",
    "related": "Atomic Design, theming"
  },
  {
    "title": "Git Workflow (Trunk-Based)",
    "cat": "Tools",
    "def": "Short-lived feature branches off main, small PRs with CI gates, squash/merge consistently, protect main.",
    "whenUse": "Team repositories of any size.",
    "syntax": "git checkout -b feat/quiz && … && gh pr create",
    "example": "PR: description + tests + screenshots; green CI merges.",
    "explain": "Small batches integrate safely; reviews + automation catch defects pre-main.",
    "mistake": "Long-lived branches diverging for weeks — merge pain compounds daily.",
    "related": "Branches, PRs, CI"
  },
  {
    "title": "npm & package.json",
    "cat": "Tools",
    "def": "Manifest (deps/scripts/engines/type) + lockfile for reproducible installs; -D for devDeps; npx for binaries.",
    "whenUse": "Every Node project.",
    "syntax": "npm i -D vite && npm run build",
    "example": "Lockfile committed; node_modules gitignored/disposable.",
    "explain": "package.json declares intent, lockfile pins exact tree — together reproduction is deterministic.",
    "mistake": "Hand-editing node_modules or skipping lockfile — 'works on my machine' forever.",
    "related": "Vite, semantic versioning"
  }
];

export const projects: Project[] = [
  {
    "id": "p1",
    "title": "Personal HTML Profile",
    "lvl": "Beginner",
    "xp": 300,
    "tech": [
      "HTML",
      "Semantic HTML",
      "Accessibility"
    ],
    "desc": "A one-page personal profile built with pure semantic HTML — no CSS framework, no JavaScript. The focus: structure and meaning.",
    "objectives": [
      "Use header/nav/main/section/footer correctly",
      "Build a correct heading outline (one h1)",
      "Pair every form control with a label"
    ],
    "steps": [
      "Sketch the regions on paper (wireframe)",
      "Write the HTML skeleton with landmarks",
      "Add heading hierarchy h1→h2→h3",
      "Add an image with meaningful alt text",
      "Add a contact form (labelled email + message)",
      "Validate at validator.w3.org"
    ],
    "checklist": [
      "Exactly one <main> and one <h1>",
      "Nav is inside <header> with aria-label",
      "Every input has <label for> matching its id",
      "Image alt describes content not filename",
      "No <div> used where a semantic tag fits",
      "Page passes HTML validation"
    ]
  },
  {
    "id": "p2",
    "title": "Responsive Portfolio",
    "lvl": "Beginner",
    "xp": 300,
    "tech": [
      "HTML",
      "CSS",
      "Flexbox",
      "Grid",
      "Media Queries"
    ],
    "desc": "Turn the profile into a polished responsive portfolio: sticky header, hero, project grid, contact section — mobile-first.",
    "objectives": [
      "Implement mobile-first responsive breakpoints",
      "Lay out a card grid with CSS Grid auto-fit",
      "Style interactive states (hover/focus-visible)"
    ],
    "steps": [
      "Start from Project 1 structure",
      "Add CSS variables for palette",
      "Flexbox header + Grid projects",
      "Media queries at 640/900/1200",
      "Focus-visible styles + reduced-motion guard",
      "Test at 360 / 768 / 1440 widths"
    ],
    "checklist": [
      "No horizontal scroll at 360px",
      "Grid uses auto-fit/minmax (no JS)",
      "Header sticky with backdrop blur",
      "All interactive elements show focus rings",
      "Images have width/height (no CLS)",
      "prefers-reduced-motion respected"
    ]
  },
  {
    "id": "p3",
    "title": "CSS Card Collection",
    "lvl": "Beginner",
    "xp": 300,
    "tech": [
      "CSS",
      "Box Model",
      "Transitions"
    ],
    "desc": "A gallery of 6 distinct card designs (pricing, profile, article, stats, product, notification) demonstrating box model, shadows and hover motion.",
    "objectives": [
      "Master padding/border/margin visually",
      "Create elevation via layered shadows",
      "Animate transform on hover at 60fps"
    ],
    "steps": [
      "Define token variables (colors, radius, shadow)",
      "Build base card + 5 variants",
      "Add hover lift (transform only)",
      "Number badges with absolute positioning",
      "Responsive grid wrapper"
    ],
    "checklist": [
      "box-sizing: border-box globally",
      "Shadows layered, subtle",
      "Hover uses transform/opacity only",
      "Variants vary layout, not just color",
      "Focus-within state on interactive cards"
    ]
  },
  {
    "id": "p4",
    "title": "JavaScript Calculator",
    "lvl": "Beginner",
    "xp": 300,
    "tech": [
      "JavaScript",
      "DOM",
      "Events"
    ],
    "desc": "A working calculator: digit/operator entry, chained operations, clear/backspace, keyboard support and error-safe division.",
    "objectives": [
      "Model calculator state (current, previous, operator)",
      "Wire buttons + keyboard events",
      "Handle edge cases (divide by zero, decimals)"
    ],
    "steps": [
      "Markup: display + button grid",
      "State machine in JS (no eval!)",
      "Digit/operator/equals/clear handlers",
      "Keyboard listener (0-9 + - * / Enter Esc)",
      "Format display numbers (locale)",
      "Test edge cases list"
    ],
    "checklist": [
      "No eval()/Function on user input",
      "Divide-by-zero shows friendly Error",
      "Multiple decimals impossible",
      "Keyboard fully operable",
      "Buttons are real <button> elements"
    ]
  },
  {
    "id": "p5",
    "title": "Interactive To-Do List",
    "lvl": "Beginner",
    "xp": 300,
    "tech": [
      "JavaScript",
      "DOM",
      "localStorage",
      "JSON"
    ],
    "desc": "Full CRUD to-do app: add/complete/delete/filter tasks, persisted with localStorage, keyboard accessible, empty states included.",
    "objectives": [
      "Render lists from state (single source of truth)",
      "Persist tasks as JSON safely (try/catch)",
      "Implement filters + counts"
    ],
    "steps": [
      "State shape: [{id,text,done,createdAt}]",
      "Render function from state",
      "Add/toggle/delete handlers (delegation)",
      "Filters: all/active/done + counts",
      "localStorage load/save with defaults",
      "Announce changes (aria-live)"
    ],
    "checklist": [
      "Refresh keeps tasks (persistence works)",
      "Corrupt storage falls back to defaults",
      "Delete via event delegation",
      "User text rendered with textContent (no XSS)",
      "Empty state message when list is empty"
    ]
  },
  {
    "id": "p6",
    "title": "Weather App (API)",
    "lvl": "Intermediate",
    "xp": 300,
    "tech": [
      "JavaScript",
      "Fetch API",
      "Async/Await",
      "CSS"
    ],
    "desc": "City search weather dashboard using a public weather API: current conditions, hourly forecast, loading/error/empty states, recent cities persisted.",
    "objectives": [
      "Build typed fetch flow with error handling",
      "Manage loading/error/empty UI states",
      "Persist recent searches"
    ],
    "steps": [
      "Choose API + read its contract",
      "api client with ApiError mapping",
      "Search form + debounce",
      "Render current + forecast",
      "Recent cities chips (localStorage)",
      "Geolocation optional button"
    ],
    "checklist": [
      "404 city shows friendly 'not found'",
      "Network failure shows retry",
      "Loading skeleton during fetch",
      "API key via env var, never in repo",
      "Units toggle °C/°F works"
    ]
  },
  {
    "id": "p7",
    "title": "Movie Search Application",
    "lvl": "Intermediate",
    "xp": 300,
    "tech": [
      "React",
      "Fetch",
      "State",
      "CSS Modules"
    ],
    "desc": "Search movies by title with paginated results, detail modal, favorites persisted to localStorage and URL-synced search (?q=).",
    "objectives": [
      "Drive UI from URL search params",
      "Implement pagination without losing scroll sanity",
      "Persist favorites with versioned storage keys"
    ],
    "steps": [
      "Scaffold Vite React TS app",
      "api layer with types + error mapping",
      "useSearchParams for q/page",
      "Results grid + detail modal (focus trap)",
      "Favorites context + localStorage",
      "Loading skeletons + empty state"
    ],
    "checklist": [
      "Search survives refresh via URL",
      "Modal traps focus, Esc closes",
      "Favorites persist across reloads",
      "No results state is designed",
      "AbortController cancels stale searches"
    ]
  },
  {
    "id": "p8",
    "title": "React Component Library",
    "lvl": "Intermediate",
    "xp": 300,
    "tech": [
      "React",
      "TypeScript",
      "Styled Components or CSS Modules"
    ],
    "desc": "Publish-worthy primitives: Button, Input, Card, Modal, Tabs with variants, states, a11y, docs page and tests.",
    "objectives": [
      "Design variant APIs with TypeScript unions",
      "Build accessible primitives (focus, aria)",
      "Document components in a showcase page"
    ],
    "steps": [
      "Theme tokens (CSS vars or ThemeProvider)",
      "Button/Input with loading+error states",
      "Modal with focus trap + Esc",
      "Tabs with roving tabindex",
      "Showcase page per component",
      "RTL tests for interactions"
    ],
    "checklist": [
      "Every interactive element keyboard-operable",
      "Variants typed (no any in props)",
      "Modal returns focus to trigger",
      "Documented states visible in showcase",
      "Zero console warnings in showcase"
    ]
  },
  {
    "id": "p9",
    "title": "TypeScript Task Manager",
    "lvl": "Intermediate",
    "xp": 300,
    "tech": [
      "TypeScript",
      "React",
      "Hooks",
      "Local Storage"
    ],
    "desc": "Kanban-lite task board: columns, drag-free move buttons, priorities, due dates, strict TS domain models and a reducer.",
    "objectives": [
      "Model domain with discriminated unions",
      "Manage board state with useReducer",
      "Validate persisted data on load"
    ],
    "steps": [
      "Types: Task, Column, Board + status unions",
      "Reducer: add/move/update/delete",
      "Persistence with schemaish guards",
      "Filters by priority/search",
      "Stats header (counts per column)"
    ],
    "checklist": [
      "strict TS, zero any in domain code",
      "Reducer pure + unit-testable shape",
      "Load validates stored JSON shape",
      "Keyboard operable moves (buttons)",
      "Empty columns show placeholders"
    ]
  },
  {
    "id": "p10",
    "title": "Responsive Dashboard",
    "lvl": "Intermediate",
    "xp": 300,
    "tech": [
      "HTML",
      "CSS Grid",
      "Charts (SVG)",
      "JavaScript"
    ],
    "desc": "Admin-style dashboard: sidebar layout, stat cards, SVG bar chart from data, table with sticky header — fully responsive.",
    "objectives": [
      "Compose app-shell grid (sidebar+content)",
      "Render data-driven SVG chart",
      "Make tables usable on mobile"
    ],
    "steps": [
      "Shell: grid areas sidebar/main",
      "Stat cards row (auto-fit)",
      "SVG bars from JS data array",
      "Table: sticky thead, card-mode mobile",
      "Dark/light toggle with variables"
    ],
    "checklist": [
      "Sidebar collapses to top bar on mobile",
      "Chart has text equivalent (table/aria)",
      "Table readable at 360px",
      "Theme toggle persists",
      "No layout shift when toggling"
    ]
  },
  {
    "id": "p11",
    "title": "React Authentication Application",
    "lvl": "Advanced",
    "xp": 300,
    "tech": [
      "React",
      "React Router",
      "Context",
      "Forms",
      "Zod"
    ],
    "desc": "Complete auth-app front end: register/login with RHF+Zod, AuthContext, protected routes, session revalidation — demo backend clearly labelled.",
    "objectives": [
      "Wire AuthProvider with loading states",
      "Protect routes + post-login redirect",
      "Map server field errors to form"
    ],
    "steps": [
      "Routes: guest pages + protected subtree",
      "AuthContext: user/status/login/logout",
      "Login/register forms (RHF+Zod)",
      "/auth/me revalidation on mount",
      "Demo-mode banner + docs panel",
      "Logout clears scoped storage"
    ],
    "checklist": [
      "No flash of logged-out UI on refresh",
      "Redirect returns user to intended page",
      "Generic credential error message",
      "Demo limitations explained in UI",
      "Protected API simulated with guards"
    ]
  },
  {
    "id": "p12",
    "title": "API-Driven Fitness Website",
    "lvl": "Advanced",
    "xp": 300,
    "tech": [
      "React",
      "API Integration",
      "Tailwind",
      "State"
    ],
    "desc": "Explore exercises from a public fitness API: category filters, search, detail views, workout builder with localStorage persistence.",
    "objectives": [
      "Model external API with DTO mapping",
      "Combine server+URL+local state",
      "Build optimistic add/remove flows"
    ],
    "steps": [
      "API exploration + DTO types",
      "Filter/search via query params",
      "Exercise detail route",
      "Workout builder (local state)",
      "Persist workout (versioned key)",
      "Skeleton/empty/error states"
    ],
    "checklist": [
      "API shape changes don't crash UI (guards)",
      "Workout survives reload",
      "Filters shareable via URL",
      "Images lazy + sized",
      "Offline shows cached workout"
    ]
  },
  {
    "id": "p13",
    "title": "React Router Multi-Page Site",
    "lvl": "Advanced",
    "xp": 300,
    "tech": [
      "React Router",
      "Layouts",
      "Nested Routes"
    ],
    "desc": "A 4-section site (home, courses, course detail, dashboard) with nested layouts, dynamic segments, protected subtree and designed 404.",
    "objectives": [
      "Compose nested route tree with layouts",
      "Implement params + Outlet architecture",
      "Add scroll restoration + active nav"
    ],
    "steps": [
      "Route tree sketch (map URLs)",
      "Root layout + section layouts",
      "Course detail with :id lessons",
      "RequireAuth subtree + redirect state",
      "Catch-all NotFound page",
      "NavLink active states"
    ],
    "checklist": [
      "Deep links reload correctly (fallback)",
      "Back/forward works per history",
      "404 designed with home/search links",
      "Params coerced/validated (NaN→404)",
      "Layouts don't remount on child nav"
    ]
  },
  {
    "id": "p14",
    "title": "Full Design System",
    "lvl": "Advanced",
    "xp": 300,
    "tech": [
      "Figma",
      "Tokens",
      "Components",
      "Docs"
    ],
    "desc": "End-to-end design system: tokens synced Figma→code, primitives, patterns, usage docs — then rebuild a page ONLY from system pieces.",
    "objectives": [
      "Define tokens (color/space/type/radius)",
      "Build primitives from tokens only",
      "Prove with a page built from the system"
    ],
    "steps": [
      "Audit current hex/spacing chaos",
      "Token set v1 (CSS vars + TS theme)",
      "Button/Input/Card/Modal primitives",
      "Docs: when-to-use per component",
      "Rebuild the TechCollege Web dashboard from the design system",
      "Lint: ban raw hex in components"
    ],
    "checklist": [
      "Zero hard-coded hex outside tokens",
      "Dark mode = token swap only",
      "Every component has states + docs",
      "Page rebuilt uses only primitives",
      "Contrast AA verified for token pairs"
    ]
  },
  {
    "id": "p15",
    "title": "Complete Frontend Application",
    "lvl": "Advanced",
    "xp": 300,
    "tech": [
      "React",
      "TypeScript",
      "Router",
      "API",
      "Testing",
      "PWA"
    ],
    "desc": "Capstone: a production-shaped app — feature folders, typed API layer, auth demo, design system, tests, performance budgets, PWA shell and deployment.",
    "objectives": [
      "Assemble professional architecture",
      "Ship with tests + CI mindset",
      "Harden performance + offline basics"
    ],
    "steps": [
      "Plan features + route map + data contracts",
      "Scaffold: strict TS, api layer, query cache",
      "Build features (courses, practice, notes)",
      "Tests: units + RTL + 2 E2E journeys",
      "Perf: budgets, lazy routes, image opt",
      "PWA: manifest + SW precache shell",
      "Deploy + README + smoke test"
    ],
    "checklist": [
      "Zero any in domain code",
      "Deep links work in production",
      "LCP<2.5s on throttled Moto profile",
      "Offline reload shows shell",
      "README: run/test/deploy documented",
      "No secrets in repo (env example only)"
    ]
  }
];

export const achievements: Achievement[] = [
  {
    "id": "first-lesson",
    "icon": "🌱",
    "title": "First Steps",
    "desc": "Complete your first lesson."
  },
  {
    "id": "first-quiz",
    "icon": "🎯",
    "title": "Quiz Starter",
    "desc": "Pass your first lesson quiz."
  },
  {
    "id": "quiz-perfect",
    "icon": "💯",
    "title": "Perfect Score",
    "desc": "Score 100% on a lesson quiz."
  },
  {
    "id": "quiz-champion",
    "icon": "🏆",
    "title": "Quiz Champion",
    "desc": "Score 100% on five quizzes."
  },
  {
    "id": "html-hero",
    "icon": "🌐",
    "title": "HTML Hero",
    "desc": "Finish the Complete HTML Academy."
  },
  {
    "id": "css-architect",
    "icon": "🎨",
    "title": "CSS Architect",
    "desc": "Finish the Complete CSS Academy."
  },
  {
    "id": "js-explorer",
    "icon": "⚡",
    "title": "JavaScript Explorer",
    "desc": "Finish the Complete JavaScript Academy."
  },
  {
    "id": "react-builder",
    "icon": "⚛️",
    "title": "React Builder",
    "desc": "Finish the Complete React Academy."
  },
  {
    "id": "ts-master",
    "icon": "🔷",
    "title": "Type Master",
    "desc": "Finish the Complete TypeScript Academy."
  },
  {
    "id": "api-specialist",
    "icon": "🔌",
    "title": "API Specialist",
    "desc": "Finish the API Development course."
  },
  {
    "id": "course-1",
    "icon": "🎓",
    "title": "Course Complete",
    "desc": "Complete any full course (all 15 lessons)."
  },
  {
    "id": "course-5",
    "icon": "📚",
    "title": "Bookworm",
    "desc": "Complete five full courses."
  },
  {
    "id": "fullstack-10",
    "icon": "🧭",
    "title": "Full Stack Explorer",
    "desc": "Complete ten courses."
  },
  {
    "id": "exam-1",
    "icon": "📝",
    "title": "Exam Ready",
    "desc": "Pass a course examination (80%+)."
  },
  {
    "id": "exam-perfect",
    "icon": "👑",
    "title": "Exam Royalty",
    "desc": "Score 100% on a course examination."
  },
  {
    "id": "challenge-1",
    "icon": "💪",
    "title": "Challenge Hunter: Bronze",
    "desc": "Complete 5 practice challenges."
  },
  {
    "id": "challenge-25",
    "icon": "🥈",
    "title": "Challenge Hunter: Silver",
    "desc": "Complete 25 practice challenges."
  },
  {
    "id": "project-1",
    "icon": "🚀",
    "title": "Project Starter",
    "desc": "Complete your first project."
  },
  {
    "id": "project-5",
    "icon": "🏗️",
    "title": "Builder",
    "desc": "Complete five projects."
  },
  {
    "id": "notes-10",
    "icon": "✍️",
    "title": "Note Taker",
    "desc": "Save 10 notes."
  },
  {
    "id": "snippets-10",
    "icon": "💾",
    "title": "Snippet Collector",
    "desc": "Save 10 code snippets."
  },
  {
    "id": "xp-1000",
    "icon": "⭐",
    "title": "Thousand Points",
    "desc": "Earn 1,000 total XP."
  },
  {
    "id": "xp-5000",
    "icon": "🌟",
    "title": "XP Machine",
    "desc": "Earn 5,000 total XP."
  },
  {
    "id": "level-10",
    "icon": "🆙",
    "title": "Level 10",
    "desc": "Reach level 10."
  },
  {
    "id": "streak-7",
    "icon": "🔥",
    "title": "Consistency",
    "desc": "Study 7 days in a row."
  },
  {
    "id": "streak-30",
    "icon": "🏅",
    "title": "Unstoppable",
    "desc": "Study 30 days in a row."
  },
  {
    "id": "pomo-1",
    "icon": "🍅",
    "title": "Focus!",
    "desc": "Complete a focus session in the Study Room."
  },
  {
    "id": "codelab-1",
    "icon": "🧪",
    "title": "Lab Explorer",
    "desc": "Run code in the Code Lab."
  }
];

export const paths: LearningPath[] = [
  {
    "name": "Web Foundations",
    "desc": "Start here: the building blocks of every website, in the right order.",
    "steps": [
      "html",
      "css",
      "programming",
      "js"
    ]
  },
  {
    "name": "Modern JavaScript",
    "desc": "Go deeper into the language: advanced patterns, async and data.",
    "steps": [
      "js",
      "api",
      "programming",
      "hooks"
    ]
  },
  {
    "name": "Frontend Styling",
    "desc": "From CSS basics to professional styling systems.",
    "steps": [
      "css",
      "scss",
      "cssmodules",
      "tailwind",
      "styled"
    ]
  },
  {
    "name": "React Development",
    "desc": "Build real applications with React, routing and hooks.",
    "steps": [
      "react",
      "hooks",
      "router",
      "api",
      "forms"
    ]
  },
  {
    "name": "Professional Frontend Developer",
    "desc": "TypeScript, architecture, auth, UX and deployment polish.",
    "steps": [
      "ts",
      "architecture",
      "storage",
      "uiux",
      "tools"
    ]
  }
];

export const missionsPool: DailyMission[] = [
  {
    "text": "Complete 2 lessons today",
    "metric": "lessons",
    "target": 2,
    "xp": 75
  },
  {
    "text": "Pass 1 lesson quiz",
    "metric": "quizPass",
    "target": 1,
    "xp": 75
  },
  {
    "text": "Solve 2 practice challenges",
    "metric": "challenges",
    "target": 2,
    "xp": 75
  },
  {
    "text": "Earn 150 XP today",
    "metric": "xpToday",
    "target": 150,
    "xp": 75
  },
  {
    "text": "Write or edit 2 notes",
    "metric": "notes",
    "target": 2,
    "xp": 75
  },
  {
    "text": "Run something in the Code Lab",
    "metric": "codelab",
    "target": 1,
    "xp": 75
  },
  {
    "text": "Study 25 minutes (Pomodoro)",
    "metric": "studyMin",
    "target": 25,
    "xp": 75
  },
  {
    "text": "Complete 1 project checklist item",
    "metric": "projects",
    "target": 1,
    "xp": 75
  },
  {
    "text": "Save 1 code snippet",
    "metric": "snippets",
    "target": 1,
    "xp": 75
  },
  {
    "text": "Score 100% on any quiz",
    "metric": "perfectQuiz",
    "target": 1,
    "xp": 75
  }
];

export const levelTitles: string[] = [
  "New Developer",
  "Code Explorer",
  "HTML Apprentice",
  "CSS Apprentice",
  "Layout Builder",
  "JavaScript Beginner",
  "Logic Thinker",
  "Frontend Explorer",
  "React Beginner",
  "Component Builder",
  "TypeScript Learner",
  "API Explorer",
  "Frontend Developer",
  "UI Architect",
  "React Developer",
  "Styling Specialist",
  "Application Builder",
  "Advanced Developer",
  "Frontend Engineer",
  "Software Architect",
  "Systems Thinker",
  "Performance Tuner",
  "Accessibility Advocate",
  "Test Engineer",
  "API Architect",
  "Design Engineer",
  "Full-Stack Mindset",
  "Tech Lead",
  "Principal Developer",
  "TechCollege Web Master"
];
