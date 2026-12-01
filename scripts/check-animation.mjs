#!/usr/bin/env node
// Checks one or more animation specs in public/animations/specs/ for broken references,
// text that overflows its box, overlapping boxes, off-world elements and banned wording.
// Usage: node scripts/check-animation.mjs pg-durable-queue [more-slugs]   (or --all)
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const specDir = path.join(root, "public/animations/specs");
let slugs = process.argv.slice(2);
if (slugs.includes("--all")) slugs = fs.readdirSync(specDir).filter(f => f.endsWith(".js")).map(f => f.replace(/\.js$/, ""));
if (!slugs.length) { console.error("usage: node scripts/check-animation.mjs <slug> [...] | --all"); process.exit(2); }

// Rough average glyph widths in px, per text class at its default size.
const PX = {t1b: 12.4, t1: 9.1, t2: 7.6, t2s: 6.7, tm: 7.3, t3: 7.4, tsm: 6.9};
const SIZE = {t1b: 22, t1: 17, t2: 12.5, t2s: 11, tm: 12, t3: 14, tsm: 13};
const BANNED = ["seamless", "robust", "powerful", "cutting-edge", "leverage", "elevate", "unlock", "comprehensive", "delve", "journey", "game-changing", "revolutionary", "world-class"];
const width = (s, cls, size) => String(s || "").length * PX[cls] * ((size || SIZE[cls]) / SIZE[cls]);

