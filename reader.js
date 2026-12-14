/* The book reader: turns book markup into pages and shows them as an open book.
   The markup itself is described at the top of books.js. */

/* ---------------- loading a book's text ---------------- */
const loadedTexts = {};          // file path -> text
let loadingFile = null;
function TEXT(s) { if (loadingFile) loadedTexts[loadingFile] = s; }   // called by each texts/*.js file
function loadText(book) {
  if (book.text) return Promise.resolve(book.text);
  if (!book.file) return Promise.resolve("");
  if (book.file in loadedTexts) return Promise.resolve(loadedTexts[book.file]);
  return new Promise(resolve => {
    const s = document.createElement("script");
    loadingFile = book.file;
    s.src = book.file;
    s.onload = () => { loadingFile = null; resolve(loadedTexts[book.file] || ""); };
    s.onerror = () => { loadingFile = null; resolve(`*Couldn't load ${book.file}.*`); };
    document.head.appendChild(s);
  });
}
/* Maths has to be measured in its real fonts, so load them before splitting pages. */
const mathFontsReady = document.fonts ? Promise.all(["16px KaTeX_Main", "bold 16px KaTeX_Main", "italic 16px KaTeX_Main",
  "italic 16px KaTeX_Math", "16px KaTeX_AMS", "16px KaTeX_Caligraphic", "16px KaTeX_Script", "16px KaTeX_Fraktur",
  "16px KaTeX_Size1", "16px KaTeX_Size2", "16px KaTeX_Size3", "16px KaTeX_Size4", "16px KaTeX_SansSerif", "16px KaTeX_Typewriter"]
  .map(f => document.fonts.load(f).catch(() => null))) : Promise.resolve();
function preloadImages(blocks) {
  return Promise.all(blocks.filter(b => b.type === "img").map(b => new Promise(res => {
    const im = new Image(); im.onload = im.onerror = res; im.src = b.src;
  })));
}

/* ---------------- markup -> blocks ---------------- */
function parseMarkup(src) {
  const lines = src.replace(/\r/g, "").split("\n"), blocks = [];
  let para = [], quote = null, quoteNext = false;
  const flushQuote = () => { if (quote && quote.length) blocks.push({ type: "quote", text: quote.join(" "), next: quoteNext }); quote = null; };
  const flush = () => {
    if (quote) { flushQuote(); quoteNext = false; }
    if (!para.length) return;
    const text = para.join(" ").trim(); para = [];
    if (/^\$\$[\s\S]*\$\$$/.test(text)) blocks.push({ type: "math", tex: text.slice(2, -2) });
    else blocks.push({ type: "p", text });
  };
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    let m;
    if (!line.trim()) { flush(); continue; }
    if (/^~~~/.test(line)) {
      flush();
      const code = [];
      for (i++; i < lines.length && !/^~~~/.test(lines[i]); i++) code.push(lines[i]);
      blocks.push({ type: "code", lines: code });
    } else if ((m = line.match(/^(#{1,3}) (.*)$/))) {
      flush(); blocks.push({ type: "h" + m[1].length, text: m[2].trim() });
    } else if (/^---\s*$/.test(line)) {
      flush(); blocks.push({ type: "hr" });
    } else if ((m = line.match(/^!\[(.*?)\]\((.*?)\)\s*$/))) {
      flush(); blocks.push({ type: "img", alt: m[1], src: m[2] });
    } else if ((m = line.match(/^(\s*)(- |\+ |\d+\. )(.*)$/))) {   // "+ " = list line with no mark (contents)
      const mk = m[2].trim();
      flush(); blocks.push({ type: "li", depth: Math.floor(m[1].length / 2), mark: mk === "-" ? "•" : mk === "+" ? "" : mk, text: m[3] });
    } else if ((m = line.match(/^> ?(.*)$/))) {
      if (para.length) flush();
      if (!m[1].trim()) { if (quote) { flushQuote(); quoteNext = true; quote = []; } continue; }   // ">" alone: next paragraph of the same quote
      (quote = quote || []).push(m[1]);
    } else {
      if (quote) flush();
      para.push(line.trim());
    }
  }
  flush();
  return blocks;
}

/* ---------------- inline markup ---------------- */
const mathCache = {};
function renderMath(tex, display) {
  const key = (display ? "D" : "I") + tex;
  if (!(key in mathCache)) {
    try { mathCache[key] = window.katex ? katex.renderToString(tex, { displayMode: display, throwOnError: false }) : escapeHTML(tex); }
    catch (e) { mathCache[key] = escapeHTML(tex); }
  }
  return mathCache[key];
}
function escapeHTML(s) { return String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])); }

