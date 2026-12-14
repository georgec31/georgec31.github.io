/* The newspaper on the chest: crosswords.
   Three sections: George's crosswords (text in books.js, SITE.newspaper; a link like [#5](crossword:standard-5)
   opens crosswords/standard-5.js in the solver), Upload and solve, and Make.
   The puzzle data format is described in crosswords/FORMAT.md. */
(() => {
const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]);
const clueHTML = s => esc(s).replace(/&lt;(\/?)i&gt;/g, "<$1i>");          // <i>…</i> is the only markup allowed in clues
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
};

/* ---------- loading puzzle files ---------- */
let pendingLoad = null;
window.CROSSWORD = data => { if (pendingLoad) { pendingLoad(data); pendingLoad = null; } };
function loadPuzzle(id) {
  if (!/^[a-z0-9-]+$/.test(id)) return Promise.reject(new Error("bad id"));
  return new Promise((resolve, reject) => {
    pendingLoad = resolve;
    const s = document.createElement("script");
    s.src = `crosswords/${id}.js`;
    s.onerror = () => { pendingLoad = null; reject(new Error(`crosswords/${id}.js not found`)); };
    s.onload = () => s.remove();
    document.body.appendChild(s);
  });
}

/* ---------- grid analysis: numbering, words, linked clues ---------- */
function analyse(p) {
  const rows = p.grid, R = rows.length, C = rows[0].length;
  const bars = new Set((p.bars || []).map(b => b.join(",")));
  const open = (r, c) => r >= 0 && c >= 0 && r < R && c < C && rows[r][c] !== "#";
  const barL = (r, c) => bars.has(`${r},${c},l`), barT = (r, c) => bars.has(`${r},${c},t`);
  const num = {}, words = [];
  let n = 0;
  for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
    if (!open(r, c)) continue;
    const a = (!open(r, c - 1) || barL(r, c)) && open(r, c + 1) && !barL(r, c + 1);
    const d = (!open(r - 1, c) || barT(r, c)) && open(r + 1, c) && !barT(r + 1, c);
    if (!a && !d) continue;
    num[r * C + c] = ++n;
    if (a) { const cells = [r * C + c]; for (let k = c + 1; open(r, k) && !barL(r, k); k++) cells.push(r * C + k); words.push({ dir: "across", n, cells }); }
    if (d) { const cells = [r * C + c]; for (let k = r + 1; open(k, c) && !barT(k, c); k++) cells.push(k * C + c); words.push({ dir: "down", n, cells }); }
  }
  const find = (dir, n) => words.find(w => w.dir === dir && w.n === n);
  for (const dir of ["across", "down"]) for (const cl of p[dir] || []) {
    const w = find(dir, +cl.n);
    if (!w) continue;
    Object.assign(w, { clue: cl.clue || "", enumeration: cl.enum || "", label: cl.label || "" });
    if (cl.label) {                                                       // linked clue, e.g. "15/19" or "4 and 5"
      const parts = (cl.label.match(/\d+/g) || []).map(Number);
      const group = parts.map((pn, k) => k === 0 ? w : (find(dir, pn) || find(dir === "across" ? "down" : "across", pn))).filter(Boolean);
      group.forEach(g => g.group = group);
    }
  }
  words.forEach(w => { w.clue ??= ""; w.enumeration ??= ""; w.group ??= [w]; });
  const flat = rows.join("");
  const solution = /[A-Z]/i.test(flat) && !flat.includes(".") ? flat.toUpperCase() : null;
  return { R, C, rows, bars: p.bars || [], open: i => rows[Math.floor(i / C)][i % C] !== "#", num, words,
    wordAt: (i, dir) => words.find(w => w.dir === dir && w.cells.includes(i)), solution };
}
const enumOf = w => w.enumeration || (w.group.length > 1 ? w.group.map(g => g.cells.length).join(",") : String(w.cells.length));

