const story = {
  slug: "freshroles",
  kind: "app",
  title: "FreshRoles: tech jobs straight from company career pages",
  summary:
    "A no-sign-up job board that scrapes public company career boards, tags US and Canada tech roles by rule, and ships as a static site.",
  role: "Solo project",
  period: "Nov 2026",
  links: [
    { label: "Live site", href: "https://freshroles.bytekumar.com/" },
    { label: "GitHub", href: "https://github.com/byteKumar/jobboard" },
  ],
  stack: ["Node.js (no npm dependencies)", "JavaScript (ES modules)", "node:test", "HTML, CSS, vanilla JS", "GitHub Actions", "GitHub Pages", "cron-job.org"],
  pitch:
    "I wanted a tech job board with no sign-up and no redirects, where every Apply link goes to the company's own page. I built FreshRoles, which pulls software, data, AI/ML and DevOps roles in the US and Canada from public Greenhouse, Ashby, Lever, Workday and Oracle boards, plus new-grad lists like Simplify and Hacker News. A Node scraper with no npm dependencies tags each job by rule for level, years asked, pay, sponsorship and clearance, and writes one jobs.json that a static site filters in the browser. GitHub Actions runs it on a 2-hour plan and deploys to GitHub Pages; the live run on Nov 29, 2026 published 6,456 jobs from 1,694 companies.",
  numbers: [
    { value: "3,566", label: "company career boards on the list (847 Greenhouse, 735 Ashby, 314 Lever, 1,664 Workday, 6 Oracle)" },
    { value: "6,456", label: "jobs from 1,694 companies in the Nov 29, 2026 live run" },
    { value: "852 s", label: "for that run, with 2,057 HTTP requests" },
    { value: "37 of 6,904", label: "jobs re-tagged by one level-classifier fix (entry 1,309 to 1,274)" },
  ],
  sections: [
    {
      title: "Why I built it",
      paragraphs: [
        "The site's tagline is the goal: tech jobs straight from company career pages, no sign-up, no redirects. Every Apply link goes to the company's own page.",
        "I had already written hunt, a personal job-search tool that fetches postings from company boards and screens them. FreshRoles reuses most of its scraping code and turns it into a public board with the filters that matter when you apply: level, years of experience asked, pay, visa sponsorship, company H-1B filings, clearance, and whether the application needs an account.",
      ],
    },
    {
      title: "How it works",
      paragraphs: [
        "There is no database and no server. The scraper writes one JSON file, and the live site's copy of that file is the state for the next run.",
        "A second, weekly workflow runs scripts/discover-boards.js. It grows data/boards.json from every Greenhouse, Ashby, Lever and Workday link in the Simplify lists, keeps boards found earlier, drops boards that returned 404, and commits the file. The commit also keeps the repo active, so GitHub does not pause the schedule after 60 days.",
      ],
      steps: [
        "A GitHub Actions workflow starts the run. It first reads the live jobs.json: if that file is under 80 minutes old and was built from the same commit, the run skips.",
        "scraper/run.js loads data/boards.json and takes every Greenhouse, Ashby, Lever and Oracle board plus one of four Workday groups, chosen by the current 2-hour slot. Boards run 24 at a time in a worker pool, and each host keeps its own pacing.",
        "It also reads public lists: the Simplify new-grad and internship JSON, speedyapply's markdown tables, the Early Career Radar API, and the latest Hacker News 'Who is hiring' thread through the Algolia API.",
        "It keeps postings whose title is a tech role, whose location is in the US, Canada or unknown, and that were posted in the last 30 days.",
        "Dedupe: postings are sorted so a company's own board beats a list's copy, then matched on a canonical URL or on company + order-free title key + location. A list's new-grad and sponsorship flags are copied onto the board's copy. The same role posted in many cities becomes one job with every location.",
        "Jobs without a description (Workday and list links) get up to 300 description fetches per run, newest first, 8 at a time. A list link that points at a known ATS uses that ATS's API; other pages use their JSON-LD JobPosting when present.",
        "scraper/classify.js tags each job by rule: field, level, years asked, pay, workplace, country, sponsorship, clearance and skills. H-1B filing counts per company come from US Department of Labor LCA data in data/h1b.json.",
        "Jobs on boards not read this run (the other Workday groups, or a board that failed) carry over from the previous jobs.json, re-checked against the current rules. The output uses short keys and keeps H-1B counts in one company map instead of on every job.",
        "The static site (site/, no build step) fetches jobs.json once and filters in the browser. Filter state lives in the URL, so a filter set can be bookmarked.",
      ],
    },
    {
      title: "Key decisions",
      items: [
        {
          title: "The live site is the database",
          body: "Each run downloads the published jobs.json (PREV_URL) to keep first-seen dates, tags read from descriptions in earlier runs, and jobs on boards it skipped. There is no database to host or pay for. The cost: if the live file is missing or unreadable the run starts fresh, and the state is only as good as the last deploy.",
        },
        {
          title: "Rules, not AI, for tags",
          body: "classify.js is regex and arithmetic only, so it is free, fast and pinned by tests. The site says tags are read by simple rules and can be wrong, so check the posting. The cost is a long tail of wording the rules miss, which I fix one pattern at a time, each with a test case.",
        },
        {
          title: "Workday in four rotating groups with one shared queue",
          body: "Workday rate-limits across all its tenants at once, so every *.myworkdayjobs.com request shares one queue spaced 600 ms apart, and each run takes a quarter of the 1,664 Workday boards. On a 429 the whole queue waits 15, 30, 60, then 120 s within a 300 s budget per run. If Workday refuses the first requests outright, the run treats it as a block and skips Workday instead of stalling.",
        },
        {
          title: "Polite scraping",
          body: "robots.txt is checked per origin, each host waits 350 ms between requests, Retry-After is honored, and a 429 or 5xx pushes back every request to that host, not just the one that failed. Where an ATS has a public JSON API, the scraper uses it instead of page HTML.",
        },
        {
          title: "Newest-first Workday paging",
          body: "Workday boards are read newest first with no search words, paging until a whole page is older than the age limit. The code notes that the earlier approach, 4 search words x 5 pages in relevance order, missed new jobs at big boards like NVIDIA (about 2,000 open) and sent up to 20 requests per board.",
        },
        {
          title: "Company board beats a list",
          body: "Lists are quick to read, but they are copies. Ranking sources (company boards 0, Simplify 1, Early Career Radar 2, speedyapply 3, HN 4) keeps the original apply link while still merging the list's new-grad and sponsorship flags.",
        },
        {
          title: "One static file, filtered in the browser",
          body: "Loading jobs.json once (about 3 MB) and filtering in memory means no API and free hosting on GitHub Pages. Rendering 60 cards at a time, debouncing typing by 120 ms and caching each job's search text keeps it responsive.",
        },
      ],
    },
    {
      title: "How I tested and measured it",
      paragraphs: [
        "npm test runs 12 node:test cases over the classifier: field from title, level, rank words against a trailing I, campus wording, level ladders, years asked, salary, sponsorship and clearance, country and workplace, skills, non-software titles, and US towns that share a name with foreign cities. Most cases are real titles or sentences that once got the wrong tag. The workflow runs the tests before every scrape, so a broken rule blocks the deploy.",
        "Each run writes stats into jobs.json (jobs, companies, boards read and failed, carried jobs, counts by field and level, seconds, requests, whether Workday blocked the run) and a failures.json listing every failed board and why. The weekly discover job reads failures.json to drop boards that return 404.",
        "For a classifier change I compare tag counts on a saved snapshot. The level fix changed 37 of 6,904 jobs on the Nov 27 snapshot.",
      ],
      table: {
        head: ["Nov 29, 2026 live run", "Value"],
        rows: [
          ["Jobs / companies", "6,456 / 1,694"],
          ["By level", "senior 2,823, mid 1,426, entry 1,220, intern 987"],
          ["By field (a job can have more than one)", "software 4,242, AI/ML 1,303, DevOps and infra 770, data 709"],
          ["Boards read / failed", "1,899 / 419"],
          ["Jobs carried over", "158"],
          ["Run time / requests", "852 s / 2,057"],
        ],
      },
    },
    {
      title: "What broke and what I learned",
      items: [
        {
          title: "GitHub's cron is best effort",
          body: "In the first week the 2-hour schedule ran every 7 to 12 hours. I set up an outside timer (cron-job.org) that calls the workflow_dispatch API every 2 hours, kept GitHub's schedule as a backup, and made any run within 80 minutes of the last update skip, so the two clocks don't double the scraping.",
        },
        {
          title: "The skip guard skipped new code",
          body: "GitHub keeps one waiting run per concurrency group, so a timer run could replace a queued push run and then skip itself as fresh, leaving new code undeployed. It happened at 22:41 on Nov 27. Now jobs.json records the commit that built it, and the guard always deploys when that differs from the current run.",
        },
        {
          title: "Pages deploy glitch",
          body: "GitHub sometimes could not see the artifact it had just stored ('No artifacts named github-pages'), which failed 2 runs in the first week. The workflow now waits 45 s and retries the deploy once.",
        },
        {
          title: "Level tagging bugs",
          body: "'Senior Software Engineer I' was tagged entry, 'Campus Security' titles were tagged new grad, and ladders like 'Software Engineer 1/2/3' were read as level I, even on a posting that asks 14 years. Now rank words beat weak entry hints, campus counts only as campus hiring, and ladders are cut out of the title so the years asked decide.",
        },
        {
          title: "Location and title edge cases",
          body: "'Fort Worth, Texas' and 'Washington D.C.' were not read as US, and a trailing ', IL' was read as Israel, not Illinois. CMM, CNC and PLC programmers, CAD and applications engineers slipped in as software. Each fix has a test case, including US towns like Lima, OH and Athens, GA.",
        },
        {
          title: "Sponsorship wording that slipped through",
          body: "Roblox's 'may not be able to ... support future F-1 or H-1B sponsorship' matched no refusal pattern, so the job showed no warning. The new pattern spans 'U.S.'-style periods inside the sentence.",
        },
        {
          title: "Workday blocks the runner",
          body: "In the Nov 29 live run, Workday refused requests from the start: 415 of the 419 failed boards were Workday 429s, and the run skipped the rest of Workday as designed. The backoff keeps the run from stalling, but Workday coverage from GitHub's runners is the weak spot.",
        },
      ],
    },
  ],
  code: [
    {
      title: "Carrying over jobs from boards this run didn't read",
      lang: "js",
      file: "scraper/run.js",
      source: "  /* ---- carry over jobs from boards this run didn't read (other Workday groups, failures) ---- */\n  const readThisRun = new Set([...fetched, ...listOk]);\n  const have = new Set(jobs.map((j) => j.id));\n  let carried = 0;\n  for (const j of prev.jobs || []) {\n    if (have.has(j.id) || readThisRun.has(j.b)) continue;\n    // Re-check against today's rules, so a rule change applies to carried jobs too.\n    const fl = fieldsOf(j.t);\n    if (!fl.length) continue;\n    j.fl = fl;\n    const when = (j.p || j.f) * 1000;\n    // A board that keeps failing stops vouching for its jobs after 2 days.\n    if (when < cutoff || NOW - (j.seen || j.f) * 1000 > (SLICES * 2 + 48) * 3600e3) continue;\n    jobs.push(j);\n    carried++;\n  }\n  for (const j of jobs) if (readThisRun.has(j.b)) j.seen = Math.floor(NOW / 1000);",
    },
    {
      title: "Level rules, in priority order",
      lang: "js",
      file: "scraper/classify.js",
      source: "export function levelOf(title, years, list) {\n  const raw = String(title || '');\n  if (INTERN.test(raw) || list === 'intern') return 'intern';\n  // Read a ladder's rungs out of the title, then judge the rest of it.\n  const t = raw.replace(ENTRY_LADDER, ' ');\n  const ladder = t !== raw;\n  if (NEW_GRAD.test(t)) return 'entry';\n  if (SENIOR_RANK.test(t)) return 'senior';\n  // A ladder that starts at the entry rung: the years asked decide, else it is open at the entry rung.\n  if (ladder) return years != null ? byYears(years) : 'entry';\n  if (ENTRY_HINT.test(t)) return 'entry';\n  if (SENIOR.test(t)) return 'senior';\n  if (MID.test(t)) return years != null && years >= 6 ? 'senior' : 'mid';\n  if (years != null) return byYears(years);\n  if (list === 'newgrad') return 'entry';\n  return 'mid'; // plain \"Software Engineer\" with no years stated: shown under mid and as \"years not stated\"\n}",
    },
  ],
  questions: [
    {
      q: "Why no database?",
      a: "The state is small and only the scraper writes it. Each run reads the live jobs.json for first-seen dates, tags already read from descriptions, and jobs on boards it did not read, then publishes a new file. That keeps hosting free on GitHub Pages. The trade-off is that a bad or missing live file means a fresh start.",
    },
    {
      q: "How do you scrape thousands of boards without getting blocked?",
      a: "Where an ATS has a public JSON API I use it. politeFetch checks robots.txt per origin, spaces requests 350 ms per host (600 ms on one shared Workday queue), honors Retry-After, and backs off on 429 and 5xx for the whole host. Workday gets a shared backoff of 15 to 120 s within a 300 s budget, and if it refuses everything from the start the run skips Workday.",
    },
    {
      q: "How do you dedupe the same job across sources?",
      a: "Sources are ranked so the company's own board wins. Each posting gets two keys: a canonical URL (tracking parameters, locale segments and /apply removed) and company + order-free title key + location prefix. A hit merges the list's new-grad and sponsorship flags into the kept copy, and the same title at one company in many cities becomes one job with every location.",
    },
    {
      q: "How does the level classifier work, and how do you know it is right?",
      a: "levelOf checks intern words first, cuts ladders like 1/2/3 out of the title, then lets new-grad phrases win, then senior rank words, then entry hints, senior words, mid words, and finally the years asked. 12 node:test cases pin it with real titles that were once mis-tagged, and the workflow runs them before every scrape. I compare counts on a snapshot for each change; the last level fix moved 37 of 6,904 jobs.",
    },
    {
      q: "How do you detect visa sponsorship?",
      a: "sponsorshipOf checks the list's flag first, then a set of refusal regexes taken from hunt (like 'unable to sponsor' or 'without sponsorship now or in the future'), then offer phrases; a refusal wins. The site shows 'No sponsorship' or 'Sponsors visas' and can hide refusals. H-1B filing counts come separately from DOL LCA data and are shown only when the posting does not refuse.",
    },
    {
      q: "How does the 2-hour schedule work?",
      a: "GitHub's own cron ran every 7 to 12 hours, so an outside timer calls the workflow_dispatch API every 2 hours and GitHub's schedule stays as a backup. The first step skips the run if the live data is under 80 minutes old, unless the live file was built from older code. Runs share one concurrency group without cancelling each other, and the Pages deploy retries once after 45 s.",
    },
    {
      q: "How does the front end stay fast with thousands of jobs?",
      a: "It fetches about 3 MB of JSON with short keys once, filters in memory, debounces text input by 120 ms, caches each job's lowercase search string, and renders 60 cards at a time behind a Show more button. Filters are written to the URL with history.replaceState, so a filter set can be bookmarked.",
    },
    {
      q: "What happens when a board fails?",
      a: "The error goes into failures.json and that board's jobs carry over from the previous file, re-checked against the current rules. A board that keeps failing stops vouching for its jobs after about 2 days (56 hours with 4 Workday groups). The weekly discover job removes boards that returned 404.",
    },
    {
      q: "What did you reuse and what is specific to FreshRoles?",
      a: "The README says most of the scraping code comes from my earlier hunt project, and the file headers mark it: the fetchers, the polite HTTP layer, the dedupe keys, the util helpers, the H-1B name matching and the sponsorship refusal phrases. The run pipeline with its carry-over state, the classifier tests, board discovery, the static front end and the Actions workflows are specific to FreshRoles.",
    },
  ],
  terms: [
    { term: "ATS", def: "Applicant tracking system, such as Greenhouse, Ashby, Lever or Workday; many expose a public JSON job-board API." },
    { term: "LCA", def: "Labor Condition Application, the filing an employer makes with the US Department of Labor before an H-1B; FreshRoles counts certified software filings per company." },
    { term: "robots.txt", def: "A site's file that tells crawlers which paths they may fetch; the scraper checks it per origin." },
    { term: "workflow_dispatch", def: "The GitHub Actions trigger that starts a workflow from the API or the UI; the outside timer calls it." },
    { term: "Concurrency group", def: "A GitHub Actions setting that runs one workflow run at a time per group and keeps only one waiting run." },
    { term: "JSON-LD JobPosting", def: "Structured data many job pages embed for search engines; the scraper prefers it over raw page HTML." },
    { term: "Exponential backoff", def: "Waiting longer after each failed try (15, 30, 60, 120 s) so a rate limit has time to clear." },
  ],
};

export default story;
