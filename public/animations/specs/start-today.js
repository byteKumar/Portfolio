// Example weigh-ins for the chart (day, kg) and the gap-aware trend they produce: t += (1 - 0.85^gap) * (kg - t).
const WEIGH = [[0, 84.0], [1, 83.6], [2, 84.2], [3, 83.4], [9, 83.0], [10, 83.2], [11, 83.5], [12, 82.9], [13, 83.0]];
const PX = d => 100 + d * 20, PY = kg => +(370 + (84.5 - kg) * 70).toFixed(1);
const TREND = (() => { let t = null, prev = null; return WEIGH.map(([d, kg]) => { t = t === null ? kg : t + (1 - Math.pow(0.85, Math.max(1, d - prev))) * (kg - t); prev = d; return [d, t]; }); })();
const DOTS = WEIGH.map(([d, kg], i) => ({t: "text", id: `d${i}`, x: PX(d), y: PY(kg) + 5, text: "●", cls: "tm", size: 14, anchor: "middle", c: "client", hidden: i === 8}));
const SEGS = TREND.slice(1).map(([d, t], i) => ({t: "line", id: `L${i + 1}`, x1: PX(TREND[i][0]), y1: PY(TREND[i][1]), x2: PX(d), y2: PY(t), c: "fix", sw: 3, hidden: i === 7}));
const CHART_IDS = WEIGH.flatMap((_, i) => i ? [`d${i}`, `L${i}`] : ["d0"]);
// Example streak: active days out of the last 14 (today is the last cell).
const ACTIVE = [0, 1, 4, 5, 6, 7, 9, 10, 11, 13];
const KEEP = {f: "cells", id: "g-days", mode: "set", idx: ACTIVE, a: 0, c: "ai"};
// Sample data: 70 days, drawn week by week (columns), with a four-day gap.
const GAP = [38, 39, 40, 41];
const SAMPLE = [...Array(70).keys()].filter(d => !GAP.includes(d)).map(d => (d % 7) * 10 + Math.floor(d / 7));
const SAFE = [["migrate()", "every load and import: fills missing fields, resets lists that are not arrays"], ["Import check", "needs a profile and a weights array; previews the counts before replacing data"], ["Sample-data preview", "70 days of seeded data to check every view, never saved"], ["Backend probe", "/api/status capped at 1.5 s; the app works the same with no backend"], ["Estimate errors", "each failure code maps to a plain message and manual entry"], ["Day rollover", "a 60 s check re-renders at midnight, so Today moves to the new date"]]
  .map(([title, sub], i) => ({t: "box", id: `sf${i + 1}`, x: 640, y: 160 + 66 * i, w: 880, h: 56, c: "fix", title, sub}));
const STEPS = ["1  10 × weight + 6.25 × height − 5 × age  (Mifflin-St Jeor)", "2  + 5 or − 161, or − 78 (the midpoint) if sex is not given", "3  × an activity factor", "4  − 500 kcal", "5  round to 50 kcal, floor 1,200 for women and 1,500 otherwise", "6  protein 1.6 g per kg of target weight · fat 28% · carbs the rest"]
  .map((title, i) => ({t: "box", id: `tg${i + 1}`, x: 640, y: 160 + 62 * i, w: 880, h: 48, c: "ai", title}));