/* Splits text into tokens: words, spaces, maths, links, code, and on/off markers for bold, italic and strikethrough. */
function tokenize(text) {
  const out = [];
  let word = "", i = 0;
  const on = { b: false, i: false, s: false };
  const pushWord = () => { if (word) { out.push({ t: "word", s: word }); word = ""; } };
  const flanks = (len, key) => {          // is the marker at i an opening or closing marker?
    const before = text[i - 1], after = text[i + len];
    if (!on[key]) return after !== undefined && !/\s/.test(after);
    return before !== undefined && !/\s/.test(before);
  };
  while (i < text.length) {
    const c = text[i];
    if (c === "\\" && i + 1 < text.length) { word += text[i + 1]; i += 2; continue; }
    if (c === "$") {
      let j = i + 1;
      while (j < text.length && !(text[j] === "$" && text[j - 1] !== "\\")) j++;
      if (j < text.length) { pushWord(); out.push({ t: "math", tex: text.slice(i + 1, j) }); i = j + 1; continue; }
    }
    if (text.startsWith("{{", i)) {
      const j = text.indexOf("}}", i + 2);
      if (j > -1) { pushWord(); out.push({ t: "code", s: text.slice(i + 2, j) }); i = j + 2; continue; }
    }
    if (c === "[") {
      const m = text.slice(i).match(/^\[((?:\\.|[^\]\\])*)\]\(([^)\s]*)\)/);
      if (m) { pushWord(); out.push({ t: "link", label: m[1], url: m[2] }); i += m[0].length; continue; }
    }
    if (text.startsWith("**", i) && flanks(2, "b")) { pushWord(); on.b = !on.b; out.push({ t: "b" }); i += 2; continue; }
    if (text.startsWith("~~", i) && flanks(2, "s")) { pushWord(); on.s = !on.s; out.push({ t: "s" }); i += 2; continue; }
    if (c === "*" && flanks(1, "i")) { pushWord(); on.i = !on.i; out.push({ t: "i" }); i += 1; continue; }
    if (/\s/.test(c)) { pushWord(); if (!out.length || out[out.length - 1].t !== "space") out.push({ t: "space" }); i++; continue; }
    word += c; i++;
  }
  pushWord();
  return out;
}
const isExternal = url => /^(https?:)?\/\//.test(url) || /\.pdf$/i.test(url);
function renderTokens(tokens, state = { b: false, i: false, s: false }) {
  state = { ...state };
  let html = "";
  const wrap = h => {
    if (state.s) h = `<s>${h}</s>`;
    if (state.i) h = `<em>${h}</em>`;
    if (state.b) h = `<strong>${h}</strong>`;
    return h;
  };
  for (const tk of tokens) {
    if (tk.t === "b" || tk.t === "i" || tk.t === "s") state[tk.t] = !state[tk.t];
    else if (tk.t === "space") html += state.s ? "<s> </s>" : " ";   // crossing-out runs across the gaps between words
    else if (tk.t === "word") html += wrap(escapeHTML(tk.s));
    else if (tk.t === "math") html += wrap(renderMath(tk.tex, false));
    else if (tk.t === "code") html += wrap(`<code>${escapeHTML(tk.s)}</code>`);
    else if (tk.t === "link") {
      const target = isExternal(tk.url) ? ' target="_blank" rel="noopener"' : "";
      html += wrap(`<a href="${escapeHTML(tk.url)}"${target}>${renderTokens(tokenize(tk.label)).html}</a>`);
    }
  }
  return { html, state };
}
const inlineHTML = text => renderTokens(tokenize(text)).html;

/* ---------------- blocks -> pages ---------------- */
const spread = $("spread"), pageL = $("pageL"), pageR = $("pageR"),
      measure = $("measure"), mContent = measure.querySelector(".content"),
      prevBtn = $("prevBtn"), nextBtn = $("nextBtn"), reader = $("reader");
const ENDPAPER = null;
let current = null, currentBlocks = [], pages = [], cur = 0, single = false;

