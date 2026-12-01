// Drawing helpers: the mini chart inside the canvas box and the LTTB illustration are generated
// from fixed formulas, so they are the same on every load. Both are illustrations, not real data.
const TS = (function () {
  // Mini chart: 3 series of sine + noise, one spike in Power (W) and one in Heart rate.
  const chart = [];
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  [[450, 20, "server"], [520, 13, "client"], [590, 16, "ai"]].forEach(([base, amp, c], s) => {
    let prev = null;
    for (let i = 0; i <= 45; i++) {
      const x = 460 + i * 12;
      let y = base + amp * Math.sin(i * 0.42 + s * 1.3) + (rnd() - 0.5) * amp * 0.9;
      if (s === 0 && i === 29) y = base - 34;
      if (s === 2 && i === 12) y = base - 26;
      y = Math.round(y);
      if (prev) chart.push({t: "line", x1: prev[0], y1: prev[1], x2: x, y2: y, c, sw: 2});
      prev = [x, y];
    }
  });

  // LTTB illustration: 50 raw points, 8 buckets between the first and last point, 10 kept points.
  const RAW = [];
  for (let i = 0; i < 50; i++) {
    let y = 400 + 62 * Math.sin(i * 0.33) + 24 * Math.sin(i * 1.7 + 1);
    if (i === 31) y = 225;
    if (i === 12) y = 545;
    RAW.push([Math.round(490 + i * (1000 / 49)), Math.round(y)]);
  }
  const every = 48 / 8, kept = [0];
  let a = 0, tri = null;
  for (let b = 0; b < 8; b++) {
    const s0 = Math.floor((b + 1) * every) + 1, e0 = Math.min(Math.floor((b + 2) * every) + 1, 50);
    let ax = 0, ay = 0;
    for (let j = s0; j < e0; j++) { ax += RAW[j][0]; ay += RAW[j][1]; }
    ax /= (e0 - s0); ay /= (e0 - s0);
    const from = Math.floor(b * every) + 1, to = Math.floor((b + 1) * every) + 1;
    let best = -1, ch = from;
    for (let j = from; j < to; j++) {
      const area = Math.abs((RAW[a][0] - ax) * (RAW[j][1] - RAW[a][1]) - (RAW[a][0] - RAW[j][0]) * (ay - RAW[a][1]));
      if (area > best) { best = area; ch = j; }
    }
    if (b === 5) tri = {A: RAW[a], C: RAW[ch], B: [Math.round(ax), Math.round(ay)]};
    kept.push(ch); a = ch;
  }
  kept.push(49);
  const lt = [];
  for (let i = 1; i < 50; i++) lt.push({t: "line", x1: RAW[i - 1][0], y1: RAW[i - 1][1], x2: RAW[i][0], y2: RAW[i][1], c: "muted", sw: 1.5});
  RAW.forEach(([x, y]) => lt.push({t: "line", x1: x - 2, y1: y, x2: x + 2, y2: y, c: "muted", sw: 4}));
  [0, 6, 12, 18, 24, 30, 36, 42, 48].forEach(k => { const x = Math.round((RAW[k][0] + RAW[k + 1][0]) / 2); lt.push({t: "line", x1: x, y1: 205, x2: x, y2: 575, c: "muted", dash: true, sw: 1}); });
  const T = [["tA", tri.A, tri.C], ["tB", tri.C, tri.B], ["tC", tri.B, tri.A]];
  T.forEach(([id, p, q]) => lt.push({t: "line", id, x1: p[0], y1: p[1], x2: q[0], y2: q[1], c: "tok", sw: 2.5, hidden: true}));
  lt.push({t: "line", id: "tBm", x1: tri.B[0] - 5, y1: tri.B[1], x2: tri.B[0] + 5, y2: tri.B[1], c: "tok", sw: 10, hidden: true});
  lt.push({t: "text", id: "lA", x: tri.A[0] - 12, y: tri.A[1] + 28, text: "A", cls: "t1", c: "tok", hidden: true});
  lt.push({t: "text", id: "lC", x: tri.C[0] + 12, y: tri.C[1] - 4, text: "C", cls: "t1", c: "tok", hidden: true});
  lt.push({t: "text", id: "lB", x: tri.B[0] - 34, y: tri.B[1] + 14, text: "B", cls: "t1", c: "tok", hidden: true});
  const keptIds = [];
  kept.forEach((k, i) => {
    if (i > 0) { const p = RAW[kept[i - 1]], q = RAW[k]; lt.push({t: "line", id: "lk" + i, x1: p[0], y1: p[1], x2: q[0], y2: q[1], c: "fix", sw: 3, hidden: true}); keptIds.push("lk" + i); }
    lt.push({t: "line", id: "kp" + i, x1: RAW[k][0] - 6, y1: RAW[k][1], x2: RAW[k][0] + 6, y2: RAW[k][1], c: "fix", sw: 12, hidden: true});
    keptIds.push("kp" + i);
  });
  return {chart, lt, keptIds};
})();

