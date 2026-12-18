/* Draws the room (bookcase, lamp shade, crossword) and wires up the clickable things.
   Books and shelves are set up in books.js; the book reader is in reader.js. */

const NS = "http://www.w3.org/2000/svg";
const $ = id => document.getElementById(id);
function svg(tag, attrs, parent) {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(e);
  return e;
}
function rngFrom(seed) {   // seeded random numbers, so the shelves look the same on every visit
  let a = seed >>> 0;
  return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
function hash(s) { let h = 2166136261; for (const c of String(s)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
const between = (r, a, b) => a + r() * (b - a);
const pick = (r, arr) => arr[Math.floor(r() * arr.length)];
const cap = s => s[0].toUpperCase() + s.slice(1);
const px = v => Math.round(v);   // whole pixels keep edges crisp

function shade(hex, amt) {         // amt > 0 lightens, < 0 darkens
  const n = parseInt(hex.slice(1), 16);
  const f = c => Math.max(0, Math.min(255, Math.round(amt > 0 ? c + (255 - c) * amt : c * (1 + amt))));
  return "#" + [n >> 16, (n >> 8) & 255, n & 255].map(f).map(c => c.toString(16).padStart(2, "0")).join("");
}
const isLight = hex => { const n = parseInt(hex.slice(1), 16); return ((n >> 16) * .3 + ((n >> 8) & 255) * .59 + (n & 255) * .11) > 150; };

/* ---------------- the bookcase ---------------- */
const BC = { x: 360, top: 60, right: 1240, bottom: 775, side: 24, base: 34, crown: 36, div: 14, shelf: 16, rows: 4, cols: 3 };
BC.ix = BC.x + BC.side; BC.iw = BC.right - BC.x - 2 * BC.side;
BC.iy = BC.top + BC.crown; BC.ih = BC.bottom - BC.base - BC.iy;
BC.colW = (BC.iw - (BC.cols - 1) * BC.div) / BC.cols;
BC.rowH = (BC.ih - (BC.rows - 1) * BC.shelf) / BC.rows;
const cell = (r, c) => ({ x: px(BC.ix + c * (BC.colW + BC.div)), y: px(BC.iy + r * (BC.rowH + BC.shelf)), w: px(BC.colW), h: px(BC.rowH) });

const WOOD = { light: "#8d6140", base: "#714c31", dark: "#563923", streak: "#634229", back: "#2f2015" };
const SPINES = ["#7a3b33", "#3f5a4a", "#2f4560", "#9a7b3c", "#5e3a52", "#4a6766", "#7b4a2c", "#c9b88f", "#34473a",
                "#a2553a", "#4f4560", "#3a3a3a", "#86664a", "#2f5856", "#6f2a35", "#5c6b3a", "#cbbf9c", "#44586b"];
const GOLD = "#cfae62", MONO = "ui-monospace, Menlo, monospace";

function board(parent, x, y, w, h, dir, r) {
  svg("rect", { x, y, width: w, height: h, fill: WOOD.base }, parent);
  if (dir === "h") {
    svg("rect", { x, y, width: w, height: 3, fill: WOOD.light }, parent);
    svg("rect", { x, y: y + h - 3, width: w, height: 3, fill: WOOD.dark }, parent);
    for (let i = 0; i < w * h / 700; i++)
      svg("rect", { x: px(x + r() * (w - 40)), y: px(y + 4 + r() * Math.max(1, h - 9)), width: px(between(r, 10, 44)), height: 2, fill: WOOD.streak }, parent);
  } else {
    svg("rect", { x, y, width: 3, height: h, fill: WOOD.light }, parent);
    svg("rect", { x: x + w - 4, y, width: 4, height: h, fill: WOOD.dark }, parent);
    for (let i = 0; i < w * h / 700; i++)
      svg("rect", { x: px(x + 4 + r() * Math.max(1, w - 10)), y: px(y + r() * (h - 50)), width: 2, height: px(between(r, 14, 60)), fill: WOOD.streak }, parent);
  }
}

/* click, Enter or Space all do the same thing */
function onActivate(el, fn) {
  el.addEventListener("click", fn);
  el.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } });
}
const hot = (id, fn) => onActivate($(id), fn);
function makeClickable(g, label, onClick) {
  g.setAttribute("tabindex", "0");
  g.setAttribute("role", "button");
  g.setAttribute("aria-label", label);
  onActivate(g, onClick);
}
function setLamp(on) { $("room").classList.toggle("lamp-off", !on); }
const bookAction = book => () => book.action === "lamp-off" ? setLamp(false) : book.action === "lamp-on" ? setLamp(true) : book.action === "chest" ? toggleChest()
  : book.link ? window.open(book.link, "_blank", "noopener") : openBook(book);