const SPLITTABLE = { p: "p", li: "p", quote: "blockquote" };
function makeEl(b, tokens, state, cont) {
  let el;
  if (SPLITTABLE[b.type]) {
    el = document.createElement(SPLITTABLE[b.type]);
    if (b.type === "li") {
      el.className = `li d${Math.min(b.depth, 3)}`;
      if (!cont) el.dataset.mark = b.mark;
      el.style.paddingLeft = `calc(${Math.min(b.depth, 3) * 1.4}em + ${b.mark ? Math.max(2, b.mark.length + 1) : 0}ch)`;
      if (!b.mark) el.classList.add("toc");  // room for "108."
    }
    if (cont) el.classList.add("cont");
    if (b.type === "quote" && b.next) el.classList.add("qnext");
    el.innerHTML = renderTokens(tokens, state).html;
  } else if (b.type === "h1" || b.type === "h2" || b.type === "h3") {
    el = document.createElement(b.type === "h1" ? "h2" : b.type === "h2" ? "h3" : "h4");
    el.innerHTML = inlineHTML(b.text);
  } else if (b.type === "hr") {
    el = document.createElement("hr");
  } else if (b.type === "img") {
    el = document.createElement("figure");
    el.innerHTML = `<img src="${escapeHTML(b.src)}" alt="${escapeHTML(b.alt)}">`;
  } else if (b.type === "math") {
    el = document.createElement("div");
    el.className = "mathblock";
    el.innerHTML = renderMath(b.tex, true);
  } else if (b.type === "code") {
    el = document.createElement("pre");
    el.textContent = b.lines.join("\n");
  }
  return el;
}

function paginate(blocks) {
  const out = [];
  const fits = () => mContent.scrollHeight <= mContent.clientHeight + 1;
  const empty = () => !mContent.childNodes.length;
  const flush = () => { out.push(mContent.innerHTML); mContent.innerHTML = ""; };
  const lineH = parseFloat(getComputedStyle(mContent).lineHeight) || 24;
  mContent.innerHTML = "";
  const queue = blocks.map(b => ({ b }));
  while (queue.length) {
    const item = queue.shift(), b = item.b;
    if (b.type === "hr" && empty()) continue;               // no divider at the top of a page
    const tokens = item.tokens || (SPLITTABLE[b.type] ? tokenize(b.text) : null);
    const el = makeEl(b, tokens, item.state, item.cont);
    mContent.appendChild(el);
    if (b.type === "math") {                                              // shrink wide equations to fit the page
      const w = [...el.querySelectorAll(".katex-html > .base, .katex-html > .tag")].reduce((s, n) => s + n.getBoundingClientRect().width, 0);
      if (w > el.clientWidth) el.style.fontSize = Math.max(40, Math.floor(100 * el.clientWidth / w) - 2) + "%";
    }
    if (fits()) {
      // don't leave a heading stranded at the bottom of a page
      const used = el.getBoundingClientRect().bottom - mContent.getBoundingClientRect().top;
      if (/^h/.test(b.type) && queue.length && mContent.clientHeight - used < lineH * 2.5 && mContent.childNodes.length > 1) {
        mContent.removeChild(el); flush(); queue.unshift(item);
      }
      continue;
    }
    if (b.type === "code" && b.lines.length > 1) {          // split code between lines
      let lo = 0, hi = b.lines.length - 1;
      while (lo < hi) { const mid = Math.ceil((lo + hi) / 2); el.textContent = b.lines.slice(0, mid).join("\n"); if (fits()) lo = mid; else hi = mid - 1; }
      if (lo === 0) { mContent.removeChild(el); if (empty()) { mContent.appendChild(el); el.textContent = b.lines.join("\n"); flush(); } else { flush(); queue.unshift(item); } continue; }
      el.textContent = b.lines.slice(0, lo).join("\n"); flush();
      queue.unshift({ b: { type: "code", lines: b.lines.slice(lo) } });
      continue;
    }
    if (!tokens) {                                           // headings, pictures, maths: move whole to the next page
      if (mContent.childNodes.length === 1) { flush(); continue; }
      mContent.removeChild(el); flush(); queue.unshift(item); continue;
    }
    // split the paragraph at the last space that fits
    const spaces = tokens.map((t, k) => t.t === "space" ? k : -1).filter(k => k > -1);
    let lo = -1, hi = spaces.length - 1;
    while (lo < hi) {
      const mid = Math.ceil((lo + hi + 1) / 2);
      el.innerHTML = renderTokens(tokens.slice(0, spaces[mid]), item.state).html;
      if (fits()) lo = mid; else hi = mid - 1;
    }
    if (lo < 0) {
      mContent.removeChild(el);
      if (empty()) { mContent.appendChild(makeEl(b, tokens, item.state, item.cont)); flush(); continue; }
      flush(); queue.unshift(item); continue;
    }
    const head = tokens.slice(0, spaces[lo]), rest = tokens.slice(spaces[lo] + 1);
    const r = renderTokens(head, item.state);
    el.innerHTML = r.html;
    flush();
    queue.unshift({ b, tokens: rest, state: r.state, cont: true });
  }
  if (!empty()) flush();
  return out;
}

