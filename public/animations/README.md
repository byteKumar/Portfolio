# Animated walkthroughs

Each deep dive on the site can have an animated walkthrough at `/animations/<slug>.html`. The page loads the shared
player (`player.js`, `player.css`) and one spec file (`specs/<slug>.js`) that calls `Player.run({...})`.
`specs/pg-durable-queue.js` is the reference: copy its structure.

The Amazon, Hydrow, AKQA and PepperUni walkthroughs (`amazon-redshift.html`, `hydrow.html`, `akqa.html`, `pepperuni.html`)
predate the shared player and are self-contained files.

## Adding one

1. Write `specs/<slug>.js`.
2. Copy `_template.html` to `<slug>.html` and fill in `__TITLE__`, `__DESC__` (one sentence) and `__SLUG__`.
3. Run `node scripts/check-animation.mjs <slug>` until it reports 0 errors, and fix the warnings that matter
   (text overflow, overlapping boxes, long captions, wording).
4. Add the slug to `src/app/data/animations.js` so the site shows the Watch button.

## Content rules

- **Facts only from the deep dive** (`src/app/data/stories/<slug>.js`, or the legacy component in
  `src/app/components/stories/legacy/`). Never invent a number, user count, date, teammate, employer or outcome.
  Numbers keep their exact values and units.
- **Visitors read this**, not Chaman. Captions are first person ("I built …"), plain English, short sentences,
  like the deep dives. No interview coaching, no "you", no recruiter questions.
- No hype words (seamless, robust, powerful, cutting-edge, leverage, elevate, unlock, comprehensive, delve, journey,
  game-changing), no emojis, no exclamation marks.
- A team project says what Chaman did and what teammates did.
- Anything illustrative (example ids, sample rows, made-up file names) is named as an example in `note`.
- Code lines in the inspector are simplified unless they are copied from the story's `code` excerpts.

## Shape

- 6 to 10 chapters, 18 to 30 beats, about 4 to 8 minutes in total. A beat lasts about as long as its caption takes
  to read (`words / 2.45 + 2` seconds, 5.5 to 17 s); set `dur` only to give an animation more time.
- A good order: what it is → one chapter per stage of how it works (follow one request, job, file or record
  through the system) → key decisions → how it was tested and measured → what broke and what I learned →
  the whole trip (`trip` fx) → a short summary beat.
- Captions under about 55 words. Inspector lines under 46 characters (they wrap after that).

## Spec

```js
Player.run({
  title, intro,                       // page heading and one-paragraph intro
  back: {href: "/stories/<slug>", label: "Back to the deep dive"},
  legend: [["client", "Browser"], ["server", "API"], ...],   // colour key; colours below
  note: "What is an example.",         // shown under the chapter list
  world: [ ...elements ],              // drawn in order; later elements sit on top
  shots: {name: [centerX, centerY, width]},   // camera framings; "wide" = whole world is built in
  start: {show: {}, text: {}, bar: {}},       // optional starting state
  chapters: ["Name", ...],
  beats: [ ...beats ]
});
```

**Colours** (`c`): `client` blue, `server` orange, `db` green, `ai` purple, `fix` teal, `tok` yellow, `bad` red,
`muted` grey, `ink` white.

**World is 1600 × 900.** Keep everything inside it. Lay it out in columns (for example x 40–380, 420–1040,
1100–1560) with 40 px gutters. Boxes must not overlap unless one fully contains the other.

### Elements