const bookLabel = book => !book.title ? "An empty book" : book.link ? `${book.title} (opens in a new tab)` : book.title;

function standingBook(parent, x, bottom, w, h, book, lean) {
  x = px(x); w = px(w); h = px(h);
  const g = svg("g", { class: "book", transform: lean ? `translate(${x} ${bottom}) rotate(${-lean})` : `translate(${x} ${bottom})` }, parent);
  const col = book.color, ink = isLight(col) ? "#3d2c1a" : GOLD;
  svg("rect", { x: 0, y: -h, width: w, height: h, fill: col }, g);
  svg("rect", { x: 0, y: -h, width: 2, height: h, fill: shade(col, .18) }, g);
  svg("rect", { x: w - 3, y: -h, width: 3, height: h, fill: shade(col, -.3) }, g);
  const style = hash(book.title || book.seed) % 3;
  if (style === 0) {
    svg("rect", { x: 0, y: -h + 8, width: w, height: 2, fill: ink }, g);
    svg("rect", { x: 0, y: -14, width: w, height: 2, fill: ink }, g);
  } else if (style === 1) {
    svg("rect", { x: 0, y: -h + 8, width: w, height: 2, fill: ink }, g);
    svg("rect", { x: 0, y: -h + 12, width: w, height: 1, fill: ink }, g);
    svg("rect", { x: 0, y: -16, width: w, height: 1, fill: ink }, g);
    svg("rect", { x: 0, y: -13, width: w, height: 2, fill: ink }, g);
  } else {
    svg("rect", { x: 0, y: -px(h * .3), width: w, height: px(h * .1), fill: shade(col, -.35) }, g);
  }
  const label = book.spine || book.title;
  if (label && w >= 12) {
    let fs = Math.min(9, w * .44), t = label.toUpperCase();
    const fitFs = ((h - 26) / t.length - .8) / .62;          // lettering size at which the whole title fits
    if (fitFs < fs) fs = Math.max(6, fitFs);
    const max = Math.floor((h - 26) / (fs * .62 + .8));
    if (t.length > max) t = max >= 5 ? t.slice(0, max - 1) + "…" : "";
    if (t) svg("text", { transform: `translate(${w / 2} ${-h / 2 - 1}) rotate(-90)`, "text-anchor": "middle", "dominant-baseline": "central",
      "font-size": fs, fill: ink, "font-family": MONO, "letter-spacing": .8 }, g).textContent = t;
  }
  makeClickable(g, bookLabel(book), bookAction(book));
}

function lyingBook(parent, x, bottom, len, th, book) {
  x = px(x); len = px(len); th = px(th);
  const g = svg("g", { class: "book" }, parent);
  const col = book.color, ink = isLight(col) ? "#3d2c1a" : GOLD;
  svg("rect", { x, y: bottom - th, width: len, height: th, fill: col }, g);
  svg("rect", { x, y: bottom - th, width: len, height: 2, fill: shade(col, .18) }, g);
  svg("rect", { x, y: bottom - 2, width: len, height: 2, fill: shade(col, -.3) }, g);
  svg("rect", { x: x + 6, y: bottom - th, width: 2, height: th, fill: ink }, g);
  svg("rect", { x: x + len - 8, y: bottom - th, width: 2, height: th, fill: ink }, g);
  makeClickable(g, bookLabel(book), bookAction(book));
}

