// Small builders for repeated shapes.
const chip = (id, x, y, text) => ({t: "box", id, x, y, w: 136, h: 40, c: "ai", r: 10, children: [{t: "text", x: x + 12, y: y + 26, text, cls: "t3"}]});
const plane = (id, x, text) => ({t: "box", id, x, y: 694, w: 108, h: 44, c: "ai", r: 10, children: [{t: "text", x: x + 12, y: 722, text, cls: "t3"}]});
const wf = (x, y, w, h) => ({t: "box", x, y, w, h, dashed: true, r: 8});
const heur = (id, y, n, text) => ({t: "group", id, hidden: true, children: [{t: "text", x: 460, y, text: n, cls: "t1b", c: "ai"}, {t: "text", x: 500, y, text, cls: "t1"}]});

Player.run({
  title: "Trust and satisfaction in Indian mobile banking",
  intro: "Follow user answers from our IEEE ICAC3N-23 paper through the analysis to the design principles, the redesigned app and the reported results. Facts come from the paper and its deep dive.",
  back: {href: "/stories/banking-trust-india", label: "Back to the deep dive"},
  legend: [["client", "Users and inputs"], ["bad", "Pain points, old app"], ["ai", "Principles and process"], ["db", "Redesigned app"], ["fix", "Evaluation"], ["tok", "Data moving"]],
  note: "Phone screens are simplified sketches of the paper's Fig. 1 and Fig. 3, with tile names shortened. The payment-history paths are an illustration, not measured steps. Result bars follow the figures the paper reports.",
  start: {text: {pp0: "", pp1: "", pp2: "", pp3: "", pp4: ""}},
  world: [
    // left column: listening
    {t: "circle", id: "n-users", cx: 84, cy: 124, r: 36, c: "client", title: "Banking users", sub: "India, mobile-first"},
    {t: "box", id: "n-poll", x: 40, y: 200, w: 320, h: 180, c: "client", title: "Polls and feedback", sub: "existing users and their pain points", lines: [
      "Q: favourite digital experience?", {text: "A: –", id: "pl0"}, {text: "", id: "pl1"}, {text: "", id: "pl2"}]},
    {t: "box", id: "n-review", x: 40, y: 420, w: 320, h: 180, c: "client", title: "App review", sub: "existing Indian banking apps", lines: [
      "usability of task flows", "use of screen space", "older SBI app (2015)", {text: "", id: "rv0"}]},
    {t: "box", id: "n-plat", x: 40, y: 640, w: 320, h: 190, c: "client", title: "Platforms", sub: "iOS and Android", lines: [
      "iOS: location controls in the system", "  UI, location-based background tasks", "Android: open source, many", "  makers, few shared UI guides"]},

    // middle column: analysis
    {t: "box", id: "n-pain", x: 420, y: 80, w: 620, h: 240, c: "bad", big: true, title: "Pain points", sub: "what the answers and the review showed", lines: [
      {text: "payment history is hard to find", id: "pp0"}, {text: "too many categories to browse for one task", id: "pp1"},
      {text: "dull, dated screens that waste space", id: "pp2"}, {text: "doubts about privacy, integrity and performance", id: "pp3"},
      {text: "privacy controls differ by app and platform", id: "pp4"}]},
    {t: "box", id: "n-princ", x: 420, y: 360, w: 620, h: 210, c: "ai", big: true, title: "Seven principles", sub: "what experts say m-banking should rest on", children: [
      chip("pr0", 442, 446, "Personalization"), chip("pr1", 588, 446, "Transparency"), chip("pr2", 734, 446, "Self-service"), chip("pr3", 880, 446, "Mobile-first"),
      chip("pr4", 442, 498, "Simplicity"), chip("pr5", 588, 498, "Aesthetic"), chip("pr6", 734, 498, "Holistic"),
      {t: "text", x: 884, y: 514, text: "also the yardsticks", cls: "t2s"},
      {t: "text", x: 884, y: 532, text: "to judge the result", cls: "t2s"}
    ]},
    {t: "box", id: "n-proc", x: 420, y: 610, w: 620, h: 220, c: "ai", big: true, title: "UX design process", sub: "five planes, then low-fidelity wireframes", children: [
      plane("pn0", 442, "Strategy"), plane("pn1", 560, "Scope"), plane("pn2", 678, "Structure"), plane("pn3", 796, "Skeleton"), plane("pn4", 914, "Surface"),
      {t: "text", x: 442, y: 772, text: "strategy at the base, surface on top (paper, Fig. 2)", cls: "t2s"},
      {t: "text", x: 442, y: 804, text: "then wireframes test the flow before visual design", cls: "t3"}
    ]},

    // right column: the two phones and the evaluation
    {t: "box", id: "n-old", x: 1100, y: 80, w: 210, h: 400, c: "bad", title: "Before", sub: "older SBI app, 2015", children: [
      {t: "grid", id: "g-old", x: 1118, y: 140, cols: 3, rows: 3, size: 50, gap: 12, cellH: 46},
      {t: "text", x: 1116, y: 340, text: "8 transfer + deposit tiles", cls: "t2s"},
      {t: "text", x: 1116, y: 358, text: "4 tabs along the bottom", cls: "t2s"},
      {t: "grid", id: "g-tabs", x: 1118, y: 420, cols: 4, rows: 1, size: 38, gap: 8, cellH: 26}
    ]},
    {t: "box", id: "n-wf", x: 1350, y: 80, w: 210, h: 400, dashed: true, hidden: true, title: "Wireframe", sub: "low-fi: flow first", children: [
      wf(1366, 136, 178, 22), wf(1366, 166, 178, 34),
      wf(1366, 216, 50, 44), wf(1430, 216, 50, 44), wf(1494, 216, 50, 44),
      wf(1366, 280, 50, 44), wf(1430, 280, 50, 44), wf(1494, 280, 50, 44),
      wf(1366, 380, 178, 34),
      {t: "text", x: 1366, y: 446, text: "boxes only, no visuals", cls: "t2s"}
    ]},
    {t: "box", id: "n-new", x: 1350, y: 80, w: 210, h: 400, c: "db", hidden: true, title: "After", sub: "our redesign (Fig. 3)", children: [
      {t: "text", x: 1366, y: 152, text: "current balance", cls: "t3"},
      {t: "box", id: "n-search", x: 1366, y: 166, w: 178, h: 34, c: "db", r: 10, children: [{t: "text", x: 1378, y: 188, text: "I am looking for…", cls: "t2s"}]},
      {t: "grid", id: "g-new", x: 1366, y: 216, cols: 3, rows: 2, size: 50, gap: 14, cellH: 44},
      {t: "text", x: 1366, y: 350, text: "main tasks as tiles", cls: "t2s"},
      {t: "box", id: "n-hist", x: 1366, y: 380, w: 178, h: 34, c: "fix", r: 10, children: [{t: "text", x: 1378, y: 402, text: "payment history", cls: "t2s"}]},
      {t: "text", x: 1366, y: 446, text: "≡ side menu for the rest", cls: "t2s"}
    ]},
    {t: "box", id: "n-eval", x: 1100, y: 540, w: 460, h: 290, c: "fix", big: true, title: "Evaluation", sub: "our design vs many online banking interfaces", lines: [
      {text: "learning time: –", id: "ev0"}, {text: "satisfaction: –", id: "ev1"}, {text: "additional services: –", id: "ev2"}, {text: "Ready-to-Recommend: –", id: "ev3"}, {text: "willingness to switch: –", id: "ev4"}]},

    // wires: inputs share a bus at x 390 into the pain-point map
    {t: "wire", id: "u2p", pts: [[84, 160], [84, 200]]},
    {t: "wire", id: "poll2p", pts: [[360, 280], [390, 280], [390, 190], [420, 190]]},
    {t: "wire", id: "rev2p", pts: [[360, 500], [390, 500], [390, 190], [420, 190]]},
    {t: "wire", id: "plat2p", pts: [[360, 720], [390, 720], [390, 190], [420, 190]]},
    {t: "wire", id: "old2p", pts: [[1100, 250], [1040, 250]]},
    {t: "wire", id: "p2r", pts: [[880, 285], [880, 400]]},
    {t: "wire", id: "r2d", pts: [[880, 556], [880, 660]]},
    {t: "wire", id: "d2app", pts: [[1040, 650], [1070, 650], [1070, 510], [1455, 510], [1455, 480]]},
    {t: "wire", id: "app2ev", pts: [[1500, 480], [1500, 540]]},
    {t: "path", id: "p-hunt", pts: [[1143, 163], [1205, 163], [1267, 163], [1267, 225], [1205, 225], [1143, 225], [1143, 287], [1205, 287]]},
    {t: "path", id: "p-find", pts: [[1455, 150], [1455, 397]]},
    {t: "path", id: "trip", pts: [[84, 124], [84, 240], [360, 280], [390, 280], [390, 190], [600, 200], [880, 285], [880, 400], [730, 470], [880, 556], [880, 660], [730, 716], [1040, 650], [1070, 650], [1070, 510], [1455, 510], [1455, 300], [1455, 510], [1500, 510], [1500, 600], [1330, 690]]},

    // overlays
    {t: "panel", id: "o-trust", x: 420, y: 80, w: 1140, h: 730, c: "ai", big: true, title: "Trust is a UX outcome", sub: "the idea under all seven principles", children: [
      {t: "line", x1: 630, y1: 360, x2: 900, y2: 520, c: "muted"},
      {t: "line", x1: 980, y1: 360, x2: 980, y2: 520, c: "muted"},
      {t: "line", x1: 1340, y1: 360, x2: 1060, y2: 520, c: "muted"},
      {t: "box", id: "tp1", x: 470, y: 200, w: 320, h: 160, c: "client", big: true, title: "Clarity", sub: "from transparency", lines: ["clear, upfront information", "explicit permissions"]},
      {t: "box", id: "tp2", x: 820, y: 200, w: 320, h: 160, c: "ai", big: true, title: "Control", sub: "from privacy settings in the UI", lines: ["UI patterns for clarity, consent", "and control", "platform-appropriate privacy"]},
      {t: "box", id: "tp3", x: 1170, y: 200, w: 340, h: 160, c: "db", big: true, title: "Reliability", sub: "from predictable flows", lines: ["predictable task flows"]},
      {t: "box", id: "tpT", x: 820, y: 520, w: 320, h: 130, c: "fix", big: true, title: "Trust", sub: "a UX outcome", lines: ["the product of all three"]},
      {t: "text", id: "tq", x: 470, y: 720, text: "", cls: "t1"}
    ]},
    {t: "panel", id: "o-res", x: 420, y: 80, w: 1140, h: 730, c: "fix", big: true, title: "What the comparison showed", sub: "our design against many online banking interfaces, as reported in the paper", children: [
      {t: "text", x: 460, y: 186, text: "time to understand every option and service", cls: "t1"},
      {t: "bar", id: "lt0", x: 460, y: 232, w: 1040, h: 24, c: "bad", label: "standard internet banking", valueId: "lt0v", value: "1 h 45 min"},
      {t: "bar", id: "lt1", x: 460, y: 300, w: 1040, h: 24, c: "fix", label: "our design", valueId: "lt1v", value: "15 min"},
      {t: "text", id: "ltx", x: 460, y: 372, text: "", cls: "t1b", size: 30, c: "tok"},
      {t: "group", id: "g-res2", hidden: true, children: [
        {t: "line", x1: 460, y1: 410, x2: 1520, y2: 410, c: "muted"},
        {t: "text", x: 460, y: 450, text: "satisfaction and loyalty after the redesign", cls: "t1"},
        {t: "text", id: "m1", x: 460, y: 540, text: "", cls: "t1b", size: 56, c: "fix"},
        {t: "text", x: 460, y: 574, text: "customer satisfaction", cls: "t3"},
        {t: "text", id: "m2", x: 800, y: 540, text: "", cls: "t1b", size: 56, c: "fix"},
        {t: "text", x: 800, y: 574, text: "more people using", cls: "t3"},
        {t: "text", x: 800, y: 594, text: "additional services", cls: "t3"},
        {t: "text", id: "m3", x: 1140, y: 540, text: "", cls: "t1b", size: 56, c: "fix"},
        {t: "text", x: 1140, y: 574, text: "Ready-to-Recommend rate", cls: "t3"},
        {t: "bar", id: "sw", x: 460, y: 680, w: 1040, h: 24, c: "tok", v: 1, label: "willingness to switch banks", valueId: "swv", value: "down by one-sixth"},
        {t: "text", x: 460, y: 734, text: "the bar starts at the old level and ends one-sixth shorter", cls: "t2s"}
      ]}
    ]},
    {t: "panel", id: "o-lim", x: 420, y: 80, w: 1140, h: 500, c: "bad", big: true, title: "Limits", sub: "what the paper leaves open", children: [
      {t: "text", id: "li0", x: 460, y: 200, hidden: true, text: "not reported: how many people were polled", cls: "t1"},
      {t: "text", id: "li1", x: 460, y: 250, hidden: true, text: "not reported: how each before-and-after figure was measured", cls: "t1"},
      {t: "text", id: "li2", x: 460, y: 300, hidden: true, text: "scope: iOS and Android only; the paper says its list is not complete", cls: "t1"},
      {t: "text", id: "li3", x: 460, y: 350, hidden: true, text: "open problem: privacy controls are hard to define at the UI level,", cls: "t1"},
      {t: "text", id: "li4", x: 460, y: 376, hidden: true, text: "because each app and platform handles local data differently", cls: "t1"},
      {t: "text", id: "li5", x: 460, y: 440, hidden: true, text: "so the results are best read as the paper's reported outcomes", cls: "t3", c: "tok"}
    ]},
    {t: "panel", id: "o-heur", x: 420, y: 80, w: 1140, h: 500, c: "ai", big: true, title: "Five heuristics for banking teams", sub: "the paper's closing advice", children: [
      heur("hr0", 196, "1", "Concentrate on customers: their complaints, problems and wants"),
      heur("hr1", 246, "2", "Don't be afraid to interrupt the established order"),
      heur("hr2", 296, "3", "Become customer-centric instead of product-centric"),
      heur("hr3", 346, "4", "Upgrade the digital strategy around the channels customers like"),
      heur("hr4", 396, "5", "Make the experience delightful: easy to use and up to date"),
      {t: "text", id: "hrx", x: 460, y: 470, hidden: true, text: "principles → patterns → proof", cls: "t1b", c: "tok"}
    ]},

    {t: "token", id: "tk-ans", label: "answers"},
    {t: "token", id: "tk-revn", label: "review notes"},
    {t: "token", id: "tk-oldn", label: "2015 screens"},
    {t: "token", id: "tk-plat", label: "platform notes"},
    {t: "token", id: "tk-pp", label: "pain points"},
    {t: "token", id: "tk-pr", label: "principles"},
    {t: "token", id: "tk-wf", label: "wireframe"},
    {t: "token", id: "tk-hunt", label: "history?", k: "bad"},
    {t: "token", id: "tk-find", label: "history", k: "fix"},
    {t: "token", id: "tk-trip", label: "a user's answer"}
  ],
  shots: {listen: [420, 300, 900], left: [520, 460, 1240], princ: [730, 465, 760], proc: [730, 660, 860], build: [1000, 430, 1250], design: [1250, 300, 820], over: [990, 424, 1400]},
  chapters: ["The question", "Listening", "Pain points", "Principles", "Designing", "Results", "Limits and lessons", "The whole trip"],
  beats: [
    {c: 0, shot: "wide", lit: ["n-users", "n-old"],
     cap: "Indian banking users increasingly bank on their phones, but common banking apps are hard to navigate, look dated, and lose trust through gaps in privacy and clarity. Our paper asks what drives trust and satisfaction in Indian mobile banking, and what a simpler app built on those answers would look like.",
     ins: {t: "The paper", l: ["IEEE ICAC3N-23, Dec 2023", "Understanding Factors Affecting Trust", "and Satisfaction with Banking in India", "", "four authors, Galgotias University;", "I am one of them", "", "1  what drives trust and satisfaction?", "2  what would a simpler app look like?"]}},

    {c: 1, shot: "listen", lit: ["n-poll", "n-users"], set: {text: {pl0: "A: fintechs such as Coins, Moven", pl1: "no bank's app was named", pl2: "+ pain points from app users"}},
     tok: [{k: "tk-ans", p: "u2p", w: [0.08, 0.3], show: [0, 0.34]}],
     fx: [{f: "type", id: "pl0", prefix: "A: ", text: "fintechs such as Coins, Moven", a: 0.34, b: 0.48}, {f: "type", id: "pl1", text: "no bank's app was named", a: 0.52, b: 0.62}, {f: "type", id: "pl2", text: "+ pain points from app users", a: 0.78, b: 0.88}],
     cap: "We started by listening. We polled people about their favourite digital experience, and no one named their bank's app. The only finance names in the answers were fintech businesses such as Coins and Moven. We also collected feedback and pain points from people already using banking apps.",
     ins: {t: "Polls and feedback", l: ["question: favourite digital experience?", "", "answers named fintechs such as", "Coins and Moven", "no one named a bank's interface", "", "plus feedback and pain points from", "existing banking app users"], hl: [[0.55, 4, "bad"]]}},
    {c: 1, shot: "wide", lit: ["n-review", "n-old"], set: {text: {rv0: "→ dull screens, wasted space"}},
     tok: [{k: "tk-revn", p: "rev2p", w: [0.58, 0.88], show: [0.56, 0.92]}, {k: "tk-oldn", p: "old2p", w: [0.58, 0.8], show: [0.56, 0.92]}],
     fx: [{f: "cells", id: "g-old", mode: "fill", count: 8, a: 0.12, b: 0.42, c: "bad"}, {f: "cells", id: "g-tabs", mode: "fill", a: 0.42, b: 0.5, c: "bad"}, {f: "type", id: "rv0", text: "→ dull screens, wasted space", a: 0.5, b: 0.58}],
     cap: "Next we reviewed existing Indian banking apps: how usable their task flows are and how they use the screen. The older SBI app from 2015 shows the pattern, a grid of transfer and deposit tiles. The paper argues that without a better version, most of its customers would have stopped banking digitally or switched banks.",
     ins: {t: "Comparative review", l: ["existing Indian banking apps:", "  usability of task flows", "  use of screen space", "", "older SBI app (2015), Banking tab:", "  8 tiles: transfers, IMPS, deposits,", "  card transfer, call us", "  4 tabs: accounts, banking, m-pay,", "  top-up"]}},
    {c: 1, shot: "left", lit: ["n-plat"],
     tok: [{k: "tk-plat", p: "plat2p", w: [0.55, 0.9], show: [0.53, 0.95]}],
     cap: "We also looked at the platforms underneath. iOS moved location controls into the system interface and lets apps run in the background based on location. Android is open source and shipped by many manufacturers, each adding its own interface, with few shared design guides. Each app handles privacy controls differently, which makes clear privacy settings hard to design.",
     ins: {t: "Platforms", l: ["iOS (since version 4, mid-2010):", "  geolocation controls in the system UI", "  background tasks based on location", "", "Android: open-source platform code,", "  adopted by many phone makers,", "  few UI design guides → less unity", "", "privacy controls differ by app"]}},

    {c: 2, shot: "wide", lit: ["n-pain"], set: {text: {pp0: "payment history is hard to find", pp1: "too many categories to browse for one task", pp2: "dull, dated screens that waste space", pp3: "doubts about privacy, integrity and performance", pp4: "privacy controls differ by app and platform"}},
     tok: [{k: "tk-ans", p: "poll2p", w: [0.03, 0.22], show: [0, 0.26]}, {k: "tk-revn", p: "rev2p", w: [0.06, 0.25], show: [0, 0.29]}, {k: "tk-plat", p: "plat2p", w: [0.09, 0.28], show: [0, 0.32]}],
     fx: [{f: "type", id: "pp0", text: "payment history is hard to find", a: 0.3, b: 0.38}, {f: "type", id: "pp1", text: "too many categories to browse for one task", a: 0.4, b: 0.5}, {f: "type", id: "pp2", text: "dull, dated screens that waste space", a: 0.52, b: 0.6}, {f: "type", id: "pp3", text: "doubts about privacy, integrity and performance", a: 0.62, b: 0.72}, {f: "type", id: "pp4", text: "privacy controls differ by app and platform", a: 0.74, b: 0.84}],
     cap: "Then we put the answers and the review side by side and mapped the pain points. Payment history was hard to find. One task meant browsing many categories. Screens were dull and wasted space. Doubts about privacy, integrity and performance eroded trust, and banks were slow to move from product-first to customer-first thinking.",
     ins: {t: "Pain-point map", l: ["finding: payment history is hard to find", "finding: too many categories to browse", "finding: dull UI, poor use of space", "finding: mistrust in privacy, integrity", "         and app performance", "", "banks moved slowly and thought", "product-first, not customer-first"]}},

    {c: 3, shot: "princ", tok: [{k: "tk-pp", p: "p2r", w: [0.03, 0.18], show: [0, 0.22]}],
     fx: [{f: "seq", ids: ["pr0", "pr1", "pr2", "pr3", "pr4", "pr5", "pr6"], a: 0.18, b: 0.85}],
     cap: "Experts say mobile banking should rest on seven principles: personalization, transparency, self-service, mobile-first, simplicity, aesthetic and holistic. We used them twice: as the basis of the design, and as the yardsticks for judging how well it worked.",
     ins: {t: "Seven principles", l: ["personalization  tailored to each user", "transparency     clear info, explicit", "                 permissions", "self-service     finish tasks alone", "mobile-first     built for phones", "simplicity       less depth, less load", "aesthetic        modern, up-to-date UI", "holistic         the whole user path"]}},
    {c: 3, shot: "over", show: ["o-trust"],
     fx: [{f: "seq", ids: ["tp1", "tp2", "tp3", "tpT"], a: 0.1, b: 0.72}, {f: "type", id: "tq", text: "not only a matter of security technology", a: 0.78, b: 0.9}],
     cap: "One idea ties the principles together: trust is a UX outcome. We treated trust as the product of clarity, which comes from transparency, control, which comes from privacy settings in the interface, and reliability, which comes from predictable flows. It is not only a matter of security technology.",
     ins: {t: "Trust is a UX outcome", l: ["clarity      ← transparency", "control      ← privacy UI", "reliability  ← predictable flows", "", "UI patterns for clarity, consent", "and control; privacy controls that", "suit each platform", "", "not just security technology"]}},
    {c: 3, shot: "princ", lit: ["pr2", "pr3"],
     cap: "The setting shaped the emphasis. Indian banking users have a wide mix of devices, variable connectivity, different levels of digital literacy and different mental models of banking, so we leaned hardest on self-service and mobile-first.",
     ins: {t: "Design for India's realities", l: ["fragmented devices", "variable connectivity", "varying digital literacy", "diverse mental models", "", "→ emphasis on self-service", "  and mobile-first"], hl: [[0.5, 5, "ok"], [0.5, 6, "ok"]]}},

    {c: 4, shot: "proc", tok: [{k: "tk-pr", p: "r2d", w: [0.03, 0.18], show: [0, 0.22]}],
     fx: [{f: "seq", ids: ["pn0", "pn1", "pn2", "pn3", "pn4"], a: 0.18, b: 0.85}],
     cap: "The design itself followed five planes, from the bottom up. Strategy sets user needs and business objectives. Scope turns them into features and content. Structure shapes the interaction design and information architecture. Skeleton lays out interface, navigation and information design. Surface is the visual design.",
     ins: {t: "UX design process (Fig. 2)", l: ["strategy   user needs, business objective", "scope      functional spec, content", "structure  interaction design,", "           information architecture", "skeleton   interface, navigation and", "           information design", "surface    visual design"], hl: [[0.2, 0], [0.33, 1], [0.46, 2], [0.6, 4], [0.75, 6]]}},
    {c: 4, shot: "build", set: {show: {"n-wf": true}},
     tok: [{k: "tk-wf", p: "d2app", w: [0.05, 0.4], show: [0, 0.44]}],
     fx: [{f: "reveal", ids: ["n-wf"], a: 0.4, b: 0.5}],
     cap: "Before any visual design, we drew low-fidelity wireframes: a bare skeleton of the app that shows how the flow works. They let us test the structure early and iterate on it, guided by the principles, before moving to high-fidelity screens.",
     ins: {t: "Wireframes", l: ["low fidelity: boxes, no visuals", "shows the flow of the app", "tests structure before visuals", "iteration guided by the principles", "→ then high-fidelity screens"]}},
    {c: 4, shot: "design", lit: ["n-new"], set: {show: {"n-new": true, "n-wf": false}},
     fx: [{f: "reveal", ids: ["n-new"], a: 0.04, b: 0.12}, {f: "cells", id: "g-new", mode: "fill", a: 0.3, b: 0.55, c: "db"}],
     cap: "The high-fidelity design puts the current balance and a search bar at the top, the main tasks as tiles below, and everything else in a side menu. The flows surface payment history and the common tasks on the first screen, which cuts navigation depth and how much a user has to take in.",
     ins: {t: "The redesigned home (Fig. 3)", l: ["current balance", "search: \"I am looking for…\"", "tiles: accounts, pay, cash,", "  deposits, investments, loans,", "  cards, insurance", "side menu: home, deposits, loans,", "  invest, insurance, offers, cards,", "  service request, get in touch"]}},
    {c: 4, shot: "design", lit: ["n-old", "n-new"],
     tok: [{k: "tk-hunt", p: "p-hunt", w: [0.08, 0.52]}, {k: "tk-find", p: "p-find", w: [0.6, 0.74], show: [0.58, 0.84]}],
     fx: [{f: "lit", ids: ["n-hist"], a: 0.74, b: 1}],
     cap: "Take the problem from the paper's opening: finding past payments. In the old apps that meant going through category after category. In the redesign, payment history is on the home screen. Simpler flows and a clearer hierarchy like this are what cut the learning time.",
     ins: {t: "One task, before and after", l: ["finding past payments", "", "before: category after category", "after:  payment history on the home", "        screen", "", "simplified flows + clearer hierarchy", "→ the faster learning curve"], hl: [[0.3, 2, "bad"], [0.7, 3, "ok"]]}},

    {c: 5, shot: "over", show: ["o-res"], set: {bar: {lt0: 1, lt1: 0.143}, text: {ltx: "about 7× less time", ev0: "learning time: 1 h 45 min → 15 min"}},
     fx: [{f: "bar", id: "lt0", from: 0, to: 1, a: 0.1, b: 0.35}, {f: "bar", id: "lt1", from: 0, to: 0.143, a: 0.38, b: 0.55}, {f: "type", id: "ltx", text: "about 7× less time", a: 0.62, b: 0.72}],
     cap: "We compared the design with many online banking interfaces. Several procedures became much simpler than in standard internet banking. The time needed to understand every option and reach every service fell by a factor of seven, from one hour forty-five minutes to a quarter of an hour.",
     ins: {t: "Learning curve", l: ["compared with many online banking", "interfaces", "", "time to learn all options and services", "  standard    1 h 45 min", "  our design  15 min", "  about 7× less"], hl: [[0.62, 6, "ok"]]}},
    {c: 5, shot: "over", show: ["o-res"], set: {show: {"g-res2": true}, bar: {sw: 0.833}, text: {m1: "+320%", m2: "+85%", m3: "+460%", ev1: "satisfaction: about +320%", ev2: "additional services: +85% more people", ev3: "Ready-to-Recommend: +460%", ev4: "willingness to switch: down one-sixth"}},
     fx: [{f: "count", id: "m1", from: 0, to: 320, pre: "+", suf: "%", a: 0.1, b: 0.3}, {f: "count", id: "m2", from: 0, to: 85, pre: "+", suf: "%", a: 0.3, b: 0.48}, {f: "count", id: "m3", from: 0, to: 460, pre: "+", suf: "%", a: 0.48, b: 0.66}, {f: "bar", id: "sw", from: 1, to: 0.833, a: 0.72, b: 0.9}],
     cap: "The satisfaction figures moved the same way. Customer satisfaction climbed by about 320 percent. Eighty-five percent more people used additional banking services. The Ready-to-Recommend rate jumped by 460 percent, and the willingness to switch banks fell by one-sixth.",
     ins: {t: "Satisfaction and loyalty", l: ["customer satisfaction    about +320%", "additional services used +85% people", "Ready-to-Recommend       +460%", "willingness to switch    down 1/6", "", "all as reported in the paper"]}},

    {c: 6, shot: "over", show: ["o-lim"], fx: [{f: "reveal", ids: ["li0", "li1", "li2", "li3", "li4", "li5"], a: 0.06, b: 0.85}],
     cap: "The paper has limits. It doesn't give the size of the poll or explain how each before-and-after figure was measured, so the numbers are best read as the paper's reported outcomes. It covers iOS and Android only, and says itself that its list of platforms is not complete.",
     ins: {t: "Limits", l: ["not in the paper:", "  how many people were polled", "  how each figure was measured", "", "scope: iOS and Android only;", "  the paper calls the list incomplete", "", "privacy controls are hard to define", "at the UI level across apps"]}},
    {c: 6, shot: "over", show: ["o-heur"], fx: [{f: "reveal", ids: ["hr0", "hr1", "hr2", "hr3", "hr4", "hrx"], a: 0.06, b: 0.85}],
     cap: "We closed with five heuristics for banking teams: concentrate on customers, don't be afraid to challenge the established order, become customer-centric instead of product-centric, upgrade the digital strategy around the channels customers use, and make the experience delightful with an easy, up-to-date interface.",
     ins: {t: "Five heuristics", l: ["1  concentrate on customers", "2  challenge the established order", "3  customer-centric, not product-centric", "4  upgrade the digital strategy", "5  make the experience delightful", "", "principles → patterns → proof"]}},

    {c: 7, shot: "wide", dur: 15, fx: [{f: "trip", path: "trip", token: "tk-trip", anchors: [["n-users", [84, 124]], ["n-poll", [200, 260]], ["n-pain", [620, 200]], ["n-princ", [730, 470]], ["n-proc", [730, 716]], ["n-proc", [1070, 600]], ["n-new", [1400, 510]], ["n-new", [1455, 300]], ["n-eval", [1330, 690]]]}],
     cap: "The whole trip: a user's answer joins the review and platform notes on the pain-point map. The pain points meet the seven principles, the principles feed the five design planes and the wireframes, the redesigned app comes out the other end, and it is measured against existing interfaces.",
     ins: {t: "End to end", all: true, l: ["1  polls, feedback, app review", "2  pain-point map", "3  seven principles, trust as UX", "4  five planes → wireframes", "5  redesigned home and flows", "6  compared with existing interfaces", "7  7× faster learning, +320% satisfaction"], hl: [[0.05, 0], [0.2, 1], [0.38, 2], [0.55, 3], [0.72, 4], [0.86, 5], [0.95, 6]]}},
    {c: 7, lit: ["n-eval", "n-new"],
     cap: "In one sentence: we studied what drives trust and satisfaction in Indian mobile banking and turned the answers into a simpler app design built on seven principles. Compared with existing interfaces, it cut learning time about seven times and lifted customer satisfaction by about 320 percent.",
     ins: {t: "In 30 seconds", all: true, l: ["“A mobile-banking redesign for Indian", "users, built on seven trust-driving", "principles and a research-to-wireframe", "process. Learning time fell about 7×,", "satisfaction rose about 320%, more", "people used additional services, and", "willingness to switch banks fell by", "one-sixth.”"]}}
  ]
});
