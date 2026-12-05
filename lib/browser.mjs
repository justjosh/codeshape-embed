// Browser layer: mount into elements, auto-fit the line width, fold paragraphs,
// and auto-render <pre data-cs> blocks. Built to dist/codeshape-embed.min.js.

import { shape, rowsToHTML, renderHTML, resolveWidth, toText } from "./render.mjs";
import { CSS } from "./theme.mjs";

const STYLE_ID = "cs-style";

export function injectStyle(doc = document) {
  if (doc.getElementById(STYLE_ID)) return;
  const s = doc.createElement("style");
  s.id = STYLE_ID;
  s.textContent = CSS;
  (doc.head || doc.documentElement).appendChild(s);
}

/** How many monospace characters fit in el (minus the line-number gutter). */
function fitWidth(el, numbers) {
  const probe = document.createElement("span");
  probe.className = "cs";
  probe.style.cssText = "position:absolute;visibility:hidden;white-space:pre";
  probe.textContent = "0".repeat(50);
  el.appendChild(probe);
  const ch = probe.getBoundingClientRect().width / 50 || 8.4;
  probe.remove();
  const cols = Math.floor(el.clientWidth / ch) - (numbers ? 5 : 0) - 1;
  return Math.max(32, Math.min(cols, 88));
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
 * Render text into el. Options: width ("auto" | number | narrow | normal | wide),
 * numbers (boolean). Returns { update(text), destroy() }.
 */
export function mount(el, text, { width = "auto", numbers = true } = {}) {
  injectStyle(el.ownerDocument);
  let current = text;
  let lastWidth = 0;
  const draw = (force) => {
    const w = width === "auto" ? fitWidth(el, numbers) : resolveWidth(width);
    if (!force && w === lastWidth) return;
    lastWidth = w;
    el.innerHTML = rowsToHTML(shape(current, { width: w }).rows, { numbers });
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
    const numbers = (pre.dataset.numbers ?? "true") !== "false";
    const width = pre.dataset.width || "auto";
    const text = pre.textContent;
    pre.replaceWith(box);
    mount(box, text, { width, numbers });
  }
}

export { shape, renderHTML, rowsToHTML, toText, CSS };

if (typeof document !== "undefined") {
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => autoRender());
  else autoRender();
}