/* A Rubik's cube: front face and a top face drawn in pixel-ish perspective. */
function rubiksCube(parent, x, bottom) {
  const C = { w: "#f2f0e8", y: "#e8c33a", r: "#b8322a", o: "#e07a2a", b: "#2c5aa8", g: "#3f8a4a" };
  const front = ["bbb", "bbb", "bbb"], top = ["yyy", "yyy", "yyy"], side = "rrr";
  const s = 9, gap = 2, size = 3 * s + 4 * gap, depth = 11, x0 = px(x), y0 = bottom - size;
  const g = svg("g", {}, parent);
  // top face: three rows of parallelograms, shifted right as they go back
  svg("polygon", { points: `${x0},${y0} ${x0 + size},${y0} ${x0 + size + depth},${y0 - depth} ${x0 + depth},${y0 - depth}`, fill: "#1b1714" }, g);
  for (let rr = 0; rr < 3; rr++) for (let cc = 0; cc < 3; cc++) {
    const yb = y0 - (rr * depth) / 3 - 1, yt = y0 - ((rr + 1) * depth) / 3 + 1;
    const sx = (rr * depth) / 3, ex = ((rr + 1) * depth) / 3;
    const xa = x0 + gap + cc * (s + gap);
    svg("polygon", { points: `${xa + sx},${yb} ${xa + s + sx},${yb} ${xa + s + ex - 1},${yt} ${xa + ex - 1},${yt}`, fill: shade(C[top[2 - rr][cc]], -.05) }, g);
  }
  // right side
  svg("polygon", { points: `${x0 + size},${y0} ${x0 + size + depth},${y0 - depth} ${x0 + size + depth},${bottom - depth} ${x0 + size},${bottom}`, fill: "#141110" }, g);
  for (let rr = 0; rr < 3; rr++) {
    const ya = y0 + gap + rr * (s + gap);
    svg("polygon", { points: `${x0 + size + 2},${ya} ${x0 + size + depth - 2},${ya - depth + 4} ${x0 + size + depth - 2},${ya - depth + 4 + s} ${x0 + size + 2},${ya + s}`,
      fill: shade(C[side[rr]], -.25) }, g);
  }
  // front face
  svg("rect", { x: x0, y: y0, width: size, height: size, fill: "#1b1714" }, g);
  for (let rr = 0; rr < 3; rr++) for (let cc = 0; cc < 3; cc++)
    svg("rect", { x: x0 + gap + cc * (s + gap), y: y0 + gap + rr * (s + gap), width: s, height: s, fill: C[front[rr][cc]] }, g);
  return size + depth;
}

/* Decide which compartment each book goes in.
   Books with content (text, a text file or a link) fill up from the top-left, spilling into the
   next compartment along when one is full; books without are scattered; row/column overrides both. */
const LAYOUTS = ["full", "stack", "lean", "full", "lean", "stack", "full", "full", "lean", "stack", "full", "lean"];
const shelfSettings = i => (typeof SHELVES !== "undefined" ? SHELVES : [])
  .find(s => (s.row - 1) * BC.cols + (s.column - 1) === i) || {};
/* a book's colour: its own, else its rank's, else one picked from its title */
const bookColor = (b, fallback) => b.color || (b.rank && typeof RANKS !== "undefined" && RANKS[b.rank]) || fallback || SPINES[hash(b.title) % SPINES.length];
/* a ranked book's thickness: its own width, else 15-26px picked from its title */
const rankedWidth = b => b.width || 15 + hash(b.title) % 12;
const hasContent = b => !!(b.link || b.file || b.action || (b.text && b.text.trim()));
function capacity(i) {
  const s = shelfSettings(i);
  const layout = s.fillers === false ? "full" : LAYOUTS[i];
  return Math.floor((BC.colW - 12 - (layout === "stack" ? 90 : 0) - (layout === "lean" ? 48 : 0) - (s.ornament ? 60 : 0)) / 18);
}
function placeBooks() {
  const slots = Array.from({ length: BC.rows * BC.cols }, () => []);
  const spreadOrder = [4, 8, 2, 10, 6, 1, 9, 5, 11, 3, 7, 0];
  let k = 0, fillAt = 0;
  let readAt = 0; const readUsed = slots.map(() => 0);
  for (const b of BOOKS) {
    const book = { ...b, color: bookColor(b) };
    let i;
    if (b.row && b.column) i = (Math.min(b.row, BC.rows) - 1) * BC.cols + Math.min(b.column, BC.cols) - 1;
    else if ("rank" in b) {                                 // ranked books: fill the empty shelves in turn
      const w = rankedWidth(b) + 1;
      while (readAt < slots.length - 1 && (slots[readAt].some(x => !("rank" in x)) || readUsed[readAt] + w > BC.colW - 18)) readAt++;
      i = readAt; readUsed[i] += w;
    }
    else if (hasContent(b)) {
      while (fillAt < slots.length - 1 && (slots[fillAt].length >= capacity(fillAt) || shelfSettings(fillAt).fillers === false)) fillAt++;
      i = fillAt;
    } else {
      do i = spreadOrder[k++ % spreadOrder.length]; while (shelfSettings(i).fillers === false && k < 40);
    }
    slots[i].push(book);
  }
  return slots;
}

