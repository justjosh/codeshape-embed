// DOM-free rendering: text -> rows -> HTML string. Safe to use in Node, a browser,
// or an Obsidian plugin. The engine (codeshape.mjs) is upstream code; this file
// only wraps it.

import { reshape, DEFAULT_WIDTH, WIDTHS } from "../codeshape.mjs";
import { applyMarkers, stripMarkers } from "./markers.mjs";

export { DEFAULT_WIDTH, WIDTHS };

/** Resolve a width option: a number, or narrow | normal | wide. */
export function resolveWidth(w) {
  if (typeof w === "number" && w >= 24) return Math.floor(w);
  if (typeof w === "string" && WIDTHS[w]) return WIDTHS[w];
  const n = parseInt(w, 10);
  return n >= 24 ? n : DEFAULT_WIDTH;
}

export const STYLES = ["editor", "page"];

/** "editor" (default: monospace, numbered, like codeshape) or "page" (page font, browser wrapping). */
export function resolveStyle(s) {
  return STYLES.includes(s) ? s : "editor";
}

/**
 * Shape prose into rows. Accepts ==key== / **key** importance markers.
 * wrap: false keeps clause breaks but leaves line wrapping to the browser.
 */
export function shape(text, { width = DEFAULT_WIDTH, wrap = true } = {}) {
  const { rows, stats } = reshape(applyMarkers(text), resolveWidth(width), { wrap });
  balanceMarks(rows);
  for (const r of rows) r.plain = stripMarkers(r.plain);
  return { rows, stats };
}

/** A marked phrase can wrap across rows: close it at the end of each row and reopen on the next. */
function balanceMarks(rows) {
  let open = false;
  for (const r of rows) {
    if (!r.html) continue;
    let h = open ? '<mark class="key">' + r.html : r.html;
    let depth = 0;
    for (const m of h.matchAll(/<mark class="key">|<\/mark>/g)) depth += m[0] === "</mark>" ? -1 : 1;
    open = depth > 0;
    if (open) h += "</mark>";
    r.html = h.replace(/<mark class="key"><\/mark>/g, "");
  }
}

/** Plain-text output (indent with two spaces per level). */
export function toText(rows) {
  return rows.map((r) => "  ".repeat(r.indent) + r.plain).join("\n");
}

/**
 * Render rows to an HTML string. The first row of each paragraph gets cs-head
 * so a browser layer can attach folding. style: "editor" | "page";
 * numbers defaults to on for editor and off for page; colors: false keeps
 * only the key-idea highlights.
 */
export function rowsToHTML(rows, { style, numbers, colors = true } = {}) {
  style = resolveStyle(style);
  numbers = numbers ?? style === "editor";
  let n = 0;
  let lastPara = null;
  const out = rows.map((r) => {
    if (r.kind === "blank") {
      lastPara = null;
      return '<div class="cs-row cs-blank"></div>';
    }
    n++;
    const head = r.para !== lastPara;
    lastPara = r.para;
    const num = numbers ? `<span class="cs-n">${n}</span>` : "";
    const kind = r.kind === "heading" ? " cs-h" : "";
    const html = style === "page" ? r.html.replace('<span class="hash">#</span> ', "") : r.html;
    return `<div class="cs-row${head ? " cs-head" : ""}${kind}" data-p="${r.para}" style="--i:${r.indent}">${num}<span class="cs-t">${html}</span></div>`;
  });
  const cls = `cs cs-${style}${colors ? "" : " cs-plain"}`;
  return `<div class="${cls}" role="article">${out.join("")}</div>`;
}

/** One call: prose in, HTML out. Page style leaves wrapping to the browser. */
export function renderHTML(text, opts = {}) {
  const style = resolveStyle(opts.style);
  return rowsToHTML(shape(text, { wrap: style === "editor", ...opts }).rows, { ...opts, style });
}