let failed = 0;
for (const slug of slugs) {
  const file = path.join(specDir, slug + ".js");
  const errs = [], warns = [];
  let spec;
  try {
    vm.runInNewContext(fs.readFileSync(file, "utf8"), {Player: {run: s => { spec = s; }}}, {filename: file});
  } catch (e) { console.log(`✕ ${slug}: does not run: ${e.message}`); failed++; continue; }
  if (!spec) { console.log(`✕ ${slug}: Player.run was never called`); failed++; continue; }
  if (!fs.existsSync(path.join(root, "public/animations", slug + ".html"))) errs.push(`missing public/animations/${slug}.html`);
  for (const k of ["title", "intro", "back", "world", "chapters", "beats"]) if (!spec[k]) errs.push(`spec.${k} is missing`);

  const ids = new Set(), tokens = new Set(), paths = new Set(), bars = new Set(), texts = new Set(), chips = new Set(), grids = new Set();
  const boxes = [];
  const add = id => { if (!id) return; if (ids.has(id)) errs.push(`duplicate id "${id}"`); ids.add(id); };
  function walk(list, parent, inPanel) {
    for (const e of list || []) {
      if (!e.t) { errs.push(`element without t: ${JSON.stringify(e).slice(0, 80)}`); continue; }
      add(e.id); if (e.titleId) { add(e.titleId); texts.add(e.titleId); } if (e.subId) { add(e.subId); texts.add(e.subId); }
      const inB = (x, y, w, h, what) => { if (x < -5 || y < -5 || x + w > 1605 || y + h > 905) warns.push(`${what} "${e.id || e.title || ""}" goes outside the 1600×900 world`); };
      switch (e.t) {
        case "box": case "panel": case "station": {
          const h = e.h || 50; inB(e.x, e.y, e.w, h, e.t);
          const right = e.x + e.w - 10;
          const tx = e.x + (e.big ? 22 : 16);
          const check = (s, cls, size) => { const o = typeof s === "object" ? s : {text: s}; const w = width(o.text, o.cls || cls, size); if (tx + w > right) warns.push(`text overflows ${e.t} "${e.id}": "${String(o.text).slice(0, 50)}" (~${Math.round(w)}px, room ${Math.round(right - tx)}px)`); if (o.id) { add(o.id); texts.add(o.id); } };
          if (e.title) check(e.title, e.big ? "t1b" : "t1");
          if (e.sub) check(e.sub, e.big ? "t3" : "t2");
          (e.lines || []).forEach(l => check(l, "tm"));
          const lineBottom = e.y + (e.big ? 88 : 68) + Math.max(0, (e.lines || []).length - 1) * (e.lh || 19);
          if ((e.lines || []).length && lineBottom > e.y + h - 6) warns.push(`lines run past the bottom of ${e.t} "${e.id}" (last line at y ${lineBottom}, box ends ${e.y + h})`);
          if (!inPanel && e.t !== "panel" && !e.hidden) boxes.push({id: e.id, x: e.x, y: e.y, w: e.w, h});
          walk(e.children, e, inPanel || e.t === "panel" || e.hidden);
          break;
        }
        case "cyl": case "cloud": inB(e.x, e.y, e.w, e.h, e.t); if (!inPanel && !e.hidden) boxes.push({id: e.id, x: e.x, y: e.y, w: e.w, h: e.h}); break;
        case "circle": break;
        case "wire": case "path": paths.add(e.id); if (!Array.isArray(e.pts) || e.pts.length < 2) errs.push(`${e.t} "${e.id}" needs at least 2 points`); break;
        case "text": if (e.id) texts.add(e.id); if (parent && (parent.t === "box" || parent.t === "panel")) { const w = width(e.text, e.cls || "t2", e.size); const right = e.anchor === "end" ? e.x : e.anchor === "middle" ? e.x + w / 2 : e.x + w; if (right > parent.x + parent.w - 8) warns.push(`text "${String(e.text).slice(0, 40)}" overflows "${parent.id}" (~${Math.round(right - parent.x - parent.w)}px over)`); } break;
        case "bar": bars.add(e.id); if (e.valueId) { add(e.valueId); texts.add(e.valueId); } break;
        case "grid": grids.add(e.id); break;
        case "chips": chips.add(e.id); break;
        case "group": walk(e.children, parent, inPanel || e.hidden); break;
        case "token": tokens.add(e.id); break;
        case "rail": case "line": break;
        default: errs.push(`unknown element type "${e.t}"`);
      }
    }
  }
  walk(spec.world);
  Object.keys(spec.paths || {}).forEach(k => paths.add(k));
  for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
    const a = boxes[i], b = boxes[j];
    const ov = a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
    const contains = (p, q) => q.x >= p.x && q.y >= p.y && q.x + q.w <= p.x + p.w && q.y + q.h <= p.y + p.h;
    if (ov && !contains(a, b) && !contains(b, a)) warns.push(`boxes overlap: "${a.id}" and "${b.id}"`);
  }

  const shots = new Set(["wide", ...Object.keys(spec.shots || {})]);
  Object.entries(spec.shots || {}).forEach(([k, s]) => { if (!Array.isArray(s) || s.length !== 3) errs.push(`shot "${k}" must be [cx, cy, width]`); });
  const nCh = (spec.chapters || []).length;
  const used = new Set();
  let total = 0;
  const known = id => ids.has(id);
  const words = s => String(s).split(/\s+/).length;
  (spec.beats || []).forEach((b, i) => {
    const where = `beat ${i + 1}`;
    if (typeof b.c !== "number" || b.c < 0 || b.c >= nCh) errs.push(`${where}: c must be a chapter index 0..${nCh - 1}`);
    used.add(b.c);
    if (b.shot && !shots.has(b.shot)) errs.push(`${where}: unknown shot "${b.shot}"`);
    if (!b.cap) errs.push(`${where}: missing cap`);
    const w = words(b.cap || "");
    if (w > 62) warns.push(`${where}: caption is long (${w} words); keep it under about 55`);
    total += b.dur || Math.min(17, Math.max(5.5, w / 2.45 + 2));
    const txt = [b.cap, ...(b.ins ? [b.ins.t, ...(b.ins.l || [])] : [])].join(" ");
    BANNED.forEach(x => { if (new RegExp(`\\b${x}\\b`, "i").test(txt)) warns.push(`${where}: banned word "${x}"`); });
    if (/!/.test(b.cap || "")) warns.push(`${where}: exclamation mark in caption`);
    if (/\byou(r|'re|’re)?\b/i.test(b.cap || "")) warns.push(`${where}: caption speaks to "you"; use first person`);
    if (/[\u{1F300}-\u{1FAFF}]/u.test(txt)) warns.push(`${where}: emoji`);
    (b.ins && b.ins.l || []).forEach(l => { if (String(l).length > 46) warns.push(`${where}: inspector line over 46 chars wraps: "${String(l).slice(0, 50)}"`); });
    (b.ins && b.ins.hl || []).forEach(([, ln]) => { if (!b.ins.l || ln >= b.ins.l.length) errs.push(`${where}: hl points at line ${ln}, which does not exist`); });
    ["lit", "warn", "ghost", "show", "hide"].forEach(k => (b[k] || []).forEach(id => { if (!known(id)) errs.push(`${where}: ${k} id "${id}" not found`); }));
    const s = b.set || {};
    Object.keys(s.show || {}).forEach(id => { if (!known(id)) errs.push(`${where}: set.show id "${id}" not found`); });
    Object.keys(s.text || {}).forEach(id => { if (!texts.has(id)) errs.push(`${where}: set.text id "${id}" is not a text id`); });
    Object.keys(s.bar || {}).forEach(id => { if (!bars.has(id)) errs.push(`${where}: set.bar id "${id}" is not a bar`); });
    (b.tok || []).forEach(t => { if (!tokens.has(t.k)) errs.push(`${where}: token "${t.k}" not declared`); if (!t.at && !paths.has(t.p)) errs.push(`${where}: token path "${t.p}" not found`); });
    (b.fx || []).forEach(f => {
      const need = {cycle: "ids", seq: "ids", lit: "ids", reveal: "ids", pulse: "ids", type: "id", count: "id", bar: "id", cells: "id", chips: "id", trip: "path"}[f.f];
      if (!need) { errs.push(`${where}: unknown fx "${f.f}"`); return; }
      if (need === "ids") (f.ids || []).forEach(id => { if (!known(id)) errs.push(`${where}: fx ${f.f} id "${id}" not found`); });
      if (f.f === "type" || f.f === "count") { if (!texts.has(f.id)) errs.push(`${where}: fx ${f.f} needs a text id, "${f.id}" is not one`); }
      if (f.f === "bar" && !bars.has(f.id)) errs.push(`${where}: fx bar "${f.id}" is not a bar`);
      if (f.f === "cells" && !grids.has(f.id)) errs.push(`${where}: fx cells "${f.id}" is not a grid`);
      if (f.f === "chips") { if (!chips.has(f.id)) errs.push(`${where}: fx chips "${f.id}" is not a chips area`); if (!Array.isArray(f.rows) || !f.rows.length) errs.push(`${where}: fx chips needs rows`); }
      if (f.f === "trip") { if (!paths.has(f.path)) errs.push(`${where}: trip path "${f.path}" not found`); if (!tokens.has(f.token)) errs.push(`${where}: trip token "${f.token}" not declared`); (f.anchors || []).forEach(([id]) => { if (!known(id)) errs.push(`${where}: trip anchor "${id}" not found`); }); }
    });
  });
  for (let c = 0; c < nCh; c++) if (!used.has(c)) warns.push(`chapter ${c + 1} "${spec.chapters[c]}" has no beats`);
  const mins = (total / 60).toFixed(1);
  const ok = !errs.length;
  if (!ok) failed++;
  console.log(`${ok ? "✓" : "✕"} ${slug}: ${(spec.beats || []).length} beats, ${nCh} chapters, about ${mins} min · ${errs.length} errors, ${warns.length} warnings`);
  errs.forEach(e => console.log("   error  " + e));
  warns.forEach(w => console.log("   warn   " + w));
}
process.exit(failed ? 1 : 0);