function buildBookcase() {
  const root = $("bookcase");
  const slots = placeBooks();
  const fillAll = typeof SITE === "undefined" || SITE.fillerBooks !== false;

  for (let row = 0; row < BC.rows; row++) for (let col = 0; col < BC.cols; col++) {
    const i = row * BC.cols + col, c = cell(row, col), bottom = c.y + c.h;
    const s = shelfSettings(i), fill = fillAll && s.fillers !== false;
    const r = rngFrom(1000 + i * 7919);
    let filler = 0;
    const fillerBook = () => ({ title: "", seed: `${i}-${filler++}`, color: pick(r, SPINES) });
    svg("rect", { x: c.x, y: c.y, width: c.w, height: c.h, fill: WOOD.back }, root);
    const g = svg("g", {}, root);
    const mine = slots[i].slice().sort((a, b) => (b.first ? 1 : 0) - (a.first ? 1 : 0));
    const layout = fill ? LAYOUTS[i] : "full";
    const rankedShelf = mine.length && mine.every(bk => "rank" in bk);
    let x = c.x + (rankedShelf ? 0 : 6), end = c.x + c.w - (rankedShelf ? 0 : 6);

    if (s.ornament === "rubiks-cube") end -= 64;
    if (layout === "stack") {
      end -= 90;
      let y = bottom;
      for (let n = 3 + Math.floor(r() * 3); n > 0; n--) {
        const th = px(between(r, 11, 17)), len = between(r, 68, 82);
        lyingBook(g, c.x + c.w - 6 - len - between(r, 0, 6), y, len, th, fillerBook());
        y -= th;
      }
    }
    const stopAt = layout === "lean" ? end - 48 : end;
    const myW = mine.length ? Math.min(28, (stopAt - x) / mine.length - 1) : 0;
    // ranked books get their own thickness (width, or 15-26px picked from the title), squeezed to fit the shelf
    const natW = bk => bk.width || bk.rank ? rankedWidth(bk) : myW;
    const natTotal = mine.reduce((t, bk) => t + natW(bk) + 1, 0);
    // a nearly full shelf of ranked books is stretched (or squeezed) to fill it exactly, wall to wall
    const fitShelf = rankedShelf && natTotal > (stopAt - x) * .75;
    const squeeze = fitShelf || natTotal > stopAt - x ? (stopAt - x - (rankedShelf ? 0 : mine.length)) / (natTotal - mine.length) : 1;
    const fillerSpace = stopAt - x - mine.length * (myW + 1);
    const gap = fill ? Math.max(0, Math.floor(fillerSpace / 20 / (mine.length + 1))) : 0;
    let sinceLast = 0;
    while (true) {
      let book, w;
      const room = stopAt - x;
      if (mine.length && (mine[0].first || !fill || sinceLast >= gap || room < mine.length * (myW + 1) + 14)) {
        book = mine.shift(); w = book.width || book.rank ? Math.max(11, natW(book) * squeeze) : Math.max(12, myW - r() * 3); sinceLast = 0;
        if (fitShelf) w = mine.length ? Math.round(w) : stopAt - x;     // the last book takes up any rounding left over
      } else if (fill) {
        book = fillerBook(); w = between(r, 12, 24);
        if (w > room - mine.length * (myW + 1)) { if (!mine.length) break; sinceLast = gap; continue; }
        sinceLast++;
      } else break;
      let h = Math.min(c.h - 8, (book.height || between(r, .7, .93)) * c.h);
      const label = book.spine || book.title;
      if (label) h = Math.min(c.h - 8, Math.max(h, 26 + label.length * (Math.min(9, px(w) * .44) * .62 + .8)));
      standingBook(g, x, bottom, w, h, book);
      x += px(w) + (rankedShelf ? 0 : r() < .15 ? 2 : 0);
    }
    if (s.ornament === "rubiks-cube") rubiksCube(g, Math.max(x + 14, c.x + c.w - 58), bottom);
    if (layout === "lean") {
      const a = between(r, 11, 16), h = between(r, .7, .82) * c.h, w = between(r, 16, 22);
      const pivot = x + h * Math.sin(a * Math.PI / 180) + 1;
      if (pivot + w * Math.cos(a * Math.PI / 180) < c.x + c.w - 4) standingBook(g, pivot, bottom, w, h, fillerBook(), a);
    }
  }

  const r = rngFrom(42);
  for (let row = 0; row < BC.rows - 1; row++) {          // each shelf spans exactly the gap between rows
    const top = cell(row, 0).y + cell(row, 0).h;
    board(root, BC.ix, top, BC.iw, cell(row + 1, 0).y - top, "h", r);
  }
  for (let col = 1; col < BC.cols; col++) board(root, cell(0, col).x - BC.div, BC.iy, BC.div, BC.ih, "v", r);
  board(root, BC.x, BC.iy, BC.side, BC.ih, "v", r);
  board(root, BC.right - BC.side, BC.iy, BC.side, BC.ih, "v", r);
  board(root, BC.x - 6, BC.bottom - BC.base, BC.right - BC.x + 12, BC.base, "h", r);
  svg("rect", { x: BC.x + 10, y: BC.bottom - BC.base + 9, width: BC.right - BC.x - 20, height: BC.base - 17, fill: "none", stroke: WOOD.dark, "stroke-width": 2 }, root);
  board(root, BC.x - 16, BC.top, BC.right - BC.x + 32, 18, "h", r);
  board(root, BC.x - 6, BC.top + 18, BC.right - BC.x + 12, BC.crown - 18, "h", r);
}

