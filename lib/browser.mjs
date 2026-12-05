// Browser layer: mount into elements, auto-fit the line width, fold paragraphs,
// and auto-render <pre data-cs> blocks. Built to dist/codeshape-embed.min.js.

import { shape, rowsToHTML, renderHTML, resolveWidth, resolveStyle, toText } from "./render.mjs";
import { CSS } from "./theme.mjs";

const STYLE_ID = "cs-style";

export function injectStyle(doc = document) {
  if (doc.getElementById(STYLE_ID)) return;
  const s = doc.createElement("style");
  s.id = STYLE_ID;
  s.textContent = CSS;
  (doc.head || doc.documentElement).appendChild(s);
}

const SAMPLE = "the quick brown fox jumps over a lazy dog while reading ";

/**
 * How many characters fit across el. Editor style measures monospace digits;
 * page style measures average prose characters, which only guides where
 * clauses break (the browser does the actual wrapping).
 */
function fitWidth(el, style, numbers) {
  const probe = document.createElement("span");
  probe.className = `cs cs-${style}`;
  probe.style.cssText = "position:absolute;visibility:hidden;white-space:pre";
  const text = style === "editor" ? "0".repeat(50) : SAMPLE;
  probe.textContent = text;
  el.appendChild(probe);
  const ch = probe.getBoundingClientRect().width / text.length || 8.4;
  probe.remove();
  const cols = Math.floor(el.clientWidth / ch) - (numbers ? 5 : 0) - 1;
  return Math.max(32, Math.min(cols, style === "editor" ? 88 : 80));
}

function attachFolding(root) {
  root.addEventListener("click", (e) => {
    if (window.getSelection && String(window.getSelection())) return;
    const head = e.target.closest(".cs-head");
    if (!head || !root.contains(head)) return;
    const p = head.dataset.p;
    const folded = head.classList.toggle("cs-folded");
    for (const row of root.querySelectorAll(`.cs-row[data-p="${p}"]:not(.cs-head)`)) {
      row.classList.toggle("cs-hidden", folded);
    }
  });
}

/**
 * Render text into el. Options: style ("editor" | "page"), width ("auto" |
 * number | narrow | normal | wide), numbers (boolean; defaults on for editor),
 * colors (boolean). Returns { update(text), destroy() }.
 */
export function mount(el, text, { style, width = "auto", numbers, colors = true } = {}) {
  injectStyle(el.ownerDocument);
  style = resolveStyle(style);
  numbers = numbers ?? style === "editor";
  const wrap = style === "editor";
  let current = text;
  let lastWidth = 0;
  const draw = (force) => {
    const w = width === "auto" ? fitWidth(el, style, numbers) : resolveWidth(width);
    if (!force && w === lastWidth) return;
    lastWidth = w;
    el.innerHTML = rowsToHTML(shape(current, { width: w, wrap }).rows, { style, numbers, colors });
  };
  draw(true);
  attachFolding(el);
  let ro;
  if (width === "auto" && typeof ResizeObserver !== "undefined") {
    ro = new ResizeObserver(() => draw(false));
    ro.observe(el);
  }
  return {
    update(t) { current = t; draw(true); },
    destroy() { ro && ro.disconnect(); el.innerHTML = ""; },
  };
}

/** Replace every <pre data-cs> (or data-cs) under root with rendered prose. */
export function autoRender(root = document) {
  for (const pre of root.querySelectorAll("pre[data-cs]")) {
    if (pre.dataset.csDone) continue;
    const box = document.createElement("div");
    box.dataset.csDone = "1";
    const d = pre.dataset;
    const opts = {
      style: d.style,
      width: d.width || "auto",
      numbers: d.numbers === undefined ? undefined : d.numbers !== "false",
      colors: d.colors !== "false",
    };
    const text = pre.textContent;
    pre.replaceWith(box);
    mount(box, text, opts);
  }
}

export { shape, renderHTML, rowsToHTML, toText, CSS };

if (typeof document !== "undefined") {
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => autoRender());
  else autoRender();
}
