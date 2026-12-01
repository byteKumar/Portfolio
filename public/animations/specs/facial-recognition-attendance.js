Player.run({
  title: "Attendance by face and location",
  intro: "Follow one student's check-in through the system from our IEEE ICAC3N-23 paper: a face and a phone's location go in, a verified attendance record comes out. Facts come from the paper and its deep dive.",
  back: {href: "/stories/facial-recognition-attendance", label: "Back to the deep dive"},
  legend: [["client", "Apps and portal"], ["ai", "Facial recognition"], ["server", "Attendance and reports"], ["db", "Database"], ["fix", "Checks and security"], ["bad", "Rejected"], ["tok", "Data moving"]],
  note: "Student IDs, course codes, times, the roster and the phone positions are examples. Which server handles each sign-in and the presence check is simplified. The 60-cell grids picture one lecture; they are not timings.",
  world: [
    // left column: the apps
    {t: "box", id: "n-student", x: 40, y: 80, w: 320, h: 250, c: "client", big: true, title: "Student app", sub: "Android or iOS phone", lines: [
      {text: "sign-in: –", id: "sa0"}, {text: "session: –", id: "sa1"}, {text: "face: –", id: "sa2"}, {text: "location: –", id: "sa3"}, {text: "attendance not submitted", id: "sa4"}]},
    {t: "box", id: "n-lect", x: 40, y: 370, w: 320, h: 230, c: "client", big: true, title: "Lecturer app", sub: "runs one checking session", lines: [
      {text: "sign-in: –", id: "la0"}, {text: "course: –", id: "la1"}, {text: "roster: –", id: "la2"}, {text: "session: not started", id: "la3"}, {text: "", id: "la4"}, {text: "", id: "la5"}]},
    {t: "box", id: "n-portal", x: 40, y: 640, w: 320, h: 190, c: "client", big: true, title: "Web portal", sub: "reports for teachers and staff", lines: [
      {text: "reports: –", id: "po0"}, {text: "exports: –", id: "po1"}, {text: "", id: "po2"}]},

    // middle column: the services
    {t: "box", id: "n-face", x: 440, y: 80, w: 560, h: 210, c: "ai", big: true, title: "Facial Recognition Service", sub: "is this the enrolled student?", lines: [
      "stored template vs captured image", "eye, nose and mouth distances", {text: "result: waiting for an image", id: "fr0"}, "same person → may submit", "otherwise → verification failure"],
      children: [
        {t: "text", x: 820, y: 140, text: "feature match", cls: "t2s"},
        {t: "grid", id: "g-face", x: 820, y: 152, cols: 6, rows: 4, size: 22, gap: 6}
      ]},
    {t: "box", id: "n-att", x: 440, y: 350, w: 560, h: 260, c: "server", big: true, title: "Attendance Service", sub: "REST API · sessions, check-ins", lines: [
      "starts and ends sessions", "course lists for students", "takes each check-in", {text: "open session: –", id: "as0"}, "idempotent submissions", "rate limits and retries"]},
    {t: "box", id: "n-loc", x: 720, y: 366, w: 264, h: 228, c: "fix", title: "Presence check", sub: "is the phone in class?", children: [
      {t: "text", id: "lc0", x: 736, y: 556, text: "result: –", cls: "tm"},
      {t: "text", x: 736, y: 578, text: "location read at check-in", cls: "t2s"}
    ]},
    {t: "box", id: "n-room", x: 736, y: 422, w: 132, h: 104, dashed: true, title: "classroom"},
    {t: "box", id: "n-pres", x: 440, y: 660, w: 560, h: 170, c: "server", big: true, title: "Data Presentation Service", sub: "statistics, plots and exports", lines: [
      "raw records + built-in statistical methods", "per student, by roll number: attended,", "missed, attendance percentage"]},

    // right column: storage and security
    {t: "box", id: "n-db", x: 1080, y: 80, w: 480, h: 420, c: "db", big: true, title: "Database", sub: "relational · encrypted at rest", lines: [
      "students · courses · sessions · attendance", "session: course, lecture time, place,", "  enrolled students", "", "attendance events (example rows)",
      {text: "student · course · time · status", c: "muted"},
      {text: "S-014 · CS-301 · 10:02 · present", id: "db1"}, {text: "S-027 · CS-301 · 10:02 · present", id: "db2"},
      {text: "", id: "db3"}, {text: "", id: "db4"}]},
    {t: "box", id: "n-sec", x: 1080, y: 560, w: 480, h: 270, c: "fix", big: true, title: "Security", sub: "privacy by design", lines: [
      "token-based authentication", "service isolation between servers", "per-user data isolation", "encryption in transit and at rest", "WLAN or cellular links to the servers"]},

    // wires run through the gutters; tokens ride them
    {t: "wire", id: "s2f", pts: [[200, 80], [200, 46], [720, 46], [720, 80]]},
    {t: "wire", id: "s2a", pts: [[220, 300], [400, 300], [400, 420], [440, 420]]},
    {t: "wire", id: "l2a", pts: [[220, 580], [600, 580]]},
    {t: "wire", id: "a2d", pts: [[1000, 440], [1030, 440], [1030, 300], [1080, 300]]},
    {t: "wire", id: "d2p", pts: [[1080, 470], [1055, 470], [1055, 745], [1000, 745]]},
    {t: "wire", id: "p2o", pts: [[520, 812], [200, 812]]},
    {t: "path", id: "p-roster", pts: [[1080, 300], [1030, 300], [1030, 625], [600, 625], [600, 580], [220, 580]]},
    {t: "path", id: "trip", pts: [[200, 200], [200, 46], [720, 46], [720, 170], [720, 46], [200, 46], [200, 300], [400, 300], [400, 420], [600, 470], [802, 488], [1030, 488], [1030, 300], [1320, 300], [1320, 470], [1055, 470], [1055, 745], [720, 745], [400, 745], [200, 745]]},

    // chapter 1: the problem
    {t: "panel", id: "o-prob", x: 40, y: 80, w: 1520, h: 750, c: "bad", big: true, title: "Why roll calls fall short", sub: "the problems the paper starts from", children: [
      {t: "group", id: "pa1", hidden: true, children: [
        {t: "circle", id: "pc1", cx: 130, cy: 250, r: 40, c: "bad", title: "Who?", sub: "identity"},
        {t: "text", x: 90, y: 350, text: "students may mark attendance", cls: "t3"},
        {t: "text", x: 90, y: 374, text: "for absent peers", cls: "t3"}]},
      {t: "group", id: "pa2", hidden: true, children: [
        {t: "circle", id: "pc2", cx: 630, cy: 250, r: 40, c: "bad", title: "Where?", sub: "location"},
        {t: "text", x: 590, y: 350, text: "an online sign-in can come from", cls: "t3"},
        {t: "text", x: 590, y: 374, text: "a student who is not in class", cls: "t3"}]},
      {t: "group", id: "pa3", hidden: true, children: [
        {t: "circle", id: "pc3", cx: 1130, cy: 250, r: 40, c: "bad", title: "Time", sub: "lecture minutes"},
        {t: "text", x: 1090, y: 350, text: "roll calls eat lecture time in large", cls: "t3"},
        {t: "text", x: 1090, y: 374, text: "classes, and records are slow to process", cls: "t3"}]},
      {t: "line", x1: 90, y1: 440, x2: 1510, y2: 440, c: "muted"},
      {t: "text", x: 90, y: 500, text: "the question", cls: "t3"},
      {t: "text", id: "pq", x: 90, y: 552, text: "", cls: "t1b", size: 36, c: "ink"},
      {t: "text", x: 90, y: 612, text: "facial recognition answers who · device location answers where", cls: "t3"},
      {t: "text", x: 90, y: 646, text: "no tags or classroom devices: a common smartphone captures both", cls: "t3"},
      {t: "text", x: 90, y: 680, text: "and every student can check in at the same time", cls: "t3"}
    ]},

    // results, trade-offs, limits
    {t: "panel", id: "o-res", x: 440, y: 80, w: 1120, h: 730, c: "fix", big: true, title: "What the classroom tests showed", sub: "real-world testing in live classrooms", children: [
      {t: "text", x: 480, y: 190, text: "roll call: one name at a time", cls: "t1"},
      {t: "grid", id: "g-roll", x: 480, y: 215, cols: 12, rows: 5, size: 26, gap: 8},
      {t: "text", x: 1000, y: 190, text: "check-in: every phone at once", cls: "t1"},
      {t: "grid", id: "g-par", x: 1000, y: 215, cols: 12, rows: 5, size: 26, gap: 8},
      {t: "text", x: 480, y: 410, text: "each cell is one student in a 60-student lecture: a picture, not a timing", cls: "t2s"},
      {t: "text", id: "r1", x: 480, y: 520, text: "", cls: "t1b", size: 60, c: "fix"},
      {t: "text", x: 480, y: 556, text: "saved per 60-student lecture", cls: "t3"},
      {t: "text", id: "r2", x: 1000, y: 520, text: "", cls: "t1b", size: 60, c: "fix"},
      {t: "text", x: 1000, y: 556, text: "proxy attendance in pilot tests", cls: "t3"},
      {t: "text", id: "r3", x: 480, y: 660, text: "", cls: "t1", size: 24},
      {t: "text", x: 480, y: 694, text: "automatic statistics and one-click exports for administrators", cls: "t3"}
    ]},
    {t: "panel", id: "o-edge", x: 440, y: 80, w: 1120, h: 560, c: "fix", big: true, title: "Trade-offs and edge cases", sub: "how the design handles the hard parts", children: [
      {t: "text", x: 480, y: 180, text: "problem", cls: "t2s"},
      {t: "text", x: 880, y: 180, text: "what the design does", cls: "t2s"},
      {t: "group", id: "er1", hidden: true, children: [
        {t: "text", x: 480, y: 230, text: "face matching takes time", cls: "t1", c: "bad"},
        {t: "text", x: 880, y: 230, text: "quick capture, cached tokens, easy retries", cls: "t1"}]},
      {t: "group", id: "er2", hidden: true, children: [
        {t: "text", x: 480, y: 300, text: "low light or a covered face", cls: "t1", c: "bad"},
        {t: "text", x: 880, y: 300, text: "guided retry, temporary manual check", cls: "t1"}]},
      {t: "group", id: "er3", hidden: true, children: [
        {t: "text", x: 480, y: 370, text: "weak GPS indoors", cls: "t1", c: "bad"},
        {t: "text", x: 880, y: 370, text: "Wi-Fi or Bluetooth checks, manual override", cls: "t1"}]},
      {t: "group", id: "er4", hidden: true, children: [
        {t: "text", x: 480, y: 440, text: "load between services", cls: "t1", c: "bad"},
        {t: "text", x: 880, y: 440, text: "idempotent submissions, rate limits,", cls: "t1"},
        {t: "text", x: 880, y: 466, text: "retries and circuit breakers", cls: "t1"}]}
    ]},
    {t: "panel", id: "o-lim", x: 440, y: 80, w: 1120, h: 600, c: "bad", big: true, title: "Limits and next steps", sub: "what this version leaves out, from the V2 list", children: [
      {t: "text", x: 480, y: 185, text: "not in this version", cls: "t1"},
      {t: "text", id: "lm1", x: 480, y: 222, hidden: true, text: "liveness or spoofing detection (blink, motion, 3D)", cls: "t3"},
      {t: "text", id: "lm2", x: 480, y: 252, hidden: true, text: "on-device inference, to cut latency and protect biometrics", cls: "t3"},
      {t: "text", id: "lm3", x: 480, y: 282, hidden: true, text: "anomaly detection for mass or duplicate submissions", cls: "t3"},
      {t: "text", id: "lm4", x: 480, y: 312, hidden: true, text: "role-based access control and audit logs", cls: "t3"},
      {t: "text", id: "lm5", x: 480, y: 342, hidden: true, text: "alternative verification flows for accessibility", cls: "t3"},
      {t: "text", id: "lm6", x: 480, y: 372, hidden: true, text: "low-bandwidth UI and localization", cls: "t3"},
      {t: "text", x: 1040, y: 185, text: "privacy and ethics", cls: "t1"},
      {t: "text", id: "pv1", x: 1040, y: 222, hidden: true, text: "consent flows, clear data-use policy", cls: "t3"},
      {t: "text", id: "pv2", x: 1040, y: 252, hidden: true, text: "storage minimization, retention policy", cls: "t3"},
      {t: "text", id: "pv3", x: 1040, y: 282, hidden: true, text: "an opt-out path", cls: "t3"},
      {t: "text", id: "pv4", x: 1040, y: 312, hidden: true, text: "bias testing for facial recognition", cls: "t3"},
      {t: "text", id: "lmx", x: 480, y: 470, hidden: true, text: "accuracy: the paper reports the live test in words, highly effective and accurate, without a number", cls: "t3", c: "tok"}
    ]},

    {t: "token", id: "tk-login", label: "username + password"},
    {t: "token", id: "tk-succ", label: "success", k: "fix"},
    {t: "token", id: "tk-course", label: "course · time · semester"},
    {t: "token", id: "tk-roster", label: "roster", k: "fix"},
    {t: "token", id: "tk-start", label: "start session"},
    {t: "token", id: "tk-cap", label: "face image + location"},
    {t: "token", id: "tk-ok", label: "match OK", k: "fix"},
    {t: "token", id: "tk-fail", label: "verification failure", k: "bad"},
    {t: "token", id: "tk-chk", label: "check-in + location"},
    {t: "token", id: "tk-pin", label: "phone", k: "fix"},
    {t: "token", id: "tk-pinx", label: "phone", k: "bad"},
    {t: "token", id: "tk-row", label: "attendance row"},
    {t: "token", id: "tk-rcpt", label: "confirmation + receipt", k: "fix"},
    {t: "token", id: "tk-mark", label: "present / absent"},
    {t: "token", id: "tk-note", label: "notification", k: "fix"},
    {t: "token", id: "tk-rec", label: "records"},
    {t: "token", id: "tk-csv", label: "plots · CSV"},
    {t: "token", id: "tk-trip", label: "one check-in"}
  ],
  shots: {top: [600, 260, 1150], left: [480, 470, 1000], mid: [700, 440, 960], low: [680, 620, 1300], over: [1000, 424, 1400]},
  chapters: ["The question", "The design", "Opening a session", "Who: the face check", "Where: the presence check", "Reports", "Results and limits", "The whole trip"],
  beats: [
    {c: 0, shot: "wide", show: ["o-prob"], fx: [{f: "reveal", ids: ["pa1", "pa2", "pa3"], a: 0.06, b: 0.55}, {f: "type", id: "pq", text: "can one phone check who and where?", a: 0.62, b: 0.78}],
     cap: "Roll calls and paper sign-in sheets take lecture time, and they invite proxy attendance, where students mark absent friends present. Our paper asks whether a student's own phone can check two things at once: who is submitting, and whether they are really in the room.",
     ins: {t: "The paper", l: ["IEEE ICAC3N-23, Dec 2023", "Evaluation of Tracking System using", "Facial Recognition and Location", "", "four authors, Galgotias University;", "I am one of them", "", "who   → facial recognition", "where → device location"]}},

    {c: 1, shot: "wide", fx: [{f: "cycle", ids: ["n-student", "n-lect", "n-portal", "n-face", "n-att", "n-db", "n-pres"]}],
     cap: "We designed a client and server system. Students and lecturers each get a phone app, and teachers and staff read reports in a web portal. Behind them sit four servers: facial recognition, attendance, the database and data presentation. Each part can be developed, tested and deployed on its own.",
     ins: {t: "The parts", l: ["student app    face + location check-in", "lecturer app   runs one session", "web portal     reports and exports", "face server    is this the student?", "attendance     sessions, check-ins", "database       students, courses, records", "presentation   statistics and plots"]}},
    {c: 1, shot: "wide", lit: ["n-sec", "n-student"],
     cap: "We chose face and location over QR codes, RFID or NFC: no extra tags or classroom hardware, a standard smartphone is enough, and proxies are harder. Privacy is part of the design: token-based sign-in, isolated services, per-user data isolation, and encryption in transit and at rest.",
     ins: {t: "Why face + location", l: ["vs QR, RFID or NFC:", "  no extra tags or hardware", "  works on standard smartphones", "  stronger anti-proxy guarantees", "", "security and privacy:", "  token-based authentication", "  service and per-user data isolation", "  encryption in transit and at rest"]}},

    {c: 2, shot: "left", lit: ["n-lect"], set: {text: {la0: "sign-in: success"}},
     tok: [{k: "tk-login", p: "l2a", w: [0.12, 0.45], show: [0, 0.5]}, {k: "tk-succ", p: "l2a", rev: true, w: [0.56, 0.86], show: [0.54, 1]}],
     fx: [{f: "type", id: "la0", prefix: "sign-in: ", text: "success", a: 0.86, b: 0.92}],
     cap: "A session starts with the lecturer, who signs in with a username and password. Each teacher has a unique alphanumeric username. If the details are right, the app shows success and moves to the next screen. If not, it shows failure and stops.",
     ins: {t: "Sign-in (paper, Fig. 2)", l: ["start the application", "enter username and password", "correct?", "  yes → \"success\" → authenticated", "  no  → \"failure\" → stop"], hl: [[0.55, 3, "ok"]]}},
    {c: 2, shot: "wide", lit: ["n-lect", "n-att", "n-db"], set: {text: {la1: "course: CS-301, 10:00, sem 5", la2: "roster: branch + semester list"}},
     tok: [{k: "tk-course", p: "l2a", w: [0.12, 0.34], show: [0, 0.38]}, {k: "tk-roster", p: "p-roster", w: [0.4, 0.86], show: [0.38, 1]}],
     fx: [{f: "type", id: "la1", prefix: "course: ", text: "CS-301, 10:00, sem 5", a: 0.02, b: 0.12}, {f: "type", id: "la2", prefix: "roster: ", text: "branch + semester list", a: 0.87, b: 0.95}],
     cap: "Next the lecturer enters the course name, the lecture's start time and the semester, then taps a button that calls a web service. The service fetches the students of that branch and semester from the remote database and lists them in the app.",
     ins: {t: "Calling the web service", l: ["lecturer enters:", "  course name", "  lecture start time", "  semester", "", "web service → database", "  → students in that branch + semester", "  → listed in the app"]}},
    {c: 2, shot: "left", lit: ["n-att", "n-lect"], set: {text: {as0: "open session: CS-301, 10:00", la3: "session: open"}},
     tok: [{k: "tk-start", p: "l2a", w: [0.06, 0.3], show: [0, 0.34]}],
     fx: [{f: "type", id: "as0", prefix: "open session: ", text: "CS-301, 10:00", a: 0.32, b: 0.45}, {f: "type", id: "la3", prefix: "session: ", text: "open", a: 0.46, b: 0.5}],
     cap: "The lecturer starts the session. The attendance service holds the core logic of the system: the lecturer app tells it when a session starts and finishes, student apps get their course list from it, and every check-in passes through it.",
     ins: {t: "Attendance Service", l: ["the core logic of the system", "", "lecturer app → start and finish", "  one checking session", "student app  → course list,", "  attendance submissions", "", "records go to the database server"]}},

    {c: 3, shot: "top", lit: ["n-student"], set: {text: {sa0: "sign-in: token issued", sa1: "session: CS-301, joined", sa2: "face: captured", sa3: "location: read"}},
     tok: [{k: "tk-cap", p: "s2f", w: [0.5, 0.9], show: [0.46, 1]}],
     fx: [{f: "type", id: "sa0", prefix: "sign-in: ", text: "token issued", a: 0.05, b: 0.14}, {f: "type", id: "sa1", prefix: "session: ", text: "CS-301, joined", a: 0.16, b: 0.26}, {f: "type", id: "sa2", prefix: "face: ", text: "captured", a: 0.3, b: 0.37}, {f: "type", id: "sa3", prefix: "location: ", text: "read", a: 0.4, b: 0.45}],
     cap: "Now a student. The student opens the app, signs in with token-based authentication and joins the active session. The app captures a face image, reads the phone's location, and sends both to the facial recognition service.",
     ins: {t: "Student check-in, steps 1 to 3", l: ["1  open the app, sign in (token)", "2  join the active session,", "   capture a face image", "3  read the device location,", "   send both to face recognition"], hl: [[0.55, 4]]}},
    {c: 3, shot: "top", lit: ["n-face"], set: {text: {fr0: "result: same person, match OK", sa2: "face: verified"}},
     tok: [{k: "tk-ok", p: "s2f", rev: true, w: [0.7, 0.92], show: [0.68, 1]}],
     fx: [{f: "cells", id: "g-face", mode: "fill", a: 0.08, b: 0.55, c: "ai"}, {f: "type", id: "fr0", prefix: "result: ", text: "same person, match OK", a: 0.58, b: 0.68}, {f: "type", id: "sa2", prefix: "face: ", text: "verified", a: 0.92, b: 0.97}],
     cap: "The face server compares the captured image with the template stored for that student, using features such as the distances between the eyes, nose and mouth. If both come from the same person, it sends back the message the app needs to submit attendance.",
     ins: {t: "Face match", l: ["stored template  vs  captured image", "features: eye, nose, mouth distances", "", "same person → message to go ahead", "otherwise   → verification failure"], hl: [[0.62, 3, "ok"]]}},
    {c: 3, shot: "top", lit: ["n-face"],
     tok: [{k: "tk-fail", p: "s2f", rev: true, w: [0.45, 0.75], show: [0.43, 1]}],
     fx: [{f: "cells", id: "g-face", mode: "fill", a: 0.06, b: 0.35, c: "bad"}, {f: "type", id: "fr0", prefix: "result: ", text: "no match", a: 0.37, b: 0.42}, {f: "type", id: "sa2", prefix: "face: ", text: "retry with guidance", a: 0.78, b: 0.88}],
     cap: "If the faces don't match, the server returns a verification failure and the app falls back: the student retries, or an alternative verification takes over. For low light or a partly hidden face, the design guides the retry and allows a temporary manual check.",
     ins: {t: "When the match fails", l: ["verification failure → the app", "  retry, or", "  alternative verification", "", "low light or a covered face:", "  guided retry", "  temporary manual verification"], hl: [[0.45, 0, "bad"]]}},

    {c: 4, shot: "mid", lit: ["n-loc"], set: {text: {lc0: "result: in class", sa4: "attendance submitted"}},
     tok: [{k: "tk-chk", p: "s2a", w: [0.05, 0.35], show: [0, 0.4]}, {k: "tk-pin", at: [802, 488], show: [0.42, 1]}],
     fx: [{f: "type", id: "lc0", prefix: "result: ", text: "in class", a: 0.6, b: 0.68}],
     cap: "Back on the main path. With the face verified, the app submits the check-in with the phone's real-time location. The presence check confirms the phone is in the classroom at the moment of submission. A student has to be the right person and in the room.",
     ins: {t: "Presence check", l: ["check-in = verified face + location", "location read as the student submits", "", "in the room → accepted", "outside     → not marked present"], hl: [[0.62, 3, "ok"]]}},
    {c: 4, shot: "mid", warn: ["n-loc"],
     tok: [{k: "tk-pinx", at: [930, 488], show: [0.08, 1]}],
     fx: [{f: "type", id: "lc0", prefix: "result: ", text: "outside the room", a: 0.5, b: 0.58}],
     cap: "The two checks close different gaps. A friend checking in for an absent student fails the face match, because the face isn't that student's template. A student checking in from outside the room passes the face match but fails here, because the phone isn't in the classroom.",
     ins: {t: "Two checks, two gaps", l: ["proxy for an absent peer", "  → fails the face match", "", "checking in from outside the room", "  → fails the presence check", "", "both must pass to count as present"], hl: [[0.2, 1, "bad"], [0.55, 4, "bad"]]}},
    {c: 4, shot: "wide", lit: ["n-db", "n-att"], set: {text: {db3: "S-031 · CS-301 · 10:03 · present", sa4: "attendance confirmed + receipt"}},
     tok: [{k: "tk-row", p: "a2d", w: [0.08, 0.4], show: [0, 0.46]}, {k: "tk-rcpt", p: "s2a", rev: true, w: [0.58, 0.88], show: [0.56, 1]}],
     fx: [{f: "type", id: "db3", text: "S-031 · CS-301 · 10:03 · present", a: 0.42, b: 0.54}, {f: "type", id: "sa4", prefix: "attendance ", text: "confirmed + receipt", a: 0.88, b: 0.96}],
     cap: "The attendance service writes the record to the database: the student ID, the course ID and the submission time, kept with course details such as lecture time, place and the list of enrolled students. The student gets a confirmation and a receipt.",
     ins: {t: "The record", l: ["attendance record:", "  student ID", "  course ID", "  submission time", "course details:", "  lecture time, place,", "  enrolled students", "", "→ confirmation + receipt"], hl: [[0.6, 8, "ok"]]}},
    {c: 4, shot: "left", lit: ["n-lect"], set: {text: {la4: "present: S-014, S-027, S-031", la5: "absent: S-040", db4: "S-040 · CS-301 · – · absent"}},
     tok: [{k: "tk-mark", p: "l2a", w: [0.42, 0.66], show: [0.4, 0.7]}, {k: "tk-note", p: "l2a", rev: true, w: [0.74, 0.95], show: [0.72, 1]}],
     fx: [{f: "type", id: "la4", text: "present: S-014, S-027, S-031", a: 0.05, b: 0.25}, {f: "type", id: "la5", text: "absent: S-040", a: 0.28, b: 0.38}],
     cap: "The lecturer watches submissions arrive in real time. Students check in at the same moment instead of waiting for their name, and tick boxes beside each name let the lecturer mark anyone present or absent. Both lists are stored in the database, and the app sends a notification.",
     ins: {t: "Marking (paper, Fig. 3)", l: ["present or absent?", "  present → store present names", "  absent  → store absent names", "send a notification to the user", "", "check-ins arrive in parallel,", "not one name at a time"]}},

    {c: 5, shot: "low", lit: ["n-pres", "n-portal"], set: {text: {po0: "reports: plots ready", po1: "exports: CSV / Excel", po2: "by roll no.: attended, missed, %"}},
     tok: [{k: "tk-rec", p: "d2p", w: [0.06, 0.4], show: [0, 0.45]}, {k: "tk-csv", p: "p2o", w: [0.5, 0.8], show: [0.48, 0.92]}],
     fx: [{f: "type", id: "po0", prefix: "reports: ", text: "plots ready", a: 0.8, b: 0.85}, {f: "type", id: "po1", prefix: "exports: ", text: "CSV / Excel", a: 0.85, b: 0.9}, {f: "type", id: "po2", text: "by roll no.: attended, missed, %", a: 0.9, b: 0.97}],
     cap: "The data presentation server reads course and attendance data from the database and shows it in the web portal: raw records, the results of built-in statistical methods as interactive plots, and CSV or Excel exports. Any student's record can be looked up by roll number.",
     ins: {t: "Reports", l: ["raw records", "built-in statistics → interactive plots", "export and download: CSV / Excel", "", "by roll number:", "  attendance rate", "  lectures attended and missed", "  attendance percentage"]}},

    {c: 6, shot: "over", show: ["o-res"], dur: 16,
     fx: [{f: "cells", id: "g-roll", mode: "fill", a: 0.05, b: 0.9, c: "fix"}, {f: "cells", id: "g-par", mode: "fill", a: 0.05, b: 0.11, c: "fix"}, {f: "type", id: "r1", text: "8–10 min", a: 0.36, b: 0.42}, {f: "type", id: "r2", text: "near zero", a: 0.56, b: 0.62}, {f: "type", id: "r3", text: "accurate tracking in live classrooms", a: 0.72, b: 0.84}],
     cap: "In real classroom tests the system tracked attendance accurately. Check-ins happen in parallel instead of one name at a time, saving about 8 to 10 minutes in a 60-student lecture. Combining face and location cut proxy attendance to near zero in pilot tests.",
     ins: {t: "Results", l: ["tested in live classrooms", "", "time saved  ~8–10 min per", "            60-student lecture", "proxies     near zero in pilot tests", "reports:  automatic stats, exports", "", "the paper: highly effective and", "accurate in a real-world setting"]}},
    {c: 6, shot: "over", show: ["o-edge"], fx: [{f: "reveal", ids: ["er1", "er2", "er3", "er4"], a: 0.06, b: 0.75}],
     cap: "Face matching adds latency, so the design keeps capture quick, caches tokens and makes retries easy. When GPS is weak indoors, it falls back to Wi-Fi or Bluetooth checks and a manual override. Between services there are idempotent submissions, rate limits, retries and circuit breakers.",
     ins: {t: "Trade-offs", l: ["biometric latency vs ease of use:", "  quick capture, cached tokens,", "  retry flows", "weak GPS indoors:", "  Wi-Fi / BLE checks, manual override", "between services:", "  idempotent submissions, rate limits,", "  retries, circuit breakers"]}},
    {c: 6, shot: "over", show: ["o-lim"], fx: [{f: "reveal", ids: ["lm1", "lm2", "lm3", "lm4", "lm5", "lm6", "pv1", "pv2", "pv3", "pv4", "lmx"], a: 0.05, b: 0.85}],
     cap: "This version has limits. It has no liveness or spoofing check, and face matching runs on a server; both are on the V2 list, with anomaly detection for mass or duplicate submissions and role-based access with audit logs. The paper reports its live test in words, without an accuracy figure.",
     ins: {t: "Limits and V2", l: ["V2 list:", "  liveness / spoofing detection", "  on-device inference", "  anomaly detection", "  role-based access, audit logs", "", "privacy and ethics:", "  consent, opt-out, minimal storage,", "  retention policy, bias testing"]}},

    {c: 7, shot: "wide", dur: 15, fx: [{f: "trip", path: "trip", token: "tk-trip", anchors: [["n-student", [200, 200]], ["n-face", [720, 170]], ["n-att", [600, 470]], ["n-loc", [802, 488]], ["n-db", [1320, 300]], ["n-db", [1055, 470]], ["n-pres", [720, 745]], ["n-portal", [200, 745]]]}],
     cap: "The whole trip: the student signs in and joins the session, the face server confirms who it is, the presence check confirms the phone is in the room, the attendance service stores the record and sends a receipt, and the data presentation server turns the records into reports.",
     ins: {t: "End to end", all: true, l: ["1  sign in (token), join the session", "2  face image + location → face server", "3  match OK → submit the check-in", "4  presence check: in the room?", "5  record → database, receipt back", "6  reports, plots and exports"], hl: [[0.05, 0], [0.2, 1], [0.36, 2], [0.48, 3], [0.62, 4], [0.85, 5]]}},
    {c: 7, lit: ["n-face", "n-loc"],
     cap: "In one sentence: we replaced roll calls with a phone check-in that verifies who the student is with facial recognition and where they are with device location, built as a modular client and server system with isolated services, token-based sign-in and encrypted storage.",
     ins: {t: "In 30 seconds", all: true, l: ["“A classroom attendance system that", "checks who with facial recognition and", "where with device location. A modular", "client-server design with token-based", "auth, isolated services and encrypted", "storage. Accurate in live classrooms,", "about 8 to 10 minutes saved per", "60-student lecture.”"]}}
  ]
});