/* Lamp shade: stepped rows, so its sloped sides look like pixel stairs. */
function buildLampShade() {
  const g = $("lampShade"), cx = 252, top = 252, rows = 16, rowH = 6;
  for (let i = 0; i < rows; i++) {
    const w = 78 + i * 4.42, x = px(cx - w / 2), y = top + i * rowH;
    svg("rect", { x, y, width: px(w), height: rowH, fill: "#efe3c3", class: "shade-lit" }, g);
    svg("rect", { x, y, width: 6, height: rowH, fill: "#d7c79f" }, g);
    svg("rect", { x: px(x + w - 8), y, width: 8, height: rowH, fill: "#c9b88d" }, g);
  }
  svg("rect", { x: px(cx - 41), y: top - 4, width: 82, height: 4, fill: "#b49a6a" }, g);
  const wb = 78 + (rows - 1) * 4.42;
  svg("rect", { x: px(cx - wb / 2), y: top + rows * rowH - 3, width: px(wb), height: 3, fill: "#b49a6a" }, g);
}

/* ---------------- overlays (book, crosswords, CD card, gallery) ---------------- */
let openOverlay = null;
const ON_CLOSE = {                                         // tidying up after particular overlays
  cdCard: () => { $("room").classList.remove("cd-open"); cdStop(); },   // shut the CD tray, stop the music
  gallery: () => { openDoor(false); if (paintingTurned()) turnPainting(false); },   // back to the room as it was
};
function showOverlay(el) { el.classList.add("open"); el.setAttribute("aria-hidden", "false"); openOverlay = el; }
function closeOverlay() {
  if (!openOverlay) return;
  if (ON_CLOSE[openOverlay.id]) ON_CLOSE[openOverlay.id]();
  openOverlay.classList.remove("open");
  openOverlay.setAttribute("aria-hidden", "true");
  openOverlay = null;
}
document.querySelectorAll("[data-close]").forEach(b => b.addEventListener("click", closeOverlay));
document.querySelectorAll(".overlay").forEach(o => o.addEventListener("click", e => { if (e.target === o) closeOverlay(); }));
document.addEventListener("keydown", e => {               // Escape closes whatever is open
  if (e.key !== "Escape") return;
  if (openOverlay) closeOverlay(); else toggleChest(false);
  if (!openOverlay) openDoor(false);
});