Player.run({
  title: "Start Today: a fitness tracker that lives in the browser",
  intro: "Follow one weigh-in from the Today view into localStorage and back out as a smoothed trend, then see how the streak forgives a missed day. The app is on the left, its seven scripts and outside services on the right.",
  back: {href: "/stories/start-today", label: "Back to the deep dive"},
  legend: [["client", "The app in the browser"], ["server", "The seven scripts"], ["db", "Stored on the device"], ["ai", "Optional extras and rules"], ["fix", "Results"], ["muted", "Optional services"], ["tok", "Data moving"]],
  note: "The weigh-ins, habits, tiny wins, streak days, months, hashes and meal items are examples.",
  world: [
    {t: "box", id: "n-app", under: true, x: 40, y: 80, w: 520, h: 780, c: "client", big: true, title: "starttoday.bytekumar.com", sub: "the Today view, with example data"},
    {t: "box", id: "n-js", under: true, x: 600, y: 80, w: 440, h: 780, c: "server", big: true, title: "Seven plain scripts", sub: "no framework, no bundle, no chart library"},

    {t: "box", id: "n-weigh", x: 60, y: 160, w: 230, h: 120, c: "client", title: "Weigh-in", sub: "a data-form", lines: [{text: "today: —", id: "wt0"}, {text: "", id: "wt1"}]},
    {t: "box", id: "n-habits", x: 310, y: 160, w: 230, h: 120, c: "client", title: "Habits", sub: "tick to log", lines: ["[ ] walk", "[ ] stretch"]},
    {t: "box", id: "n-chart", x: 60, y: 300, w: 480, h: 230, c: "fix", title: "Progress", sub: "weigh-ins, smoothed trend, goal, projection", children: [
      {t: "line", id: "goal", x1: 100, y1: 510, x2: 520, y2: 510, c: "db", dash: true},
      {t: "text", x: 520, y: 503, text: "goal", cls: "t2s", anchor: "end", c: "db"},
      {t: "line", id: "proj", x1: 360, y1: PY(TREND[8][1]), x2: 520, y2: PY(TREND[8][1]) + 40, c: "tok", dash: true, hidden: true},
      {t: "text", id: "projT", x: 520, y: 478, text: "−0.5 kg a week", cls: "t2s", anchor: "end", c: "tok", hidden: true},
      ...SEGS, ...DOTS
    ]},
    {t: "box", id: "n-streak", x: 60, y: 550, w: 480, h: 130, c: "ai", title: "Streak", sub: "never miss twice", children: [
      {t: "grid", id: "g-days", x: 80, y: 600, cols: 14, rows: 1, size: 26, gap: 6},
      {t: "text", id: "sk0", x: 80, y: 668, text: "", cls: "tm"}
    ]},
    {t: "box", id: "n-more", x: 60, y: 700, w: 480, h: 140, c: "client", title: "More on Today", sub: "water · steps · sleep · a 5-minute timer", lines: ["today's workout from the weekly plan", "mood, meals and a wins jar on other views"]},
    {t: "box", id: "n-restart", x: 60, y: 700, w: 480, h: 140, c: "fix", hidden: true, title: "Start again today", sub: "offered after 2 or more days away", lines: ["1  drink a glass of water", "2  a 5-minute walk", "3  log one meal"]},

    {t: "box", id: "n-appjs", x: 620, y: 160, w: 400, h: 90, c: "server", title: "app.js", sub: "views and actions", lines: [{text: "data-act · data-change · data-form", id: "aj0"}]},
    {t: "box", id: "n-store", x: 620, y: 270, w: 400, h: 130, c: "server", title: "store.js", sub: "state, persistence, derived numbers", lines: [{text: "load → migrate()", id: "st0"}, {text: "save() stamps updatedAt", id: "st1"}, {text: "trend · streak · badges · targets", id: "st2"}]},
    {t: "box", id: "n-charts", x: 620, y: 415, w: 400, h: 70, c: "server", title: "charts.js", sub: "hand-built SVG charts"},
    {t: "box", id: "n-server", x: 620, y: 505, w: 400, h: 70, c: "server", title: "server.js", sub: "is a backend configured?"},
    {t: "box", id: "n-journal", x: 620, y: 600, w: 400, h: 70, c: "server", title: "journal.js", sub: "meal-photo journal"},
    {t: "box", id: "n-data", x: 620, y: 690, w: 400, h: 70, c: "server", title: "data.js", sub: "icons, messages, foods, plans, badges"},
    {t: "box", id: "n-sync", x: 620, y: 780, w: 400, h: 60, c: "server", title: "sync.js", sub: "optional per-document sync"},

    {t: "cyl", id: "n-ls", x: 1100, y: 90, w: 440, h: 200, c: "db", title: "localStorage", sub: "key: startToday.v1"},
    {t: "text", id: "ls0", x: 1320, y: 240, text: "one JSON object", cls: "tm", anchor: "middle"},
    {t: "box", id: "n-backup", x: 1080, y: 330, w: 480, h: 90, c: "db", title: "JSON backup", sub: "export · import: checked, then migrate()", lines: [{text: "", id: "bk0"}]},
    {t: "box", id: "n-status", x: 1080, y: 460, w: 480, h: 110, c: "muted", title: "/api/status (Vercel)", sub: "waited on for at most 1.5 s", lines: [{text: "", id: "as0"}]},
    {t: "box", id: "n-claude", x: 1080, y: 600, w: 480, h: 110, c: "ai", dashed: true, title: "Claude (optional)", sub: "meal-photo estimates, JSON only", lines: ["not set up on the public site"]},
    {t: "box", id: "n-remote", x: 1080, y: 740, w: 480, h: 110, c: "muted", dashed: true, title: "Sync targets (optional)", sub: "claude.ai artifact store · passcode-protected Vercel", lines: ["core + one document per month"]},

    {t: "wire", id: "w-page", pts: [[560, 205], [620, 205]]},
    {t: "wire", id: "w-a2s", pts: [[820, 250], [820, 270]]},
    {t: "wire", id: "w-s2ls", pts: [[1020, 300], [1060, 300], [1060, 190], [1100, 190]]},
    {t: "wire", id: "w-s2bk", pts: [[1020, 375], [1080, 375]]},
    {t: "wire", id: "w-s2c", pts: [[820, 400], [820, 415]]},
    {t: "wire", id: "w-c2ch", pts: [[620, 450], [540, 450]]},
    {t: "wire", id: "w-srv", pts: [[1020, 540], [1080, 540]]},
    {t: "wire", id: "w-jn", pts: [[1020, 635], [1080, 635]]},
    {t: "wire", id: "w-sy", pts: [[1020, 815], [1080, 815]]},
    {t: "path", id: "p-ls-st", pts: [[1320, 190], [1060, 190], [1060, 300], [860, 300]]},
    {t: "path", id: "p-hash", pts: [[300, 120], [820, 120], [820, 205]]},
    {t: "path", id: "p-click", pts: [[175, 230], [300, 205], [620, 205], [820, 205]]},
    {t: "path", id: "p-act", pts: [[820, 205], [820, 335]]},
    {t: "path", id: "p-save", pts: [[820, 335], [1060, 300], [1060, 190], [1320, 190]]},
    {t: "path", id: "p-draw", pts: [[820, 335], [820, 450], [620, 450], [360, 458]]},
    {t: "path", id: "p-walk", pts: [[509, 645], [157, 645]]},
    {t: "path", id: "p-restart", pts: [[300, 770], [580, 770], [580, 335], [820, 335]]},
    {t: "path", id: "p-exp", pts: [[820, 375], [1320, 375]]},
    {t: "path", id: "p-remote", pts: [[1320, 815], [820, 815], [820, 600], [580, 600], [580, 230], [175, 230]]},
    {t: "path", id: "trip", pts: [[175, 230], [300, 205], [620, 205], [820, 205], [820, 335], [1060, 300], [1060, 190], [1320, 190], [1060, 190], [1060, 300], [820, 335], [820, 450], [620, 450], [360, 458], [300, 645], [470, 645]]},

    {t: "panel", id: "o-targets", x: 600, y: 80, w: 960, h: 560, c: "ai", big: true, title: "Calorie and macro targets", sub: "targets(), when height, age and sex are set", children: [
      ...STEPS,
      {t: "text", x: 640, y: 580, text: "without height, age and sex: 2,000 kcal · every target can be overridden", cls: "t3"}
    ]},
    {t: "panel", id: "o-sync", x: 600, y: 80, w: 960, h: 560, c: "server", big: true, title: "Per-document sync", sub: "each document is { u: timestamp, s: JSON string } · example months and hashes", children: [
      {t: "text", x: 640, y: 180, text: "document", cls: "t2"},
      {t: "text", x: 790, y: 180, text: "last sync", cls: "t2"},
      {t: "text", x: 900, y: 180, text: "local", cls: "t2"},
      {t: "text", x: 1010, y: 180, text: "remote", cls: "t2"},
      {t: "text", x: 1120, y: 180, text: "result", cls: "t2"},
      {t: "text", x: 640, y: 230, text: "core", cls: "tm", size: 14},
      {t: "text", x: 790, y: 230, text: "a1", cls: "tm", size: 14},
      {t: "text", x: 900, y: 230, text: "a1", cls: "tm", size: 14},
      {t: "text", x: 1010, y: 230, text: "a1", cls: "tm", size: 14},
      {t: "text", id: "sy1", x: 1120, y: 230, text: "", cls: "tm", size: 14, c: "muted"},
      {t: "text", x: 640, y: 280, text: "m-2026-10", cls: "tm", size: 14},
      {t: "text", x: 790, y: 280, text: "b4", cls: "tm", size: 14},
      {t: "text", x: 900, y: 280, text: "b4", cls: "tm", size: 14},
      {t: "text", x: 1010, y: 280, text: "c7", cls: "tm", size: 14, c: "tok"},
      {t: "text", id: "sy2", x: 1120, y: 280, text: "", cls: "tm", size: 14, c: "fix"},
      {t: "text", x: 640, y: 330, text: "m-2026-11", cls: "tm", size: 14},
      {t: "text", x: 790, y: 330, text: "d2", cls: "tm", size: 14},
      {t: "text", x: 900, y: 330, text: "e9", cls: "tm", size: 14, c: "tok"},
      {t: "text", x: 1010, y: 330, text: "d2", cls: "tm", size: 14},
      {t: "text", id: "sy3", x: 1120, y: 330, text: "", cls: "tm", size: 14, c: "fix"},
      {t: "text", x: 640, y: 380, text: "m-2026-12", cls: "tm", size: 14},
      {t: "text", x: 790, y: 380, text: "f3", cls: "tm", size: 14},
      {t: "text", x: 900, y: 380, text: "g5", cls: "tm", size: 14, c: "tok"},
      {t: "text", x: 1010, y: 380, text: "h8", cls: "tm", size: 14, c: "tok"},
      {t: "text", id: "sy4", x: 1120, y: 380, text: "", cls: "tm", size: 14, c: "fix"},
      {t: "text", x: 640, y: 460, text: "core goes first, so profile changes land before day documents re-render", cls: "t3"},
      {t: "text", x: 640, y: 490, text: "a fresh device takes the remote core, so a new phone picks up the profile", cls: "t3"},
      {t: "text", x: 640, y: 520, text: "pushes are debounced by 1.2 s; splitting by month keeps each write small", cls: "t3"}
    ]},
    {t: "panel", id: "o-photo", x: 600, y: 80, w: 960, h: 560, c: "ai", big: true, title: "Meal-photo estimates (optional)", sub: "the model's reply is treated as untrusted", children: [
      {t: "chips", id: "estchips", S: [740, 360], G: [960, 360], K: [1160, 290], F: [1160, 440], gateLabel: "normEst", stackLabel: "example reply", n: 6},
      {t: "text", x: 1290, y: 200, text: "photo → 1,152 px JPEG at 0.8", cls: "t3"},
      {t: "text", x: 1290, y: 230, text: "→ Claude, asked for JSON only", cls: "t3"},
      {t: "text", x: 1290, y: 260, text: "→ normEst cleans the reply", cls: "t3"},
      {t: "text", x: 1290, y: 290, text: "→ edit items, then save", cls: "t3"},
      {t: "text", x: 640, y: 560, text: "at most 12 items · numbers clamped at 0 · names truncated · confidence low, medium or high", cls: "t3"}
    ]},
    {t: "panel", id: "o-fail", x: 600, y: 80, w: 960, h: 560, c: "bad", big: true, title: "When an estimate fails", sub: "each failure code has its own plain message", children: [
      {t: "chips", id: "failchips", S: [740, 360], G: [960, 360], K: [1160, 290], F: [1160, 440], gateLabel: "estimate", stackLabel: "failure codes", n: 5},
      {t: "text", x: 1290, y: 420, text: "every failure ends in", cls: "t3"},
      {t: "text", x: 1290, y: 445, text: "manual entry", cls: "t3"},
      {t: "text", x: 640, y: 560, text: "logging never depends on the model · on the public site neither path is set up", cls: "t3"}
    ]},
    {t: "panel", id: "o-safe", x: 600, y: 80, w: 960, h: 560, c: "fix", big: true, title: "Safeguards instead of a test suite", sub: "no public repo, and the live site ships no tests", children: [...SAFE]},
    {t: "panel", id: "o-sample", x: 600, y: 80, w: 960, h: 560, c: "fix", big: true, title: "Sample data, never saved", sub: "a seeded generator: seed 7, multiplier 16807 · all of it invented", children: [
      {t: "text", x: 640, y: 185, text: "70 days, one column per week", cls: "t2"},
      {t: "grid", id: "g-sample", x: 640, y: 200, cols: 10, rows: 7, size: 40, gap: 8},
      {t: "text", x: 1160, y: 230, text: "about 10 weeks of history", cls: "t1"},
      {t: "text", x: 1160, y: 262, text: "including a four-day gap and a restart", cls: "t3"},
      {t: "text", x: 1160, y: 312, text: "a banner says nothing is saved", cls: "t3"},
      {t: "text", x: 1160, y: 342, text: "save() returns early in sample mode", cls: "t3"},
      {t: "text", x: 1160, y: 372, text: "“Back to my data” drops the sample", cls: "t3"}
    ]},
    {t: "panel", id: "o-px", x: 600, y: 80, w: 960, h: 420, c: "server", big: true, title: "Heavy photos, no theme flash", sub: "two small details", children: [
      {t: "bar", id: "px1", x: 640, y: 210, w: 860, h: 22, c: "ai", label: "sent for an estimate · JPEG at quality 0.8", valueId: "px1v", value: "1,152 px"},
      {t: "bar", id: "px2", x: 640, y: 290, w: 860, h: 22, c: "db", label: "kept in the browser when there is no photo store · quality 0.72", valueId: "px2v", value: "560 px"},
      {t: "text", x: 640, y: 380, text: "an inline script in the head reads the saved theme from localStorage", cls: "t3"},
      {t: "text", x: 640, y: 408, text: "before the stylesheet paints, so dark mode never flashes light first", cls: "t3"}
    ]},

    {t: "token", id: "tk-load", label: "startToday.v1"},
    {t: "token", id: "tk-hash", label: "#today"},
    {t: "token", id: "tk-probe", label: "/api/status"},
    {t: "token", id: "tk-false", label: "configured: false", k: "bad"},
    {t: "token", id: "tk-click", label: "data-form: weight"},
    {t: "token", id: "tk-act", label: "update state"},
    {t: "token", id: "tk-save", label: "save() · updatedAt"},
    {t: "token", id: "tk-draw", label: "draw, next frame", k: "fix"},
    {t: "token", id: "tk-gap", label: "after a 6-day gap"},
    {t: "token", id: "tk-walk", label: "walking back"},
    {t: "token", id: "tk-restart", label: "Start again today", k: "fix"},
    {t: "token", id: "tk-exp", label: "export .json"},
    {t: "token", id: "tk-imp", label: "import → check → migrate()"},
    {t: "token", id: "tk-ret", label: "save() → returns early", k: "bad"},
    {t: "token", id: "tk-remote", label: "synced data arrives"},
    {t: "token", id: "tk-blur", label: "blur → re-render", k: "fix"},
    {t: "token", id: "tk-trip", label: "83.0 kg"}
  ],
  shots: {left: [640, 460, 1460], right: [1020, 460, 1460], chart: [420, 430, 900], streak: [420, 650, 900], panel: [1080, 340, 1100]},
  chapters: ["What it is", "Opening the page", "A weigh-in", "Numbers on read", "Streaks", "Backups and sync", "Meal photos", "Safeguards", "Tricky parts", "The whole trip"],
  beats: [
    {c: 0, shot: "wide", lit: ["n-app"],
     cap: "I wanted a fitness and weight-loss tracker that celebrates showing up, not perfection. Start Today tracks weight, meals, water, steps, sleep, workouts, habits and mood with no account. One missed day keeps a streak, and a Start again today button turns a hard day into a short list of tiny wins, three by default.",
     ins: {t: "The app", l: ["solo project · live site", "", "plain JavaScript, HTML, CSS", "localStorage, hand-built SVG charts,", "Canvas, Vercel", "Claude for optional meal-photo estimates", "", "7 files · 2,546 lines · no framework", "22 badges · 43 built-in foods"]}},
    {c: 0, fx: [{f: "cycle", ids: ["n-app", "n-js", "n-ls", "n-status", "n-remote"]}],
     cap: "The whole app is seven plain JavaScript files, 2,546 lines with no framework and no chart library, served as a static page on Vercel. Data is saved in the browser's localStorage. The same code can also sync through a claude.ai artifact or an optional passcode-protected Vercel backend, which the public site doesn't configure.",
     ins: {t: "Load order", l: ["data.js     icons, messages, foods,", "            plans, badges", "store.js    state, persistence, numbers", "charts.js   SVG charts", "server.js   optional backend", "app.js      views and actions", "journal.js  meal-photo journal", "sync.js     optional sync"]}},

    {c: 1, shot: "right", lit: ["n-store", "n-ls"], set: {text: {st0: "loaded → migrate() filled defaults"}},
     tok: [{k: "tk-load", p: "p-ls-st", w: [0.12, 0.5], show: [0, 0.62]}],
     cap: "On load, store.js reads one JSON object from localStorage under the key startToday.v1 and runs migrate(). It merges the save over a fresh default state, fills any missing field and resets any list that is not an array, so older saves keep working.",
     ins: {t: "Load", l: ["raw = localStorage.getItem(", "  'startToday.v1')", "state = migrate(JSON.parse(raw))", "", "migrate(): merge over a fresh default", "  state, field by field; a list or map", "  of the wrong type is replaced", "runs on every load, every import and", "  every synced core document"]}},
    {c: 1, lit: ["n-appjs", "n-server", "n-status"], set: {text: {as0: "live site: configured: false"}},
     tok: [{k: "tk-hash", p: "p-hash", w: [0.04, 0.3], show: [0, 0.38]}, {k: "tk-probe", p: "w-srv", w: [0.42, 0.62], show: [0.4, 0.66]}, {k: "tk-false", p: "w-srv", rev: true, w: [0.68, 0.88]}],
     cap: "The URL hash picks a view function, and render() swaps in its HTML string and queues chart drawing for the next animation frame. At startup server.js asks /api/status whether a backend is configured, waiting at most 1.5 seconds. On the live site it answers configured: false, so the app stays local.",
     ins: {t: "Views and the probe", l: ["location.hash → a view function", "the view returns an HTML string", "render() swaps it in, then", "  queues charts for the next frame", "", "server.js: GET /api/status", "  waits at most 1.5 s", "  live site → configured: false", "inside claude.ai: the artifact runtime"], hl: [[0.75, 7, "bad"]]}},

    {c: 2, shot: "left", lit: ["n-weigh", "n-appjs"], set: {text: {wt0: "today: 83.0 kg  (example)"}},
     tok: [{k: "tk-click", p: "p-click", w: [0.15, 0.55], show: [0.1, 0.7]}, {k: "tk-act", p: "p-act", w: [0.66, 0.9]}],
     cap: "Now I log a weigh-in. Each event type has one delegated listener: the form submit bubbles up, and its data-form attribute names the action in app.js. Clicks and changes route the same way through data-act and data-change. The action updates the state through store.js.",
     ins: {t: "One listener per event type", l: ["document.addEventListener('submit',", "  e → actions[e.target.dataset.form])", "", "click   → data-act", "change  → data-change", "submit  → data-form", "", "views stay plain HTML strings"]}},
    {c: 2, shot: "wide", lit: ["n-store", "n-ls", "n-chart"], set: {show: {d8: true, L8: true}, text: {ls0: "whole state rewritten"}},
     tok: [{k: "tk-save", p: "p-save", w: [0.06, 0.42], show: [0, 0.5]}, {k: "tk-draw", p: "p-draw", w: [0.55, 0.85], show: [0.52, 0.95]}],
     fx: [{f: "reveal", ids: ["d8", "L8"], a: 0.85, b: 0.95}],
     cap: "Every change calls save(), which stamps updatedAt and writes the whole state back to localStorage. Then the view renders again, and on the next animation frame the chart draws the new dot and its trend. Sample-data mode never saves.",
     ins: {t: "save()", l: ["state.updatedAt = Date.now()", "localStorage.setItem('startToday.v1',", "  JSON.stringify(state))", "", "sample mode → return early", "", "render() → charts on the next frame"]}},

    {c: 3, shot: "chart", lit: ["n-chart"],
     tok: [{k: "tk-gap", at: [220, 400], show: [0.5, 0.85]}],
     fx: [{f: "reveal", ids: CHART_IDS, a: 0.04, b: 0.78}],
     cap: "Daily weight is noisy, so the chart draws a smoothed trend. Each weigh-in moves the trend by 1 − 0.85^gap of the difference, with the gap in days. A weigh-in the next morning moves it a little, and one after a week away counts for more. A gain gets a message that a bump is usually water, salt or sleep.",
     ins: {t: "js/store.js", l: ["function trendOf(points) {", "  let t = null, prev = null", "  for (const p of points) {", "    if (t === null) t = p.kg", "    else { gap = max(1, days(prev, p))", "      t += (1 − 0.85^gap) × (p.kg − t) }", "    prev = p.date; out.push(t)", "  }", "}"], hl: [[0.5, 5, "hl"]]}},
    {c: 3, lit: ["n-chart", "n-store"], set: {show: {proj: true, projT: true}},
     fx: [{f: "reveal", ids: ["proj", "projT"], a: 0.15, b: 0.35}],
     cap: "Other numbers are computed on read too. The projection walks down 0.5 kg a week from the latest trend value to the goal. The weekly rate uses the trend over the last 28 days and needs at least 10 days of it. Streaks, badges and calorie targets are derived on read as well.",
     ins: {t: "Derived on read", l: ["projection  −0.5 kg a week from", "            the latest trend value", "weekly rate trend over the last 28", "            days, needs at least 10", "streaks, badges, calorie and macro", "            targets", "", "the goal and the dots here are examples"]}},
    {c: 3, shot: "panel", show: ["o-targets"],
     fx: [{f: "seq", ids: ["tg1", "tg2", "tg3", "tg4", "tg5", "tg6"], a: 0.08, b: 0.85}],
     cap: "With height, age and sex, targets() uses the Mifflin-St Jeor formula: 10 × weight + 6.25 × height − 5 × age, plus 5 or minus 161, times an activity factor, minus 500, rounded to 50 kcal, with a floor of 1,200 kcal for women and 1,500 otherwise. Without those fields it uses 2,000 kcal.",
     ins: {t: "targets()", l: ["10 × kg + 6.25 × cm − 5 × age", "  + 5 or − 161 (− 78 if not given)", "× activity factor", "− 500, round to 50 kcal", "floor: 1,200 (women) or 1,500", "protein 1.6 g per kg of target weight", "fat 28% of calories, carbs the rest", "", "every target can be overridden"]}},

    {c: 4, shot: "streak", lit: ["n-streak"],
     tok: [{k: "tk-walk", p: "p-walk", w: [0.1, 0.7], show: [0.05, 0.78]}],
     fx: [{f: "type", id: "sk0", text: "one missed day is forgiven; two in a row end it", a: 0.78, b: 0.92}],
     cap: "The streak follows never miss twice. streakInfo walks back from today and ends a streak only on two missed days in a row. A day counts as active if anything was logged: a weigh-in, water, steps, sleep, a habit, food, a mood, the 5-minute timer or a restart.",
     ins: {t: "streakInfo", l: ["walk back from today", "active day → keep going", "one missed day → keep going", "two missed in a row → the streak ends", "", "active = anything logged: weigh-in,", "  water, steps, sleep, a habit, food,", "  a mood, the timer, a restart"], hl: [[0.35, 2, "ok"], [0.7, 3, "bad"]]}},
    {c: 4, lit: ["n-restart"], set: {show: {"n-restart": true, "n-more": false}},
     tok: [{k: "tk-restart", p: "p-restart", w: [0.45, 0.8], show: [0.4, 0.9]}],
     cap: "After 2 or more days away, the Today view offers Start again today. It turns the day into a short list of tiny wins, three by default, and the restart itself counts as an active day. The sidebar line sets the tone: missing a day isn't failure, coming back is the skill.",
     ins: {t: "Coming back", l: ["2+ days away → “Start again today”", "a short list of tiny wins (3 default)", "a restart counts as an active day", "", "Mind view: a restart button and", "  a wins jar", "22 badges, Day One to", "  One Hundred Days"]}},

    {c: 5, shot: "right", lit: ["n-backup", "n-store"], set: {text: {bk0: "import preview: weigh-ins, logged days"}},
     tok: [{k: "tk-exp", p: "p-exp", w: [0.08, 0.38], show: [0, 0.45]}, {k: "tk-imp", p: "p-exp", rev: true, w: [0.52, 0.85], show: [0.5, 0.95]}],
     cap: "Clearing browser data erases everything, so Settings says that plainly and offers a JSON backup. Import checks that the file has a profile and a weights array, shows how many weigh-ins and logged days it holds, and runs it through migrate() before replacing the state.",
     ins: {t: "Backup and import", l: ["export → one .json file", "", "import:", "  needs a profile + a weights array", "  preview: weigh-ins, logged days", "  migrate() → then replace state", "", "clearing site data erases it all,", "  and Settings says so"]}},
    {c: 5, shot: "panel", show: ["o-sync"],
     fx: [{f: "type", id: "sy1", text: "same hash → nothing to do", a: 0.12, b: 0.22}, {f: "type", id: "sy2", text: "only remote changed → take it", a: 0.3, b: 0.42}, {f: "type", id: "sy3", text: "only local changed → push", a: 0.5, b: 0.6}, {f: "type", id: "sy4", text: "both → newer timestamp wins", a: 0.68, b: 0.8}],
     cap: "Sync is optional. sync.js splits the state into a core document and one document per month of daily logs. For each one it compares the remote and local hashes with the hash from the last sync: if only one side changed, that side wins, and if both changed, the newer timestamp wins. Pushes are debounced by 1.2 seconds.",
     ins: {t: "js/sync.js, reconcile()", l: ["for each document id (core first):", "  rh = hash(remote), lh = hash(local)", "  base = hash from the last sync", "  rh == lh → record base, skip", "  remote changed only → take remote", "  local changed only → push", "  both → newer updatedAt wins", "fresh device + remote core →", "  take the remote"]}},

    {c: 6, show: ["o-photo"],
     fx: [{f: "chips", id: "estchips", rows: [["rice · 210 kcal", 1], ["chicken · 180 kcal", 1], ["kcal −20 → 0", 1], ["long name → cut", 1], ["… item 12", 1], ["item 13", 0]], gateLabel: "normEst", stackLabel: "example reply", keepWord: "kept", dropWord: "over 12"}],
     cap: "Meal-photo estimates are optional too. The photo is shrunk to a 1,152 px JPEG at quality 0.8 and Claude is asked for JSON only. normEst treats the reply as untrusted: at most 12 items, numbers clamped at 0, names truncated, confidence only low, medium or high. Items can be dropped or their quantity changed before saving.",
     ins: {t: "normEst", l: ["reply: title, items with portion,", "  kcal and macros, confidence,", "  one short kind tip", "", "keep at most 12 items", "clamp numbers at 0", "truncate names", "confidence: low, medium or high only"]}},
    {c: 6, show: ["o-fail"],
     fx: [{f: "chips", id: "failchips", rows: [["no backend", 0], ["no passcode", 0], ["no API key", 0], ["rate limited", 0], ["no food seen", 0]], gateLabel: "estimate", stackLabel: "failure codes", keepWord: "estimated", dropWord: "manual entry"}],
     cap: "An estimate can fail in many ways: no backend, no passcode, a missing or rejected Claude API key, a rate limit, or a photo with no food. Each has its own plain message and falls back to manual entry, so logging never depends on the model. On the public site neither estimate path is set up.",
     ins: {t: "Many ways to fail", l: ["no backend", "no passcode", "no or rejected Claude API key", "rate limited", "no food seen", "", "each → a plain message", "  → the meal is entered by hand"]}},

    {c: 7, show: ["o-safe"],
     fx: [{f: "seq", ids: ["sf1", "sf2", "sf3", "sf4", "sf5", "sf6"], a: 0.1, b: 0.85}],
     cap: "There is no public repo and the live site ships no test suite, so I can't point to automated tests here. What the code does is guard its own inputs: migrate() on every load and import, an import check, a 1.5-second cap on the backend probe, plain messages for estimate errors, and a 60-second check that re-renders Today at midnight.",
     ins: {t: "Safeguards", l: ["migrate()          every load + import", "import check       profile + weights", "sample preview     70 days, never saved", "backend probe      1.5 s cap", "estimate errors    message + manual", "day rollover       60 s check", "", "no automated tests to point to"]}},
    {c: 7, show: ["o-sample"],
     fx: [{f: "cells", id: "g-sample", mode: "set", idx: SAMPLE, a: 0.12, c: "fix"}],
     tok: [{k: "tk-ret", at: [1300, 470], show: [0.5, 1]}],
     cap: "To check every screen with realistic data, a seeded random generator, seed 7 and multiplier 16807, builds 70 days of invented data, including a four-day gap and a restart. A banner marks it, and save() returns early in sample mode, so previewing never touches real data.",
     ins: {t: "Sample-data mode", l: ["seeded generator: seed 7, × 16807", "70 days, about 10 weeks", "a four-day gap and a restart", "", "a separate state object;", "  the getter points at it in demo mode", "save() returns early", "“Back to my data” drops it"]}},

    {c: 8, shot: "left", lit: ["n-weigh", "n-sync"], set: {text: {wt1: "typing…"}},
     tok: [{k: "tk-remote", p: "p-remote", w: [0.06, 0.45], show: [0, 0.55]}, {k: "tk-blur", at: [175, 290], show: [0.62, 1]}],
     cap: "Two sync details were tricky. If synced data arrives while someone is typing, a full re-render would wipe the input, so afterRemote() waits for that field's blur event. And the claude.ai store can answer first from its cache, so onRemote ignores a cached snapshot until the real answer arrives, and shows offline after 10 seconds.",
     ins: {t: "Tricky: remote updates", l: ["synced data arrives mid-typing", "  → afterRemote() waits for blur", "  → then re-renders", "", "claude.ai store answers from cache", "  → onRemote ignores the snapshot", "  → waits for the real answer", "nothing in 10 s → status: offline"]}},
    {c: 8, shot: "panel", show: ["o-px"], set: {text: {wt1: ""}},
     fx: [{f: "bar", id: "px1", from: 0, to: 1, a: 0.1, b: 0.35}, {f: "bar", id: "px2", from: 0, to: 0.486, a: 0.3, b: 0.55}],
     cap: "Two smaller ones. Phone photos are heavy, so a photo is shrunk to 1,152 px before an estimate, and with no photo store only a 560 px copy at quality 0.72 stays in the browser. And an inline script in the head reads the saved theme before the stylesheet paints, so dark mode does not flash light first.",
     ins: {t: "Small details", l: ["estimate: 1,152 px JPEG, quality 0.8", "kept with no photo store:", "  560 px, quality 0.72", "", "<head> inline script:", "  read the saved theme first,", "  then the stylesheet paints"]}},

    {c: 9, shot: "wide", dur: 16, set: {text: {wt1: ""}},
     fx: [{f: "trip", path: "trip", token: "tk-trip", anchors: [["n-weigh", [175, 230]], ["n-appjs", [820, 205]], ["n-store", [820, 335]], ["n-ls", [1320, 190]], ["n-charts", [820, 450]], ["n-chart", [360, 458]], ["n-streak", [400, 645]]]}],
     cap: "The whole trip for one weigh-in: I enter the weight, the delegated listener routes data-form to app.js, store.js updates the state, and save() stamps updatedAt and rewrites startToday.v1. render() swaps the view, charts.js draws the new dot and trend on the next frame, and the streak counts today as active.",
     ins: {t: "End to end", all: true, l: ["1  submit → data-form → app.js", "2  store.js updates the state", "3  save(): updatedAt + localStorage", "4  render() swaps the view's HTML", "5  charts.js: dot + gap-aware trend", "6  streak: today is active", "", "no account, nothing leaves the device"], hl: [[0.06, 0], [0.22, 1], [0.4, 2], [0.62, 3], [0.75, 4], [0.92, 5]]}},
    {c: 9, lit: ["n-app", "n-ls"],
     cap: "In one sentence: Start Today is a no-account fitness tracker in seven plain JavaScript files that keeps everything in localStorage, smooths weight with a gap-aware trend, forgives one missed day, and treats sync and model estimates as optional extras the app never depends on.",
     ins: {t: "In 30 seconds", all: true, l: ["“Start Today is a fitness tracker built", "around coming back. One missed day", "keeps the streak, and ‘Start again", "today’ turns a bad day into tiny wins.", "It is seven plain JS files with no", "framework; data stays in localStorage", "with a JSON backup, and sync and", "photo estimates are optional.”"]}}
  ].map(b => Object.assign(b, {fx: [KEEP, ...(b.fx || [])]}))
});
