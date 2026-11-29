const story = {
  slug: "start-today",
  kind: "app",
  title: "Start Today: a fitness tracker that lives in the browser",
  summary:
    "A no-account web app for weight, meals, habits and mood, with data in localStorage and a streak rule that forgives one missed day.",
  role: "Solo project",
  links: [{ label: "Live site", href: "https://starttoday.bytekumar.com/" }],
  stack: ["JavaScript (no framework)", "HTML", "CSS", "localStorage", "SVG charts (hand-built)", "Canvas", "Vercel", "Claude (optional meal-photo estimates)"],
  pitch:
    "I wanted a fitness and weight-loss tracker that celebrates showing up, not perfection. Start Today tracks weight, meals, water, steps, sleep, workouts, habits and mood, and it is built around coming back: one missed day keeps your streak, and a 'Start again today' button turns the day into a short list of tiny wins (three by default). Everything is saved in the browser's localStorage with JSON export and import, and the whole app is seven plain JavaScript files with no framework and no chart library. The same code can sync privately as a claude.ai artifact or behind an optional passcode-protected Vercel backend that also adds meal-photo calorie estimates from Claude; on the public site that backend is not configured, so data stays on the device.",
  numbers: [
    { value: "7 files", label: "2,546 lines of plain JavaScript, no framework or chart library" },
    { value: "2 in a row", label: "missed days it takes to end a streak ('never miss twice')" },
    { value: "22", label: "badges, from Day One to One Hundred Days" },
    { value: "43", label: "built-in foods with per-serving calories and macros" },
  ],
  sections: [
    {
      title: "Why I built it",
      paragraphs: [
        "The page describes itself as a personal fitness and weight-loss companion that celebrates showing up, not perfection. The sidebar line sets the tone: missing a day isn't failure, coming back is the skill.",
        "I wanted one place for weight, food, water, steps, sleep, workouts and mood that needs no account, keeps data on the device, and is kind on a bad day instead of resetting a streak to zero.",
      ],
    },
    {
      title: "How it works",
      paragraphs: [
        "The live site is a static page on Vercel that loads seven unbundled scripts in order: data.js (icons, messages, foods, plans, badges), store.js (state, persistence and derived numbers), charts.js (SVG charts), server.js (optional backend), app.js (views and actions), journal.js (meal-photo journal) and sync.js (optional sync). Each view is a function that returns an HTML string, and one delegated listener per event type routes clicks, changes and form submits through data-act, data-change and data-form attributes.",
        "The views are Today (weight, habits with a gentle-mode switch, water, the day's workout from a weekly plan, a 5-minute timer, and a 'Start again today' prompt after 2 or more days away), Journal, Progress (weight chart with ranges, weekly or monthly averages and an optional projection), Plan (weekly workouts, daily routine, meal plan), Food, Habits, Mind (mood with tags, a restart button and a wins jar), Reports and Settings.",
      ],
      steps: [
        "On load, store.js reads one JSON object from localStorage under the key startToday.v1 and runs migrate(), which fills any missing fields from the default state so older saves keep working.",
        "The URL hash picks a view function. render() swaps in its HTML and queues chart drawing for the next animation frame.",
        "Every change calls save(), which stamps updatedAt and writes the whole state back to localStorage. Sample-data mode never saves.",
        "Derived numbers are computed on read: a gap-aware smoothed weight trend, a 0.5 kg per week projection to the goal, the weekly rate over the last 28 days, streaks, badges, and calorie and macro targets.",
        "At startup server.js asks /api/status whether a backend is configured and waits at most 1.5 s. On the live site it answers configured: false, so the app stays local. Inside claude.ai it skips that call and uses the artifact runtime instead.",
        "When sync is on, sync.js splits the state into a core document and one document per month of daily logs, and reconciles each one against the hash from the last sync.",
      ],
    },
    {
      title: "Key decisions",
      items: [
        {
          title: "localStorage first",
          body: "The default is one localStorage entry, so there is no sign-up and nothing leaves the device. Settings say so plainly and offer a JSON backup export and import, because clearing browser data erases everything. Import checks the file has a profile and a weights array, shows how many weigh-ins and logged days it holds, and runs it through migrate() before replacing state.",
        },
        {
          title: "A 'never miss twice' streak",
          body: "streakInfo walks back from today and only ends a streak on two missed days in a row. A day counts as active if anything was logged: a weigh-in, water, steps, sleep, a habit, food, a mood, the 5-minute timer or a restart.",
        },
        {
          title: "Gap-aware weight trend",
          body: "Daily weight is noisy, so the chart draws an exponentially smoothed trend where each weigh-in moves the trend by 1 - 0.85^gap of the difference, with the gap in days. A weigh-in after a week away counts for more than one the next morning. A gain gets a message that a bump is usually water, salt or sleep.",
        },
        {
          title: "Calorie targets from a standard formula",
          body: "With height, age and sex, targets() uses the Mifflin-St Jeor coefficients (10 x weight + 6.25 x height - 5 x age, then +5 or -161), times an activity factor, minus 500, rounded to 50 kcal, with a floor of 1,200 kcal for women and 1,500 otherwise. If sex is not given it uses -78, the midpoint. Protein is 1.6 g per kg of target weight, fat 28 percent of calories, carbs the rest. Without those fields it uses 2,000 kcal, and every target can be overridden.",
        },
        {
          title: "No chart library",
          body: "The weight chart (dots, trend line with area, goal line, projection), bar charts, a calendar heatmap, progress rings and confetti are hand-built with SVG and canvas, so the site stays a handful of static files.",
        },
        {
          title: "Per-document sync with a base hash",
          body: "For optional sync, state is split into 'core' plus 'm-YYYY-MM' month documents, each stored as { u: timestamp, s: JSON string }. For each document I compare the remote and local hashes with the hash from the last sync: if only one side changed, it wins; if both changed, the newer timestamp wins. Splitting by month keeps each write small, and pushes are debounced by 1.2 s.",
        },
        {
          title: "Treat the model's reply as untrusted",
          body: "Meal-photo estimates ask Claude for JSON only: a title, items with portion, kcal and macros, a confidence, and one short kind tip. normEst keeps at most 12 items, clamps numbers at 0, truncates names, and accepts confidence only as low, medium or high. The user can drop items or change the quantity before saving, and any failure drops to manual entry.",
        },
        {
          title: "Sample data that is never saved",
          body: "A seeded random generator (seed 7, multiplier 16807) builds 70 days of invented data, including a four-day gap and a restart, so people can preview the app with about 10 weeks of history. A banner marks it, and save() returns early in demo mode.",
        },
      ],
    },
    {
      title: "How I tested and measured it",
      paragraphs: [
        "There is no public repo and the live site ships no test suite, so I can't point to automated tests here. What the code does is guard its own inputs and give me a way to check every screen with realistic data.",
      ],
      table: {
        head: ["Safeguard", "What it does"],
        rows: [
          ["migrate()", "runs on every load and every import; fills missing fields and resets any list that is not an array"],
          ["Import check", "rejects files without a profile and a weights array; previews counts before replacing data"],
          ["Sample-data preview", "70 days of seeded data to check every view, never saved"],
          ["Backend probe", "/api/status with a 1.5 s cap; the app works the same when there is no backend"],
          ["Estimate errors", "each failure code (no backend, no passcode, no API key, rate limited, no food seen) maps to a plain message and manual entry"],
          ["Day rollover", "a 60 s check re-renders at midnight so Today moves to the new date without a reload"],
        ],
      },
    },
    {
      title: "Tricky parts and what I learned",
      items: [
        {
          title: "Remote updates while typing",
          body: "If synced data arrives while the user is typing, a full re-render would wipe the input. afterRemote() waits for that field's blur event before re-rendering.",
        },
        {
          title: "Cached snapshots on first load",
          body: "The claude.ai store can answer first from its cache. onRemote ignores a cached snapshot until the real answer arrives, so stale data is not reconciled as the truth. If nothing arrives in 10 s the status shows offline.",
        },
        {
          title: "Photos are heavy",
          body: "A phone photo is shrunk to 1,152 px JPEG at quality 0.8 before an estimate. With no photo store, the app keeps only a 560 px copy at quality 0.72 in the browser.",
        },
        {
          title: "Many ways for an estimate to fail",
          body: "No backend, no passcode, a missing or rejected Claude API key, rate limits, or a photo with no food. Each has its own message, and the meal can always be entered by hand, so logging never depends on the model.",
        },
        {
          title: "Theme flash",
          body: "An inline script in the head reads the saved theme from localStorage before the stylesheet paints, so dark mode does not flash light first.",
        },
      ],
    },
  ],
  code: [
    {
      title: "Gap-aware weight trend",
      lang: "js",
      file: "js/store.js",
      source: "/* Exponentially smoothed trend that respects gaps between weigh-ins. */\nfunction trendOf(points) {\n  const out = []; let t = null, prev = null;\n  for (const p of points) {\n    if (t === null) t = p.kg;\n    else { const gap = Math.max(1, D.diff(prev, p.date)); t = t + (1 - Math.pow(0.85, gap)) * (p.kg - t); }\n    prev = p.date; out.push({ date: p.date, kg: +t.toFixed(2) });\n  }\n  return out;\n}",
    },
    {
      title: "Per-document sync against the last synced hash",
      lang: "js",
      file: "js/sync.js",
      source: "/* Compare every document with the last synced version and take or keep each one. */\nfunction reconcile(remote) {\n  const local = splitState(REAL), fresh = !REAL.onboarded;\n  const ids = new Set([...Object.keys(remote), ...Object.keys(local)]);\n  let took = false, needPush = false;\n  // core first so profile changes land before day documents are re-rendered\n  for (const id of [...ids].sort((a, b) => (a === 'core' ? -1 : b === 'core' ? 1 : 0))) {\n    const r = remote[id], rh = r ? hashOf(r.s) : null, lh = id in local ? hashOf(local[id]) : null, base = SYNC.base[id] ?? null;\n    if (rh === lh) { if (rh === null) delete SYNC.base[id]; else SYNC.base[id] = rh; continue; }\n    const rc = rh !== base, lc = lh !== base;\n    const takeRemote = rc && !lc ? true : lc && !rc ? false : (fresh && !!remote.core) || ((r ? r.u || 0 : 0) > (REAL.updatedAt || 0));\n    if (takeRemote) { applyDoc(id, r); if (rh === null) delete SYNC.base[id]; else SYNC.base[id] = rh; took = true; }\n    else needPush = true;\n  }\n  saveBase();\n  return { took, needPush };\n}",
    },
  ],
  questions: [
    {
      q: "Where is the data stored, and what happens if I clear my browser?",
      a: "In one localStorage entry, startToday.v1, as a JSON object. Clearing site data erases it, which is why Settings offers a JSON backup export and import and says so. Sync exists for claude.ai and for a passcode-protected Vercel backend, but the live site's /api/status reports the backend is not configured.",
    },
    {
      q: "How does the streak work?",
      a: "It follows 'never miss twice'. Walking back from today, one missed day keeps the streak alive and two in a row end it. A day is active if anything was logged, from a weigh-in to a glass of water or a restart.",
    },
    {
      q: "How do you smooth daily weight?",
      a: "Exponential smoothing that respects gaps: each weigh-in moves the trend by 1 - 0.85^gap of the difference, with the gap in days. The projection walks down 0.5 kg a week from the latest trend value to the goal, and the weekly rate uses the trend over the last 28 days and needs at least 10 days.",
    },
    {
      q: "How are calorie and protein targets calculated?",
      a: "Mifflin-St Jeor resting energy from weight, height, age and sex, times an activity factor, minus 500 kcal, rounded to 50, with a floor of 1,200 or 1,500. Protein is 1.6 g per kg of target weight, fat 28 percent of calories, carbs the rest. Without height, age and sex it defaults to 2,000 kcal, and every number can be overridden.",
    },
    {
      q: "How does sync resolve conflicts?",
      a: "Per document. State splits into a core document and one per month of logs. I keep the hash of each document from the last sync; if only the remote or only the local copy changed since then, that side wins, and if both changed, the newer updatedAt wins. A fresh device takes the remote core so a new phone picks up an existing profile.",
    },
    {
      q: "How is it built without a framework?",
      a: "The deployed site is seven unminified scripts with no framework or bundle. Views are functions that return HTML strings, and one delegated listener per event type routes actions through data-act, data-change and data-form attributes. server.js notes that the same files also run on claude.ai, from file:// and on plain static hosting.",
    },
    {
      q: "How do meal-photo estimates work?",
      a: "The photo is shrunk to 1,152 px JPEG. On claude.ai it goes to Claude with a prompt asking for JSON only; behind the Vercel backend it is posted to /api/estimate, which needs a Claude API key there. normEst cleans the reply, and the user can drop items or change the quantity before saving. On the public site neither path is set up, so it falls back to manual entry.",
    },
    {
      q: "How does the sample-data preview avoid touching real data?",
      a: "It builds a separate state object with a seeded random generator and points the getter at it while demo mode is on. save() returns early in demo mode, a banner says nothing is saved, and 'Back to my data' drops the sample state.",
    },
    {
      q: "How do you handle changes to the saved data shape?",
      a: "migrate() merges whatever was saved over a fresh default state, field by field for the profile, reminders and celebrations, and replaces any list or map that is the wrong type. It runs on every load, every import and every synced core document.",
    },
  ],
  terms: [
    { term: "localStorage", def: "Browser key-value storage that persists per site until the user clears it." },
    { term: "Exponential smoothing", def: "A running average where each new point moves the value part of the way toward it." },
    { term: "Mifflin-St Jeor", def: "A standard formula that estimates resting energy use from weight, height, age and sex." },
    { term: "TDEE", def: "Total daily energy expenditure: resting energy times an activity factor." },
    { term: "Base hash (three-way merge)", def: "Comparing both copies with the last synced version tells you which side changed." },
    { term: "Event delegation", def: "One listener on the document handles events for many elements by checking the target." },
  ],
};

export default story;