/* ---------------- the newspaper: crosswords (see crosswords.js) ---------------- */
hot("newspaper", () => openCrosswords());

/* ---------------- the empty coffee mug on the chest ---------------- */
hot("coffeeCup", () => { if (!openOverlay) showOverlay($("coffee")); });

/* ---------------- the chest and its screen (opened by the YouTube book) ---------------- */
function toggleChest(open) {
  const room = $("room");
  open = open === undefined ? !room.classList.contains("chest-open") : open;
  room.classList.toggle("chest-open", open);
  tvStop();
  if (open) tvShow(null);
}
function tvShow(section) {
  tvStop();
  $("tvMenu").setAttribute("display", section ? "none" : "inline");
  $("tvSoon").setAttribute("display", section ? "inline" : "none");
  if (!section) return;
  $("tvSoonTitle").textContent = section.toUpperCase();
  const list = (SITE.youtube || {})[section];
  $("tvList").innerHTML = list ? markupHTML(list) : "<p>Coming soon</p>";
  $("tvList").scrollTop = 0;
}
document.querySelectorAll("[data-tv]").forEach(btn => onActivate(btn, () => tvShow(btn.dataset.tv)));
hot("tvBack", () => tvPlayer.hidden ? tvShow(null) : tvStop());   // from a video back to its list, or to the menu
hot("tvClose", () => toggleChest(false));

