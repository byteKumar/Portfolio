# Story file schema

Each deep dive is one file: `src/app/data/stories/<slug>.js`, default-exporting one object.
The page at `/stories/<slug>` renders it. Chaman rereads these before interviews, so they must be
accurate, specific and easy to revise from.

```js
const story = {
  slug: "pg-durable-queue",          // URL slug, kebab-case, same as the file name
  kind: "project",                    // "project" or "app"
  title: "Durable job queue on PostgreSQL",
  summary: "One sentence, under 25 words: what it is and the headline result.",
  role: "Solo project",               // or "Team of 4. My part: topic modeling (LDA, NMF, KMeans)."
  period: "Nov 2026",                 // month and year from `git log` (first–last commit), e.g. "Oct – Nov 2026"; omit if unknown
  links: [
    { label: "GitHub", href: "https://github.com/byteKumar/pg-durable-queue" },
    // { label: "Live site", href: "https://..." }  only if real
  ],
  stack: ["TypeScript", "PostgreSQL", "Fastify", "Prometheus", "k6"],
  pitch:
    "The 30-second answer to 'Tell me about this project', first person, 3 to 5 sentences: the problem, what I built, the headline result.",
  numbers: [
    // 3 or 4 headline results, exact values and units as the repo states them
    { value: "0 of 1M", label: "jobs lost across 530 worker SIGKILLs" },
  ],
  sections: [
    // Use these five titles in this order (rename only if a title truly does not fit).
    // Every section has a `title` plus any of: paragraphs, bullets, steps, items, table.
    { title: "Why I built it", paragraphs: ["..."] },
    { title: "How it works", paragraphs: ["..."], steps: ["A request comes in ...", "..."] },
    { title: "Key decisions", items: [{ title: "SKIP LOCKED over advisory locks", body: "What I chose, why, and what it costs." }] },
    { title: "How I tested and measured it", paragraphs: ["..."], table: { head: ["Run", "Result"], rows: [["...", "..."]] } },
    { title: "What broke and what I learned", items: [{ title: "...", body: "..." }] },
  ],
  code: [
    // optional, 0 to 2 short excerpts (at most 20 lines each) copied exactly from the repo
    { title: "The claim query", lang: "sql", file: "src/queue/claim.sql", source: "SELECT ..." },
  ],
  questions: [
    // 6 to 10 questions an interviewer is likely to ask about this project, each with answer notes
    // (2 to 4 sentences) built only from facts in the repo
    { q: "Why use PostgreSQL as a queue instead of Kafka or SQS?", a: "..." },
  ],
  terms: [
    // optional, 3 to 8 terms worth having ready, one plain sentence each
    { term: "SKIP LOCKED", def: "..." },
  ],
};

export default story;
```

## Rules

- **Facts only from the source** (README, RESULTS.md, docs, code, git log, the live site where given).
  Never invent a number, user count, date, teammate, employer or outcome. If something is unknown, leave it out.
- First person ("I built ..."), plain English, short sentences. Numbers with units ("127 ms", "2M transfers").
- No filler or hype words: seamless, robust, powerful, cutting-edge, leverage, elevate, unlock, comprehensive,
  delve, journey, game-changing. No emojis. No exclamation marks.
- A team project says clearly what Chaman did and what teammates did.
- Keep "What broke and what I learned" honest: the repos' RESULTS.md files list failures and surprises; use them.
- Strings use double quotes; escape inner double quotes. The file must be valid ES module JavaScript.
