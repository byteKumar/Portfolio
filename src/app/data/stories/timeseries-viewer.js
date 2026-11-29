const story = {
  slug: "timeseries-viewer",
  kind: "project",
  title: "Time-series viewer for millions of points",
  summary:
    "A React chart for up to 15M points; canvas plus LTTB in a Web Worker cut render time from 4,522 ms to 44 ms.",
  role: "Solo project",
  period: "Nov 2026",
  links: [{ label: "GitHub", href: "https://github.com/byteKumar/timeseries-viewer" }],
  stack: ["React 18", "TypeScript", "Canvas 2D", "Web Workers", "Vite", "Vitest", "Playwright", "axe-core", "Lighthouse CI", "Storybook"],
  pitch:
    "I built a React and TypeScript time-series chart that stays responsive with 3 series of 1M or 5M points each, so up to 15M points. I started with an SVG baseline to get a measured before, moved drawing to canvas, then moved the raw data into a Web Worker that downsamples with LTTB, so the main thread draws only about 7,200 points. At 5M points per series, render time fell from 4,522 ms to 44 ms, and main-thread blocking during a scripted 5 s pan and zoom fell from 5,194 ms to 0 ms. It also has a crosshair tooltip, URL permalinks, keyboard navigation and a screen-reader summary, with 0 axe violations and a Lighthouse performance score of 100.",
  numbers: [
    { value: "4,522 → 44 ms", label: "render time at 5M points per series, SVG baseline vs canvas + LTTB worker (72 ms on the finished code)" },
    { value: "5,194 → 0 ms", label: "main-thread blocking during a scripted 5 s pan and zoom at 5M points per series" },
    { value: "60.1 fps, 40 ms INP", label: "with LTTB at both sizes; these are the 60 Hz display cap and the 40 ms harness floor" },
    { value: "100", label: "Lighthouse performance (mobile preset), up from 91 once TBT fell from 370 ms to 0 ms" },
  ],
  sections: [
    {
      title: "Why I built it",
      paragraphs: [
        "Dashboards slow down when charts plot every raw point. At Hydrow, an hour-long workout log meant hundreds of thousands of points per chart. I wanted to take that problem further: render millions of points at interactive frame rates without losing visual detail, and keep the chart accessible.",
        "My build plan was to measure first. I built a naive SVG chart as the before, then changed one thing per milestone (canvas, then LTTB in a Web Worker, then interaction, accessibility and tests) and measured render time, fps, INP and main-thread blocking after each step.",
      ],
    },
    {
      title: "How it works",
      paragraphs: [
        "The demo data is synthetic: a seeded generator makes 3 series (named Power (W), Stroke rate and Heart rate) of sine waves plus noise plus random spikes, with a timestamp every 10 ms. '1M' means 1M points per series, so the 5M case draws 15M points.",
        "The main thread never holds the raw data in the LTTB renderer. It owns the view (the visible time range), draws whatever points it has, and asks the worker for fresh detail when the view settles.",
      ],
      steps: [
        "The generator fills 3 Float64Arrays in chunks of 65,536 samples and yields to the browser between chunks with scheduler.yield(), so page load never hits one long task. Bounds and the y-range are computed before the data moves.",
        "The arrays are transferred to a new Web Worker with postMessage. Transfer is zero-copy, which avoids copying up to 160 MB, but the main thread's arrays are detached afterwards.",
        "Wheel zoom (about 1.22× per notch, anchored under the mouse) and drag pan update the view. On every view change the chart redraws the points it already has, stretched or shifted, on the next animation frame.",
        "Once the view has been still for 100 ms, the chart asks for the visible range plus one view-width of overscan on each side, at about 2 points per CSS pixel per series.",
        "The client keeps one request in flight. If the view changes while the worker is busy, only the newest request is sent next (latest wins), so a fast wheel never builds a queue of stale work.",
        "The worker binary-searches the index range for the requested times, runs LTTB on each series, computes exact min, max and trend over the raw points on screen, and transfers the result buffers back.",
        "The main thread strokes each series as one canvas path, sized to CSS pixels × devicePixelRatio. The crosshair tooltip finds each series' nearest point with a binary search over the points on screen.",
        "The view and visible series are written to the URL with history.replaceState, debounced because Chrome throttles replaceState when it is called every frame. URL values are parsed and validated as user input.",
      ],
    },
    {
      title: "Key decisions",
      items: [
        {
          title: "Start with an SVG baseline",
          body: "One path per series with every point gave a measured before for every later step. At 5M points per series the scripted interaction got 0 drag steps through in 5 s.",
        },
        {
          title: "Canvas instead of SVG",
          body: "Canvas is a bitmap, so there is no DOM geometry to store, lay out or hit-test. The cost: no built-in element events, styling or accessibility, so the crosshair and screen-reader support had to be built by hand. Drawing every point still costs 3M to 15M lineTo calls per frame.",
        },
        {
          title: "The worker owns the raw data",
          body: "The Float64Arrays are transferred once, the worker runs LTTB, and the main thread only draws about 7,200 points. The cost: the main thread loses the raw data. The tooltip searches the points on screen, and the exact min, max and trend for screen readers are computed in the worker, which raised LTTB render time from 16 to 29 ms at 1M.",
        },
        {
          title: "LTTB at about 2 points per pixel",
          body: "LTTB keeps the first and last point, splits the rest into buckets, and from each bucket keeps the point that forms the largest triangle with the previously kept point and the average of the next bucket. Peaks and spikes make large triangles, so they survive. It is O(n) in one pass. On the generated data it kept all 6 global extremes.",
        },
        {
          title: "Level-of-detail scheduling",
          body: "Redraw the current points right away, then request fresh detail 100 ms after the view settles, with one view-width of overscan on each side and one request in flight. The cost is up to 100 ms of coarser lines after a zoom. In return, a benchmark run sends 3 to 6 worker requests instead of about 200, and short pans show real data at the edges.",
        },
        {
          title: "Accessibility built by hand on a canvas",
          body: "The plot is focusable with role set to application, so arrow keys reach it. The keyboard cursor is stored as a timestamp, not an index, so it stays on the same spot when the worker sends new points. An aria-live region announces the cursor (debounced 150 ms so a held key doesn't queue dozens of messages), and a hidden summary gives exact min, max and trend per series. Screen readers don't read content inside an application role, so everything goes through the label, description and live region.",
        },
        {
          title: "Chunked data generation",
          body: "Generating 3M points in one task blocked page load (Lighthouse TBT 370 ms). Chunks of 65,536 samples with scheduler.yield() between them fixed it. One generator function serves both the one-shot and chunked versions with the same random calls in the same order, and a unit test checks the data is identical.",
        },
      ],
    },
    {
      title: "How I tested and measured it",
      paragraphs: [
        "bench/run.ts drives headed Google Chrome 157 with Playwright against the production build, at 1280×800 and devicePixelRatio 2 on an Apple M3 (8 cores, 16 GB) with a 60 Hz display. Each run gets a fresh browser context, and each cell is the median of 3 runs. The harness refuses to run while another benchmark or load test is running, or when the 1-minute load average is 4 or more.",
        "Render ms is from data ready to first paint (generation excluded). fps is the requestAnimationFrame rate during a scripted 5 s of wheel zoom and drag pan. INP is web-vitals INP after 10 clicks on Zoom in, because wheel events don't count toward INP. Block ms is the sum of (duration − 50 ms) over long tasks in the same 5 s.",
        "Tests: 47 Vitest unit tests (generator, viewport math, canvas mapping, LTTB, binary search, permalinks, keyboard logic, range statistics, WCAG contrast) and 22 Playwright tests (zoom, pan and tooltip for each renderer, keyboard navigation, the hidden summary, permalink restore, the 5M button, level-of-detail refresh, and an axe scan). GitHub Actions runs typecheck, unit tests, Playwright and Lighthouse CI with the budget.",
        "Lighthouse budget, set before the first run: performance ≥ 0.9, LCP ≤ 2.5 s, TBT ≤ 200 ms, CLS ≤ 0.1, accessibility ≥ 0.9. Final local run (mobile preset, median of 3): performance 100, accessibility 100, LCP 1202 ms, TBT 0 ms, CLS 0. axe (WCAG 2.0/2.1 A and AA): 0 violations.",
        "The first three rows were measured at each milestone on that milestone's code. The last three re-measure all renderers on the finished code in one sitting (load average 2.63). Values are 1M / 5M points per series.",
      ],
      table: {
        head: ["Renderer", "Render ms", "fps", "INP ms", "Block ms"],
        rows: [
          ["SVG baseline", "898 / 4,522", "19.0 / 2.8", "136 / 136", "2,564 / 5,194"],
          ["Canvas, every point", "136 / 382", "39.8 / 13.5", "120 / 224", "123 / 3,019"],
          ["Canvas + LTTB worker", "16 / 44", "60.1 / 59.9", "40 / 40", "0 / 0"],
          ["Finished code: SVG", "930 / 4,393", "18.8 / 2.9", "176 / 168", "2,589 / 4,095"],
          ["Finished code: canvas", "146 / 351", "40.9 / 13.8", "144 / 224", "44 / 2,965"],
          ["Finished code: canvas + LTTB worker", "29 / 72", "60.1 / 60.1", "40 / 40", "0 / 0"],
        ],
      },
    },
    {
      title: "What broke and what I learned",
      items: [
        {
          title: "Canvas made INP worse at 5M",
          body: "INP at 5M went from 136 ms with SVG to 224 ms with canvas. Each zoom click now runs a full redraw of 15M lineTo calls on the main thread before the next frame, and INP includes that. Faster rendering overall did not mean faster response to a click. The cause is inferred from the numbers, not confirmed with a trace.",
        },
        {
          title: "SVG's click INP hid its real cost",
          body: "SVG INP was 136 ms at both 1M and 5M, yet at 5M the scripted interaction got only 5 wheel events and 0 drag steps through in 5 s. A button click doesn't hit-test the giant path; wheel and pointer events do (elementFromPoint over the SVG took up to 137 ms). The fps and block columns show what INP from clicks missed.",
        },
        {
          title: "The Lighthouse budget failed on the first run",
          body: "TBT was 370 ms against a 200 ms budget, from one ~420 ms task: the demo generating 3M points on the main thread. Chunked generation produces the same data and brought performance from 91 to 100 and TBT to 0 ms.",
        },
        {
          title: "Exact stats for screen readers cost render time",
          body: "On the finished code, LTTB render rose from 16 to 29 ms at 1M and from 44 to 72 ms at 5M. The worker now also makes a pass for exact min, max and trend over the visible raw data. Median worker time per request at 5M went from 11.5 ms to 32 to 52 ms.",
        },
        {
          title: "The End key missed the last point",
          body: "The code used lowerBound(x, x1 + 1e-9) - 1, but for epoch-ms timestamps around 1.7e12, adding 1e-9 changes nothing in floating point. Playwright caught it. I switched to upperBound and added a unit test with real timestamps that fails on the old code.",
        },
        {
          title: "Permalink bugs",
          body: "Restored views came back 1 ms off because the URL rounded to whole milliseconds; the URL now stores the exact number, since String(number) round-trips. And ?series=9, an id that doesn't exist, hid every series; a list with no valid ids is now ignored, while an empty series= still means all hidden.",
        },
        {
          title: "React StrictMode froze the canvas in dev",
          body: "The unmount cleanup cancelled the queued animation frame but didn't reset its id. StrictMode mounts twice in dev, so scheduleDraw() then believed a frame was always queued and the canvas never redrew after zooming. Production builds weren't affected, which is why benchmarks and tests missed it. I confirmed it against the old code in npm run dev, then fixed it.",
        },
        {
          title: "The first CI run failed",
          body: "2 of 22 Playwright tests timed out at 60 s, both for the all-points canvas renderer. GitHub's runners have no GPU, so Chrome rasterises the canvas in software; locally with --disable-gpu at 2× the first paint took 45,366 ms against 334 ms at 1×. CI now runs Playwright at devicePixelRatio 1 with the same tests and data, and the canvas tests take 0.9 to 2.1 s there.",
        },
        {
          title: "Knowing what the numbers can't show",
          body: "fps tops out at the 60 Hz display rate and INP has a 40 ms floor in this harness (a click that does nothing also measures 40 ms), so neither separates LTTB from anything faster. axe found 0 violations before the accessibility work too, when the chart wasn't even focusable, because axe checks the DOM, not whether a chart is usable. I also threw out one benchmark run that started at load average 6.66, because the load < 4 rule was set before measuring.",
        },
      ],
    },
  ],
  code: [
    {
      title: "LTTB: keep the point with the largest triangle in each bucket",
      lang: "ts",
      file: "src/lttb/lttb.ts",
      source: "    // Pick the point in THIS bucket with the largest triangle area (x2, constant factor dropped).\n    const from = start + Math.floor(i * bucketSize) + 1;\n    const to = start + Math.floor((i + 1) * bucketSize) + 1;\n    const ax = x[a];\n    const ay = y[a];\n    let maxArea = -1;\n    let chosen = from;\n    for (let j = from; j < to; j++) {\n      const area = Math.abs((ax - avgX) * (y[j] - ay) - (ax - x[j]) * (avgY - ay));\n      if (area > maxArea) {\n        maxArea = area;\n        chosen = j;\n      }\n    }\n    outX[i + 1] = x[chosen];\n    outY[i + 1] = y[chosen];\n    a = chosen;",
    },
    {
      title: "Level of detail: redraw now, ask the worker after 100 ms",
      lang: "tsx",
      file: "src/chart/LttbChart.tsx",
      source: "  useEffect(() => {\n    const send = () => {\n      const span = view.x1 - view.x0;\n      const x0 = Math.max(dataMin, view.x0 - span * OVERSCAN);\n      const x1 = Math.min(dataMax, view.x1 + span * OVERSCAN);\n      // Keep POINTS_PER_PIXEL on screen: scale the budget by how much wider than the view we fetch.\n      client.request(x0, x1, Math.round(width * POINTS_PER_PIXEL * ((x1 - x0) / span)), view.x0, view.x1);\n    };\n    if (!firstDrawn.current) {\n      send(); // nothing on screen yet: don't wait\n      return;\n    }\n    scheduleDraw(); // show the old points in the new view right away\n    const t = setTimeout(send, LOD_DEBOUNCE_MS);\n    return () => clearTimeout(t);\n    // eslint-disable-next-line react-hooks/exhaustive-deps\n  }, [client, view, width, height]);",
    },
  ],
  questions: [
    {
      q: "Why is SVG slow with millions of points?",
      a: "The baseline puts every point in one path per series, which means building a path string of about 70 MB and parsing it into SVG geometry. Wheel and pointer events then hit-test that geometry; elementFromPoint over the SVG took up to 137 ms. At 5M points per series, render took 4,522 ms, fps was 2.8, and 0 drag steps got through in a 5 s scripted interaction.",
    },
    {
      q: "What is LTTB, and why does it keep the spikes?",
      a: "Largest-Triangle-Three-Buckets keeps the first and last point, splits the rest into equal buckets, and from each bucket keeps the point that forms the largest triangle with the previously kept point and the average of the next bucket. A spike sticks far out from its neighbours, so it makes a large triangle and survives. It runs in O(n), one pass. On the generated data it kept all 6 global extremes.",
    },
    {
      q: "Why move the data into a Web Worker, and what does transfer mean?",
      a: "With the raw arrays in a worker, downsampling never blocks the main thread; block ms during the scripted interaction went to 0 at both sizes. Transferring a Float64Array's buffer moves it without copying, which avoids copying up to 160 MB, but the sender's array becomes detached. So the main thread works only with the downsampled points: the tooltip searches those, and exact screen-reader stats come from the worker.",
    },
    {
      q: "How does zooming stay smooth while the worker is still computing?",
      a: "Every view change redraws the points already on hand, stretched or shifted, in the next frame. Fresh detail is requested 100 ms after the view settles, with one view-width of overscan on each side, and only one request is in flight: newer views replace the pending one. In a browser check, 20 wheel events in a burst sent 0 requests while arriving and exactly 1 about 100 ms after they stopped. Requests per benchmark run fell from about 200 to 3 to 6.",
    },
    {
      q: "How did you measure performance, and how far can you trust it?",
      a: "A Playwright script drives headed Chrome 157 against the production build at 1280×800 and devicePixelRatio 2, fresh context per run, median of 3 runs per cell, and refuses to run when the load average is 4 or more. It records render ms, rAF fps during a scripted 5 s of zoom and pan, INP after 10 button clicks, and long-task blocking. Limits: fps caps at 60 Hz, INP has a 40 ms floor, each table is one sitting, and the explanations were not confirmed with Chrome traces.",
    },
    {
      q: "Why did canvas make INP worse than SVG at 5M?",
      a: "INP went from 136 ms to 224 ms. With canvas, each zoom click runs a full redraw of 15M lineTo calls on the main thread before the next frame, and INP includes that. With SVG, a click only changed the viewBox attribute, and the heavy work (hit testing, rasterizing) didn't land inside the click the same way. That is inferred from the numbers, not traced.",
    },
    {
      q: "How do you make a canvas chart accessible?",
      a: "The plot is focusable with role set to application, an aria-roledescription, a label and a description. Arrow keys move between points, Shift+arrow and Page Up/Down jump 10% of the view, Up/Down switch series, Home/End go to the first and last point in view, and +/− zoom. A debounced aria-live region announces the cursor, and a hidden summary gives exact min, max and trend per series. axe reports 0 violations, but I did not test with VoiceOver or NVDA.",
    },
    {
      q: "Your Lighthouse budget failed at first. What happened?",
      a: "TBT was 370 ms against a 200 ms budget. The cause was one ~420 ms main-thread task: the demo generating 3M points at load. I generate the same data in chunks of 65,536 samples with scheduler.yield() between them, and a unit test checks it matches the one-shot version. Performance went from 91 to 100 and TBT to 0 ms.",
    },
    {
      q: "Tell me about a bug the tests caught.",
      a: "The End key landed on the second-to-last point. The code used lowerBound(x, x1 + 1e-9) - 1, but at epoch-ms timestamps around 1.7e12, adding 1e-9 rounds away to nothing. A Playwright test caught it; the fix uses upperBound(x, x1) - 1, with a unit test on real timestamps that fails on the old code.",
    },
    {
      q: "What is not done yet?",
      a: "There is no hosted demo; it runs locally with npm run build && npm run preview. There was no manual screen-reader test and no Chrome performance traces. CI runs Playwright at 1× pixel density only, and the SVG tests there take up to 32.6 s of the 60 s timeout. One coarse-lines glitch in Storybook was seen once and not reproduced.",
    },
  ],
  terms: [
    { term: "LTTB", def: "Largest-Triangle-Three-Buckets, a one-pass downsampling method that keeps the visually important points of a line, such as peaks and spikes." },
    { term: "INP (Interaction to Next Paint)", def: "A web-vitals metric for how long the page takes to paint after a user interaction; with fewer than 50 interactions it equals the worst one." },
    { term: "Long task", def: "Main-thread work over 50 ms; block ms here, like Lighthouse's TBT, sums the time each long task runs past 50 ms." },
    { term: "Transferable", def: "An object such as an ArrayBuffer that postMessage moves to another thread without copying, leaving the sender's copy detached." },
    { term: "Level of detail", def: "Drawing fewer points when zoomed out and fetching more detail as the user zooms in, so cost follows pixels, not data size." },
    { term: "Overscan", def: "Fetching data beyond the visible range, here one view-width on each side, so short pans show real data at once." },
    { term: "devicePixelRatio", def: "The ratio of physical to CSS pixels; the canvas backing store is sized by it so lines stay sharp on retina screens." },
    { term: "aria-live region", def: "An element whose text changes are read out by screen readers without moving focus." },
  ],
};

export default story;