/* ---------- the interactive board (used by the solver and the maker) ---------- */
function Board(el, a, o) {
  // o: { get(i), set(i, ch), cls(i) -> extra class, onChange(), onSelect(word), blockClick(i) (maker step 1) }
  el.className = "xwgrid";
  el.style.gridTemplateColumns = `repeat(${a.C}, minmax(0, 1fr))`;
  el.style.gridTemplateRows = `repeat(${a.R}, minmax(0, 1fr))`;
  el.style.aspectRatio = `${a.C} / ${a.R}`;
  el.style.setProperty("--n", Math.max(a.C, a.R));
  const barSet = new Set(a.bars.map(b => b.join(",")));
  el.innerHTML = a.rows.join("").split("").map((ch, i) => {
    const r = Math.floor(i / a.C), c = i % a.C;
    const b = (barSet.has(`${r},${c},l`) ? " bl" : "") + (barSet.has(`${r},${c},t`) ? " bt" : "");
    return ch === "#" ? `<div class="k" data-i="${i}"></div>` : `<div class="c${b}" data-i="${i}">${a.num[i] ? `<i>${a.num[i]}</i>` : ""}<span></span></div>`;
  }).join("");
  const key = document.createElement("input");
  Object.assign(key, { className: "xwkey", autocomplete: "off", autocapitalize: "characters", spellcheck: false });
  key.setAttribute("aria-label", "Type a letter");
  el.after(key);
  const first = a.words.find(w => w.dir === "across") || a.words[0];
  let cur = first ? first.cells[0] : 0, dir = first ? first.dir : "across";
  const wordNow = () => a.wordAt(cur, dir) || a.wordAt(cur, dir = dir === "across" ? "down" : "across");
  function draw() {
    const w = wordNow(), still = !!o.blockClick, inWord = new Set(w && !still ? w.group.flatMap(g => g.cells) : []);
    for (const cell of el.children) {
      const i = +cell.dataset.i;
      if (cell.classList.contains("k")) continue;
      cell.lastChild.textContent = o.get(i) || "";
      cell.className = cell.className.replace(/\s(w|on|bad|rev)\b/g, "") + (inWord.has(i) ? " w" : "") + (i === cur && !still ? " on" : "") + (o.cls ? o.cls(i) : "");
    }
    if (w && o.onSelect) o.onSelect(w);
  }
  const step = d => { const w = wordNow(), k = w.cells.indexOf(cur) + d; if (k >= 0 && k < w.cells.length) cur = w.cells[k]; };
  function move(dr, dc) {
    let r = Math.floor(cur / a.C) + dr, c = cur % a.C + dc;
    while (r >= 0 && c >= 0 && r < a.R && c < a.C) { if (a.open(r * a.C + c)) { cur = r * a.C + c; return; } r += dr; c += dc; }
  }
  function nextWord(back) {
    const list = a.words.filter(w => w.group[0] === w), w = wordNow().group[0];
    const k = list.indexOf(w), nw = list[(k + (back ? -1 : 1) + list.length) % list.length];
    dir = nw.dir; cur = nw.cells.find(i => !o.get(i)) ?? nw.cells[0];
  }
  function type(ch) {
    o.set(cur, ch);
    const w = wordNow(), k = w.cells.indexOf(cur);
    if (k < w.cells.length - 1) cur = w.cells[k + 1];
    else { const g = w.group, gi = g.indexOf(w); if (gi < g.length - 1) { dir = g[gi + 1].dir; cur = g[gi + 1].cells[0]; } }
    draw(); o.onChange && o.onChange();
  }
  el.addEventListener("click", e => {
    const cell = e.target.closest("[data-i]"); if (!cell) return;
    const i = +cell.dataset.i;
    if (o.blockClick) { o.blockClick(i); return; }
    if (cell.classList.contains("k")) return;
    if (i === cur) { const d = dir === "across" ? "down" : "across"; if (a.wordAt(i, d)) dir = d; }
    else { cur = i; if (!a.wordAt(i, dir)) dir = dir === "across" ? "down" : "across"; }
    draw(); key.focus({ preventScroll: true });
  });
  key.addEventListener("input", () => { const v = key.value.replace(/[^a-z]/gi, "").slice(-1).toUpperCase(); key.value = ""; if (v) type(v); });
  key.addEventListener("keydown", e => {
    const k = e.key;
    if (k === "Backspace" || k === "Delete") {
      e.preventDefault();
      if (!o.get(cur) && k === "Backspace") step(-1);
      o.set(cur, ""); draw(); o.onChange && o.onChange();
    } else if (k.startsWith("Arrow")) {
      e.preventDefault();
      const d = k === "ArrowRight" || k === "ArrowLeft" ? "across" : "down";
      if (dir !== d && a.wordAt(cur, d)) dir = d;
      else move(k === "ArrowDown" ? 1 : k === "ArrowUp" ? -1 : 0, k === "ArrowRight" ? 1 : k === "ArrowLeft" ? -1 : 0);
      draw();
    } else if (k === " ") { e.preventDefault(); const d = dir === "across" ? "down" : "across"; if (a.wordAt(cur, d)) dir = d; draw(); }
    else if (k === "Tab" || k === "Enter") { e.preventDefault(); nextWord(e.shiftKey); draw(); }
    else if (k === "Escape") { key.blur(); }
  });
  draw();
  return {
    draw, focus: () => key.focus({ preventScroll: true }), word: wordNow,
    select(w) { dir = w.dir; cur = w.cells.find(i => !o.get(i)) ?? w.cells[0]; draw(); key.focus({ preventScroll: true }); },
  };
}