| `t` | fields | notes |
|---|---|---|
| `box` | `id, x, y, w, h, c, title, sub, lines, big, dashed, hidden, children, titleId, subId` | `big: true` → 22 px title at y+36, sub at y+58, lines from y+88. Otherwise 17 px title at y+26, sub at y+45, lines from y+68. Lines are 19 px apart; a line can be `{text, id, c}` so beats can change it. |
| `station` | same as box, `h` defaults to 50, `dot: [x, y]` | a stage on a rail; title at y+21, sub at y+39 |
| `panel` | same as box, hidden by default, opaque | an overlay shown with `show`; put bars and texts inside as `children` (absolute coordinates) |
| `cyl` | `id, x, y, w, h, c, title, sub, lines` | a database cylinder; text is centred |
| `cloud` | `id, x, y, w, h, c, title, sub, lines` | an outside service |
| `circle` | `id, cx, cy, r, c, title, sub` | a person; title sits to the right |
| `rail` | `x, y1, y2` | vertical line stations sit on |
| `wire` | `id, pts: [[x,y], ...]` | dotted connector; also a path tokens can travel. Drawn under the boxes, so run wires through the gaps between boxes. |
| `path` | `id, pts` | invisible path for tokens (can cross boxes) |
| `text` | `id, x, y, text, cls, c, anchor, size, hidden` | `cls`: `t1b` 22 px bold, `t1` 17 px, `t3` 14 px, `t2` 12.5 px mono grey, `t2s` 11 px mono grey, `tm` 12 px mono white |
| `bar` | `id, x, y, w, h, c, v, label, valueId, value` | track + fill; `v` is 0..1; label sits above-left, value above-right |
| `grid` | `id, x, y, cols, rows, size, gap` | small cells `<id>-<i>` for scans and coverage |
| `chips` | `id, S, G, K, F, gateLabel, stackLabel, n` | a conveyor: items leave the stack at S, pass a gate at G, land in the kept bin at K or the dropped bin at F |
| `token` | `id, label, k` | a moving packet; `k: "bad"` red, `"fix"` teal |
| `line` | `id, x1, y1, x2, y2, c, dash, hidden` | |
| `group` | `id, hidden, children` | |

**Text widths** (to keep text inside boxes): t1b ≈ 12.4 px per character, t1 ≈ 9.1, t3 ≈ 7.4, t2 ≈ 7.6,
t2s ≈ 6.7, tm ≈ 7.3. A box has its width minus about 30 px for text.

### Beats

```js
{c: 2, shot: "pg", cap: "Caption, first person.",
 ins: {t: "Inspector title", l: ["line", "line"], hl: [[0.5, 1, "ok"]], all: false},  // hl: [progress, line, "hl"|"ok"|"bad"]
 lit: ["id"], warn: ["id"], ghost: ["id"],        // highlight for this beat only
 show: ["panel-id"], hide: ["id"],                // visibility for this beat only
 set: {show: {id: true}, text: {id: "new text"}, bar: {id: 0.4}},   // carried into every later beat
 tok: [{k: "tk-x", p: "wire-or-path", w: [0.1, 0.6], show: [0, 0.8], rev: false}, {k: "tk-y", at: [x, y]}],
 fx: [ ...effects ],
 dur: 14}
```

Inspector lines appear one by one over the first half of a beat; `all: true` shows them at once.
A token moves along its path during `w` (fractions of the beat) and stays at the end unless `show` hides it.

### Effects (`fx`, run every frame with the beat's progress 0..1)

| `f` | fields | does |
|---|---|---|
| `cycle` | `ids` | lights one at a time, then all |
| `seq` | `ids, a, b, keep, cls` | lights them in order between a and b (cumulative unless `keep: false`) |
| `lit` | `ids, a, b, cls` | lights them between a and b |
| `reveal` | `ids, a, b` | fades hidden items in, in order |
| `type` | `id, text, a, b, prefix` | types text into a text element |
| `count` | `id, from, to, a, b, dec, pre, suf` | counts a number up |
| `bar` | `id, from, to, a, b, c` | grows or shrinks a bar |
| `cells` | `id, mode: "fill"\|"one"\|"set", count, idx, a, b, c, dim` | fills a grid, lights one cell, or lights a set |
| `chips` | `id, rows: [[label, 1\|0\|2], ...], limit, stopOnMiss, after, count: {total, hits}, keepWord, dropWord, gateLabel, stackLabel, stackText, plain` | runs items through the gate: 1 kept, 0 dropped, 2 cut short |
| `trip` | `path, token, anchors: [[id, [x, y]], ...]` | moves a token along the whole path, lighting the nearest anchor |
| `pulse` | `ids` | gentle continuous pulse |