function layout() {
  single = window.innerWidth < 760 || window.innerWidth < window.innerHeight * .9;
  spread.classList.toggle("single", single);
  measure.style.width = pageL.offsetWidth + "px";
  measure.style.height = pageL.offsetHeight + "px";
  const showAuthor = current.author && current.author !== ME;      // other people's books show their author
  const author = !showAuthor ? "" : current.authorLink
    ? `<a class="author" href="${escapeHTML(current.authorLink)}" target="_blank" rel="noopener">${escapeHTML(current.author)}</a>`
    : `<div class="author">${escapeHTML(current.author)}</div>`;
  const titlePage = `<div class="titlepage"><h1>${escapeHTML(current.fullTitle || current.title)}</h1>${author}${current.date ? `<div class="date">${escapeHTML(current.date)}</div>` : ""}</div>`;
  pages = [ENDPAPER, titlePage, ...(currentBlocks.length ? paginate(currentBlocks) : [])];
}

function renderPage(el, i, side, extra = "") {
  const p = i >= 0 && i < pages.length ? pages[i] : ENDPAPER;
  el.className = `page ${side} ${extra}`;
  if (p === ENDPAPER) { el.className += " endpaper"; el.innerHTML = ""; return; }
  el.innerHTML = `<div class="runhead"></div><div class="content">${p}</div><div class="folio">${i >= 2 ? i - 1 : ""}</div>`;
}

function render() {
  renderPage(pageL, cur, "left");
  if (!single) renderPage(pageR, cur + 1, "right");
  prevBtn.disabled = single ? cur <= 1 : cur <= 0;
  nextBtn.disabled = single ? cur >= pages.length - 1 : cur + 2 >= pages.length;
}

/* Page turns jump straight to the next spread (no animation). */
function next() {
  if (nextBtn.disabled) return;
  cur += single ? 1 : 2; render();
}
function prev() {
  if (prevBtn.disabled) return;
  cur -= single ? 1 : 2; render();
}

let openToken = 0;
async function openBook(book) {
  const token = ++openToken;
  current = book;
  const color = bookColor(book, "#5a4a3a");
  reader.style.setProperty("--cover", color);
  reader.style.setProperty("--accent", isLight(color) ? "#6b4a2a" : color);
  pages = [ENDPAPER, `<div class="titlepage"><div class="by">Opening…</div></div>`];
  cur = 0; single = false;
  showOverlay(reader);
  render();
  const text = await loadText(book);
  currentBlocks = text.trim() ? parseMarkup(text) : [];
  await preloadImages(currentBlocks);
  if (/\$/.test(text)) await mathFontsReady;
  if (token !== openToken) return;
  layout();
  cur = single ? 1 : 0;
  render();
}

prevBtn.addEventListener("click", prev);
nextBtn.addEventListener("click", next);
pageL.addEventListener("click", e => { if (e.target.closest("a")) return; single ? (e.offsetX < pageL.offsetWidth * .35 ? prev() : next()) : prev(); });
pageR.addEventListener("click", e => { if (e.target.closest("a")) return; next(); });
let touchX = null;
spread.addEventListener("touchstart", e => touchX = e.touches[0].clientX, { passive: true });
spread.addEventListener("touchend", e => {
  if (touchX === null) return;
  const dx = e.changedTouches[0].clientX - touchX; touchX = null;
  if (Math.abs(dx) > 40) (dx < 0 ? next : prev)();
});
document.addEventListener("keydown", e => {
  if (openOverlay === reader) { if (e.key === "ArrowRight") next(); if (e.key === "ArrowLeft") prev(); }
});
let resizeTimer;
window.addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    if (openOverlay !== reader || !current) return;
    const frac = cur / pages.length;
    layout();
    cur = Math.round(frac * pages.length);
    cur = single ? Math.max(1, Math.min(cur, pages.length - 1)) : Math.max(0, cur - (cur % 2));
    render();
  }, 200);
});

/* links between books: [text](book:triangle-joy) opens texts/triangle-joy.js's book */
spread.addEventListener("click", e => {
  const a = e.target.closest('a[href^="book:"]');
  if (!a) return;
  e.preventDefault();
  const id = a.getAttribute("href").slice(5);
  const book = BOOKS.find(b => b.file === `texts/${id}.js`);
  if (book) openBook(book);
});

/* markup -> HTML for small lists outside the books (CD player, TV screen) */
function markupHTML(src) {
  return parseMarkup(src).map(b => { const el = makeEl(b, SPLITTABLE[b.type] ? tokenize(b.text) : null); return el ? el.outerHTML : ""; }).join("");
}