/* ---------- the newspaper card ---------- */
const body = () => $("xwBody");
let section = "george", back = null;
function setSection(s) {
  section = s; back = null;
  document.querySelector(".xwtabs").hidden = false;
  document.querySelectorAll("[data-xw]").forEach(b => b.classList.toggle("on", b.dataset.xw === s));
  ({ george: showGeorge, upload: showUpload, make: showMake })[s]();
}
document.querySelectorAll("[data-xw]").forEach(b => b.addEventListener("click", () => setSection(b.dataset.xw)));
function showMenu() {
  section = null;
  document.querySelector(".xwtabs").hidden = true;
  body().innerHTML = `<div class="xwmenu">${[["george", "George's crosswords"], ["upload", "Upload and solve"], ["make", "Make"]]
    .map(([k, t]) => `<button class="xwbig" data-go="${k}">${t}</button>`).join("")}</div>
    <p class="xwnote">Not tested thoroughly, please report any bugs</p>`;
  body().querySelectorAll("[data-go]").forEach(b => b.onclick = () => setSection(b.dataset.go));
}
window.openCrosswords = () => { showMenu(); showOverlay($("newsCard")); };

/* George's crosswords: the markup text from books.js */
function showGeorge() {
  body().innerHTML = `<div class="newsbody">${parseMarkup(SITE.newspaper || "").map(b => {
    const el = makeEl(b, SPLITTABLE[b.type] ? tokenize(b.text) : null); return el ? el.outerHTML : ""; }).join("")}</div>`;
  body().querySelectorAll('a[href^="crossword:"]').forEach(a => a.addEventListener("click", async e => {
    e.preventDefault();
    try { const p = await loadPuzzle(a.getAttribute("href").slice(10)); showSolver(p, showGeorge); }
    catch (err) { a.insertAdjacentHTML("afterend", ` <em>(${esc(err.message)})</em>`); }
  }));
}

/* ---------- solver ---------- */
function showSolver(p, goBack) {
  const a = analyse(p), id = "xw:" + (p.id || "upload-" + hashOf(JSON.stringify(p.grid) + JSON.stringify(p.across)));
  const saved = store.get(id, {}), fill = saved.fill || {}, marks = saved.marks || {};
  const save = () => store.set(id, { fill, marks });
  const hasSol = !!a.solution;
  body().innerHTML = `
    <div class="xwtop"><button class="sq" id="xwBack">&lt; Back</button>
      <h2>${esc(p.title || "Crossword")}</h2><span class="muted">${esc(p.setter || "")}</span></div>
    ${p.notes ? `<p class="muted xwnotes">${esc(p.notes)}</p>` : ""}
    <div class="xwsolve">
      <div class="xwleft">
        <div class="xwbar" id="xwBar"></div>
        <div id="xwGrid"></div>
        <div class="xwtools">
          ${hasSol ? `<button class="sq" data-t="checkW">Check word</button><button class="sq" data-t="checkA">Check all</button>
          <button class="sq" data-t="revW">Reveal word</button><button class="sq" data-t="revA">Reveal all</button>` : ""}
          <button class="sq" data-t="clearW">Clear word</button><button class="sq" data-t="clearA">Clear all</button>
        </div>
      </div>
      <div class="xwclues"><section><h3>Across</h3><ol id="xwA"></ol></section><section><h3>Down</h3><ol id="xwD"></ol></section></div>
    </div>`;
  $("xwBack").onclick = goBack;
  const li = w => `<li data-dir="${w.dir}" data-n="${w.n}"><b>${esc(w.label || w.n)}</b><span>${clueHTML(w.clue)}${w.clue && !/^see \d/i.test(w.clue) ? ` <span class="muted">(${esc(enumOf(w))})</span>` : ""}</span></li>`;
  $("xwA").innerHTML = a.words.filter(w => w.dir === "across").map(li).join("");
  $("xwD").innerHTML = a.words.filter(w => w.dir === "down").map(li).join("");
  const board = Board($("xwGrid"), a, {
    get: i => fill[i] || "",
    set: (i, ch) => { if (ch) fill[i] = ch; else delete fill[i]; delete marks[i]; save(); },
    cls: i => marks[i] === "bad" ? " bad" : marks[i] === "rev" ? " rev" : "",
    onSelect(w) {
      const head = w.group[0];
      const lead = head.clue && !/^see \d/i.test(head.clue) ? head : w;
      $("xwBar").innerHTML = `<b>${esc(lead.label || lead.n)} ${lead.dir === "across" ? "Across" : "Down"}</b> <span>${clueHTML(lead.clue)} (${esc(enumOf(lead))})</span>`;
      document.querySelectorAll(".xwclues li").forEach(el => {
        const ww = a.words.find(x => x.dir === el.dataset.dir && x.n == el.dataset.n);
        el.classList.toggle("on", w.group.includes(ww));
        el.classList.toggle("done", ww.cells.every(i => fill[i]));
      });
    },
  });
  document.querySelector(".xwclues").addEventListener("click", e => {
    const el = e.target.closest("li"); if (!el) return;
    board.select(a.words.find(x => x.dir === el.dataset.dir && x.n == el.dataset.n));
  });
  const cellsOf = all => all ? a.words.flatMap(w => w.cells) : board.word().group.flatMap(g => g.cells);
  let armed = null;
  document.querySelector(".xwtools").addEventListener("click", e => {
    const t = e.target.dataset.t; if (!t) return;
    if ((t === "revA" || t === "clearA") && armed !== t) {               // the big ones need a second click
      armed = t; const old = e.target.textContent; e.target.textContent = "Sure? Click again";
      setTimeout(() => { armed = null; e.target.textContent = old; }, 3000); return;
    }
    armed = null;
    const cells = cellsOf(t.endsWith("A"));
    for (const i of cells) {
      if (t.startsWith("check") && fill[i] && fill[i] !== a.solution[i]) marks[i] = "bad";
      if (t.startsWith("rev") && fill[i] !== a.solution[i]) { fill[i] = a.solution[i]; marks[i] = "rev"; }
      if (t.startsWith("clear")) { delete fill[i]; delete marks[i]; }
    }
    if (t === "revA" || t === "clearA") e.target.textContent = t === "revA" ? "Reveal all" : "Clear all";
    save(); board.draw();
    if (t.startsWith("check") && hasSol && a.words.every(w => w.cells.every(i => fill[i] === a.solution[i])))
      $("xwBar").innerHTML = "<b>Solved!</b>";
  });
  board.focus();
}
function hashOf(s) { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); }