Player.run({
  title: "Time-series viewer for millions of points",
  intro: "Follow one zoom through a React chart that holds up to 15M points: the redraw, the 100 ms wait, LTTB in a Web Worker, and about 7,200 points back on a canvas. Every number comes from the repo's measured runs.",
  back: {href: "/stories/timeseries-viewer", label: "Back to the deep dive"},
  legend: [["client", "Main thread"], ["ai", "Canvas"], ["fix", "Web Worker + accessibility"], ["server", "Generator + URL"], ["bad", "Baseline or failure"], ["tok", "Data moving"]],
  note: "The demo data is synthetic. The mini chart and the LTTB drawing are illustrations, not real data.",
  world: [
    {t: "box", id: "n-gen", x: 40, y: 80, w: 320, h: 260, c: "server", big: true, title: "Seeded generator", sub: "runs on the main thread at load", lines: ["3 series, a timestamp every 10 ms", "Power (W) · Stroke rate · Heart rate", "sine + noise + random spikes"], children: [
      {t: "grid", id: "chunks", x: 62, y: 228, cols: 12, rows: 2, size: 20, gap: 4, cellH: 15},
      {t: "text", id: "gn0", x: 62, y: 300, text: "", cls: "tm", c: "tok"}
    ]},
    {t: "circle", id: "n-user", cx: 90, cy: 470, r: 34, c: "client", title: "Viewer", sub: "wheel · drag · keys"},
    {t: "box", id: "n-a11y", x: 40, y: 600, w: 320, h: 230, c: "fix", big: true, title: "Screen reader", sub: "aria-live + a hidden summary", lines: ["role=application, focusable", "cursor kept as a timestamp", "announced, debounced 150 ms", "summary: exact min, max, trend", {text: "", id: "ay0", c: "tok"}]},

    {t: "box", id: "n-main", x: 420, y: 80, w: 620, h: 750, c: "client", big: true, title: "Main thread", sub: "React 18 · owns the view, never the raw data"},
    {t: "box", id: "n-view", x: 440, y: 160, w: 580, h: 160, c: "client", title: "View + level-of-detail scheduler", sub: "redraw now · ask the worker after 100 ms still", lines: [{text: "view: the whole range", id: "vw0"}, {text: "timer: idle", id: "vw1"}, {text: "worker: no request in flight", id: "vw2"}]},
    {t: "box", id: "n-canvas", x: 440, y: 340, w: 580, h: 300, c: "ai", title: "Canvas 2D", sub: "each series is one path · CSS px × devicePixelRatio", children: [
      {t: "group", id: "chart", children: TS.chart},
      {t: "line", id: "xh", x1: 760, y1: 410, x2: 760, y2: 628, c: "tok", dash: true, hidden: true},
      {t: "text", id: "cvN", x: 1004, y: 366, text: "", anchor: "end", cls: "tm", c: "tok"}
    ]},
    {t: "box", id: "n-tip", x: 440, y: 660, w: 280, h: 150, c: "ai", title: "Crosshair", sub: "binary search", lines: ["nearest point per series", "among the points on screen", {text: "", id: "tp0", c: "tok"}]},
    {t: "box", id: "n-url", x: 740, y: 660, w: 280, h: 150, c: "server", title: "URL permalink", sub: "history.replaceState", lines: ["debounced (Chrome throttles it)", "parsed and validated as input", {text: "", id: "ur0", c: "tok"}]},

    {t: "box", id: "n-wk", x: 1100, y: 80, w: 460, h: 750, c: "fix", big: true, title: "Web Worker", sub: "owns the raw Float64Arrays"},
    {t: "box", id: "n-raw", x: 1120, y: 160, w: 420, h: 150, c: "fix", title: "Raw data", sub: "3 × Float64Array, transferred once", lines: [{text: "empty", id: "rw0"}, "zero-copy: up to 160 MB never copied", "main thread's arrays: detached"]},
    {t: "box", id: "n-bs", x: 1120, y: 330, w: 420, h: 100, c: "fix", title: "1 · binary search", sub: "requested times → index range", lines: [{text: "", id: "bs0"}]},
    {t: "box", id: "n-lttb", x: 1120, y: 450, w: 420, h: 130, c: "fix", title: "2 · LTTB per series", sub: "≈2 points per CSS pixel", lines: ["keep first + last; from each bucket,", "the largest-triangle point", {text: "", id: "lt0", c: "tok"}]},
    {t: "box", id: "n-stats", x: 1120, y: 600, w: 420, h: 100, c: "fix", title: "3 · exact min, max, trend", sub: "over the raw points on screen", lines: [{text: "", id: "st0"}]},
    {t: "box", id: "n-back", x: 1120, y: 720, w: 420, h: 90, c: "fix", title: "4 · transfer the results back", sub: "result buffers move, no copy"},

    {t: "wire", id: "g2w", pts: [[360, 150], [380, 150], [380, 50], [1075, 50], [1075, 235], [1120, 235], [1462, 180]]},
    {t: "wire", id: "u2c", pts: [[290, 470], [440, 470], [600, 540]]},
    {t: "wire", id: "v2w", pts: [[1020, 260], [1055, 260], [1055, 356], [1120, 356], [1460, 356]]},
    {t: "wire", id: "w2c", pts: [[1475, 770], [1120, 770], [1088, 770], [1088, 520], [1020, 520], [880, 560]]},
    {t: "wire", id: "m2a", pts: [[440, 740], [392, 740]]},
    {t: "path", id: "v2u", pts: [[1010, 300], [1030, 300], [1030, 676], [950, 676]]},
    {t: "path", id: "c2t", pts: [[640, 620], [640, 680]]},
    {t: "path", id: "wsteps", pts: [[1460, 356], [1460, 490], [1460, 630], [1475, 770]]},
    {t: "path", id: "trip", pts: [[200, 210], [380, 150], [380, 50], [1075, 50], [1075, 235], [1330, 235], [1075, 235], [1075, 50], [20, 50], [20, 470], [90, 470], [290, 470], [600, 520], [730, 240], [1055, 260], [1055, 356], [1330, 380], [1330, 515], [1330, 650], [1330, 765], [1088, 765], [1088, 520], [730, 520], [580, 735], [880, 735]]},

    {t: "panel", id: "o-base", x: 420, y: 80, w: 1140, h: 620, c: "ai", big: true, title: "Measure first: 5M points per series", sub: "median of 3 runs · headed Chrome 157 · production build · 1280×800 at devicePixelRatio 2 · milestone code", children: [
      {t: "text", x: 460, y: 190, text: "render ms, data ready to first paint", cls: "t1"},
      {t: "bar", id: "r-svg", x: 460, y: 230, w: 900, h: 22, c: "bad", label: "SVG baseline", valueId: "r-svgV", value: "4,522 ms"},
      {t: "bar", id: "r-cv", x: 460, y: 290, w: 900, h: 22, c: "ai", label: "canvas, every point", valueId: "r-cvV", value: ""},
      {t: "bar", id: "r-lt", x: 460, y: 350, w: 900, h: 22, c: "fix", label: "canvas + LTTB worker", valueId: "r-ltV", value: ""},
      {t: "text", x: 460, y: 430, text: "block ms: long-task time past 50 ms during a scripted 5 s of zoom and pan", cls: "t1"},
      {t: "bar", id: "b-svg", x: 460, y: 470, w: 900, h: 22, c: "bad", label: "SVG baseline", valueId: "b-svgV", value: "5,194 ms"},
      {t: "bar", id: "b-cv", x: 460, y: 530, w: 900, h: 22, c: "ai", label: "canvas, every point", valueId: "b-cvV", value: ""},
      {t: "bar", id: "b-lt", x: 460, y: 590, w: 900, h: 22, c: "fix", label: "canvas + LTTB worker", valueId: "b-ltV", value: ""},
      {t: "text", id: "fpsT", x: 460, y: 650, text: "", cls: "tm", size: 15, c: "tok"},
      {t: "text", x: 460, y: 684, text: "bars scaled to the SVG baseline in each group", cls: "t2s"}
    ]},
    {t: "panel", id: "o-burst", x: 420, y: 80, w: 1140, h: 470, c: "client", big: true, title: "A burst of wheel events", sub: "browser check: 20 wheel events in a burst, then nothing", children: [
      {t: "text", x: 460, y: 196, text: "each wheel event redraws at once; a request waits for 100 ms of stillness", cls: "t3"},
      {t: "chips", id: "ch-wheel", S: [560, 330], G: [800, 330], K: [1040, 270], F: [1040, 410], gateLabel: "100 ms still?", stackLabel: "one burst", n: 8},
      {t: "text", x: 1180, y: 262, text: "worker requests per benchmark run", cls: "t3"},
      {t: "text", id: "bReq", x: 1180, y: 318, text: "", cls: "t1b", size: 48, c: "fix"},
      {t: "text", x: 1180, y: 352, text: "instead of about 200", cls: "t3"},
      {t: "text", x: 460, y: 520, text: "one request in flight; if the view changes meanwhile, only the newest request is sent next", cls: "t2s"}
    ]},
    {t: "panel", id: "o-lttb", x: 420, y: 80, w: 1140, h: 560, c: "fix", big: true, title: "LTTB: keep the largest triangle", sub: "an illustration · raw points in grey · 8 buckets between the first and last point", children: TS.lt.concat([
      {t: "text", x: 460, y: 615, text: "A = previous kept point · B = average of the next bucket · C = the point that makes the largest triangle, kept", cls: "t2s"}
    ])},
    {t: "panel", id: "o-lh", x: 420, y: 80, w: 1140, h: 680, c: "client", big: true, title: "Lighthouse budget and tests", sub: "budget set before the first run · mobile preset · median of 3", children: [
      {t: "text", x: 460, y: 190, text: "Total Blocking Time (budget ≤ 200 ms)", cls: "t1"},
      {t: "bar", id: "tbt1", x: 460, y: 230, w: 900, h: 22, c: "bad", label: "first run", valueId: "tbt1V", value: "370 ms"},
      {t: "bar", id: "tbt2", x: 460, y: 290, w: 900, h: 22, c: "fix", label: "with chunked generation", valueId: "tbt2V", value: "0 ms"},
      {t: "line", x1: 910, y1: 205, x2: 910, y2: 322, c: "tok", dash: true},
      {t: "text", x: 910, y: 200, text: "200 ms", anchor: "middle", cls: "t2s", c: "tok"},
      {t: "text", id: "lhP", x: 460, y: 420, text: "91", cls: "t1b", size: 56, c: "fix"},
      {t: "text", x: 460, y: 452, text: "performance (first run: 91)", cls: "t3"},
      {t: "text", x: 760, y: 420, text: "100", cls: "t1b", size: 56, c: "fix"},
      {t: "text", x: 760, y: 452, text: "accessibility", cls: "t3"},
      {t: "text", x: 1040, y: 420, text: "1202 ms", cls: "t1b", size: 40, c: "ink"},
      {t: "text", x: 1040, y: 452, text: "LCP · budget ≤ 2.5 s", cls: "t3"},
      {t: "text", x: 1320, y: 420, text: "0", cls: "t1b", size: 40, c: "ink"},
      {t: "text", x: 1320, y: 452, text: "CLS · budget ≤ 0.1", cls: "t3"},
      {t: "text", x: 460, y: 520, text: "47 Vitest unit tests", cls: "t3"},
      {t: "grid", id: "gU", x: 460, y: 532, cols: 47, rows: 1, size: 16, gap: 4, cellH: 14},
      {t: "text", x: 460, y: 590, text: "22 Playwright tests, including an axe scan", cls: "t3"},
      {t: "grid", id: "gP", x: 460, y: 602, cols: 22, rows: 1, size: 16, gap: 4, cellH: 14},
      {t: "text", id: "axeT", x: 460, y: 680, text: "", cls: "t1b", size: 26, c: "fix"}
    ]},
    {t: "panel", id: "o-fps", x: 420, y: 80, w: 1140, h: 600, c: "bad", big: true, title: "INP and fps at 5M points per series", sub: "milestone code · INP after 10 clicks on Zoom in · fps during the scripted 5 s", children: [
      {t: "text", x: 460, y: 190, text: "INP ms", cls: "t1"},
      {t: "bar", id: "i-svg", x: 460, y: 230, w: 900, h: 22, c: "muted", v: 0.607, label: "SVG baseline", valueId: "i-svgV", value: "136 ms"},
      {t: "bar", id: "i-cv", x: 460, y: 290, w: 900, h: 22, c: "bad", v: 1, label: "canvas, every point", valueId: "i-cvV", value: "224 ms"},
      {t: "bar", id: "i-lt", x: 460, y: 350, w: 900, h: 22, c: "fix", v: 0.179, label: "canvas + LTTB worker", valueId: "i-ltV", value: "40 ms"},
      {t: "text", x: 460, y: 430, text: "fps", cls: "t1"},
      {t: "bar", id: "f-svg", x: 460, y: 470, w: 900, h: 22, c: "muted", v: 0.047, label: "SVG baseline", valueId: "f-svgV", value: "2.8 fps"},
      {t: "bar", id: "f-cv", x: 460, y: 530, w: 900, h: 22, c: "ai", v: 0.225, label: "canvas, every point", valueId: "f-cvV", value: "13.5 fps"},
      {t: "bar", id: "f-lt", x: 460, y: 590, w: 900, h: 22, c: "fix", v: 0.998, label: "canvas + LTTB worker", valueId: "f-ltV", value: "59.9 fps"},
      {t: "text", x: 460, y: 655, text: "INP bars scaled to 224 ms, fps bars to 60 · 60 fps is the display cap, 40 ms the harness floor", cls: "t2s"}
    ]},
    {t: "panel", id: "o-ci", x: 420, y: 80, w: 1140, h: 420, c: "bad", big: true, title: "The first CI run failed", sub: "2 of 22 Playwright tests timed out at 60 s, both for the all-points canvas renderer · the runners have no GPU", children: [
      {t: "bar", id: "ci2", x: 460, y: 230, w: 900, h: 22, c: "bad", v: 1, label: "local, --disable-gpu, first paint at devicePixelRatio 2", valueId: "ci2V", value: "45,366 ms"},
      {t: "bar", id: "ci1", x: 460, y: 300, w: 900, h: 22, c: "fix", v: 0.0074, label: "local, --disable-gpu, first paint at devicePixelRatio 1", valueId: "ci1V", value: "334 ms"},
      {t: "text", x: 460, y: 380, text: "CI now runs Playwright at devicePixelRatio 1, same tests and data: canvas tests take 0.9 to 2.1 s", cls: "t3"},
      {t: "text", x: 460, y: 420, text: "Chrome rasterises the canvas in software when there is no GPU", cls: "t2s"}
    ]},

    {t: "token", id: "tk-xfer", label: "3 Float64Arrays"},
    {t: "token", id: "tk-wheel", label: "wheel ×1.22"},
    {t: "token", id: "tk-req", label: "range + overscan"},
    {t: "token", id: "tk-step", label: "index range"},
    {t: "token", id: "tk-pts", label: "≈7,200 points", k: "fix"},
    {t: "token", id: "tk-tip", label: "nearest point"},
    {t: "token", id: "tk-key", label: "→ arrow key"},
    {t: "token", id: "tk-say", label: "aria-live", k: "fix"},
    {t: "token", id: "tk-url", label: "replaceState"},
    {t: "token", id: "tk-end", label: "End key", k: "bad"},
    {t: "token", id: "tk-q", label: "?series=9", k: "bad"},
    {t: "token", id: "tk-axe", label: "axe: 0 violations"},
    {t: "token", id: "tk-trip", label: "one zoom"}
  ],
  shots: {top: [400, 300, 900], lm: [640, 455, 1340], mw: [980, 455, 1340], over: [990, 455, 1340]},
  chapters: ["What it is", "Measure first", "Load the data", "Zoom and pan", "Inside the worker", "Draw and use", "Measured", "What broke", "The whole trip"],
  beats: [
    {c: 0, shot: "wide", lit: ["n-canvas"],
     cap: "Dashboards slow down when a chart plots every raw point. At Hydrow, an hour-long workout log meant hundreds of thousands of points per chart. I built a React and TypeScript time-series chart that stays responsive with 3 series of up to 5M points each, 15M points in all, and stays accessible.",
     ins: {t: "The project", l: ["solo project · Nov 2026", "", "React 18, TypeScript, Canvas 2D,", "Web Workers, Vite, Vitest, Playwright,", "axe-core, Lighthouse CI, Storybook", "", "render at 5M points per series:", "4,522 ms (SVG) → 44 ms (canvas + LTTB)"]}},
    {c: 0, fx: [{f: "cycle", ids: ["n-gen", "n-main", "n-canvas", "n-wk", "n-tip", "n-a11y", "n-url"]}],
     cap: "The parts: a seeded generator makes the demo data, the main thread owns the view and draws, and a Web Worker owns the raw data and runs LTTB. Canvas has no built-in events or accessibility, so the crosshair and the keyboard and screen-reader support are built by hand. The view also goes into the URL.",
     ins: {t: "The parts", l: ["generator   3 seeded series, chunked", "main        the view, redraws, requests", "canvas      one path per series", "worker      raw data, LTTB, exact stats", "crosshair   binary search on screen", "a11y        keyboard, aria-live, summary", "URL         view + series, replaceState"]}},

    {c: 1, shot: "over", show: ["o-base"], set: {bar: {"r-svg": 1, "b-svg": 1}, text: {fpsT: "SVG: 2.8 fps, 0 drag steps in the scripted 5 s"}}, fx: [{f: "bar", id: "r-svg", from: 0, to: 1, a: 0.1, b: 0.4}, {f: "bar", id: "b-svg", from: 0, to: 1, a: 0.3, b: 0.6}],
     cap: "I measured first. The baseline was a naive SVG chart: one path per series with every point, which means building a path string of about 70 MB. At 5M points per series, render took 4,522 ms, fps fell to 2.8, and a scripted 5 second pan and zoom got 0 drag steps through.",
     ins: {t: "The SVG baseline", l: ["one <path> per series, every point", "a path string of about 70 MB", "", "5M points per series:", "  render 4,522 ms", "  fps 2.8", "  block 5,194 ms in the 5 s interaction", "  0 drag steps got through"], hl: [[0.7, 7, "bad"]]}},
    {c: 1, show: ["o-base"], set: {bar: {"r-cv": 0.0845, "b-cv": 0.581}, text: {"r-cvV": "382 ms", "b-cvV": "3,019 ms", fpsT: "canvas: 13.5 fps, still 15M lineTo calls per frame"}}, fx: [{f: "bar", id: "r-cv", from: 0, to: 0.0845, a: 0.1, b: 0.3}, {f: "bar", id: "b-cv", from: 0, to: 0.581, a: 0.3, b: 0.55}],
     cap: "Then I changed one thing: canvas instead of SVG. A canvas is a bitmap, so there is no DOM geometry to store, lay out or hit-test. Render fell to 382 ms at 5M, but drawing every point still costs 15M lineTo calls per frame, so fps was only 13.5.",
     ins: {t: "Canvas, every point", l: ["bitmap: no DOM geometry to store,", "  lay out or hit-test", "cost: no built-in events, styling or", "  accessibility", "", "5M points per series:", "  render 382 ms · fps 13.5", "  block 3,019 ms", "  15M lineTo calls per frame"]}},

    {c: 2, shot: "top", lit: ["n-gen"], set: {text: {gn0: "3 Float64Arrays, chunk by chunk"}}, fx: [{f: "cells", id: "chunks", mode: "fill", c: "server", a: 0.1, b: 0.8}],
     cap: "The demo data is synthetic: a seeded generator makes 3 series, Power (W), Stroke rate and Heart rate, from sine waves, noise and random spikes, with a timestamp every 10 ms. It fills Float64Arrays in chunks of 65,536 samples and yields between chunks with scheduler.yield(), so page load never hits one long task.",
     ins: {t: "Chunked generation", l: ["for each chunk of 65,536 samples:", "  fill time + 3 series", "  await scheduler.yield()", "", "one generator serves the one-shot and", "chunked versions: same random calls,", "same order; a unit test checks the", "data is identical"]}},
    {c: 2, shot: "wide", lit: ["n-gen", "n-raw"], set: {text: {rw0: "3 series, raw, up to 160 MB", gn0: "arrays detached after the transfer"}}, tok: [{k: "tk-xfer", p: "g2w", w: [0.15, 0.65]}],
     cap: "Bounds and the y-range are computed first. Then the arrays move to a new Web Worker with postMessage. A transfer is zero-copy, which avoids copying up to 160 MB, but the main thread's arrays are detached afterwards. In the LTTB renderer, the main thread never holds the raw data again.",
     ins: {t: "Transfer, not copy", l: ["compute bounds and y-range", "postMessage(data, [buffers])", "  → zero-copy move to the worker", "  → avoids copying up to 160 MB", "", "afterwards the main thread's arrays", "are detached"]}},

    {c: 3, shot: "lm", lit: ["n-user", "n-canvas", "n-view"], set: {text: {vw0: "view: zoomed in under the mouse", cvN: "old points, stretched"}}, tok: [{k: "tk-wheel", p: "u2c", w: [0.1, 0.45]}],
     cap: "A wheel notch zooms about 1.22 times, anchored under the mouse, and a drag pans. On every view change the chart redraws the points it already has, stretched or shifted, on the next animation frame. That redraw doesn't wait for the worker.",
     ins: {t: "Zoom and pan", l: ["wheel notch → zoom ≈1.22×,", "  anchored under the mouse", "drag → pan", "", "every view change:", "  redraw the points on hand,", "  stretched or shifted,", "  on the next animation frame"]}},
    {c: 3, shot: "wide", lit: ["n-view", "n-bs"], set: {text: {vw1: "timer: 100 ms still → request", vw2: "worker: 1 request in flight"}}, tok: [{k: "tk-req", p: "v2w", w: [0.1, 0.55]}],
     cap: "After 100 ms of stillness, the chart asks the worker for the visible range plus one view-width of overscan on each side, at about 2 points per CSS pixel per series. The cost is up to 100 ms of coarser lines after a zoom; in return, short pans show real data at the edges.",
     ins: {t: "Redraw now, ask after 100 ms", l: ["useEffect(() => {", "  span = view.x1 − view.x0", "  x0 = view.x0 − span × OVERSCAN", "  x1 = view.x1 + span × OVERSCAN", "  budget ≈ 2 points per CSS px", "  scheduleDraw();  // old points now", "  t = setTimeout(send, 100);", "  return () => clearTimeout(t);", "}, [client, view, width, height]);"], hl: [[0.55, 6, "ok"]]}},
    {c: 3, shot: "over", show: ["o-burst"], dur: 16, fx: [{f: "chips", id: "ch-wheel", rows: [["wheel 1", 0], ["wheel 2", 0], ["wheel 3", 0], ["wheel 4", 0], ["… wheel 18", 0], ["wheel 19", 0], ["wheel 20 +100 ms", 1]], count: {total: 20, hits: 1, word: "wheel events"}, keepWord: "request sent", dropWord: "redraw only"}, {f: "type", id: "bReq", text: "3 to 6", a: 0.8, b: 0.86}],
     cap: "Only one request is ever in flight. If the view changes while the worker is busy, only the newest request goes next, so a fast wheel never queues stale work. In a browser check, 20 wheel events in a burst sent 0 requests while arriving and exactly 1 about 100 ms after they stopped.",
     ins: {t: "Latest wins", l: ["one request in flight", "view changed while busy →", "  send only the newest next", "", "20 wheel events in a burst:", "  0 requests while arriving", "  1 request ~100 ms after the last", "", "per benchmark run: 3 to 6 requests,", "  instead of about 200"], hl: [[0.6, 6, "ok"]]}},

    {c: 4, shot: "mw", lit: ["n-bs", "n-lttb"], set: {text: {bs0: "index range for the requested times", lt0: "running on each of the 3 series"}}, tok: [{k: "tk-step", p: "wsteps", w: [0.15, 0.4]}],
     cap: "In the worker, a binary search turns the requested times into an index range. Then LTTB runs on each series: it keeps the first and last point, splits the rest into equal buckets, and keeps one point from each bucket.",
     ins: {t: "Largest-Triangle-Three-Buckets", l: ["1  binary search: times → indexes", "2  per series:", "   keep the first and last point", "   split the rest into equal buckets", "   keep one point per bucket", "", "≈2 points per CSS pixel per series"]}},
    {c: 4, shot: "over", show: ["o-lttb"], dur: 16, fx: [{f: "reveal", ids: ["tA", "tB", "tC", "tBm", "lA", "lB", "lC"], a: 0.08, b: 0.32}, {f: "reveal", ids: TS.keptIds, a: 0.42, b: 0.9}],
     cap: "Which point? The one that forms the largest triangle with the previously kept point and the average of the next bucket. Peaks and spikes stick far out from their neighbours, so they make large triangles and survive. It runs in O(n), one pass, and on the generated data it kept all 6 global extremes.",
     ins: {t: "Pick the largest triangle", l: ["// for each point j in this bucket:", "area = |(ax − avgX) × (y[j] − ay)", "      − (ax − x[j]) × (avgY − ay)|", "if (area > maxArea) chosen = j", "", "keep chosen; a = chosen", "", "O(n), one pass", "kept all 6 global extremes"]}},
    {c: 4, shot: "mw", lit: ["n-stats", "n-back", "n-canvas"], set: {text: {st0: "for the screen-reader summary", vw1: "timer: idle", vw2: "worker: idle", cvN: "≈7,200 points, fresh detail", lt0: "done"}}, tok: [{k: "tk-step", p: "wsteps", w: [0.05, 0.3], show: [0, 0.32]}, {k: "tk-pts", p: "w2c", w: [0.38, 0.8], show: [0.34, 1]}],
     cap: "The worker also computes exact min, max and trend over the raw points on screen, for the screen-reader summary, then transfers the result buffers back. The main thread draws only about 7,200 points. Those exact stats cost render time: at 1M points per series, LTTB render rose from 16 to 29 ms.",
     ins: {t: "Back to the main thread", l: ["exact min, max, trend over the raw", "  points on screen (for the summary)", "transfer the result buffers back", "", "≈7,200 points drawn instead of 3M–15M", "", "cost of exact stats, render ms:", "  1M: 16 → 29 · 5M: 44 → 72", "worker per request at 5M:", "  11.5 ms → 32 to 52 ms"]}},

    {c: 5, shot: "lm", show: ["xh"], lit: ["n-canvas", "n-tip"], set: {text: {tp0: "3 nearest points found"}}, tok: [{k: "tk-tip", p: "c2t", w: [0.3, 0.6]}],
     cap: "The main thread strokes each series as one canvas path, sized to CSS pixels times devicePixelRatio so lines stay sharp. The crosshair tooltip finds each series' nearest point with a binary search over the points on screen, since the raw data lives in the worker.",
     ins: {t: "Drawing", l: ["per series: one path, one stroke", "backing store = CSS px × devicePixelRatio", "", "crosshair: binary search over the", "  points on screen, per series", "", "LTTB kept all 6 global extremes", "  of the generated data"]}},
    {c: 5, shot: "lm", lit: ["n-a11y", "n-url"], set: {text: {ay0: "announced: the cursor's point", ur0: "view + visible series written"}}, tok: [{k: "tk-key", p: "u2c", w: [0.05, 0.3], show: [0, 0.34]}, {k: "tk-say", p: "m2a", w: [0.36, 0.55], show: [0.34, 0.66]}, {k: "tk-url", p: "v2u", w: [0.66, 0.92], show: [0.64, 1]}],
     cap: "Accessibility is built by hand. The plot is focusable with role set to application. Arrow keys move a cursor stored as a timestamp, so it stays put when new points arrive, and a debounced aria-live region announces it. The view and visible series go into the URL with history.replaceState, debounced.",
     ins: {t: "Keyboard and screen reader", l: ["arrows → move between points", "Shift+arrow, Page Up/Down → jump 10%", "Up/Down → switch series", "Home/End → first, last point in view", "+/− → zoom", "", "aria-live: debounced 150 ms", "hidden summary: exact min, max, trend", "not tested with VoiceOver or NVDA"]}},

    {c: 6, shot: "over", show: ["o-base"], set: {bar: {"r-lt": 0.0097, "b-lt": 0}, text: {"r-ltV": "44 ms", "b-ltV": "0 ms", fpsT: "canvas + LTTB worker: 59.9 fps"}}, fx: [{f: "bar", id: "r-lt", from: 0, to: 0.0097, a: 0.1, b: 0.3}],
     cap: "Each number is the median of 3 runs in headed Chrome 157 against the production build, on an Apple M3. At 5M points per series, render went from 4,522 ms with SVG to 382 with canvas and 44 with the LTTB worker. Main-thread blocking in the 5 second interaction went from 5,194 ms to 0.",
     ins: {t: "The harness", l: ["bench/run.ts: Playwright, headed Chrome", "production build, 1280×800, DPR 2", "Apple M3, 60 Hz display", "fresh browser context per run", "median of 3 runs per cell", "won't run at load average ≥ 4", "", "finished code at 5M: render 72 ms,", "  60.1 fps, 0 ms blocking"]}},
    {c: 6, show: ["o-lh"], set: {bar: {tbt1: 0.925}, text: {lhP: "100"}}, fx: [{f: "bar", id: "tbt1", from: 0, to: 0.925, a: 0.08, b: 0.3}, {f: "count", id: "lhP", from: 91, to: 100, a: 0.6, b: 0.8}],
     cap: "I set a Lighthouse budget before the first run: performance at least 0.9 and TBT at most 200 ms. The first run failed with TBT 370 ms, from one task of about 420 ms generating 3M points. Chunked generation fixed it: performance 100, accessibility 100, TBT 0 ms, LCP 1202 ms and CLS 0.",
     ins: {t: "Lighthouse", l: ["budget: performance ≥ 0.9, LCP ≤ 2.5 s,", "  TBT ≤ 200 ms, CLS ≤ 0.1,", "  accessibility ≥ 0.9", "", "first run: TBT 370 ms → failed", "  one ~420 ms task generating 3M points", "chunked: performance 91 → 100,", "  TBT 0 ms, LCP 1202 ms, CLS 0"], hl: [[0.3, 4, "bad"], [0.7, 6, "ok"]]}},
    {c: 6, show: ["o-lh"], fx: [{f: "cells", id: "gU", mode: "fill", c: "fix", a: 0.05, b: 0.45}, {f: "cells", id: "gP", mode: "fill", c: "fix", a: 0.4, b: 0.7}, {f: "type", id: "axeT", text: "axe (WCAG 2.0/2.1 A and AA): 0 violations", a: 0.75, b: 0.88}],
     cap: "There are 47 Vitest unit tests for the generator, viewport math, LTTB, binary search, permalinks, keyboard logic and range statistics, and 22 Playwright tests for zoom, pan, tooltip, keyboard navigation, the hidden summary and an axe scan with 0 violations. GitHub Actions runs typecheck, unit tests, Playwright and Lighthouse CI.",
     ins: {t: "Tests", l: ["47 Vitest unit tests", "  generator, viewport math, canvas", "  mapping, LTTB, binary search,", "  permalinks, keyboard, range stats,", "  WCAG contrast", "22 Playwright tests", "  zoom, pan, tooltip per renderer,", "  keyboard, summary, permalinks,", "  the 5M button, LOD refresh, axe"]}},

    {c: 7, show: ["o-fps"], fx: [{f: "bar", id: "i-svg", from: 0, to: 0.607, a: 0.05, b: 0.22}, {f: "bar", id: "i-cv", from: 0, to: 1, a: 0.12, b: 0.32}, {f: "bar", id: "i-lt", from: 0, to: 0.179, a: 0.2, b: 0.38}, {f: "bar", id: "f-svg", from: 0, to: 0.047, a: 0.45, b: 0.6}, {f: "bar", id: "f-cv", from: 0, to: 0.225, a: 0.5, b: 0.66}, {f: "bar", id: "f-lt", from: 0, to: 0.998, a: 0.56, b: 0.75}],
     cap: "Faster rendering didn't mean faster clicks. At 5M, INP went from 136 ms with SVG to 224 with canvas. My reading, not confirmed with a trace: each zoom click now runs a full redraw of 15M lineTo calls first. SVG's 136 ms hid its cost: only 5 wheel events got through in 5 seconds.",
     ins: {t: "What INP missed", l: ["INP at 5M (milestone code)", "  SVG 136 · canvas 224 · LTTB 40 ms", "fps at 5M", "  SVG 2.8 · canvas 13.5 · LTTB 59.9", "", "SVG: a click doesn't hit-test the path;", "  wheel and pointer events do", "  (elementFromPoint up to 137 ms)", "", "inferred from numbers, not traced"], hl: [[0.3, 1, "bad"]]}},
    {c: 7, shot: "lm", warn: ["n-url"], lit: ["n-tip"], tok: [{k: "tk-end", p: "u2c", w: [0.08, 0.4], show: [0, 0.48]}, {k: "tk-q", p: "v2u", w: [0.5, 0.85], rev: true, show: [0.48, 1]}],
     cap: "Tests caught bugs in my own code. The End key used lowerBound(x, x1 + 1e-9) − 1, but at epoch-ms timestamps near 1.7e12, adding 1e-9 changes nothing, so it missed the last point; upperBound fixed it. Restored permalinks came back 1 ms off, and ?series=9 hid every series.",
     ins: {t: "Bugs the tests caught", l: ["End: lowerBound(x, x1 + 1e-9) − 1", "  1.7e12 + 1e-9 == 1.7e12 in floats", "  → second-to-last point", "  fix: upperBound(x, x1) − 1, plus a", "  unit test with real timestamps", "", "URL rounded to whole ms → now exact", "?series=9 hid every series → a list", "  with no valid ids is ignored"], hl: [[0.4, 3, "ok"]]}},
    {c: 7, shot: "over", show: ["o-ci"], fx: [{f: "bar", id: "ci2", from: 0, to: 1, a: 0.45, b: 0.7}, {f: "bar", id: "ci1", from: 0, to: 0.0074, a: 0.72, b: 0.78}],
     cap: "React StrictMode mounts twice in dev, and a cleanup that cancelled a frame without resetting its id froze the canvas. In CI, 2 of 22 Playwright tests timed out: the runners have no GPU, and locally with --disable-gpu, first paint took 45,366 ms at 2× against 334 ms at 1×. CI now runs at 1×.",
     ins: {t: "Dev and CI", l: ["StrictMode mounts twice in dev:", "  cleanup cancelled the frame but kept", "  its id → scheduleDraw() thought a", "  frame was queued → canvas froze", "  production builds unaffected", "", "CI: no GPU → software raster", "  2× first paint 45,366 ms, 1× 334 ms", "  → CI runs at devicePixelRatio 1"]}},
    {c: 7, shot: "lm", lit: ["n-a11y"], tok: [{k: "tk-axe", p: "m2a", w: [0.2, 0.6], rev: true}],
     cap: "Some numbers can't show what matters. fps tops out at the 60 Hz display and INP has a 40 ms floor here, so neither separates LTTB from anything faster. axe found 0 violations even before the accessibility work, when the chart wasn't focusable. I also threw out a run that started at load average 6.66.",
     ins: {t: "What the numbers can't show", l: ["fps ≤ 60: the display refresh rate", "INP ≥ 40 ms: a click that does nothing", "  also measures 40 ms", "", "axe checks the DOM, not whether a", "  chart is usable", "", "load < 4 rule set before measuring:", "  a run at 6.66 was thrown out"]}},

    {c: 8, shot: "wide", dur: 16, fx: [{f: "trip", path: "trip", token: "tk-trip", anchors: [["n-gen", [200, 210]], ["n-raw", [1330, 235]], ["n-user", [90, 470]], ["n-canvas", [600, 520]], ["n-view", [730, 240]], ["n-bs", [1330, 380]], ["n-lttb", [1330, 515]], ["n-stats", [1330, 650]], ["n-back", [1330, 765]], ["n-tip", [580, 735]], ["n-url", [880, 735]]]}],
     cap: "The whole trip: the generator fills the arrays in chunks and transfers them to the worker. A wheel zoom redraws the old points at once. After 100 ms of stillness the main thread asks for the visible range; the worker finds it, runs LTTB and exact stats, and about 7,200 points come back to be drawn.",
     ins: {t: "End to end", all: true, l: ["1  generate in chunks of 65,536", "2  transfer the arrays to the worker", "3  wheel → redraw the old points now", "4  100 ms still → range + overscan", "5  binary search → index range", "6  LTTB per series, ≈2 points per px", "7  exact min, max, trend", "8  ≈7,200 points back → one path each", "9  crosshair, aria-live, URL"], hl: [[0.04, 0], [0.12, 1], [0.38, 2], [0.5, 3], [0.6, 4], [0.66, 5], [0.72, 6], [0.84, 7], [0.95, 8]]}},
    {c: 8, lit: ["n-canvas", "n-wk"],
     cap: "In one sentence: a React chart that moves up to 15M points into a Web Worker, downsamples them with LTTB to about 7,200, and draws them on a canvas, with accessibility built by hand. At 5M points per series, render fell from 4,522 ms to 44 ms and main-thread blocking from 5,194 ms to 0.",
     ins: {t: "In 30 seconds", all: true, l: ["“A React and TypeScript chart for up to", "15M points. The raw data lives in a Web", "Worker that downsamples it with LTTB,", "so the main thread draws about 7,200", "points on a canvas. At 5M points per", "series, render fell from 4,522 ms to", "44 ms and main-thread blocking from", "5,194 ms to 0, with 0 axe violations", "and Lighthouse performance 100.”"]}}
  ]
});