/* ---------------- players: YouTube on the chest's screen, SoundCloud on the CD card ---------------- */
function parseURL(url) { try { return new URL(url); } catch { return null; } }
function youtubeEmbed(url) {
  const u = parseURL(url);
  if (!u) return null;
  const id = u.hostname === "youtu.be" ? u.pathname.slice(1)
    : /(^|\.)youtube\.com$/.test(u.hostname) && u.pathname === "/watch" ? u.searchParams.get("v") : null;
  if (!id) return null;
  const start = parseInt(u.searchParams.get("t") || "", 10);
  return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0${start ? "&start=" + start : ""}`;
}
function soundcloudEmbed(url) {
  const u = parseURL(url);
  if (!u || !/(^|\.)soundcloud\.com$/.test(u.hostname)) return null;
  return "https://w.soundcloud.com/player/?url=" + encodeURIComponent(u.origin + u.pathname) +
    "&auto_play=true&visual=false&show_comments=false&color=%23b04a3a";
}
function playerFrame(src, title) {
  const f = document.createElement("iframe");
  f.src = src;
  f.title = title;
  f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
  f.allowFullscreen = true;
  f.referrerPolicy = "strict-origin-when-cross-origin";   // YouTube refuses to play without it
  return f;
}
// links in a list that the player can take; the rest still open in a new tab
function playLinks(list, toEmbed, play) {
  list.addEventListener("click", e => {
    const a = e.target.closest("a"), src = a && toEmbed(a.href);
    if (!src) return;
    e.preventDefault();
    play(src, a.textContent);
  });
}

const tvPlayer = $("tvPlayer");
function placeTvPlayer() {   // the player is an ordinary page element, laid exactly over the screen's list area
  const r = $("tvListBox").getBoundingClientRect();
  Object.assign(tvPlayer.style, { left: r.left + "px", top: r.top + "px", width: r.width + "px", height: r.height + "px" });
}
function tvStop() {
  tvPlayer.hidden = true;
  tvPlayer.replaceChildren();
  $("tvList").style.visibility = "";
}
playLinks($("tvList"), youtubeEmbed, (src, title) => {
  tvPlayer.replaceChildren(playerFrame(src, title));
  placeTvPlayer();
  tvPlayer.hidden = false;
  $("tvList").style.visibility = "hidden";
});
window.addEventListener("resize", () => { if (!tvPlayer.hidden) placeTvPlayer(); });

function cdStop() { $("cdNow").hidden = true; $("cdNow").replaceChildren(); }
playLinks($("cdList"), soundcloudEmbed, (src, title) => {
  $("cdNow").replaceChildren(playerFrame(src, title));
  $("cdNow").hidden = false;
});

/* ---------------- the CD player: the tray slides out, then the card with the music list opens ---------------- */
let cdTimer = 0;
hot("cdPlayer", () => {
  if (openOverlay) return;
  $("room").classList.add("cd-open");
  $("cdList").innerHTML = markupHTML(SITE.cd || "");
  clearTimeout(cdTimer);
  cdTimer = setTimeout(() => showOverlay($("cdCard")), 700);
});

/* the stand under the CD player: the topsters chart */
hot("cdStand", () => { if (!openOverlay) showOverlay($("topsters")); });

/* ---------------- the painting turns round: Naomi / Mix ---------------- */
if (typeof SITE !== "undefined" && SITE.painting) {
  $("painting").setAttribute("href", SITE.painting.image);
  $("paintingLink").setAttribute("href", SITE.painting.link);
}
let paintingBusy = false;
const paintingTurned = () => $("paintingFront").getAttribute("display") === "none";
function turnPainting(toBack) {
  if (paintingBusy) return;
  paintingBusy = true;
  const f = $("paintingFlip");
  f.classList.add("turning");                              // squeeze to nothing, swap sides, open out again
  setTimeout(() => {
    $("paintingFront").setAttribute("display", toBack ? "none" : "inline");
    for (const id of ["paintingBack", "paintingWords"]) $(id).setAttribute("display", toBack ? "inline" : "none");
    f.classList.remove("turning");
    setTimeout(() => paintingBusy = false, 260);
  }, 260);
}
hot("paintingFront", () => turnPainting(true));
hot("paintingBack", () => turnPainting(false));
hot("mixBtn", () => openDoor(true));

/* ---------------- the right of the bookcase swings open (hinge on the outside) ---------------- */
function buildDoor() {
  const x0 = cell(0, 2).x - BC.div, hinge = BC.right, x1 = BC.right + 16, y0 = BC.top, h = BC.bottom - BC.top, w = x1 - x0;
  const clip = svg("clipPath", { id: "doorClip" }, $("room").querySelector("defs"));
  svg("rect", { x: x0, y: y0, width: w, height: h }, clip);
  // behind the door: darkness and the Enter button
  const way = svg("g", { id: "bcDoorway" });
  svg("rect", { x: hinge, y: y0, width: x1 - hinge, height: h, fill: "#f3f0e9" }, way);   // wall where the trim stuck out
  svg("rect", { x: x0, y: y0, width: hinge - x0, height: h, fill: "#0b0908" }, way);
  const enter = svg("g", { id: "doorEnter", class: "hot", role: "button", tabindex: "0", "aria-label": "Enter" }, way);
  svg("rect", { x: x0 + w / 2 - 70, y: y0 + h / 2 - 26, width: 140, height: 52, fill: "#0b0908", stroke: "#e8dcc4", "stroke-width": 2 }, enter);
  svg("text", { x: x0 + w / 2, y: y0 + h / 2 + 7, "text-anchor": "middle", "font-size": 20, fill: "#e8dcc4", "font-family": MONO, "letter-spacing": 3 }, enter).textContent = "Enter";
  // the door: a copy of that part of the bookcase, which folds away; its back opens out past the hinge
  const door = svg("g", { id: "bcDoor", "pointer-events": "none" });
  svg("use", { href: "#bookcase", "clip-path": "url(#doorClip)" }, door);
  const back = svg("g", { id: "bcDoorBack", "pointer-events": "none" });
  svg("rect", { x: hinge, y: y0, width: 64, height: h, fill: "#6b462c" }, back);
  svg("rect", { x: hinge, y: y0, width: 4, height: h, fill: "#4a3020" }, back);
  svg("rect", { x: hinge + 60, y: y0, width: 4, height: h, fill: "#8a5f3f" }, back);
  $("bookcase").after(way, door, back);
  door.style.transformOrigin = back.style.transformOrigin = `${hinge}px ${y0 + h / 2}px`;
  hot("doorEnter", openGallery);
  way.addEventListener("click", e => { if (!e.target.closest("#doorEnter")) openDoor(false); });
}
function openDoor(open) { $("room").classList.toggle("door-open", open); }

/* ---------------- the gallery: framed pictures round a circular wall (pictures listed in gallery.js) ---------------- */
const G = { built: false, L: 0, pos: 0, step: 0, busy: false };   // L: length of one lap of the wall; pos: how far along
function layoutGallery() {
  const track = $("gtrack"), wall = track.parentNode;
  const H = wall.clientHeight, W = wall.clientWidth;
  const items = typeof GALLERY === "undefined" ? [] : GALLERY;
  const frames = [];
  let x = 0;
  for (const it of items) {
    const a = it.w / it.h, side = H * .3 * it.size;
    let w = side * Math.sqrt(a), h = side / Math.sqrt(a);
    const k = Math.min(1, H * .52 / h, H * .85 / w); w *= k; h *= k;
    x += H * .16 * it.gap;
    frames.push({ it, x, w, h, y: H * (.44 + it.dy) - h / 2 });
    x += w;
  }
  G.L = x + H * .16;
  G.step = Math.max(200, W * .6);
  track.innerHTML = "";
  for (const copy of [0, 1]) for (const f of frames) {          // two copies of the wall, so it wraps round
    const el = document.createElement("button");
    el.className = "gframe";
    el.style.cssText = `left:${f.x + copy * G.L}px;top:${f.y}px;width:${f.w}px;height:${f.h}px`;
    el.setAttribute("aria-label", "Enlarge picture");
    el.innerHTML = `<img src="images/gallery/t/${f.it.src}" alt="">`;
    el.onclick = () => zoomPicture(f.it.src);
    track.appendChild(el);
  }
  G.pos = ((G.pos % G.L) + G.L) % G.L;
  setTrack(false);
  G.built = true;
}
function setTrack(animate) {
  const t = $("gtrack");
  t.style.transition = animate ? "" : "none";
  t.style.transform = `translateX(${-G.pos}px)`;
  if (!animate) void t.offsetWidth;
}
function galleryMove(dir) {
  if (G.busy || !G.L) return;
  if (dir < 0 && G.pos - G.step < 0) { G.pos += G.L; setTrack(false); }   // jump a lap on before going back past the start
  G.pos += dir * G.step;
  G.busy = true;
  setTrack(true);
  setTimeout(() => { if (G.pos >= G.L) { G.pos -= G.L; setTrack(false); } G.busy = false; }, 720);
}
function openGallery() {
  showOverlay($("gallery"));
  if (!G.built) layoutGallery();
}
function zoomPicture(src) { const z = $("gZoom"); z.querySelector("img").src = `images/gallery/l/${src}`; z.hidden = false; }
const unzoom = () => $("gZoom").hidden = true;
$("gPrev").addEventListener("click", () => galleryMove(-1));
$("gNext").addEventListener("click", () => galleryMove(1));
$("gZoom").addEventListener("click", unzoom);
document.addEventListener("keydown", e => {                    // arrows walk round; Escape or an arrow first puts a big picture back
  if (openOverlay !== $("gallery")) return;
  if (!$("gZoom").hidden && (e.key === "Escape" || e.key.startsWith("Arrow"))) { unzoom(); e.stopImmediatePropagation(); e.preventDefault(); return; }
  if (e.key === "ArrowLeft") { galleryMove(-1); e.preventDefault(); }
  if (e.key === "ArrowRight") { galleryMove(1); e.preventDefault(); }
}, true);
window.addEventListener("resize", () => { if (G.built) layoutGallery(); });

/* ---------------- build the room ---------------- */
buildBookcase();
buildLampShade();
buildDoor();