/* ---------- upload and solve ---------- */
const PROMPT = `You are transcribing a crossword puzzle from the attached image into JSON, so that it can be solved on a website.

Output ONLY one JSON object, in a single code block, in exactly this shape:

{
  "title": "Name of the puzzle, if printed (otherwise a short description)",
  "setter": "Setter's name or pseudonym, if printed, otherwise \\"\\"",
  "grid": [
    "....#....#.....",
    "..."
  ],
  "bars": [],
  "across": [
    { "n": 1, "clue": "Clue text exactly as printed", "enum": "4,7" }
  ],
  "down": [
    { "n": 2, "clue": "Clue text exactly as printed", "enum": "5" }
  ],
  "notes": ""
}

Rules for "grid":
- One string per row, top row first. Every string has the same length (the number of columns).
- "#" is a black (blocked) square. "." is a white square.
- If the image also shows a completed solution grid, put the solution letters (A–Z, capitals) in place of "." for every white square. Only do this if EVERY white square's letter is visible; otherwise use "." everywhere.
- Do not write numbers in the grid. The website numbers the squares itself in the standard way: a white square gets the next number if it starts an across answer (no white square, or a bar, to its left and a white square to its right) or a down answer (no white square, or a bar, above it and a white square below it), counting left to right along each row, top row first.

Rules for "bars" (only for barred grids, where thick lines separate answers instead of black squares):
- Each bar is [row, column, side] with row and column counted from 0 at the top-left; side is "l" for a thick line on the LEFT edge of that square, or "t" for one on its TOP edge. Leave the list empty if there are no bars.

Rules for clues:
- "n" is the clue number as printed. "clue" is the clue text exactly as printed, keeping punctuation, quotation marks and capitals, but WITHOUT the number in front and WITHOUT the answer length in brackets at the end.
- "enum" is the answer length from the brackets, exactly as printed, without the brackets: e.g. "7", "4,3", "5-4", "2,3,4". Use "" if none is printed.
- Write italic words as <i>like this</i>. Use no other markup.
- Linked clues: if a clue is printed as "15/19" or "15, 19" or "4 and 5", give it "n": 15 (the first number) and add "label": "15/19" (as printed). If a clue says just "See 15", include it as printed, with "enum": "".
- Keep everything else (asterisks, blanks like ___, question marks) exactly as printed.

Before answering, check your work, and fix the grid if anything disagrees:
1. Number the grid yourself with the rule above. The numbers must match the numbers printed in the image's grid, and every printed across and down clue must start at a square with its number.
2. For every clue, the number of white squares in its answer must equal the total of its "enum" (e.g. "4,3" means 7 squares; for linked clues, the total covers all the linked parts).
3. Count the columns and rows again, and check that every row string has the same length.

Use "notes" for anything you were unsure about (e.g. a smudged clue or a square you couldn't read); otherwise leave it as "".`;

