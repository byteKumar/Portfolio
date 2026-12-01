/* Portfolio walkthrough player.
 * A page calls Player.run(spec). The spec declares a 1600x900 world (boxes, stations, wires, tokens, bars, grids,
 * a chip conveyor), camera shots, chapters and beats. See README.md in this folder for the spec format. */
(function () {
  "use strict";
  const NS = "http://www.w3.org/2000/svg";
  const COL = {client: "var(--c-client)", server: "var(--c-server)", ai: "var(--c-ai)", db: "var(--c-db)", tok: "var(--c-tok)", bad: "var(--c-bad)", fix: "var(--c-fix)", muted: "var(--st-muted)", ink: "var(--st-ink)"};
  const col = c => COL[c] || c || COL.server;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;"}[c]));
  const $ = id => document.getElementById(id);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const ease = p => p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
  const lerp = (a, b, u) => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
  const RM = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const SPEEDS = [0.75, 1, 1.25, 1.5];
  const words = s => String(s).replace(/`/g, "").split(/\s+/).length;
  const fmtNum = (n, dec, sep) => { const v = Number(n).toFixed(dec || 0); return sep === false ? v : Number(v).toLocaleString("en-US", {minimumFractionDigits: dec || 0, maximumFractionDigits: dec || 0}); };

  function shell(spec) {
    const legend = (spec.legend || []).map(([c, l]) => `<span><i style="background:${col(c)}"></i>${esc(l)}</span>`).join("");
    const back = spec.back ? `<a class="back" href="${esc(spec.back.href)}"><svg viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6"/></svg>${esc(spec.back.label || "Back")}</a>` : "";
    document.getElementById("app").innerHTML = `
<div class="wrap">
  <header class="top">
    <div>${back}
      <h1>${esc(spec.title)}</h1>
      <p>${esc(spec.intro || "")}</p>
    </div>
    <div class="legend" aria-label="Color key">${legend}</div>
  </header>
  <div class="layout">
    <div class="player">
      <div class="stage" id="stage">
        <svg id="world" viewBox="0 0 1600 900" role="img" aria-label="${esc(spec.aria || "Animated walkthrough of " + spec.title)}"></svg>
        <div class="chapter-tag" id="chTag"></div>
        <button class="big-play" id="bigPlay" type="button" aria-label="Play the walkthrough"><span><svg viewBox="0 0 24 24"><path d="M7 4.5v15l12.5-7.5z"/></svg><span id="bigPlayLbl">Play the walkthrough</span></span></button>
      </div>
      <div class="caption" aria-live="polite">
        <div class="cap-k" id="capK"></div>
        <div class="cap-t" id="capT"></div>
      </div>
      <div class="transport">
        <div class="scrub"><div class="ticks" id="ticks"></div><input type="range" id="scrub" min="0" max="1000" step="1" value="0" aria-label="Position in the walkthrough"></div>
        <div class="trow">
          <button class="tb" id="prev" type="button" aria-label="Previous step" title="Previous step (←)"><svg viewBox="0 0 24 24"><path d="M6 5h2v14H6zm3.5 7L18 5.5v13z"/></svg></button>
          <button class="tb main" id="play" type="button" aria-label="Play"><svg viewBox="0 0 24 24" id="playIco"><path d="M7 4.5v15l12.5-7.5z"/></svg><span class="lbl" id="playLbl">Play</span></button>
          <button class="tb" id="next" type="button" aria-label="Next step" title="Next step (→)"><svg viewBox="0 0 24 24"><path d="M16 5h2v14h-2zM6 5.5 14.5 12 6 18.5z"/></svg></button>
          <span class="time" id="time">0:00 / 0:00</span>
          <span class="sp"></span>
          <button class="tb" id="voice" type="button" aria-pressed="false" title="Read the captions aloud (V)"><svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9zm12.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg><span class="lbl">Voice</span></button>
          <button class="tb" id="speed" type="button" title="Playback speed"><span id="speedLbl">1×</span></button>
        </div>
      </div>
    </div>
    <aside class="side">
      <section class="inspector" aria-label="Details for this step">
        <div class="ins-h"><b id="insT"></b><span>${esc(spec.inspectorLabel || "details")}</span></div>
        <div class="ins-b" id="insB"></div>
      </section>
      <nav class="chapters" id="chapters" aria-label="Chapters"><h2>Chapters</h2></nav>
      <p class="note">Keys: Space play/pause · ← → step · V voice.${spec.note ? " " + esc(spec.note) : ""}</p>
    </aside>
  </div>
</div>`;
  }

  function run(spec) {
    shell(spec);
    if (spec.title) document.title = spec.title;
    const W = $("world");
    const PATHS = Object.assign({}, spec.paths || {});
    const META = {};
    const ORIG = {};
    const BARS = [], CELLS = [], CHIPS = [];
    function el(tag, a, parent, text) {
      const e = document.createElementNS(NS, tag);
      if (a) for (const k in a) if (a[k] != null) { if (k === "xml:space") e.setAttributeNS("http://www.w3.org/XML/1998/namespace", "xml:space", a[k]); else e.setAttribute(k, a[k]); }
      if (text != null) e.textContent = text;
      (parent || W).appendChild(e);
      return e;
    }
    const grp = (id, cls, parent, style) => el("g", {id, class: cls, style}, parent);
    function txt(parent, x, y, s, cls, extra) {
      const o = typeof s === "object" ? s : {text: s};
      const a = Object.assign({x, y, class: o.cls || cls, id: o.id, "text-anchor": o.anchor, "xml:space": "preserve"}, extra || {});
      if (o.c) a.style = (a.style ? a.style + ";" : "") + "fill:" + col(o.c);
      const t = el("text", a, parent, o.text);
      if (o.id) ORIG[o.id] = o.text;
      return t;
    }
    function nodeGroup(e, parent, extraCls) {
      const cls = ["node", e.hidden ? "opt" : "", extraCls || ""].filter(Boolean).join(" ");
      return grp(e.id, cls, parent, "--acc:" + col(e.c));
    }
    function lines(gp, e, x, y0, lh) {
      (e.lines || []).forEach((l, i) => txt(gp, x, y0 + i * (lh || 19), l, "tm"));
    }
    function draw(e, parent) {
      parent = parent || W;
      switch (e.t) {
        case "box": case "panel": case "station": {
          if (e.t === "panel" && e.hidden == null) e.hidden = true;
          const g0 = nodeGroup(e, parent);
          const h = e.h || 50;
          el("rect", {x: e.x, y: e.y, width: e.w, height: h, rx: e.r != null ? e.r : (e.t === "station" ? 12 : 16), class: e.dashed ? "dashbox" : "box", style: e.t === "panel" ? "fill:var(--st-panel)" : null}, g0);
          if (e.big) {
            if (e.title) txt(g0, e.x + 22, e.y + 36, {text: e.title, id: e.titleId}, "t1b");
            if (e.sub) txt(g0, e.x + 22, e.y + 58, {text: e.sub, id: e.subId}, "t3");
            lines(g0, e, e.x + 22, e.y + 88, e.lh);
          } else {
            if (e.title) txt(g0, e.x + 16, e.y + (e.t === "station" ? 21 : 26), {text: e.title, id: e.titleId}, "t1");
            if (e.sub) txt(g0, e.x + 16, e.y + (e.t === "station" ? 39 : 45), {text: e.sub, id: e.subId}, "t2");
            lines(g0, e, e.x + 16, e.y + 68, e.lh);
          }
          if (e.dot) el("circle", {cx: e.dot[0], cy: e.dot[1], r: 6, fill: "var(--st-line)"});
          (e.children || []).forEach(c => draw(c, g0));
          break;
        }
        case "cyl": {
          const g0 = nodeGroup(e, parent);
          const rx = e.w / 2, ry = Math.min(26, e.h * 0.14), cx = e.x + rx;
          el("path", {d: `M${e.x} ${e.y + ry}v${e.h - 2 * ry}a${rx} ${ry} 0 0 0 ${e.w} 0v-${e.h - 2 * ry}`, class: "box"}, g0);
          el("ellipse", {cx, cy: e.y + ry, rx, ry, class: "box"}, g0);
          if (e.title) txt(g0, cx, e.y + e.h * 0.5, {text: e.title, id: e.titleId, anchor: "middle"}, "t1b");
          if (e.sub) txt(g0, cx, e.y + e.h * 0.5 + 24, {text: e.sub, id: e.subId, anchor: "middle"}, "t2");
          (e.lines || []).forEach((l, i) => txt(g0, cx, e.y + e.h * 0.5 + 48 + i * 19, Object.assign({anchor: "middle"}, typeof l === "object" ? l : {text: l}), "tm"));
          break;
        }
        case "cloud": {
          const g0 = nodeGroup(e, parent);
          el("rect", {x: e.x, y: e.y, width: e.w, height: e.h, rx: Math.min(46, e.h / 3), class: "box"}, g0);
          [[0.28, 0.0, 0.11], [0.5, -0.06, 0.14], [0.74, 0.02, 0.1]].forEach(([fx, fy, fr]) => el("circle", {cx: e.x + e.w * fx, cy: e.y + e.h * fy + 10, r: e.w * fr, class: "box", style: "stroke:none"}, g0));
          if (e.title) txt(g0, e.x + e.w / 2, e.y + e.h * 0.46, {text: e.title, id: e.titleId, anchor: "middle"}, "t1b");
          if (e.sub) txt(g0, e.x + e.w / 2, e.y + e.h * 0.46 + 24, {text: e.sub, id: e.subId, anchor: "middle"}, "t2");
          (e.lines || []).forEach((l, i) => txt(g0, e.x + e.w / 2, e.y + e.h * 0.46 + 46 + i * 19, Object.assign({anchor: "middle"}, typeof l === "object" ? l : {text: l}), "t2"));
          break;
        }
        case "circle": {
          const g0 = nodeGroup(e, parent);
          el("circle", {cx: e.cx, cy: e.cy, r: e.r || 36, class: "box"}, g0);
          el("circle", {cx: e.cx, cy: e.cy - (e.r || 36) * 0.28, r: (e.r || 36) * 0.3, fill: "var(--st-muted)"}, g0);
          el("path", {d: `M${e.cx - (e.r || 36) * 0.55} ${e.cy + (e.r || 36) * 0.62}q${(e.r || 36) * 0.55} -${(e.r || 36) * 0.66} ${(e.r || 36) * 1.1} 0`, fill: "none", stroke: "var(--st-muted)", "stroke-width": 5, "stroke-linecap": "round"}, g0);
          if (e.title) txt(g0, e.cx + (e.r || 36) + 16, e.cy - 4, {text: e.title, id: e.titleId}, "t1b");
          if (e.sub) txt(g0, e.cx + (e.r || 36) + 16, e.cy + 20, {text: e.sub, id: e.subId}, "t3");
          break;
        }
        case "rail": el("line", {x1: e.x, y1: e.y1, x2: e.x, y2: e.y2, stroke: "var(--st-line)", "stroke-width": 3, "stroke-linecap": "round"}, parent); break;
        case "line": el("line", {id: e.id, x1: e.x1, y1: e.y1, x2: e.x2, y2: e.y2, stroke: col(e.c || "muted"), "stroke-width": e.sw || 2, "stroke-dasharray": e.dash ? "6 6" : null, class: e.hidden ? "opt" : null}, parent); break;
        case "wire": el("polyline", {id: "w-" + e.id, class: "wire", points: e.pts.map(p => p.join(",")).join(" ")}, parent); PATHS[e.id] = e.pts; break;
        case "path": PATHS[e.id] = e.pts; break;
        case "text": {
          const t = txt(parent, e.x, e.y, {text: e.text, id: e.id, anchor: e.anchor, c: e.c}, e.cls || "t2");
          if (e.hidden) t.classList.add("opt");
          if (e.size) t.style.fontSize = e.size + "px";
          break;
        }
        case "bar": {
          const g0 = grp(e.id ? e.id + "-g" : null, e.hidden ? "opt" : null, parent);
          if (e.label) txt(g0, e.x, e.y - 8, e.label, "t2");
          el("rect", {x: e.x, y: e.y, width: e.w, height: e.h || 16, rx: 6, fill: "var(--st-panel2)", stroke: "var(--st-line)"}, g0);
          el("rect", {id: e.id, x: e.x, y: e.y, width: e.w * (e.v || 0), height: e.h || 16, rx: 6, fill: col(e.c || "fix")}, g0);
          if (e.valueId) txt(g0, e.x + e.w, e.y - 8, {text: e.value || "", id: e.valueId, anchor: "end"}, "tm");
          META[e.id] = {w: e.w, v: e.v || 0, fill: col(e.c || "fix")}; BARS.push(e.id);
          break;
        }
        case "grid": {
          const g0 = grp(e.id, e.hidden ? "opt" : null, parent);
          const n = e.cols * e.rows, s = e.size || 18, gap = e.gap || 6;
          for (let i = 0; i < n; i++) el("rect", {id: `${e.id}-${i}`, x: e.x + (i % e.cols) * (s + gap), y: e.y + Math.floor(i / e.cols) * (s + gap), width: s, height: e.cellH || Math.round(s * 0.75), rx: 3, class: "cell"}, g0);
          META[e.id] = {n}; CELLS.push(e.id);
          break;
        }
        case "chips": {
          const g0 = grp(e.id, e.hidden ? "opt" : null, parent);
          const [gx, gy] = e.G;
          if (e.gate !== false) {
            el("rect", {id: e.id + "-gate", x: gx - 7, y: gy - 78, width: 14, height: 156, rx: 7, fill: "var(--c-ai)"}, g0);
            txt(g0, gx, gy - 88, {text: e.gateLabel || "check", anchor: "middle", id: e.id + "-gl"}, "t2s");
          }
          el("rect", {x: e.K[0] - 73, y: e.K[1] - 34, width: 146, height: 72, rx: 10, fill: "none", stroke: "var(--c-db)", "stroke-dasharray": "5 4"}, g0);
          txt(g0, e.K[0] - 63, e.K[1] - 19, {text: "", id: e.id + "-k", c: "db"}, "t2s");
          if (e.F) {
            el("rect", {x: e.F[0] - 73, y: e.F[1] - 34, width: 146, height: 72, rx: 10, fill: "none", stroke: "var(--c-bad)", "stroke-dasharray": "5 4"}, g0);
            txt(g0, e.F[0] - 63, e.F[1] - 19, {text: "", id: e.id + "-f", c: "bad"}, "t2s");
          }
          txt(g0, e.S[0] - 66, e.S[1] + 42, {text: e.stackLabel || "", id: e.id + "-sl"}, "t2s");
          txt(g0, e.S[0] - 66, e.S[1] + 60, {text: "", id: e.id + "-c"}, "tm", {style: "font-size:11.5px"});
          const n = e.n || 8;
          for (let i = 0; i < n; i++) {
            const c = grp(`${e.id}-chip${i}`, "chip", g0);
            el("rect", {x: -66, y: -12, width: 132, height: 24, rx: 6, class: "chip-r"}, c);
            el("text", {x: 0, y: 4, "text-anchor": "middle", class: "chip-t"}, c, "");
          }
          META[e.id] = e; CHIPS.push(e.id);
          break;
        }
        case "group": {
          const g0 = grp(e.id, e.hidden ? "opt" : null, parent);
          (e.children || []).forEach(c => draw(c, g0));
          break;
        }
        case "token": break;
        default: console.warn("unknown element type", e.t);
      }
    }

    /* ---------- build ---------- */
    const defs = el("defs");
    const pat = el("pattern", {id: "grid", width: 40, height: 40, patternUnits: "userSpaceOnUse"}, defs);
    el("path", {d: "M40 0H0V40", fill: "none", stroke: "var(--st-grid)", "stroke-width": 1}, pat);
    el("rect", {x: -1200, y: -900, width: 4000, height: 2700, class: "w-bg"});
    el("rect", {x: -1200, y: -900, width: 4000, height: 2700, fill: "url(#grid)"});
    const wiresFirst = (spec.world || []).filter(e => e.t === "wire");
    const rest = (spec.world || []).filter(e => e.t !== "wire" && e.t !== "token");
    const under = rest.filter(e => e.under), over = rest.filter(e => !e.under);
    under.forEach(e => draw(e));
    const wg = grp("wires");
    wiresFirst.forEach(e => draw(e, wg));
    over.forEach(e => draw(e));
    (spec.world || []).filter(e => e.t === "token").forEach(e => {
      const w = e.w || Math.max(60, e.label.length * 8.2 + 30);
      const t = grp(e.id, "tok" + (e.k ? " " + e.k : ""));
      el("rect", {x: -w / 2, y: -17, width: w, height: 34, rx: 10, class: "tb-r"}, t);
      el("text", {x: 0, y: 5, "text-anchor": "middle", class: "tb-t"}, t, e.label);
    });

    /* ---------- timeline ---------- */
    const SHOTS = Object.assign({wide: [800, 450, 1600]}, spec.shots || {});
    const CH = spec.chapters.map(c => typeof c === "string" ? {name: c} : c);
    const BEATS = spec.beats;
    const merge = (a, b) => { const o = {show: Object.assign({}, a.show), text: Object.assign({}, a.text), bar: Object.assign({}, a.bar)}; if (b) { Object.assign(o.show, b.show || {}); Object.assign(o.text, b.text || {}); Object.assign(o.bar, b.bar || {}); } return o; };
    let st = merge({}, spec.start), shot = "wide", ins = null, T = 0;
    const R = [], starts = [];
    BEATS.forEach((b, i) => {
      st = merge(st, b.set);
      if (b.shot) shot = b.shot;
      if (b.ins) ins = b.ins;
      b.dur = b.dur || Math.min(17, Math.max(5.5, words(b.cap) / 2.45 + 2));
      R[i] = {st, shot, ins};
      starts[i] = T; T += b.dur;
    });
    const TOTAL = T;
    const camScale = name => name !== "wide" && $("stage").clientWidth < 600 ? 0.8 : 1;
    const vb = name => { const s = SHOTS[name] || SHOTS.wide; const w = s[2] * camScale(name), h = w * 9 / 16; return [s[0] - w / 2, s[1] - h / 2, w, h]; };
    function pathPoint(pts, u) {
      let L = 0; const seg = [];
      for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); L += d; }
      let r = clamp(u, 0, 1) * L;
      for (let i = 0; i < seg.length; i++) { if (r <= seg[i] || i === seg.length - 1) { const k = seg[i] ? r / seg[i] : 0; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k]; } r -= seg[i]; }
      return pts[pts.length - 1];
    }
    const specPts = s => s.at ? [s.at, s.at] : (PATHS[s.p] || [[0, 0], [0, 0]]);

    let t = 0, playing = false, cur = -1, speedI = 1, voice = false, speechDone = true, lastNow = performance.now(), dirty = true, started = false;
    const touched = new Set();
    const style = (e, s) => { if (!e) return; touched.add(e); Object.assign(e.style, s); };
    const richCap = s => esc(s).replace(/`([^`]+)`/g, "<code>$1</code>");
    const fmt = s => { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };
    const beatAt = time => { let i = 0; while (i < BEATS.length - 1 && starts[i + 1] <= time) i++; return i; };

    function enter(i) {
      const b = BEATS[i], S = R[i].st;
      touched.forEach(e => e.removeAttribute("style")); touched.clear();
      W.querySelectorAll(".node").forEach(n => n.classList.remove("lit", "warn", "ghost"));
      W.querySelectorAll(".opt").forEach(o => o.classList.remove("on"));
      const on = Object.assign({}, S.show); (b.show || []).forEach(id => on[id] = true); (b.hide || []).forEach(id => on[id] = false);
      for (const id in on) { const n = $(id); if (n) { if (n.classList.contains("opt")) n.classList.toggle("on", !!on[id]); else n.style.display = on[id] ? "" : "none", touched.add(n); } }
      for (const id in ORIG) { const n = $(id); if (n) n.textContent = id in S.text ? S.text[id] : ORIG[id]; }
      (b.text ? Object.entries(b.text) : []).forEach(([id, v]) => { const n = $(id); if (n) n.textContent = v; });
      BARS.forEach(id => { const m = META[id], n = $(id); const v = id in S.bar ? S.bar[id] : m.v; n.setAttribute("width", (m.w * v).toFixed(1)); n.setAttribute("fill", m.fill); });
      W.querySelectorAll(".chip").forEach(c => c.setAttribute("class", "chip"));
      (b.lit || []).forEach(id => { const n = $(id); if (n) n.classList.add("lit"); });
      (b.warn || []).forEach(id => { const n = $(id); if (n) n.classList.add("warn"); });
      (b.ghost || []).forEach(id => { const n = $(id); if (n) n.classList.add("ghost"); });
      W.querySelectorAll(".wire").forEach(w => w.classList.remove("hot"));
      (b.tok || []).forEach(s => { if (s.p) { const w = $("w-" + s.p); if (w) w.classList.add("hot"); } });
      W.querySelectorAll(".tok").forEach(x => x.classList.remove("on"));
      const ch = CH[b.c];
      $("chTag").textContent = `${b.c + 1}. ${ch.name}`;
      $("capK").textContent = `Chapter ${b.c + 1} of ${CH.length} · ${ch.name}`;
      $("capT").innerHTML = richCap(b.cap);
      const I = R[i].ins || {t: "", l: []};
      $("insT").textContent = I.t;
      $("insB").innerHTML = I.l.map(l => `<div class="ln">${esc(l) || "&nbsp;"}</div>`).join("");
      document.querySelectorAll(".chb").forEach((x, k) => x.setAttribute("aria-current", k === b.c ? "true" : "false"));
      if (playing && voice) speak(b.cap); else speechDone = true;
    }

    const FX = {
      cycle(f, p) { const k = Math.min(f.ids.length - 1, Math.floor(p * (f.ids.length + 0.6))); f.ids.forEach((id, j) => { const n = $(id); if (n) n.classList.toggle("lit", j === k || p > .93); }); },
      seq(f, p) {
        const a = f.a != null ? f.a : 0.1, b = f.b != null ? f.b : 0.85, n = f.ids.length;
        const k = p < a ? -1 : Math.min(n - 1, Math.floor((p - a) / Math.max(0.001, b - a) * n));
        f.ids.forEach((id, j) => { const e = $(id); if (e) e.classList.toggle(f.cls || "lit", f.keep === false ? j === k : j <= k); });
      },
      lit(f, p) { const on = p >= (f.a || 0) && p <= (f.b != null ? f.b : 1); f.ids.forEach(id => { const e = $(id); if (e) e.classList.toggle(f.cls || "lit", on); }); },
      type(f, p) { const e = $(f.id); if (!e) return; const k = clamp((p - (f.a || 0.1)) / ((f.b || 0.6) - (f.a || 0.1)), 0, 1); e.textContent = (f.prefix || "") + f.text.slice(0, Math.round(f.text.length * k)); },
      count(f, p) { const e = $(f.id); if (!e) return; const k = ease(clamp((p - (f.a || 0.1)) / ((f.b || 0.6) - (f.a || 0.1)), 0, 1)); e.textContent = (f.pre || "") + fmtNum(f.from + (f.to - f.from) * k, f.dec, f.sep) + (f.suf || ""); },
      bar(f, p) { const e = $(f.id), m = META[f.id]; if (!e || !m) return; const k = ease(clamp((p - (f.a || 0.1)) / ((f.b || 0.6) - (f.a || 0.1)), 0, 1)); e.setAttribute("width", (m.w * (f.from + (f.to - f.from) * k)).toFixed(1)); if (f.c) e.setAttribute("fill", col(f.c)); },
      reveal(f, p) { const a = f.a != null ? f.a : 0.1, b = f.b != null ? f.b : 0.8, n = f.ids.length; f.ids.forEach((id, j) => { const e = $(id); if (!e) return; const on = p >= a + (b - a) * j / Math.max(1, n); if (e.classList.contains("opt")) e.classList.toggle("on", on); else style(e, {opacity: on ? 1 : 0}); }); },
      cells(f, p) {
        const m = META[f.id]; if (!m) return; const n = m.n;
        const a = f.a != null ? f.a : 0.1, b = f.b != null ? f.b : 0.8, k = clamp((p - a) / (b - a), 0, 1);
        for (let i = 0; i < n; i++) {
          const c = $(`${f.id}-${i}`); let fill = "";
          if (f.mode === "fill") { const upto = Math.floor(k * (f.count != null ? f.count : n)); fill = i < upto ? col(f.c || "db") : ""; if (i === upto - 1 && k < 1 && f.head !== false) fill = col("tok"); }
          else if (f.mode === "one") { if (p >= a) fill = i === f.idx ? col(f.c || "tok") : "var(--st-panel)"; }
          else if (f.mode === "set") { if (p >= a) fill = (f.idx || []).includes(i) ? col(f.c || "tok") : (f.dim ? "var(--st-panel)" : ""); }
          style(c, {fill});
        }
      },
      chips(f, p) {
        const m = META[f.id]; if (!m) return;
        if (f.done) p = 1;
        const rows = f.rows, n = rows.length, span = 0.82, gap = span / n, N = m.n || 8;
        const S = m.S, G = m.G, K = m.K, F = m.F || m.K;
        let kept = 0, drop = 0, stop = false, gateFill = "";
        const set = (i, pos, label, cls, op) => { const c = $(`${f.id}-chip${i}`); if (!c) return; touched.add(c); c.style.opacity = op; c.setAttribute("transform", `translate(${pos[0].toFixed(1)} ${pos[1].toFixed(1)})`); c.lastChild.textContent = label; c.setAttribute("class", "chip" + (cls ? " " + cls : "")); };
        for (let i = n; i < N; i++) set(i, S, "", "", 0);
        rows.forEach(([label, hit], i) => {
          const s0 = 0.03 + i * gap;
          if (stop) { set(i, S, label, "ghost", 0); return; }
          if (p < s0) { set(i, S, label, "", (i === 0 || p >= s0 - gap) ? 1 : 0); return; }
          const a = clamp((p - s0) / (gap * 0.5), 0, 1), c = clamp((p - s0 - gap * 0.5) / (gap * 0.42), 0, 1);
          if (hit === 2) { const u = ease(a); const CUT = f.cut || [G[0] - 70, S[1]]; set(i, lerp(S, CUT, u), u >= 1 ? label + "  ✕" : label, u >= 1 ? "cut" : "", 1); return; }
          let pos, cls = "", op = 1;
          if (a < 1) pos = lerp(S, G, ease(a));
          else { const tgt = hit ? [K[0], K[1] + 4 + (Math.min(kept, 3) - 1.5) * 5] : [F[0], F[1] + 4]; pos = lerp(G, tgt, ease(c)); cls = f.plain ? "" : (hit ? "hit" : "miss"); if (c < 0.4 && !f.plain) gateFill = hit ? col("db") : col("bad"); }
          if (c >= 1) { if (hit) kept++; else drop++; if (!hit && f.fade !== false) op = 1 - 0.9 * clamp((p - s0 - gap * 0.92) / (gap * 0.7), 0, 1); }
          set(i, pos, label, cls, op);
          if ((f.limit && kept >= f.limit) || (f.stopOnMiss && drop >= 1)) stop = true;
        });
        if (stop && f.after && n < N) set(n, S, f.after, "ghost", 1);
        style($(f.id + "-gate"), {fill: gateFill});
        const kl = $(f.id + "-k"), fl = $(f.id + "-f"), cl = $(f.id + "-c");
        if (f.count) {
          const k = clamp(p / (span + 0.03), 0, 1);
          if (cl) cl.textContent = `${f.count.word || "checked"} ${fmtNum(f.count.total * k)} / ${fmtNum(f.count.total)}`;
          if (kl) kl.textContent = `${f.keepWord || "kept"}: ${fmtNum(f.count.hits * k)}`;
          if (fl) fl.textContent = `${f.dropWord || "dropped"}: ${fmtNum((f.count.total - f.count.hits) * k)}`;
        } else {
          if (cl) cl.textContent = f.stackText || `${n} items`;
          if (kl) kl.textContent = f.limit ? `${f.keepWord || "kept"}: ${kept}/${f.limit}` : `${f.keepWord || "kept"}: ${kept}`;
          if (fl) fl.textContent = `${f.dropWord || "dropped"}: ${drop}`;
        }
        if (f.gateLabel) { const gl = $(f.id + "-gl"); if (gl) gl.textContent = f.gateLabel; }
        if (f.stackLabel) { const sl = $(f.id + "-sl"); if (sl) sl.textContent = f.stackLabel; }
      },
      trip(f, p) {
        const node = $(f.token); if (!node) return; node.classList.add("on");
        const [x, y] = pathPoint(PATHS[f.path], ease(clamp(p / 0.94, 0, 1)));
        node.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
        if (f.anchors) {
          let best = null, d = 1e9;
          f.anchors.forEach(([id, [ax, ay]]) => { const dd = Math.hypot(ax - x, ay - y); if (dd < d) { d = dd; best = id; } });
          f.anchors.forEach(([id]) => { const n = $(id); if (n) n.classList.toggle("lit", id === best); });
        }
      },
      pulse(f, p, now) { const k = 0.5 + 0.5 * Math.sin(now / 260); f.ids.forEach(id => style($(id), {opacity: (0.45 + 0.55 * k).toFixed(2)})); }
    };

    function frameAt(time, now) {
      const i = beatAt(time);
      if (i !== cur) { enter(i); cur = i; }
      const b = BEATS[i], lt = time - starts[i], p = clamp(lt / b.dur, 0, 1);
      const a = vb(i > 0 ? R[i - 1].shot : R[i].shot), z = vb(R[i].shot), k = RM ? 1 : ease(clamp(lt / 1.15, 0, 1));
      W.setAttribute("viewBox", a.map((v, j) => (v + (z[j] - v) * k).toFixed(1)).join(" "));
      const byId = {};
      (b.tok || []).forEach(s => (byId[s.k] = byId[s.k] || []).push(s));
      for (const id in byId) {
        const specs = byId[id], node = $(id); if (!node) continue;
        node.classList.toggle("on", specs.some(s => !s.show || (p >= s.show[0] && p <= s.show[1])));
        const s = specs.find(x => x.w && p >= x.w[0] && p <= x.w[1]) || specs.filter(x => !x.w || p > x.w[1]).pop() || specs[0];
        const w = s.w || [0.12, 0.72];
        const u = s.at ? 1 : ease(clamp((p - w[0]) / (w[1] - w[0]), 0, 1));
        const [x, y] = pathPoint(specPts(s), s.rev ? 1 - u : u);
        node.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
      }
      const lines = $("insB").children, I = R[i].ins;
      if (I) {
        const n = lines.length, show = I.all ? n : Math.max(1, Math.ceil(n * clamp(p / 0.5, 0, 1)));
        for (let j = 0; j < n; j++) lines[j].classList.toggle("show", j < show);
        if (I === b.ins && I.hl) I.hl.forEach(([pp, ln, cls]) => { if (lines[ln]) lines[ln].classList.toggle(cls || "hl", p >= pp); });
      }
      const pp = RM ? Math.max(p, 0.999) : p;
      (b.fx || []).forEach(f => { const fn = FX[f.f]; if (fn) fn(f, f.f === "trip" ? p : pp, now || 0); });
      $("scrub").value = Math.round(time / TOTAL * 1000);
      $("time").textContent = `${fmt(time)} / ${fmt(TOTAL)}`;
    }

    function speak(text) {
      try {
        if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) { speechDone = true; return; }
        speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(String(text).replace(/`/g, "").replace(/[“”]/g, "\"").replace(/’/g, "'").replace(/×/g, " times").replace(/~/g, "about "));
        u.rate = SPEEDS[speedI];
        speechDone = false;
        const fin = () => { speechDone = true; };
        u.onend = fin; u.onerror = fin;
        setTimeout(fin, (words(text) / 2 * 1000) / SPEEDS[speedI] + 5000);
        speechSynthesis.speak(u);
      } catch (e) { speechDone = true; }
    }
    const stopSpeech = () => { try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) {} speechDone = true; };
    const animated = () => BEATS[cur] && (BEATS[cur].fx || []).some(f => f.f === "pulse");
    function loop(now) {
      const dt = Math.min(0.1, (now - lastNow) / 1000); lastNow = now;
      if (playing) {
        const i = beatAt(t), end = starts[i] + BEATS[i].dur;
        let nt = t + dt * SPEEDS[speedI];
        if (voice && !speechDone && nt >= end - 0.04) nt = end - 0.04;
        t = Math.min(TOTAL, nt);
        if (t >= TOTAL) { playing = false; setPlayUI(); }
        frameAt(t, now);
      } else if (dirty || animated()) { frameAt(t, now); dirty = false; }
      requestAnimationFrame(loop);
    }
    function setPlayUI() {
      $("playIco").innerHTML = playing ? '<path d="M6.5 4.5h4v15h-4zm7 0h4v15h-4z"/>' : '<path d="M7 4.5v15l12.5-7.5z"/>';
      $("playLbl").textContent = playing ? "Pause" : (t >= TOTAL - 0.01 ? "Replay" : "Play");
      $("play").setAttribute("aria-label", playing ? "Pause" : "Play");
      $("bigPlay").hidden = playing || (started && t < TOTAL - 0.01);
      $("bigPlayLbl").textContent = t >= TOTAL - 0.01 ? "Watch again" : "Play the walkthrough";
    }
    function play() { if (t >= TOTAL - 0.01) { t = 0; cur = -1; } playing = true; started = true; setPlayUI(); if (voice) cur = -1; }
    function pause() { playing = false; stopSpeech(); setPlayUI(); dirty = true; }
    function seek(time) { t = clamp(time, 0, TOTAL - 0.001); cur = -1; stopSpeech(); dirty = true; frameAt(t, performance.now()); setPlayUI(); }
    function step(d) { const i = beatAt(t); const j = clamp(i + d, 0, BEATS.length - 1); started = true; seek(starts[j] + (playing ? 0 : BEATS[j].dur * 0.999)); }

    const nav = $("chapters");
    CH.forEach((c, k) => {
      const first = BEATS.findIndex(b => b.c === k); if (first < 0) return;
      const last = BEATS.length - 1 - [...BEATS].reverse().findIndex(b => b.c === k);
      const bt = document.createElement("button");
      bt.className = "chb"; bt.type = "button";
      bt.innerHTML = `<span class="n">${String(k + 1).padStart(2, "0")}</span><span>${esc(c.name)}</span><span class="d">${fmt(starts[last] + BEATS[last].dur - starts[first])}</span>`;
      bt.addEventListener("click", () => { started = true; seek(starts[first]); if (!playing) play(); });
      nav.appendChild(bt);
      const tick = document.createElement("i"); tick.style.left = (starts[first] / TOTAL * 100) + "%"; $("ticks").appendChild(tick);
    });
    $("play").addEventListener("click", () => playing ? pause() : play());
    $("bigPlay").addEventListener("click", play);
    $("prev").addEventListener("click", () => step(-1));
    $("next").addEventListener("click", () => step(1));
    $("scrub").addEventListener("input", e => { started = true; seek(e.target.value / 1000 * TOTAL); });
    $("speed").addEventListener("click", () => { speedI = (speedI + 1) % SPEEDS.length; $("speedLbl").textContent = SPEEDS[speedI] + "×"; });
    $("voice").addEventListener("click", () => { voice = !voice; $("voice").setAttribute("aria-pressed", voice ? "true" : "false"); if (voice && playing) speak(BEATS[beatAt(t)].cap); if (!voice) stopSpeech(); });
    document.addEventListener("keydown", e => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const tag = (e.target.tagName || "").toLowerCase();
      if (e.key === " " && tag !== "button" && tag !== "input") { e.preventDefault(); playing ? pause() : play(); }
      else if (e.key === "ArrowRight" && tag !== "input") { e.preventDefault(); step(1); }
      else if (e.key === "ArrowLeft" && tag !== "input") { e.preventDefault(); step(-1); }
      else if (e.key === "v" || e.key === "V") $("voice").click();
    });
    window.addEventListener("resize", () => { dirty = true; });
    t = BEATS[0].dur * 0.99; frameAt(t, performance.now()); t = 0; cur = -1; dirty = false;
    setPlayUI();
    requestAnimationFrame(loop);
    window.__player = {seek, beats: BEATS.length, starts, total: TOTAL};
  }

  window.Player = {run};
})();