function parsePuzzle(text) {
  let t = text.trim().replace(/^```(?:json)?/i, "").replace(/```$/, "").trim();
  const s = t.indexOf("{"), e = t.lastIndexOf("}");
  if (s < 0 || e < 0) throw new Error("No JSON object found.");
  let p;
  try { p = JSON.parse(t.slice(s, e + 1)); } catch (err) { throw new Error("That isn't valid JSON: " + err.message); }
  const errs = [];
  if (!Array.isArray(p.grid) || !p.grid.length) errs.push("“grid” must be a list of row strings.");
  else {
    p.grid = p.grid.map(r => String(r).replace(/\s/g, "").toUpperCase());
    const w = p.grid[0].length;
    p.grid.forEach((r, i) => { if (r.length !== w) errs.push(`Row ${i + 1} has ${r.length} squares, but row 1 has ${w}.`);
      if (/[^A-Z.#]/.test(r)) errs.push(`Row ${i + 1} contains characters other than letters, "." and "#".`); });
  }
  for (const d of ["across", "down"]) if (!Array.isArray(p[d])) errs.push(`“${d}” must be a list of clues.`);
  if (errs.length) throw new Error(errs.join(" "));
  const a = analyse(p), warn = [];
  for (const d of ["across", "down"]) for (const cl of p[d]) {
    const w = a.words.find(x => x.dir === d && x.n === +cl.n);
    if (!w) { warn.push(`${cl.n} ${d}: the grid has no ${d} answer starting at a square numbered ${cl.n}.`); continue; }
    const tot = (cl.enum || "").match(/\d+/g)?.reduce((s, x) => s + +x, 0);
    const len = w.group.reduce((s, g) => s + g.cells.length, 0);
    if (tot && tot !== len) warn.push(`${cl.n} ${d}: the length says ${tot} but the grid has ${len} squares.`);
  }
  for (const w of a.words) if (!(p[w.dir] || []).some(cl => +cl.n === w.n)) warn.push(`${w.n} ${w.dir}: in the grid but has no clue.`);
  return { p, warn };
}
function showUpload() {
  const uploads = store.get("xw:uploads", []);
  body().innerHTML = `
    <div class="xwcols">
      <section>
        <h3>1. Ask an AI to read the crossword</h3>
        <p>Give an AI model that can read images (Claude, for example) a photo or screenshot of the crossword, together with this prompt:</p>
        <button class="sq" id="xwCopy">Copy the prompt</button>
        <details><summary>Show the prompt</summary><pre class="xwprompt">${esc(PROMPT)}</pre></details>
      </section>
      <section>
        <h3>2. Paste its answer here</h3>
        <textarea id="xwPaste" spellcheck="false" placeholder="Paste the JSON the AI gave you"></textarea>
        <div class="row"><button class="sq" id="xwGo">Solve</button><span id="xwMsg" class="muted small"></span></div>
        <div id="xwWarn"></div>
        ${uploads.length ? `<h3>Your uploads</h3><ul class="xwlist">${uploads.map((u, k) =>
          `<li><a href="#" data-k="${k}">${esc(u.title || "Crossword")}</a> <button class="link" data-del="${k}">remove</button></li>`).join("")}</ul>` : ""}
      </section>
    </div>`;
  $("xwCopy").onclick = async () => {
    try { await navigator.clipboard.writeText(PROMPT); $("xwCopy").textContent = "Copied"; }
    catch (e) { body().querySelector("details").open = true; $("xwCopy").textContent = "Copy it from below"; }
  };
  const solve = (p) => showSolver(p, showUpload);
  $("xwGo").onclick = () => {
    $("xwWarn").innerHTML = ""; $("xwMsg").textContent = "";
    try {
      const { p, warn } = parsePuzzle($("xwPaste").value);
      const list = store.get("xw:uploads", []).filter(u => JSON.stringify(u.grid) !== JSON.stringify(p.grid));
      list.unshift(p); store.set("xw:uploads", list.slice(0, 20));
      if (warn.length) {
        $("xwWarn").innerHTML = `<p><b>Some of it doesn't add up</b>, so the AI may have misread the grid:</p><ul>${warn.slice(0, 12).map(w => `<li>${esc(w)}</li>`).join("")}</ul>
          <button class="sq" id="xwAnyway">Solve it anyway</button>`;
        $("xwAnyway").onclick = () => solve(p);
      } else solve(p);
    } catch (err) { $("xwMsg").textContent = err.message; }
  };
  body().querySelectorAll("[data-k]").forEach(el => el.onclick = e => { e.preventDefault(); solve(store.get("xw:uploads", [])[+el.dataset.k]); });
  body().querySelectorAll("[data-del]").forEach(el => el.onclick = () => {
    const list = store.get("xw:uploads", []); list.splice(+el.dataset.del, 1); store.set("xw:uploads", list); showUpload(); });
}

/* ---------- make ---------- */
const TEMPLATES = [   // blank patterns of some of George's grids
  { grid: [".....#.........", ".#.#.#.#.#.#.#.", ".........#.....", ".#.#.#.#.#.#.#.", ".......#.......", ".###.#.#.#.#.##", "......#........", ".#.###.#.###.#.", "........#......", "##.#.#.#.#.###.", ".......#.......", ".#.#.#.#.#.#.#.", ".....#.........", ".#.#.#.#.#.#.#.", ".........#....."] },
  { grid: ["......#........", ".#.#.###.#.#.#.", "......#........", ".#.#.#.#.#.#.#.", "....#.....#....", ".#.#.#.#.#.#.#.", "............###", ".#.#.#.#.#.#.#.", "###............", ".#.#.#.#.#.#.#.", "....#.....#....", ".#.#.#.#.#.#.#.", "........#......", ".#.#.#.###.#.#.", "........#......"] },
  { grid: [".......#.......", ".#.#.#.#.#.#.#.", ".........#.....", ".#.#.#.#.#.#.#.", "#......#.......", ".#.#.#.###.###.", "....#..........", ".#.#.#.#.#.#.#.", "..........#....", ".###.###.#.#.#.", ".......#......#", ".#.#.#.#.#.#.#.", ".....#.........", ".#.#.#.#.#.#.#.", ".......#......."] },
  { grid: ["...........###.", ".#.#.#.#.#.#.#.", ".........#.....", ".#.#.#.#.#.#.#.", "......#........", ".###.###.###.#.", "......#........", "##.#.#.#.#.#.##", "........#......", ".#.###.###.###.", "........#......", ".#.#.#.#.#.#.#.", ".....#.........", ".#.#.#.#.#.#.#.", ".###..........."] },
  { grid: ["......###....", ".#.#.#.#.#.#.", ".........#...", ".#.#.#.#.#.#.", "#............", ".###.#.#.#.#.", "......#......", ".#.#.#.#.###.", "............#", ".#.#.#.#.#.#.", "...#.........", ".#.#.#.#.#.#.", "....###......"] },
  { grid: ["#..........##", "##.#.#.#.#.#.", ".......#.....", ".#.#.#.#.#.#.", "....#........", ".#.#.#.#.###.", "......#......", ".###.#.#.#.#.", "........#....", ".#.#.#.#.#.#.", ".....#.......", ".#.#.#.#.#.##", "##..........#"] },
];
const blank = n => Array.from({ length: n }, () => ".".repeat(n));
let mk = store.get("xw:make", null) || { step: 1, grid: TEMPLATES[0].grid, letters: {}, clues: {}, enums: {}, title: "", setter: "", sym: true };
const saveMk = () => store.set("xw:make", mk);
const mkPuzzle = () => {
  const a = analyse({ grid: mk.grid });
  const g = mk.grid.map((row, r) => row.split("").map((ch, c) => ch === "#" ? "#" : (mk.letters[r * row.length + c] || ".")).join(""));
  const cl = d => a.words.filter(w => w.dir === d).map(w => ({ n: w.n, clue: mk.clues[d[0] + w.n] || "", enum: mk.enums[d[0] + w.n] || String(w.cells.length) }));
  return { title: mk.title || "Crossword", setter: mk.setter || "", grid: g, across: cl("across"), down: cl("down") };
};
function showMake() {
  const steps = ["Grid", "Entries", "Clues"];
  body().innerHTML = `<div class="xwsteps">${steps.map((s, k) => `<button class="sq${mk.step === k + 1 ? " on" : ""}" data-step="${k + 1}">${k + 1}. ${s}</button>`).join("")}</div><div id="xwStep"></div>`;
  body().querySelectorAll("[data-step]").forEach(b => b.onclick = () => { mk.step = +b.dataset.step; saveMk(); showMake(); });
  [makeGrid, makeEntries, makeClues][mk.step - 1]($("xwStep"));
}
function makeGrid(el) {
  el.innerHTML = `
    <div class="xwsolve">
      <div class="xwleft"><div id="xwGrid"></div>
        <p class="muted small">Click squares to black them out or open them up.</p></div>
      <div>
        <h3>Start from</h3>
        <div class="xwtemplates">${TEMPLATES.map((t, k) => `<button class="tpl" data-tpl="${k}" aria-label="Template ${k + 1}">${miniGrid(t.grid)}</button>`).join("")}</div>
        <div class="row">Blank: ${[15, 13, 11, 9, 7].map(n => `<button class="sq" data-blank="${n}">${n}×${n}</button>`).join("")}</div>
        <label class="row"><input type="checkbox" id="xwSym" ${mk.sym ? "checked" : ""}> Keep it symmetrical (as in most British crosswords)</label>
        <p class="muted small">Changing the grid keeps any letters you've typed in squares that stay white.</p>
        <button class="sq" id="xwNext">Next: entries &gt;</button>
      </div>
    </div>`;
  const a = analyse({ grid: mk.grid });
  Board($("xwGrid"), a, { get: i => mk.letters[i] || "", set() {}, blockClick(i) {
    const C = mk.grid[0].length, R = mk.grid.length, rows = mk.grid.map(r => r.split(""));
    const flip = (k) => { const r = Math.floor(k / C), c = k % C; rows[r][c] = rows[r][c] === "#" ? "." : "#"; };
    flip(i); const j = R * C - 1 - i; if (mk.sym && j !== i) { const r = Math.floor(i / C), c = i % C, r2 = Math.floor(j / C), c2 = j % C; rows[r2][c2] = rows[r][c]; }
    mk.grid = rows.map(r => r.join("")); saveMk(); makeGrid(el);
  } });
  el.querySelectorAll("[data-tpl]").forEach(b => b.onclick = () => { mk.grid = TEMPLATES[+b.dataset.tpl].grid.slice(); saveMk(); makeGrid(el); });
  el.querySelectorAll("[data-blank]").forEach(b => b.onclick = () => { mk.grid = blank(+b.dataset.blank); saveMk(); makeGrid(el); });
  $("xwSym").onchange = e => { mk.sym = e.target.checked; saveMk(); };
  $("xwNext").onclick = () => { mk.step = 2; saveMk(); showMake(); };
}
function miniGrid(g) {
  const C = g[0].length;
  return `<span class="mini" style="grid-template-columns:repeat(${C},1fr)">${g.join("").split("").map(ch => `<b class="${ch === "#" ? "k" : ""}"></b>`).join("")}</span>`;
}
function makeEntries(el) {
  const a = analyse({ grid: mk.grid });
  el.innerHTML = `
    <div class="xwsolve">
      <div class="xwleft"><div class="xwbar" id="xwBar"></div><div id="xwGrid"></div>
        <p class="muted small">Type your answers into the grid. Click a square twice, or press space, to switch direction; Tab moves to the next answer.</p></div>
      <div><div class="xwclues"><section><h3>Across</h3><ol id="xwA"></ol></section><section><h3>Down</h3><ol id="xwD"></ol></section></div>
        <button class="sq" id="xwNext">Next: clues &gt;</button></div>
    </div>`;
  const pattern = w => w.cells.map(i => mk.letters[i] || "·").join("");
  const lists = () => {
    for (const [d, id] of [["across", "xwA"], ["down", "xwD"]])
      $(id).innerHTML = a.words.filter(w => w.dir === d).map(w => `<li data-dir="${d}" data-n="${w.n}"><b>${w.n}</b><span class="pat">${pattern(w)}</span></li>`).join("");
  };
  lists();
  const board = Board($("xwGrid"), a, {
    get: i => mk.letters[i] || "",
    set: (i, ch) => { if (ch) mk.letters[i] = ch; else delete mk.letters[i]; saveMk(); },
    onChange: lists,
    onSelect: w => { $("xwBar").innerHTML = `<b>${w.n} ${w.dir === "across" ? "Across" : "Down"}</b> <span class="pat">${pattern(w)}</span> (${w.cells.length})`;
      document.querySelectorAll(".xwclues li").forEach(li => li.classList.toggle("on", li.dataset.dir === w.dir && li.dataset.n == w.n)); },
  });
  el.querySelector(".xwclues").addEventListener("click", e => { const li = e.target.closest("li"); if (li) board.select(a.words.find(x => x.dir === li.dataset.dir && x.n == li.dataset.n)); });
  $("xwNext").onclick = () => { mk.step = 3; saveMk(); showMake(); };
  board.focus();
}
function makeClues(el) {
  const a = analyse({ grid: mk.grid });
  const answer = w => w.cells.map(i => mk.letters[i] || "·").join("");
  const row = w => { const k = w.dir[0] + w.n; return `<div class="xwcl"><b>${w.n}</b><span class="pat">${answer(w)}</span>
      <input data-clue="${k}" value="${esc(mk.clues[k] || "")}" placeholder="Clue">
      <input data-enum="${k}" class="en" value="${esc(mk.enums[k] || w.cells.length)}" title="Answer length, e.g. 4,3"></div>`; };
  el.innerHTML = `
    <div class="row"><label>Title <input id="xwTitle" value="${esc(mk.title)}" placeholder="e.g. Standard Series #28"></label>
      <label>Setter <input id="xwSetter" value="${esc(mk.setter)}"></label></div>
    <div class="xwsolve">
      <div class="xwleft"><div id="xwPrev"></div>
        <div class="xwtools"><button class="sq" id="xwPdf">Export to PDF</button><button class="sq" id="xwFile">Copy as a site file</button></div>
        <p class="muted small" id="xwOut">“Copy as a site file” gives the text for a new file in the crosswords folder, to add it to George's crosswords.</p></div>
      <div class="xwcluein"><h3>Across</h3>${a.words.filter(w => w.dir === "across").map(row).join("")}
        <h3>Down</h3>${a.words.filter(w => w.dir === "down").map(row).join("")}</div>
    </div>`;
  const preview = () => {
    const p = mkPuzzle(), pa = analyse({ ...p, grid: mk.grid });
    const prev = $("xwPrev");
    prev.innerHTML = `<div id="xwPG"></div>`;
    Board($("xwPG"), pa, { get: () => "", set() {}, blockClick() {} });
  };
  preview();
  el.querySelectorAll("[data-clue]").forEach(i => i.oninput = () => { mk.clues[i.dataset.clue] = i.value; saveMk(); });
  el.querySelectorAll("[data-enum]").forEach(i => i.oninput = () => { mk.enums[i.dataset.enum] = i.value.replace(/[^0-9,\- ]/g, ""); saveMk(); });
  $("xwTitle").oninput = e => { mk.title = e.target.value; saveMk(); };
  $("xwSetter").oninput = e => { mk.setter = e.target.value; saveMk(); };
  $("xwPdf").onclick = () => exportPdf(mkPuzzle());
  $("xwFile").onclick = async () => {
    const p = mkPuzzle(), id = (p.title || "crossword").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const text = `/* Crossword data: see crosswords/FORMAT.md. */\nCROSSWORD(${JSON.stringify({ id, ...p }, null, 1)});\n`;
    try { await navigator.clipboard.writeText(text); $("xwOut").textContent = `Copied. Save it as crosswords/${id}.js and add a link [${p.title}](crossword:${id}) to the newspaper text in books.js.`; }
    catch (e) { $("xwOut").innerHTML = `<textarea readonly>${esc(text)}</textarea>`; }
  };
}

/* ---------- PDF export (jsPDF, loaded when first needed) ---------- */
function loadJsPDF() {
  if (window.jspdf) return Promise.resolve();
  return new Promise((res, rej) => { const s = document.createElement("script"); s.src = "vendor/jspdf/jspdf.umd.min.js"; s.onload = res; s.onerror = rej; document.body.appendChild(s); });
}
async function exportPdf(p) {
  await loadJsPDF();
  const a = analyse({ ...p, grid: p.grid.map(r => r.replace(/[A-Z]/gi, ".")) });
  const doc = new window.jspdf.jsPDF({ unit: "mm", format: "a4" });
  const W = 210, M = 16;
  let y = M + 4;
  doc.setFont("helvetica", "bold"); doc.setFontSize(18); doc.text(p.title || "Crossword", M, y);
  if (p.setter) { doc.setFont("helvetica", "normal"); doc.setFontSize(10); doc.text(p.setter, W - M, y, { align: "right" }); }
  y += 6;
  const size = Math.min(130, 130 * a.C / Math.max(a.C, a.R)), cell = size / a.C, gx = (W - size) / 2, gy = y;
  doc.setLineWidth(0.3);
  for (let r = 0; r < a.R; r++) for (let c = 0; c < a.C; c++) {
    const i = r * a.C + c, x = gx + c * cell, yy = gy + r * cell;
    if (!a.open(i)) { doc.setFillColor(0); doc.rect(x, yy, cell, cell, "F"); }
    else { doc.rect(x, yy, cell, cell, "S"); if (a.num[i]) { doc.setFontSize(Math.max(5, cell * 0.9)); doc.text(String(a.num[i]), x + 0.6, yy + cell * 0.32); } }
  }
  doc.setLineWidth(1.1);
  for (const [r, c, side] of a.bars) side === "l" ? doc.line(gx + c * cell, gy + r * cell, gx + c * cell, gy + (r + 1) * cell) : doc.line(gx + c * cell, gy + r * cell, gx + (c + 1) * cell, gy + r * cell);
  doc.setLineWidth(0.6); doc.rect(gx, gy, size, a.R * cell, "S");
  y = gy + a.R * cell + 9;
  const colW = (W - 2 * M - 8) / 2, xs = [M, M + colW + 8], top = y, bottom = 297 - M;
  let col = 0, x = xs[0];
  let curTop = top;
  const newCol = () => { col++; if (col > 1) { doc.addPage(); col = 0; curTop = M + 4; } y = curTop; x = xs[col]; };
  for (const d of ["across", "down"]) {
    if (y + 12 > bottom) newCol();
    doc.setFont("helvetica", "bold"); doc.setFontSize(11); doc.text(d === "across" ? "Across" : "Down", x, y); y += 5.5;
    for (const w of a.words.filter(w => w.dir === d)) {
      const label = String(w.label || w.n), clue = (w.clue || "").replace(/<\/?i>/g, ""), en = /^see \d/i.test(clue) ? "" : ` (${enumOf(w)})`;
      doc.setFontSize(9.5); doc.setFont("helvetica", "normal");
      const lines = doc.splitTextToSize(clue + en, colW - 9);
      if (y + lines.length * 4.4 > bottom) newCol();
      doc.setFont("helvetica", "bold"); doc.text(label, x, y);
      doc.setFont("helvetica", "normal"); doc.text(lines, x + 9, y);
      y += lines.length * 4.4 + 1.2;
    }
    y += 4;
  }
  const url = doc.output("bloburl");
  if (!window.open(url, "_blank")) doc.save((p.title || "crossword") + ".pdf");
}

window.Crosswords = { analyse, loadPuzzle, showSolver, PROMPT };
})();
